import { isVipRankSufficient, resolveGiftDiscountPct } from '../../src/lib/economyConfig';
import type { EconomyConfigDocument, GiftCatalogItem } from '../../src/types/economy';
import type { AuditTrail } from './auditLog';
import type { FinancialDomainService } from './domainService';
import { FinancialError } from './errors';
import type { PrestigeView } from './prestige';

const MAX_QUANTITY = 100;

export function isValidId(value: unknown): value is string {
  return typeof value === 'string' && /^[a-zA-Z0-9_-]{3,128}$/.test(value);
}

export interface GiftProfiles {
  senderExists: boolean;
  recipientExists: boolean;
  blocked: boolean;
  /** accountStanding of the sender: good, review_required or suspended. */
  senderStanding: string;
  recipientIsCreator: boolean;
}

/** Reads the profile facts that the live gift rules depend on. It never writes. */
export type GiftProfileReader = (senderUid: string, recipientUid: string) => Promise<GiftProfiles>;

export function firestoreGiftProfiles(getDb: () => any): GiftProfileReader {
  return async (senderUid, recipientUid) => {
    const db = getDb();
    const unavailable = new FinancialError(503, 'profile_check_unavailable', 'User profiles cannot be checked right now.');
    if (!db) throw unavailable;
    const paths = [
      `users/${senderUid}`,
      `users/${senderUid}/private/financial`,
      `users/${recipientUid}`,
      `users/${recipientUid}/private/financial`,
      `users/${recipientUid}/blocks/${senderUid}`,
      `users/${senderUid}/blocks/${recipientUid}`,
    ];
    let docs: any[];
    try {
      docs = await Promise.all(paths.map(path => db.doc(path).get()));
    } catch {
      throw unavailable;
    }
    const [sender, senderPrivate, recipient, recipientPrivate, blockedByRecipient, blockedBySender] = docs;
    // Private values win over public ones, as in the live engine.
    const senderData = { ...sender.data(), ...senderPrivate.data() };
    const recipientData = { ...recipient.data(), ...recipientPrivate.data() };
    return {
      senderExists: sender.exists,
      recipientExists: recipient.exists,
      blocked: blockedByRecipient.exists || blockedBySender.exists,
      senderStanding: String(senderData.accountStanding || 'good'),
      recipientIsCreator: recipientData.creatorStatus === 'approved',
    };
  };
}

export interface GiftRequest {
  recipientUid: unknown;
  giftId: unknown;
  quantity: unknown;
  contextType: unknown;
}

export interface GiftResult {
  transactionId: string;
  reference: string;
  giftId: string;
  giftName: string;
  recipientUid: string;
  quantity: number;
  unitCost: number;
  discountAppliedPct: number;
  totalDiamondCost: number;
  purchasedDiamondsUsed: number;
  rewardDiamondsUsed: 0;
  prestige: PrestigeView;
}

/**
 * Spends Purchased Diamonds on catalog gifts under the rules of `sendVirtualGift` in
 * server/economyEngine.ts with `purchased_only` funding. Reward Diamonds are never used.
 */
export class GiftSpendingService {
  constructor(
    private readonly domain: FinancialDomainService,
    private readonly audit: AuditTrail,
    private readonly getEconomyConfig: () => Promise<EconomyConfigDocument>,
    private readonly readProfiles: GiftProfileReader,
    private readonly getNow: () => number
  ) {}

  send(senderUid: string, request: GiftRequest, idempotencyKey: string): Promise<GiftResult> {
    const { recipientUid, giftId, quantity } = request;
    return this.audit.run(
      {
        actorUid: senderUid,
        actorRole: 'user',
        action: 'gift_spend',
        reason: isValidId(giftId) && typeof quantity === 'number' ? `Send ${quantity}x ${giftId}` : 'Send gift',
        targetUid: senderUid,
        counterpartyUid: isValidId(recipientUid) ? recipientUid : undefined,
        kind: 'purchased_diamonds',
      },
      () => this.sendOnce(senderUid, request, idempotencyKey),
      result => ({
        amount: result.totalDiamondCost,
        transactionId: result.transactionId,
        reference: result.reference,
      })
    );
  }

