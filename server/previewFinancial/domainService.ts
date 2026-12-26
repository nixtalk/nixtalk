import {
  DEFAULT_HOLDER_LEVELS,
  DEFAULT_VIP_TIERS,
  UNRESOLVED_BUSINESS_DECISIONS,
  evaluateHolderLevel,
  evaluateVipTier,
} from '../../src/lib/economyConfig';
import type { FinancialLedgerAdapter } from './ledgerAdapter';
import {
  createFinancialError,
  type LedgerAsset,
  type WithdrawalRecord,
} from './types';

/**
 * Isolated Preview Financial Domain Service
 *
 * Enforces NixTalk's financial domain separation WITHOUT modifying production
 * data, Diamond valuation, VIP thresholds, or Creator share rules.
 *
 * Key invariants:
 * - Virtual Reward Diamonds (`NIX_REWARD_DIAMOND`) and Purchased Diamonds (`NIX_PURCHASED_DIAMOND`)
 *   live in separate ledger accounts and NEVER mix or implicitly convert to cash.
 * - Direct client balance mutation, forged prices, and unauthorized tier escalation are denied.
 * - All privileged actions write immutable audit log entries.
 */
export class PreviewFinancialDomainService {
  private readonly withdrawals = new Map<string, WithdrawalRecord>();
  private readonly withdrawalByIdem = new Map<string, string>();
  private readonly vipTierState = new Map<string, { lifetimePurchasedSpent: number; permanentTierId: string }>();

  constructor(private readonly ledger: FinancialLedgerAdapter) {}

  private sysAccountId(name: string, asset: LedgerAsset): string {
    return `sys_${name}_${asset}`;
  }

  userAccountId(uid: string, domain: 'reward' | 'purchased' | 'wallet_usd' | 'creator_pending' | 'creator_approved' | 'creator_hold' | 'creator_settled'): string {
    return `usr_${uid}_${domain}`;
  }

  async initializeSystemAccounts(): Promise<void> {
    await this.ledger.ensureAccount({
      id: this.sysAccountId('reward_issuance', 'NIX_REWARD_DIAMOND'),
      ownerUid: null,
      domain: 'system_issuance',
      asset: 'NIX_REWARD_DIAMOND',
      allowOverdraft: true,
    });
    await this.ledger.ensureAccount({
      id: this.sysAccountId('purchased_issuance', 'NIX_PURCHASED_DIAMOND'),
      ownerUid: null,
      domain: 'system_issuance',
      asset: 'NIX_PURCHASED_DIAMOND',
      allowOverdraft: true,
    });
    await this.ledger.ensureAccount({
      id: this.sysAccountId('paddle_clearing', 'USD_CENT'),
      ownerUid: null,
      domain: 'paddle_settlement',
      asset: 'USD_CENT',
      allowOverdraft: true,
    });
    await this.ledger.ensureAccount({
      id: this.sysAccountId('platform_revenue', 'USD_CENT'),
      ownerUid: null,
      domain: 'platform_revenue',
      asset: 'USD_CENT',
      allowOverdraft: true,
    });
    await this.ledger.ensureAccount({
      id: this.sysAccountId('creator_pool', 'USD_CENT'),
      ownerUid: null,
      domain: 'system_issuance',
      asset: 'USD_CENT',
      allowOverdraft: true,
    });
    await this.ledger.ensureAccount({
      id: this.sysAccountId('creator_pool_pkr', 'PKR_PAISA'),
      ownerUid: null,
      domain: 'system_issuance',
      asset: 'PKR_PAISA',
      allowOverdraft: true,
    });
  }

