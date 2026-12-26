import type { SubscriptionPlanId } from './config';
import type { FinancialDomainService } from './domainService';
import { FinancialError } from './errors';
import type { CheckoutSession, PaddleSandboxAdapter, PaddleWebhookEvent } from './paddleSandboxAdapter';
import type { SubscriptionRecord, SubscriptionState, SubscriptionStore, WebhookRecord } from './subscriptionStore';

export const SUBSCRIPTION_PLANS: Record<SubscriptionPlanId, string> = {
  nixtalk_pro: 'NixTalk Pro',
  ai_coach_plus: 'AI Coach Plus',
};

const ENTITLED_STATUSES = new Set(['active', 'trialing']);

export interface SubscriptionView {
  id: string;
  planId: SubscriptionPlanId;
  planName: string;
  status: string;
  entitled: boolean;
  currentPeriodEndsAt: string | null;
  cancelsAt: string | null;
  reviewRequired: boolean;
}

export function isPlanId(value: unknown): value is SubscriptionPlanId {
  return typeof value === 'string' && Object.hasOwn(SUBSCRIPTION_PLANS, value);
}

/** Paddle amounts are strings in the currency's smallest unit. */
function minorUnits(value: unknown): number {
  const amount = Number(value);
  if (!Number.isSafeInteger(amount) || amount < 0) throw new Error(`Unexpected Paddle amount: ${String(value)}`);
  return amount;
}

function finish(record: WebhookRecord, state: 'processed' | 'ignored', note: string) {
  record.state = state;
  record.note = note;
  delete record.data;
}

export interface SubscriptionServiceOptions {
  /** PKR accounting/FX rules remain disabled until explicitly approved. */
  allowPkrAccounting?: boolean;
}

export class SubscriptionService {
  private draining: Promise<void> | null = null;
  private readonly allowPkrAccounting: boolean;

  constructor(
    private readonly store: SubscriptionStore,
    private readonly paddle: PaddleSandboxAdapter,
    private readonly domain: FinancialDomainService,
    options: SubscriptionServiceOptions = {}
  ) {
    this.allowPkrAccounting = Boolean(options.allowPkrAccounting);
  }

  private checkCurrency(rawCurrency: unknown): { ok: true; currency: string } | { ok: false; code: string } {
    const currency = typeof rawCurrency === 'string' ? rawCurrency.trim().toUpperCase() : '';
    if (!currency) return { ok: false, code: 'missing_currency' };
    if (currency === 'PKR') {
      return this.allowPkrAccounting ? { ok: true, currency } : { ok: false, code: 'pkr_accounting_not_approved' };
    }
    if (currency !== 'USD') return { ok: false, code: 'unsupported_currency' };
    return { ok: true, currency };
  }

  async listForUser(uid: string): Promise<SubscriptionView[]> {
    const { subscriptions } = await this.store.read();
    return Object.values(subscriptions)
      .filter(record => record.uid === uid)
      .map(record => ({
        id: record.id,
        planId: record.planId,
        planName: SUBSCRIPTION_PLANS[record.planId],
        status: record.status,
        entitled: ENTITLED_STATUSES.has(record.status),
        currentPeriodEndsAt: record.currentPeriodEndsAt,
        cancelsAt: record.cancelsAt,
        reviewRequired: record.reviewRequired,
      }));
  }

  async startCheckout(uid: string, planId: SubscriptionPlanId): Promise<CheckoutSession> {
    const existing = (await this.listForUser(uid)).some(sub => sub.planId === planId && sub.status !== 'canceled');
    if (existing) throw new FinancialError(409, 'already_subscribed', 'You already have this subscription.');
    return this.paddle.createCheckout(uid, planId);
  }

  /** Reports what Paddle says about a checkout. Access still comes only from verified webhooks. */
  async checkoutStatus(uid: string, transactionId: string): Promise<{ status: string; subscriptionId: string | null }> {
    const transaction = await this.paddle.getTransaction(transactionId);
    if (transaction.uid !== uid) throw new FinancialError(404, 'paddle_not_found', 'Checkout not found.');
    return { status: transaction.status, subscriptionId: transaction.subscriptionId };
  }

  async cancel(uid: string, subscriptionId: string): Promise<void> {
    const record = (await this.store.read()).subscriptions[subscriptionId];
    if (!record || record.uid !== uid) {
      throw new FinancialError(404, 'subscription_not_found', 'Subscription not found.');
    }
    if (record.status === 'canceled') {
      throw new FinancialError(409, 'already_canceled', 'This subscription is already canceled.');
    }
    await this.paddle.cancelAtPeriodEnd(subscriptionId);
  }

