import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  DEFAULT_CREATOR_POLICY,
  DEFAULT_GIFT_CATALOG,
  UNRESOLVED_BUSINESS_DECISIONS,
} from '../economyConfig';
import {
  computeCreatorGiftRevenueSplit,
  computeLifetimeDiamondMetrics,
  computeValuationBreakdown,
  PROPOSED_DIAMOND_VALUATION_CONFIG,
  PROPOSED_REFERENCE_EXAMPLES,
} from '../diamondValuation';
import {
  evaluateProposedVipPrestige,
  filterGiftCatalogItems,
  getProposedVipTheme,
  PROPOSED_PREMIUM_GIFT_SEEDS,
  PROPOSED_VIP_PRESTIGE_TIERS,
} from '../diamondPrestigeConfig';
import {
  buildDiamondLeaderboard,
  type LeaderboardGiftActivity,
  type LeaderboardMemberProfile,
} from '../diamondLeaderboard';
import { VipPrestigeBadge, VipPrestigeFrame } from '../../components/economy/VipPrestigeBadge';
import { DiamondLeaderboardsPanel } from '../../components/economy/DiamondLeaderboardsPanel';

describe('NixTalk Diamond Value & VIP Prestige System', () => {
  describe('Existing live policy preservation', () => {
    it('does not alter UNRESOLVED_BUSINESS_DECISIONS length or live DEFAULT_CREATOR_POLICY valuation', () => {
      expect(UNRESOLVED_BUSINESS_DECISIONS).toHaveLength(10);
      expect(DEFAULT_CREATOR_POLICY.diamondNetValueUsdCents).toBe(0.5);
      expect(DEFAULT_CREATOR_POLICY.creatorSharePct).toBe(50);
      expect(DEFAULT_CREATOR_POLICY.platformSharePct).toBe(50);
      expect(PROPOSED_DIAMOND_VALUATION_CONFIG.approved).toBe(false);
      expect(PROPOSED_DIAMOND_VALUATION_CONFIG.active).toBe(false);
      expect(PROPOSED_DIAMOND_VALUATION_CONFIG.referenceValueUsdCentsPerDiamond).toBe(1);
    });
  });

  describe('Diamond Valuation Model (1 Purchased Diamond = $0.01 USD proposed reference)', () => {
    it('computes exact proposed reference examples for 100 / 500 / 1,000 / 5,000 / 10,000', () => {
      expect(
        PROPOSED_REFERENCE_EXAMPLES.map(ex => ({
          diamonds: ex.diamonds,
          ref: ex.referenceUsdDisplay,
        }))
      ).toEqual([
        { diamonds: 100, ref: '$1.00' },
        { diamonds: 500, ref: '$5.00' },
        { diamonds: 1_000, ref: '$10.00' },
        { diamonds: 5_000, ref: '$50.00' },
        { diamonds: 10_000, ref: '$100.00' },
      ]);
    });

    it('separates internal reference value, package selling price, fees, taxes, creator share, and platform revenue', () => {
      const breakdown = computeValuationBreakdown({
        purchasedDiamonds: 1_000,
        packagePriceUsdCents: 1_200, // $12.00 customer price
        providerFeeUsdCents: 65, // $0.65 Stripe/provider fee
        taxUsdCents: 120, // $1.20 tax
        currency: 'usd',
        region: 'US',
      });

      expect(breakdown.internalReferenceValueUsdCents).toBe(1_000); // $10.00
      expect(breakdown.customerPackagePriceUsdCents).toBe(1_200); // $12.00
      expect(breakdown.providerFeeUsdCents).toBe(65);
      expect(breakdown.taxUsdCents).toBe(120);
      expect(breakdown.netReceiptsAfterFeesAndTaxUsdCents).toBe(1_015);
      expect(breakdown.receiptVsReferenceDeltaUsdCents).toBe(15);
      expect(breakdown.creatorEligibleRevenueUsdCents).toBe(500); // $5.00
      expect(breakdown.platformRevenueOnReferenceUsdCents).toBe(500); // $5.00
      expect(breakdown.platformNetMarginAfterFeesAndTaxUsdCents).toBe(515);
      expect(breakdown.isApprovedPolicy).toBe(false);
      expect(breakdown.isActivePolicy).toBe(false);
    });

    it('rejects invalid revenue share splits that do not sum to 100', () => {
      expect(() =>
        computeValuationBreakdown({
          purchasedDiamonds: 100,
          packagePriceUsdCents: 100,
          config: {
            ...PROPOSED_DIAMOND_VALUATION_CONFIG,
            creatorSharePct: 60,
            platformSharePct: 50,
          },
        })
      ).toThrow(/must equal 100/);
    });
  });

  describe('Creator 50/50 Revenue-Share & Reward Restriction', () => {
    it('splits 1,000 Purchased Diamonds at $0.01 ref into $5 Creator / $5 Platform', () => {
      const split = computeCreatorGiftRevenueSplit({
        purchasedDiamondsUsed: 1_000,
        rewardDiamondsUsed: 0,
        recipientApprovedCreator: true,
      });

      expect(split.creatorEligible).toBe(true);
      expect(split.grossReferenceUsdCents).toBe(1_000);
      expect(split.creatorShareUsdCents).toBe(500);
      expect(split.platformShareUsdCents).toBe(500);
      expect(split.rewardCashLiabilityUsdCents).toBe(0);
      expect(split.legacyCashLiabilityUsdCents).toBe(0);
      expect(split.vipEligibleDiamondsAdded).toBe(1_000);
    });

    it('generates $0 cash liability for Reward-only or Legacy-only gifts', () => {
      const split = computeCreatorGiftRevenueSplit({
        purchasedDiamondsUsed: 0,
        rewardDiamondsUsed: 5_000,
        legacyDiamondsUsed: 2_000,
        recipientApprovedCreator: true,
      });

      expect(split.creatorEligible).toBe(false);
      expect(split.creatorShareUsdCents).toBe(0);
      expect(split.platformShareUsdCents).toBe(0);
      expect(split.rewardCashLiabilityUsdCents).toBe(0);
      expect(split.legacyCashLiabilityUsdCents).toBe(0);
      expect(split.vipEligibleDiamondsAdded).toBe(0);
    });

    it('counts only Purchased portion in mixed-funding gifts and skips unapproved creators', () => {
      const mixed = computeCreatorGiftRevenueSplit({
        purchasedDiamondsUsed: 400,
        rewardDiamondsUsed: 600,
        recipientApprovedCreator: true,
      });
      expect(mixed.grossReferenceUsdCents).toBe(400);
      expect(mixed.creatorShareUsdCents).toBe(200);
      expect(mixed.platformShareUsdCents).toBe(200);
      expect(mixed.vipEligibleDiamondsAdded).toBe(400);

      const nonCreator = computeCreatorGiftRevenueSplit({
        purchasedDiamondsUsed: 1_000,
        recipientApprovedCreator: false,
      });
      expect(nonCreator.creatorEligible).toBe(false);
      expect(nonCreator.creatorShareUsdCents).toBe(0);
      expect(nonCreator.vipEligibleDiamondsAdded).toBe(1_000);
    });
  });

  describe('Diamond Type Separation, Lifetime Metrics, Dedupe & Reversals', () => {
    it('tracks acquired/spent separately, ignores failed/pending/cancelled, dedupes ids/keys, and adjusts reversals', () => {
      const metrics = computeLifetimeDiamondMetrics(
        [
          { id: 'p1', idempotencyKey: 'k1', kind: 'purchase_credit', amount: 2_000, status: 'completed' },
          // Duplicate by id
          { id: 'p1', idempotencyKey: 'k1-dup', kind: 'purchase_credit', amount: 2_000, status: 'completed' },
          // Duplicate by idempotencyKey
          { id: 'p1-dup', idempotencyKey: 'k1', kind: 'purchase_credit', amount: 2_000, status: 'completed' },
          // Non-completed ignored
          { id: 'p-pending', kind: 'purchase_credit', amount: 5_000, status: 'pending' },
          { id: 'p-failed', kind: 'purchase_credit', amount: 5_000, status: 'failed' },
          { id: 'p-cancel', kind: 'gift_spend', amount: -500, status: 'cancelled' },
          // Completed spend
          { id: 'p2', idempotencyKey: 'g1', kind: 'gift_spend', amount: -1_200, status: 'completed' },
          // Reversal of 200 spent diamonds
          {
            id: 'p3',
            idempotencyKey: 'rev1',
            kind: 'reversal_debit',
            amount: -200,
            status: 'completed',
            reversesEligibleSpend: true,
          },
        ],
        [
          { id: 'r1', idempotencyKey: 'rk1', kind: 'daily_activity', amount: 150, status: 'completed' },
          { id: 'r1-dup', idempotencyKey: 'rk1', kind: 'daily_activity', amount: 150, status: 'completed' },
          { id: 'r-fail', kind: 'streak_bonus', amount: 300, status: 'failed' },
          { id: 'r2', idempotencyKey: 'rg1', kind: 'gift_spend', amount: -50, status: 'completed' },
        ]
      );

      expect(metrics.lifetimePurchasedAcquired).toBe(2_000);
      expect(metrics.lifetimePurchasedSpent).toBe(1_200);
      expect(metrics.lifetimePurchasedRefundedOrReversed).toBe(200);
      expect(metrics.lifetimePurchasedEligibleVipSpent).toBe(1_000);
      expect(metrics.currentPurchasedBalance).toBe(600);
      expect(metrics.duplicatePurchasedSkipped).toBe(2);
      expect(metrics.nonCompletedPurchasedIgnored).toBe(3);

      expect(metrics.lifetimeRewardAcquired).toBe(150);
      expect(metrics.lifetimeRewardSpent).toBe(50);
      expect(metrics.currentRewardBalance).toBe(100);
      expect(metrics.duplicateRewardSkipped).toBe(1);
      expect(metrics.nonCompletedRewardIgnored).toBe(1);
    });
  });

  describe('Proposed 6-Tier VIP Prestige Thresholds & Permanence', () => {
    it('defines all 6 proposed unapproved tiers cleanly', () => {
      expect(PROPOSED_VIP_PRESTIGE_TIERS.map(t => t.id)).toEqual([
        'starter',
        'diamond',
        'platinum',
        'royal',
        'elite',
        'legend',
      ]);
      expect(PROPOSED_VIP_PRESTIGE_TIERS.every(t => t.approved === false)).toBe(true);
    });

    it('transitions accurately at every boundary', () => {
      const cases: Array<[number, string, string | null]> = [
        [0, 'starter', 'diamond'],
        [999, 'starter', 'diamond'],
        [1_000, 'diamond', 'platinum'],
        [4_999, 'diamond', 'platinum'],
        [5_000, 'platinum', 'royal'],
        [14_999, 'platinum', 'royal'],
        [15_000, 'royal', 'elite'],
        [49_999, 'royal', 'elite'],
        [50_000, 'elite', 'legend'],
        [99_999, 'elite', 'legend'],
        [100_000, 'legend', null],
        [250_000, 'legend', null],
      ];

      for (const [spent, expectedId, expectedNext] of cases) {
        const res = evaluateProposedVipPrestige(spent);
        expect(res.currentTier.id).toBe(expectedId);
        expect(res.nextTier?.id ?? null).toBe(expectedNext);
      }
    });

    it('retains permanent tier by default but allows downgrade on explicit verified reversal', () => {
      const kept = evaluateProposedVipPrestige(800, PROPOSED_VIP_PRESTIGE_TIERS, 'royal');
      expect(kept.currentTier.id).toBe('royal');
      expect(kept.retainedPermanentTier).toBe(true);

      const reversed = evaluateProposedVipPrestige(800, PROPOSED_VIP_PRESTIGE_TIERS, 'royal', {
        allowReversalDowngrade: true,
      });
      expect(reversed.currentTier.id).toBe('starter');
      expect(reversed.retainedPermanentTier).toBe(false);
    });

    it('exposes reusable theme tokens including animated shimmer only for Legend', () => {
      expect(getProposedVipTheme('legend').animatedShimmer).toBe(true);
      expect(getProposedVipTheme('diamond').animatedShimmer).toBe(false);
      expect(getProposedVipTheme('royal').identityLabel).toBe('Royal Gold');
    });
  });

  describe('Gift Catalog Filtering & Premium Seed Proposals', () => {
    it('keeps proposed premium gift seeds separate from live DEFAULT_GIFT_CATALOG', () => {
      expect(PROPOSED_PREMIUM_GIFT_SEEDS.map(g => g.name)).toEqual([
        'Diamond Crown',
        'Royal Lion',
        'Luxury Car',
        'Private Jet',
        'Galaxy',
        'Royal Castle',
      ]);
      expect(PROPOSED_PREMIUM_GIFT_SEEDS.every(g => g.isProposalOnly && !g.approved)).toBe(true);
      const liveIds = new Set(DEFAULT_GIFT_CATALOG.map(g => g.id));
      for (const seed of PROPOSED_PREMIUM_GIFT_SEEDS) {
        expect(liveIds.has(seed.id)).toBe(false);
      }
    });

    it('filters active gifts by category, room context, and reward eligibility', () => {
      expect(filterGiftCatalogItems(DEFAULT_GIFT_CATALOG, { category: 'social' }).length).toBeGreaterThan(0);
      expect(
        filterGiftCatalogItems(DEFAULT_GIFT_CATALOG, { category: 'vip' }).every(g => g.category === 'vip')
      ).toBe(true);
      expect(
        filterGiftCatalogItems(DEFAULT_GIFT_CATALOG, { contextType: 'private_chat' }).every(
          g => !g.isRoomOnly
        )
      ).toBe(true);
      expect(
        filterGiftCatalogItems(DEFAULT_GIFT_CATALOG, { contextType: 'voice_room' }).some(
          g => g.isRoomOnly
        )
      ).toBe(true);
      expect(
        filterGiftCatalogItems(DEFAULT_GIFT_CATALOG, { fundingFilter: 'reward_eligible' }).every(
          g => !g.isVipOnly
        )
      ).toBe(true);
    });
  });

  describe('Diamond Leaderboards (Privacy, Anti-Farming, Dedupe, Blocking)', () => {
    const nowMs = Date.UTC(2026, 11, 20, 12, 0, 0);
    const members: LeaderboardMemberProfile[] = [
      {
        uid: 'u_alice',
        displayName: 'Alice',
        leaderboardOptIn: true,
        showPublicScore: true,
        purchasedDiamondsBalance: 12_000,
        lifetimeEligiblePurchasedSpent: 55_000,
        email: 'alice@secret.example',
        payoutDestination: 'PK-SECRET-123',
        creatorAvailableCents: 99_900,
        orderIds: ['ord_secret_1'],
      },
      {
        uid: 'u_bob',
        displayName: 'Bob',
        leaderboardOptIn: true,
        showPublicScore: false,
        purchasedDiamondsBalance: 20_000,
        lifetimeEligiblePurchasedSpent: 16_000,
      },
      {
        uid: 'u_hidden',
        displayName: 'Private Member',
        leaderboardOptIn: false,
        showPublicScore: false,
        purchasedDiamondsBalance: 999_000,
        lifetimeEligiblePurchasedSpent: 999_000,
      },
      {
        uid: 'u_blocked',
        displayName: 'Blocked Member',
        leaderboardOptIn: true,
        showPublicScore: true,
        purchasedDiamondsBalance: 500_000,
        lifetimeEligiblePurchasedSpent: 500_000,
      },
    ];

    const gifts: LeaderboardGiftActivity[] = [
      {
        txId: 'g1',
        idempotencyKey: 'gk1',
        senderUid: 'u_alice',
        recipientUid: 'u_bob',
        purchasedDiamondsUsed: 3_000,
        status: 'completed',
        createdAtMs: nowMs - 2 * 24 * 60 * 60 * 1000, // within weekly
      },
      // Duplicate tx
      {
        txId: 'g1',
        idempotencyKey: 'gk1',
        senderUid: 'u_alice',
        recipientUid: 'u_bob',
        purchasedDiamondsUsed: 3_000,
        status: 'completed',
        createdAtMs: nowMs - 2 * 24 * 60 * 60 * 1000,
      },
      // Self-gift (anti-farming)
      {
        txId: 'g-self',
        senderUid: 'u_bob',
        recipientUid: 'u_bob',
        purchasedDiamondsUsed: 50_000,
        status: 'completed',
        createdAtMs: nowMs - 1 * 24 * 60 * 60 * 1000,
      },
      // Failed gift
      {
        txId: 'g-fail',
        senderUid: 'u_bob',
        recipientUid: 'u_alice',
        purchasedDiamondsUsed: 10_000,
        status: 'failed',
        createdAtMs: nowMs - 1 * 24 * 60 * 60 * 1000,
      },
      // Reward-only gift (0 purchased)
      {
        txId: 'g-reward',
        senderUid: 'u_bob',
        recipientUid: 'u_alice',
        purchasedDiamondsUsed: 0,
        rewardDiamondsUsed: 5_000,
        status: 'completed',
        createdAtMs: nowMs - 1 * 24 * 60 * 60 * 1000,
      },
    ];

    it('builds richest_members with privacy masking, blocked exclusion, and zero financial leakage', () => {
      const result = buildDiamondLeaderboard({
        type: 'richest_members',
        window: 'all_time',
        members,
        blockedUids: ['u_blocked'],
        nowMs,
      });

      expect(result.entries.map(e => e.uid)).toEqual(['u_bob', 'u_alice']);
      expect(result.excludedBlockedCount).toBe(1);
      expect(result.excludedPrivacyCount).toBe(1);
      expect(result.entries[0].scoreHidden).toBe(true);
      expect(result.entries[0].publicScore).toBeNull();
      expect(result.entries[1].publicScore).toBe(12_000);
      expect(result.entries[1].prestigeTierId).toBe('elite');
      // Ensure private financial fields NEVER leak
      const serialized = JSON.stringify(result.entries);
      expect(serialized).not.toContain('alice@secret.example');
      expect(serialized).not.toContain('PK-SECRET-123');
      expect(serialized).not.toContain('ord_secret_1');
      expect(serialized).not.toContain('99900');
    });

    it('builds top_supporters and top_gift_senders with dedupe and anti-farming rules', () => {
      const supporters = buildDiamondLeaderboard({
        type: 'top_supporters',
        window: 'all_time',
        members,
        blockedUids: ['u_blocked'],
        nowMs,
      });
      expect(supporters.entries.map(e => e.uid)).toEqual(['u_alice', 'u_bob']);

      const senders = buildDiamondLeaderboard({
        type: 'top_gift_senders',
        window: 'weekly',
        members,
        giftActivities: gifts,
        blockedUids: ['u_blocked'],
        nowMs,
      });
      expect(senders.entries.map(e => e.uid)).toEqual(['u_alice']);
      expect(senders.entries[0].publicScore).toBe(3_000);
      expect(senders.duplicateGiftsSkipped).toBe(1);
      expect(senders.selfGiftsSkipped).toBe(1);
      expect(senders.nonCompletedGiftsSkipped).toBe(1);
    });
  });

  describe('Firestore Authorization Rules Alignment (Static Check)', () => {
    const rules = fs.readFileSync(path.resolve(process.cwd(), 'firestore.rules'), 'utf8');

    it('keeps private financial ledgers owner-read / server-write-only', () => {
      for (const coll of ['purchasedDiamondLedger', 'rewardDiamondLedger', 'creatorEarningsLedger', 'giftHistory']) {
        const idx = rules.indexOf(`match /${coll}/`);
        expect(idx).toBeGreaterThan(-1);
        const block = rules.slice(idx, idx + 220);
        expect(block).toContain('allow create, update, delete: if false;');
      }
    });

    it('keeps economyConfigs read-only for signed-in users and blocks client writes to secrets/idempotency', () => {
      const econIdx = rules.indexOf('match /economyConfigs/');
      expect(econIdx).toBeGreaterThan(-1);
      const econBlock = rules.slice(econIdx, econIdx + 200);
      expect(econBlock).toContain('allow get: if isSignedIn()');
      expect(econBlock).toContain('allow create, update, delete: if false;');

      expect(rules).toMatch(/match \/giftIdempotency\/\{idemId\}\s*\{\s*allow read, write: if false;/);
      expect(rules).toMatch(/match \/creatorPayoutSecrets\/\{uid\}\s*\{\s*allow read, write: if false;/);
    });
  });

  describe('UI Component Smoke Renders (Honest Empty States)', () => {
    it('renders VipPrestigeBadge and VipPrestigeFrame cleanly for Legend', () => {
      const html = renderToStaticMarkup(
        React.createElement(VipPrestigeFrame, {
          tierId: 'legend',
          children: React.createElement(VipPrestigeBadge, {
            tierId: 'legend',
            showIdentityLabel: true,
          }),
        })
      );
      expect(html).toContain('Legend');
      expect(html).toContain('Luxury Animated');
      expect(html).toContain('motion-safe:animate-pulse');
    });

    it('renders DiamondLeaderboardsPanel with honest pending state and zero fabricated rankings', () => {
      const html = renderToStaticMarkup(
        React.createElement(DiamondLeaderboardsPanel, {
          isFeatureActive: false,
          isReadOnlyFallback: true,
        })
      );
      expect(html).toContain('Richest Members');
      expect(html).toContain('Top Supporters');
      expect(html).toContain('Top Gift Senders');
      expect(html).toContain('No Live Rankings Available Yet');
      expect(html).toContain('Starter Tier');
    });
  });
});
