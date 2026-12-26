import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  CreditCard,
  Loader2,
  RefreshCw,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { Button } from '../common/Button';
import { generateClientIdempotencyKey } from '../../lib/economyService';
import {
  createPaddleSaasSandboxCheckout,
  createPreviewDiamondOrder,
  fetchPaddleSaasEntitlements,
  fetchPreviewFinancialStatus,
  fetchPreviewHistory,
  fetchPreviewOrders,
  fetchPreviewWallet,
  type PreviewDiamondOrderDTO,
  type PreviewEntitlementDTO,
  type PreviewFinancialStatusDTO,
  type PreviewHistoryDTO,
} from '../../lib/previewFinancialService';
import { auth } from '../../lib/firebase';
import type { CurrencyCode } from '../../types/economy';

interface PreviewFinancialSectionProps {
  mode: 'checkout' | 'history';
  currency?: CurrencyCode;
}

const ORDER_STATUS_META: Record<
  PreviewDiamondOrderDTO['status'],
  { label: string; className: string; icon: any }
> = {
  awaiting_verified_payment: {
    label: 'Awaiting Verified Webhook',
    className: 'text-amber-700 dark:text-amber-300',
    icon: Clock,
  },
  paid: {
    label: 'Verified & Credited',
    className: 'text-[#24C58A]',
    icon: CheckCircle2,
  },
  failed: {
    label: 'Payment Failed',
    className: 'text-rose-600 dark:text-rose-300',
    icon: XCircle,
  },
  refunded: {
    label: 'Refunded',
    className: 'text-slate-600 dark:text-slate-300',
    icon: AlertCircle,
  },
  reversed: {
    label: 'Chargeback Reversed',
    className: 'text-rose-600 dark:text-rose-300',
    icon: XCircle,
  },
  refund_deficit_review_required: {
    label: 'Deficit Hold (Review)',
    className: 'text-amber-700 dark:text-amber-300',
    icon: AlertCircle,
  },
};