  /** Saves a verified event before it is acknowledged. Returns false for a duplicate delivery. */
  accept(event: PaddleWebhookEvent): Promise<boolean> {
    return this.store.update(state => {
      if (Object.hasOwn(state.events, event.id)) return false;
      state.events[event.id] = {
        id: event.id,
        type: event.type,
        occurredAt: event.occurredAt,
        state: 'pending',
        attempts: 0,
        note: '',
        data: event.data,
      };
      return true;
    });
  }

  /** Processes saved events oldest first. Safe to call at any time. */
  drain(): Promise<void> {
    this.draining ??= this.drainOnce().finally(() => {
      this.draining = null;
    });
    return this.draining;
  }

  private async drainOnce(): Promise<void> {
    const attempted = new Set<string>();
    for (;;) {
      const { events } = await this.store.read();
      const next = Object.values(events)
        .filter(record => record.state === 'pending' && !attempted.has(record.id))
        .sort((a, b) => a.occurredAt.localeCompare(b.occurredAt))[0];
      if (!next) return;
      attempted.add(next.id);
      try {
        await this.process(next);
        // A payment may have been waiting for this event, so give earlier failures another try.
        attempted.clear();
      } catch (err: any) {
        const reason = err instanceof FinancialError ? err.code : String(err?.message || 'unknown_error');
        console.error(`[preview-financial] Webhook ${next.id} will be retried: ${reason}`);
        await this.store.update(state => {
          state.events[next.id].attempts += 1;
          state.events[next.id].note = reason;
        });
      }
    }
  }

  private process(record: WebhookRecord): Promise<void> {
    if (record.type.startsWith('subscription.')) return this.applySubscription(record);
    if (record.type === 'transaction.completed') return this.applyPayment(record);
    if (record.type === 'transaction.payment_failed') return this.applyPaymentFailure(record);
    if (record.type.startsWith('adjustment.')) return this.applyAdjustment(record);
    return this.ignore(record, 'event type not used');
  }

  private ignore(record: WebhookRecord, note: string): Promise<void> {
    return this.store.update(state => finish(state.events[record.id], 'ignored', note));
  }

  private async applySubscription(record: WebhookRecord): Promise<void> {
    const { data } = record;
    const planId = this.paddle.planForPrice(data.items?.[0]?.price?.id);
    await this.store.update(state => {
      const event = state.events[record.id];
      const existing = state.subscriptions[data.id];
      const uid = String(data.custom_data?.nixtalk_uid || existing?.uid || '');
      if (!uid || !planId) return finish(event, 'ignored', 'not linked to a NixTalk user and plan');
      if (existing && existing.uid !== uid) return finish(event, 'ignored', 'owner does not match the subscription');
      if (existing && existing.lastEventAt > record.occurredAt) return finish(event, 'ignored', 'older than the current state');
      state.subscriptions[data.id] = {
        ...(existing ?? { renewalCount: 0, lastPaymentAt: null, lastPaymentFailedAt: null, reviewRequired: false }),
        id: String(data.id),
        uid,
        planId,
        status: String(data.status),
        currentPeriodEndsAt: data.current_billing_period?.ends_at || null,
        cancelsAt: data.scheduled_change?.action === 'cancel' ? data.scheduled_change.effective_at : null,
        lastEventAt: record.occurredAt,
      };
      finish(event, 'processed', `status ${data.status}`);
    });
  }