  async ensureUserAccounts(uid: string): Promise<void> {
    if (!uid || !/^[a-zA-Z0-9_-]{3,128}$/.test(uid)) {
      throw createFinancialError(400, 'Invalid user ID.', 'invalid_uid');
    }
    await this.initializeSystemAccounts();
    await Promise.all([
      this.ledger.ensureAccount({
        id: this.userAccountId(uid, 'reward'),
        ownerUid: uid,
        domain: 'user_reward_diamonds',
        asset: 'NIX_REWARD_DIAMOND',
      }),
      this.ledger.ensureAccount({
        id: this.userAccountId(uid, 'purchased'),
        ownerUid: uid,
        domain: 'user_purchased_diamonds',
        asset: 'NIX_PURCHASED_DIAMOND',
      }),
      this.ledger.ensureAccount({
        id: this.userAccountId(uid, 'wallet_usd'),
        ownerUid: uid,
        domain: 'user_wallet_usd',
        asset: 'USD_CENT',
      }),
      this.ledger.ensureAccount({
        id: this.userAccountId(uid, 'creator_pending'),
        ownerUid: uid,
        domain: 'creator_earnings_pending',
        asset: 'USD_CENT',
      }),
      this.ledger.ensureAccount({
        id: this.userAccountId(uid, 'creator_approved'),
        ownerUid: uid,
        domain: 'creator_earnings_approved',
        asset: 'USD_CENT',
      }),
      this.ledger.ensureAccount({
        id: this.userAccountId(uid, 'creator_hold'),
        ownerUid: uid,
        domain: 'creator_payout_hold',
        asset: 'USD_CENT',
      }),
      this.ledger.ensureAccount({
        id: this.userAccountId(uid, 'creator_settled'),
        ownerUid: uid,
        domain: 'creator_payout_settled',
        asset: 'USD_CENT',
      }),
    ]);
  }

  async getWalletSummary(params: { callerUid: string; targetUid: string; isAdmin?: boolean }) {
    if (params.callerUid !== params.targetUid && !params.isAdmin) {
      await this.ledger.recordAudit({
        action: 'wallet.read.denied',
        actorUid: params.callerUid,
        actorRole: 'user',
        targetUid: params.targetUid,
        outcome: 'denied',
        reason: 'Cross-user wallet access denied',
      });
      throw createFinancialError(403, 'Forbidden: cannot read another user wallet.', 'cross_user_access_denied');
    }

    await this.ensureUserAccounts(params.targetUid);
    const [reward, purchased, walletUsd, creatorPending, creatorApproved, creatorHold, creatorSettled] =
      await Promise.all([
        this.ledger.getBalance(this.userAccountId(params.targetUid, 'reward')),
        this.ledger.getBalance(this.userAccountId(params.targetUid, 'purchased')),
        this.ledger.getBalance(this.userAccountId(params.targetUid, 'wallet_usd')),
        this.ledger.getBalance(this.userAccountId(params.targetUid, 'creator_pending')),
        this.ledger.getBalance(this.userAccountId(params.targetUid, 'creator_approved')),
        this.ledger.getBalance(this.userAccountId(params.targetUid, 'creator_hold')),
        this.ledger.getBalance(this.userAccountId(params.targetUid, 'creator_settled')),
      ]);

    const holder = evaluateHolderLevel(purchased.available, DEFAULT_HOLDER_LEVELS);
    const vipState = this.vipTierState.get(params.targetUid) || {
      lifetimePurchasedSpent: 0,
      permanentTierId: 'none',
    };
    const vip = evaluateVipTier(
      vipState.lifetimePurchasedSpent,
      DEFAULT_VIP_TIERS,
      vipState.permanentTierId as any
    );

    return {
      namespace: this.ledger.namespace,
      uid: params.targetUid,
      diamonds: {
        reward: reward.available,
        purchased: purchased.available,
        purchasedHeld: purchased.heldOutgoing,
        cashConvertible: false as const,
      },
      walletUsdCents: {
        available: walletUsd.available,
        pending: walletUsd.pendingIncoming,
        held: walletUsd.heldOutgoing,
        settled: walletUsd.settled,
      },
      creatorEarningsUsdCents: {
        pending: creatorPending.available,
        approved: creatorApproved.available,
        heldForPayout: creatorHold.available,
        settledPaid: creatorSettled.settled,
      },
      prestigePreview: {
        holderLevel: holder.level,
        holderName: holder.name,
        vipTierId: vip.id,
        vipTierName: vip.name,
        lifetimePurchasedDiamondsSpent: vipState.lifetimePurchasedSpent,
      },
      unresolvedBusinessDecisionsCount: UNRESOLVED_BUSINESS_DECISIONS.length,
    };
  }

  async grantRewardDiamonds(params: {
    uid: string;
    amount: number;
    claimReference: string;
    reason: string;
  }) {
    await this.ensureUserAccounts(params.uid);
    return this.ledger.postTransfer({
      reference: `reward:${params.uid}:${params.claimReference}`,
      sourceAccountId: this.sysAccountId('reward_issuance', 'NIX_REWARD_DIAMOND'),
      destinationAccountId: this.userAccountId(params.uid, 'reward'),
      asset: 'NIX_REWARD_DIAMOND',
      amount: params.amount,
      description: params.reason,
      actorUid: 'system',
      actorRole: 'system',
      metadata: { kind: 'virtual_reward', cashConvertible: false },
    });
  }