export const PreviewFinancialSection: React.FC<PreviewFinancialSectionProps> = ({
  mode,
  currency = 'USD',
}) => {
  const [status, setStatus] = useState<PreviewFinancialStatusDTO | null>(null);
  const [orders, setOrders] = useState<PreviewDiamondOrderDTO[]>([]);
  const [history, setHistory] = useState<PreviewHistoryDTO | null>(null);
  const [entitlements, setEntitlements] = useState<PreviewEntitlementDTO[]>([]);
  const [previewPurchasedBalance, setPreviewPurchasedBalance] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [unavailableReason, setUnavailableReason] = useState<string | null>(null);
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedPackageId, setSelectedPackageId] = useState<string>('');

  const loadData = async () => {
    setLoading(true);
    setUnavailableReason(null);
    try {
      const s = await fetchPreviewFinancialStatus();
      setStatus(s);
      if (!selectedPackageId && s.packages.length > 0) {
        setSelectedPackageId(s.packages[0].id);
      }
      const uid = auth.currentUser?.uid;
      if (mode === 'checkout') {
        const [ordRes, entRes, walletRes] = await Promise.all([
          fetchPreviewOrders().catch(() => ({ orders: [] })),
          fetchPaddleSaasEntitlements().catch(() => ({ entitlements: [] })),
          uid && uid !== 'user_current' ? fetchPreviewWallet(uid).catch(() => null) : Promise.resolve(null),
        ]);
        setOrders(ordRes.orders);
        setEntitlements(entRes.entitlements);
        setPreviewPurchasedBalance(walletRes ? walletRes.diamonds.purchased : null);
      } else {
        const hist = await fetchPreviewHistory(30);
        setHistory(hist);
      }
    } catch (err: any) {
      if (err?.statusCode === 403 || err?.statusCode === 404 || err?.statusCode === 401) {
        setUnavailableReason(err?.message || 'Preview financial layer is disabled in this environment.');
      } else {
        setUnavailableReason('Preview financial endpoints are not active in this session.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadData();
  }, [mode]);

  const handleInitDiamondOrder = async () => {
    if (!selectedPackageId || busyKey) return;
    setBusyKey('diamond_order');
    setNotice(null);
    setError(null);
    try {
      const res = await createPreviewDiamondOrder({
        packageId: selectedPackageId,
        currency,
        provider: 'preview_webhook',
        idempotencyKey: generateClientIdempotencyKey('pord'),
      });
      setOrders(prev => [res.order, ...prev.filter(o => o.id !== res.order.id)]);
      setNotice(
        `Preview order ${res.order.id} created (status: Awaiting Verified Webhook). Diamonds will NOT be credited until a signed server-side payment webhook confirms payment.`
      );
    } catch (err: any) {
      setError(err?.message || 'Unable to initialize preview Diamond order.');
    } finally {
      setBusyKey(null);
    }
  };

  const handlePaddleSaasCheckout = async (planId: 'nixtalk_pro' | 'ai_coach_plus') => {
    if (busyKey) return;
    setBusyKey(`saas_${planId}`);
    setNotice(null);
    setError(null);
    try {
      const res = await createPaddleSaasSandboxCheckout(planId);
      setNotice(
        `Paddle Sandbox subscription session created (${res.transactionId}). Entitlement activates strictly after verified Paddle webhook confirmation. No Diamonds are included.`
      );
    } catch (err: any) {
      setError(err?.message || 'Paddle Sandbox checkout unavailable.');
    } finally {
      setBusyKey(null);
    }
  };

  if (loading) {
    return (
      <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] flex items-center gap-2 text-xs text-slate-500">
        <Loader2 className="w-4 h-4 animate-spin text-[#7655F6]" />
        <span>Checking preview financial ledger...</span>
      </div>
    );
  }

  if (unavailableReason || !status) {
    return null;
  }

  const ledgerLabel =
    status.ledgerMode === 'blnk_http'
      ? `Blnk HTTP (${status.ledgerNamespace})`
      : `Isolated In-Memory Preview (${status.ledgerNamespace})`;

  if (mode === 'history') {
    if (!history) return null;
    return (
      <div className="p-3.5 rounded-2xl bg-[#F5F3FF]/60 dark:bg-[#130F35] border border-[#7655F6]/25 space-y-3 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="font-bold text-[#25213D] dark:text-white flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#7655F6]" />
            Preview Financial Ledger History
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
              {ledgerLabel}
            </span>
            <button
              type="button"
              onClick={() => void loadData()}
              className="p-1 rounded-lg hover:bg-slate-200/60 dark:hover:bg-[#221B54] cursor-pointer"
              aria-label="Refresh preview ledger history"
            >
              <RefreshCw className="w-3.5 h-3.5 text-slate-500" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <div className="font-semibold text-[#25213D] dark:text-white">
              Preview Diamond Orders ({history.orders.length})
            </div>
            {history.orders.length === 0 ? (
              <p className="text-slate-500">No preview purchase orders yet.</p>
            ) : (
              history.orders.slice(0, 8).map(ord => {
                const meta = ORDER_STATUS_META[ord.status];
                const Icon = meta.icon;
                return (
                  <div
                    key={ord.id}
                    className="p-2 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-0.5"
                  >
                    <div className="flex justify-between gap-2 font-semibold">
                      <span className="truncate">{ord.packageName} ({ord.totalDiamonds} 💎)</span>
                      <span className="tabular-nums shrink-0">
                        {ord.currency === 'PKR'
                          ? `PKR ${(ord.expectedAmountMinor / 100).toLocaleString()}`
                          : `$${(ord.expectedAmountMinor / 100).toFixed(2)}`}
                      </span>
                    </div>
                    <div className={`flex items-center gap-1 text-[10px] font-medium ${meta.className}`}>
                      <Icon className="w-3 h-3 shrink-0" />
                      <span>{meta.label}</span>
                      <span className="text-slate-400 ml-auto">{ord.id.slice(-8)}</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="space-y-1.5">
            <div className="font-semibold text-[#25213D] dark:text-white">
              Purchased vs Reward Ledger ({history.purchasedTransactions.length}P / {history.rewardTransactions.length}R)
            </div>
            {history.purchasedTransactions.length === 0 && history.rewardTransactions.length === 0 ? (
              <p className="text-slate-500">No preview ledger entries yet.</p>
            ) : (
              <div className="space-y-1">
                {[
                  ...history.purchasedTransactions.slice(0, 5).map(t => ({ ...t, bucket: 'Purchased' })),
                  ...history.rewardTransactions.slice(0, 5).map(t => ({ ...t, bucket: 'Reward' })),
                ]
                  .sort((a, b) => b.createdAtMs - a.createdAtMs)
                  .slice(0, 8)
                  .map(tx => (
                    <div
                      key={`${tx.bucket}_${tx.id}`}
                      className="flex justify-between gap-2 p-2 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363]"
                    >
                      <span className="truncate text-slate-600 dark:text-slate-300">
                        [{tx.bucket}] {tx.description}
                      </span>
                      <span className="font-bold tabular-nums shrink-0 text-[#7655F6] dark:text-[#a085ff]">
                        {tx.postings[0]?.amount ?? 0} 💎
                      </span>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-3.5 rounded-2xl bg-[#F5F3FF]/60 dark:bg-[#130F35] border border-[#7655F6]/30 space-y-3 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="font-bold text-[#25213D] dark:text-white flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-[#7655F6]" />
          Preview Financial Ledger &amp; Paddle Policy
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
            {ledgerLabel}
          </span>
          <button
            type="button"
            onClick={() => void loadData()}
            className="p-1 rounded-lg hover:bg-slate-200/60 dark:hover:bg-[#221B54] cursor-pointer"
            aria-label="Refresh preview financial status"
          >
            <RefreshCw className="w-3.5 h-3.5 text-slate-500" />
          </button>
        </div>
      </div>

      {/* Paddle Acceptable Use Policy Notice */}
      <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-200 flex items-start gap-2">
        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <div className="font-semibold">
            Paddle Sandbox Policy — Virtual Diamonds Disabled
          </div>
          <p className="text-[11px] leading-snug opacity-95">
            {status.paddlePolicyMessage} Live payments and Creator real-money payouts remain disabled.
          </p>
        </div>
      </div>

      {notice && (
        <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 flex items-start gap-2 text-[11px]">
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{notice}</span>
        </div>
      )}
      {error && (
        <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-600 dark:text-rose-300 flex items-start gap-2 text-[11px]">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Preview Diamond Purchase Boundary */}
      <div className="p-3 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-semibold text-[#25213D] dark:text-white">
            Preview Purchased Diamond Order Boundary
          </span>
          {previewPurchasedBalance !== null && (
            <span className="text-[11px] font-bold text-[#7655F6] dark:text-[#a085ff] tabular-nums">
              Preview Balance: {previewPurchasedBalance.toLocaleString()} 💎
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={selectedPackageId}
            onChange={e => setSelectedPackageId(e.target.value)}
            aria-label="Select preview Diamond package"
            className="min-h-[38px] flex-1 min-w-[180px] px-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-xs"
          >
            {status.packages.map(pkg => (
              <option key={pkg.id} value={pkg.id}>
                {pkg.name} — {pkg.diamonds.toLocaleString()}
                {pkg.bonusDiamonds > 0 ? ` + ${pkg.bonusDiamonds}` : ''} 💎 (
                {currency === 'PKR'
                  ? `PKR ${pkg.pricePkr.toLocaleString()}`
                  : `$${(pkg.priceUsdCents / 100).toFixed(2)}`}
                )
              </option>
            ))}
          </select>
          <Button
            variant="outline"
            size="sm"
            isLoading={busyKey === 'diamond_order'}
            disabled={!selectedPackageId || Boolean(busyKey)}
            onClick={handleInitDiamondOrder}
          >
            Create Preview Order
          </Button>
        </div>
        <p className="text-[10px] text-slate-500 dark:text-slate-400">
          Creates an uncredited order awaiting a cryptographically signed server webhook (`PREVIEW_PURCHASE_WEBHOOK_SECRET`: {status.previewWebhookConfigured ? 'configured' : 'not configured'}).
        </p>

        {orders.length > 0 && (
          <div className="space-y-1.5 pt-1 border-t border-slate-200/60 dark:border-[#2B2363]">
            {orders.slice(0, 4).map(ord => {
              const meta = ORDER_STATUS_META[ord.status];
              const Icon = meta.icon;
              return (
                <div key={ord.id} className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span className="truncate font-medium text-[#25213D] dark:text-white">
                    {ord.packageName} ({ord.totalDiamonds} 💎) · {ord.id.slice(-8)}
                  </span>
                  <span className={`flex items-center gap-1 font-semibold ${meta.className}`}>
                    <Icon className="w-3.5 h-3.5" />
                    {meta.label}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Approved SaaS Subscriptions via Paddle Sandbox (Strictly Separate from Diamonds) */}
      <div className="p-3 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-semibold text-[#25213D] dark:text-white flex items-center gap-1.5">
            <CreditCard className="w-3.5 h-3.5 text-[#7655F6]" />
            Paddle Sandbox SaaS Subscriptions (No Diamonds Included)
          </span>
          <span className="text-[10px] text-slate-500">
            Sandbox Keys: {status.paddleConfigured ? 'Configured' : 'Pending'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {status.saasPlans.map(plan => {
            const ent = entitlements.find(e => e.planCode === plan.id && e.premiumAccessActive);
            const ready = status.paddleConfigured && plan.sandboxPriceConfigured;
            return (
              <div
                key={plan.id}
                className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] flex flex-col justify-between gap-2"
              >
                <div>
                  <div className="font-bold text-[#25213D] dark:text-white flex items-center justify-between gap-2">
                    <span>{plan.name}</span>
                    {ent && (
                      <span className="text-[10px] font-bold text-[#24C58A]">Active</span>
                    )}
                  </div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                    {plan.description}
                  </p>
                </div>
                <Button
                  variant={ent ? 'ghost' : 'outline'}
                  size="sm"
                  isLoading={busyKey === `saas_${plan.id}`}
                  disabled={!ready || Boolean(busyKey)}
                  onClick={() => handlePaddleSaasCheckout(plan.id)}
                >
                  {!ready ? 'Sandbox Keys Pending' : ent ? 'Manage in Sandbox' : 'Test Subscription'}
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