  private async applyPayment(record: WebhookRecord): Promise<void> {
    const { data } = record;
    const subscription = await this.subscriptionFor(data.subscription_id);
    const uid = subscription?.uid || String(data.custom_data?.nixtalk_uid || '');
    if (!data.subscription_id || !uid || !this.paddle.planForPrice(data.items?.[0]?.price?.id)) {
      return this.ignore(record, 'not a NixTalk subscription payment');
    }
    const amount = minorUnits(data.details?.totals?.grand_total);
    const currencyCheck = this.checkCurrency(data.currency_code);
    if (!currencyCheck.ok) {
      return this.ignore(record, currencyCheck.code);
    }
    // The ledger reference is the Paddle transaction, so a crash and retry cannot post it twice.
    if (amount > 0) {
      await this.domain.recordSubscriptionMoney({
        type: 'payment',
        externalId: String(data.id),
        amount,
        currency: currencyCheck.currency,
        uid,
      });
    }
    // The subscription event can arrive after the payment. Wait for it so no renewal is lost.
    if (!subscription) throw new Error('waiting for the subscription event');
    await this.store.update(state => {
      const current = state.subscriptions[data.subscription_id];
      if (data.origin === 'subscription_recurring') current.renewalCount += 1;
      current.lastPaymentAt = record.occurredAt;
      const kind = data.origin === 'subscription_recurring' ? 'renewal' : 'payment';
      finish(state.events[record.id], 'processed', `${kind}|tx=${String(data.id)}|cur=${currencyCheck.currency}|amt=${amount}`);
    });
  }

  private async applyPaymentFailure(record: WebhookRecord): Promise<void> {
    const subscription = await this.subscriptionFor(record.data.subscription_id);
    if (!subscription) return this.ignore(record, 'no subscription to update');
    // Paddle sends subscription.past_due separately when access should change.
    await this.store.update(state => {
      state.subscriptions[subscription.id].lastPaymentFailedAt = record.occurredAt;
      finish(state.events[record.id], 'processed', 'payment failed');
    });
  }

  private async applyAdjustment(record: WebhookRecord): Promise<void> {
    const { data } = record;
    const isReversal = data.action === 'chargeback_reverse';
    if (data.status !== 'approved' || !(isReversal || data.action === 'refund' || data.action === 'chargeback')) {
      return this.ignore(record, `adjustment ${data.action} is ${data.status}`);
    }
    const subscription = await this.subscriptionFor(data.subscription_id);
    if (!subscription) return this.ignore(record, 'no subscription to update');
    const currencyCheck = this.checkCurrency(data.currency_code);
    if (!currencyCheck.ok) {
      return this.ignore(record, currencyCheck.code);
    }
    const adjustmentId = String(data.id || '').trim();
    const txId = String(data.transaction_id || '').trim();
    const amount = minorUnits(data.totals?.total);

    const priorState = await this.store.read();
    const priorNotes = Object.values(priorState.events)
      .filter(e => e.state === 'processed' && e.note)
      .map(e => e.note);

    // Block duplicate adjustment IDs across distinct webhook event IDs
    if (adjustmentId && priorNotes.some(note => note.includes(`|adj=${adjustmentId}|`))) {
      return this.ignore(record, 'duplicate_adjustment');
    }

    // Block cumulative refunds/chargebacks exceeding the original recorded payment amount
    if (!isReversal && txId) {
      const paymentNote = priorNotes.find(note => note.includes(`|tx=${txId}|`));
      if (paymentNote) {
        const payAmtMatch = paymentNote.match(/\|amt=(\d+)/);
        const payCurMatch = paymentNote.match(/\|cur=([A-Z]+)/);
        if (payCurMatch && payCurMatch[1] !== currencyCheck.currency) {
          return this.ignore(record, 'currency_mismatch');
        }
        if (payAmtMatch) {
          const paidAmount = Number(payAmtMatch[1]);
          const priorAdjusted = priorNotes
            .filter(note => note.includes(`|adjtx=${txId}|`) && !note.startsWith('chargeback_reverse|'))
            .reduce((sum, note) => {
              const m = note.match(/\|amt=(\d+)/);
              return sum + (m ? Number(m[1]) : 0);
            }, 0);
          if (priorAdjusted + amount > paidAmount) {
            return this.ignore(record, 'refund_exceeds_payment');
          }
        }
      }
    }

    if (amount > 0) {
      await this.domain.recordSubscriptionMoney({
        type: isReversal ? 'refund_reversal' : 'refund',
        externalId: adjustmentId || record.id,
        amount,
        currency: currencyCheck.currency,
        uid: subscription.uid,
      });
    }
    await this.store.update(state => {
      state.subscriptions[subscription.id].reviewRequired = true;
      finish(
        state.events[record.id],
        'processed',
        `${String(data.action)}|adj=${adjustmentId}|adjtx=${txId}|cur=${currencyCheck.currency}|amt=${amount}`
      );
    });
  }

  private async subscriptionFor(id: unknown): Promise<SubscriptionRecord | undefined> {
    const state: SubscriptionState = await this.store.read();
    return typeof id === 'string' ? state.subscriptions[id] : undefined;
  }
}