  private async sendOnce(senderUid: string, request: GiftRequest, idempotencyKey: string): Promise<GiftResult> {
    const { recipientUid, giftId, quantity, contextType } = request;
    if (!isValidId(recipientUid) || recipientUid === senderUid) {
      throw new FinancialError(400, 'invalid_recipient', 'Invalid gift recipient.');
    }
    if (typeof quantity !== 'number' || !Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY) {
      throw new FinancialError(400, 'invalid_quantity', `Gift quantity must be an integer between 1 and ${MAX_QUANTITY}.`);
    }
    if (!isValidId(idempotencyKey)) {
      throw new FinancialError(400, 'invalid_idempotency_key', 'A valid Idempotency-Key header is required.');
    }
    if (contextType !== 'user_profile') {
      throw new FinancialError(400, 'context_not_supported', 'The preview supports gifts sent from a user profile only.');
    }
    const config = await this.getEconomyConfig();
    if (!config.features.giftsEnabled) {
      throw new FinancialError(403, 'gifts_disabled', 'Virtual gifts are currently disabled.');
    }
    const gift = config.gifts.find(item => item.id === giftId && item.active);
    if (!gift) throw new FinancialError(404, 'gift_not_found', 'Selected gift is unavailable.');
    if (gift.limitedUntil && Date.parse(gift.limitedUntil) < this.getNow()) {
      throw new FinancialError(400, 'gift_expired', 'This limited-time gift has expired.');
    }
    if (gift.isRoomOnly) {
      throw new FinancialError(400, 'room_only_gift', `${gift.name} can only be sent inside a Voice Room.`);
    }
    this.checkProfiles(await this.readProfiles(senderUid, recipientUid));

    return this.domain.spendPurchasedDiamonds(senderUid, idempotencyKey, prestige => {
      this.checkEligibility(gift, prestige);
      const discountAppliedPct = resolveGiftDiscountPct(gift, prestige.holderLevel, prestige.vipTier, config.benefitPolicy);
      const unitCost = Math.max(1, Math.round(gift.diamondCost * (1 - discountAppliedPct / 100)));
      const amount = unitCost * quantity;
      return {
        amount,
        description: `Sent ${quantity}x ${gift.name}`,
        metadata: {
          nt_gift_id: gift.id,
          nt_quantity: quantity,
          nt_unit_cost: unitCost,
          nt_recipient_uid: recipientUid,
          nt_config_version: config.version,
        },
        toResult: (transaction, after): GiftResult => ({
          transactionId: transaction.id,
          reference: transaction.reference,
          giftId: gift.id,
          giftName: gift.name,
          recipientUid,
          quantity,
          unitCost,
          discountAppliedPct,
          totalDiamondCost: amount,
          purchasedDiamondsUsed: amount,
          rewardDiamondsUsed: 0,
          prestige: after,
        }),
      };
    });
  }

  private checkProfiles(profiles: GiftProfiles): void {
    if (!profiles.senderExists || !profiles.recipientExists) {
      throw new FinancialError(404, 'user_not_found', 'Sender or recipient profile not found.');
    }
    if (profiles.blocked) throw new FinancialError(403, 'blocked', 'Cannot send gifts between blocked users.');
    if (profiles.senderStanding === 'suspended') {
      throw new FinancialError(403, 'account_suspended', 'Your account is suspended from sending gifts.');
    }
    if (profiles.senderStanding === 'review_required') {
      throw new FinancialError(403, 'account_under_review', 'Your account is under financial review and cannot send gifts.');
    }
    // The live engine must also record the creator's pending earnings, which this preview does not
    // model yet. Refusing the gift is safer than taking the Diamonds and dropping those earnings.
    if (profiles.recipientIsCreator) {
      throw new FinancialError(409, 'creator_gift_not_supported', 'Gifts to approved creators are not available in the preview.');
    }
  }

  private checkEligibility(gift: GiftCatalogItem, prestige: PrestigeView): void {
    if (gift.minHolderLevel && prestige.holderLevel < gift.minHolderLevel) {
      throw new FinancialError(403, 'holder_level_required', `${gift.name} requires Holder Level ${gift.minHolderLevel}+.`);
    }
    if (gift.minVipTier && !isVipRankSufficient(prestige.vipTier, gift.minVipTier)) {
      throw new FinancialError(403, 'vip_tier_required', `${gift.name} requires ${gift.minVipTier.replace('_', ' ')} status.`);
    }
    if (gift.isVipOnly && !gift.minVipTier && prestige.vipTier === 'none') {
      throw new FinancialError(403, 'vip_required', `${gift.name} is exclusive to Lifetime VIP members.`);
    }
  }
}