  async creditPurchasedDiamonds(params: {
    uid: string;
    amount: number;
    orderReference: string;
    reason: string;
  }) {
    await this.ensureUserAccounts(params.uid);
    return this.ledger.postTransfer({
      reference: `purchase_diamond:${params.uid}:${params.orderReference}`,
      sourceAccountId: this.sysAccountId('purchased_issuance', 'NIX_PURCHASED_DIAMOND'),
      destinationAccountId: this.userAccountId(params.uid, 'purchased'),
      asset: 'NIX_PURCHASED_DIAMOND',
      amount: params.amount,
      description: params.reason,
      actorUid: 'webhook',
      actorRole: 'webhook',
      metadata: { kind: 'purchased_virtual_diamond', cashConvertible: false },
    });
  }

  async spendPurchasedDiamonds(params: {
    uid: string;
    amount: number;
    reference: string;
    description: string;
  }) {
    await this.ensureUserAccounts(params.uid);
    const result = await this.ledger.postTransfer({
      reference: `spend_purchased:${params.uid}:${params.reference}`,
      sourceAccountId: this.userAccountId(params.uid, 'purchased'),
      destinationAccountId: this.sysAccountId('purchased_issuance', 'NIX_PURCHASED_DIAMOND'),
      asset: 'NIX_PURCHASED_DIAMOND',
      amount: params.amount,
      description: params.description,
      actorUid: params.uid,
      actorRole: 'user',
    });

    if (!result.duplicate) {
      const prev = this.vipTierState.get(params.uid) || {
        lifetimePurchasedSpent: 0,
        permanentTierId: 'none',
      };
      const nextSpent = prev.lifetimePurchasedSpent + params.amount;
      const evaluated = evaluateVipTier(nextSpent, DEFAULT_VIP_TIERS, prev.permanentTierId as any);
      this.vipTierState.set(params.uid, {
        lifetimePurchasedSpent: nextSpent,
        permanentTierId: evaluated.id,
      });
    }
    return result;
  }

  /**
   * Explicitly forbids unauthorized Diamond-to-cash conversion because
   * business rules are NOT finalized (see UNRESOLVED_BUSINESS_DECISIONS).
   */
  async attemptDiamondToCashConversion(params: { callerUid: string; amount: number }) {
    await this.ledger.recordAudit({
      action: 'diamond.cash_conversion.blocked',
      actorUid: params.callerUid,
      actorRole: 'user',
      targetUid: params.callerUid,
      outcome: 'denied',
      reason: 'Diamonds are not convertible to cash in NixTalk.',
      metadata: { requestedAmount: params.amount },
    });
    throw createFinancialError(
      403,
      'Diamond-to-cash conversion is disabled. Business valuation and conversion rules are unresolved and require owner approval.',
      'diamond_cash_conversion_disallowed'
    );
  }

  /**
   * Rejects any direct user attempt to mutate VIP or Holder tiers.
   */
  async attemptUserTierOverride(params: { callerUid: string; targetTier: string }) {
    await this.ledger.recordAudit({
      action: 'prestige.override.blocked',
      actorUid: params.callerUid,
      actorRole: 'user',
      targetUid: params.callerUid,
      outcome: 'denied',
      reason: `Unauthorized attempt to set tier to ${params.targetTier}`,
    });
    throw createFinancialError(
      403,
      'Forbidden: VIP and Holder tiers are computed strictly server-side from verified Purchased Diamond activity.',
      'tier_override_disallowed'
    );
  }

  async recordCreatorPendingEarning(params: {
    creatorUid: string;
    amountUsdCents: number;
    reference: string;
    description: string;
  }) {
    await this.ensureUserAccounts(params.creatorUid);
    return this.ledger.postTransfer({
      reference: `creator_pending:${params.creatorUid}:${params.reference}`,
      sourceAccountId: this.sysAccountId('creator_pool', 'USD_CENT'),
      destinationAccountId: this.userAccountId(params.creatorUid, 'creator_pending'),
      asset: 'USD_CENT',
      amount: params.amountUsdCents,
      description: params.description,
      actorUid: 'system',
      actorRole: 'system',
    });
  }

  async approveCreatorPendingEarning(params: {
    creatorUid: string;
    amountUsdCents: number;
    reference: string;
    adminUid: string;
  }) {
    await this.ensureUserAccounts(params.creatorUid);
    return this.ledger.postTransfer({
      reference: `creator_approve:${params.creatorUid}:${params.reference}`,
      sourceAccountId: this.userAccountId(params.creatorUid, 'creator_pending'),
      destinationAccountId: this.userAccountId(params.creatorUid, 'creator_approved'),
      asset: 'USD_CENT',
      amount: params.amountUsdCents,
      description: `Approved pending creator earning (${params.reference})`,
      actorUid: params.adminUid,
      actorRole: 'admin',
    });
  }

  async requestCreatorWithdrawal(params: {
    creatorUid: string;
    amountUsdCents: number;
    idempotencyKey: string;
    minThresholdUsdCents?: number; // caller must NOT lower below policy without admin approval
  }): Promise<{ withdrawal: WithdrawalRecord; duplicate: boolean }> {
    const existingId = this.withdrawalByIdem.get(`${params.creatorUid}:${params.idempotencyKey}`);
    if (existingId) {
      return { withdrawal: { ...this.withdrawals.get(existingId)! }, duplicate: true };
    }

    // Preserve existing minimum withdrawal threshold ($25 / 2500 cents) from economyConfig
    const minUsdCents = 2500;
    if (params.amountUsdCents < minUsdCents) {
      throw createFinancialError(
        400,
        `Minimum withdrawal threshold is $${(minUsdCents / 100).toFixed(2)} USD (existing policy preserved).`,
        'below_min_withdrawal'
      );
    }

    await this.ensureUserAccounts(params.creatorUid);
    const holdRes = await this.ledger.postTransfer({
      reference: `wd_hold:${params.creatorUid}:${params.idempotencyKey}`,
      sourceAccountId: this.userAccountId(params.creatorUid, 'creator_approved'),
      destinationAccountId: this.userAccountId(params.creatorUid, 'creator_hold'),
      asset: 'USD_CENT',
      amount: params.amountUsdCents,
      description: `Withdrawal reservation (${params.idempotencyKey})`,
      inflight: true,
      actorUid: params.creatorUid,
      actorRole: 'user',
    });

    const now = Date.now();
    const record: WithdrawalRecord = {
      id: `wd_${params.idempotencyKey}`,
      creatorUid: params.creatorUid,
      asset: 'USD_CENT',
      amount: params.amountUsdCents,
      status: 'held_pending_review',
      holdTransactionId: holdRes.transaction.id,
      idempotencyKey: params.idempotencyKey,
      createdAtMs: now,
      updatedAtMs: now,
    };
    this.withdrawals.set(record.id, record);
    this.withdrawalByIdem.set(`${params.creatorUid}:${params.idempotencyKey}`, record.id);
    return { withdrawal: { ...record }, duplicate: false };
  }

  async settleCreatorWithdrawal(params: {
    withdrawalId: string;
    adminUid: string;
    externalPayoutRef: string;
  }) {
    const rec = this.withdrawals.get(params.withdrawalId);
    if (!rec) throw createFinancialError(404, 'Withdrawal not found.', 'withdrawal_not_found');
    if (rec.status === 'approved_paid') {
      return { withdrawal: { ...rec }, duplicate: true };
    }
    if (rec.status !== 'held_pending_review') {
      throw createFinancialError(409, `Cannot settle withdrawal in status ${rec.status}.`, 'invalid_state');
    }

    // Commit hold moving funds approved -> hold
    await this.ledger.commitHold({
      transactionId: rec.holdTransactionId,
      reference: `wd_commit:${rec.id}`,
      actorUid: params.adminUid,
      actorRole: 'admin',
    });
    // Record final payout settlement hold -> settled
    const settleTx = await this.ledger.postTransfer({
      reference: `wd_settle:${rec.id}`,
      sourceAccountId: this.userAccountId(rec.creatorUid, 'creator_hold'),
      destinationAccountId: this.userAccountId(rec.creatorUid, 'creator_settled'),
      asset: 'USD_CENT',
      amount: rec.amount,
      description: `Settled payout ref ${params.externalPayoutRef}`,
      actorUid: params.adminUid,
      actorRole: 'admin',
      metadata: { externalPayoutRef: params.externalPayoutRef },
    });

    rec.status = 'approved_paid';
    rec.settlementTransactionId = settleTx.transaction.id;
    rec.updatedAtMs = Date.now();
    return { withdrawal: { ...rec }, duplicate: false };
  }
}
