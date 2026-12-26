import { describe, test, expect } from 'vitest';
import express from 'express';
import http from 'http';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  fetchReadOnlyCreatorStudioSummary,
  fetchReadOnlyEconomyLedger,
  fetchReadOnlyEconomySummary,
  sanitizeReadOnlyCreatorApplication,
  sanitizeReadOnlyWithdrawal,
  type ReadOnlyFirestoreReader,
} from '../economyReadOnlyFallback';
import {
  registerEconomyRoutes,
  validateAndParsePrestigePatch,
} from '../../../server/economyRoutes';

function docSnap(data: Record<string, any> | null) {
  return {
    exists: () => data !== null,
    data: () => (data ? { ...data } : undefined),
  };
}

function querySnap(items: Array<{ id: string; data: Record<string, any> }>) {
  return {
    docs: items.map(item => ({
      id: item.id,
      data: () => ({ ...item.data }),
    })),
  };
}

function makePermissionDeniedReader(): ReadOnlyFirestoreReader {
  const deny = async () => {
    const err: any = new Error('Missing or insufficient permissions.');
    err.code = 'permission-denied';
    throw err;
  };
  return {
    getUserDoc: deny,
    getPrivateFinancialDoc: deny,
    getConfigDoc: deny,
    getDailyActivityDoc: deny,
    getDailyClaimDoc: deny,
    getMonthlyClaimDoc: deny,
    getCampaignClaims: deny,
    getCreatorApplicationDoc: deny,
    getCreatorEarningsLedger: deny,
    getUserWithdrawals: deny,
    getPurchasedLedger: deny,
    getRewardLedger: deny,
    getGiftHistory: deny,
    getUserOrders: deny,
  };
}

describe('Phase 2 Read-Only Fallback & Owner Prestige Hardening', () => {
  test('1. Enforces permanent withdrawal lock even if Firestore economyConfigs/current enables withdrawals or payouts', async () => {
    const reader: ReadOnlyFirestoreReader = {
      ...makePermissionDeniedReader(),
      getUserDoc: async () =>
        docSnap({
          uid: 'alice_uid',
          creatorStatus: 'approved',
          streakDays: 3,
          followersCount: 120,
        }),
      getPrivateFinancialDoc: async () =>
        docSnap({
          purchasedDiamondsBalance: 5000,
          rewardDiamondsBalance: 25,
          creatorAvailableEarningsCents: 1500,
        }),
      getConfigDoc: async () =>
        docSnap({
          version: 7,
          features: {
            purchasesEnabled: true,
            rewardsEnabled: true,
            campaignsEnabled: true,
            giftsEnabled: true,
            creatorMonetizationEnabled: true,
            withdrawalsEnabled: true,
            vipPrestigeEnabled: true,
          },
          creatorPolicy: {
            enabled: true,
            minAgeYears: 18,
            minAccountAgeDays: 30,
            minGenuineFollowers: 50,
            requireVerifiedIdentity: true,
            requireGoodStanding: true,
            creatorSharePct: 50,
            platformSharePct: 50,
            diamondNetValueUsdCents: 0.5,
            pkrPerUsdRate: 280,
            minWithdrawalUsdCents: 2500,
            minWithdrawalPkr: 10000,
            settlementHoldDays: 14,
            refundDebtRecoveryMode: 'hold_and_review',
            payoutProvidersConfigured: true,
          },
        }),
    };

    const summary = await fetchReadOnlyEconomySummary('alice_uid', reader, Date.UTC(2026, 4, 15, 12));
    expect(summary.features.withdrawalsEnabled).toBe(false);
    expect(summary.creatorPolicy.payoutProvidersConfigured).toBe(false);
    expect(summary.isAdmin).toBe(false);
    expect(summary.readOnlyAvailability?.creatorEarningsAvailable).toBe(true);
    expect(summary.wallet.creatorEarnings.availableCents).toBe(1500);
  });

  test('2. Distinguishes unavailable data from $0 and reads owner-permitted rewards progress without fabricating claims', async () => {
    const todayMs = Date.UTC(2026, 4, 15, 12, 0, 0);
    const deniedReader = makePermissionDeniedReader();
    const unavailableSummary = await fetchReadOnlyEconomySummary('alice_uid', deniedReader, todayMs);

    expect(unavailableSummary.readOnlyAvailability?.userDocAvailable).toBe(false);
    expect(unavailableSummary.readOnlyAvailability?.creatorStatusAvailable).toBe(false);
    expect(unavailableSummary.readOnlyAvailability?.creatorEarningsAvailable).toBe(false);
    expect(unavailableSummary.readOnlyAvailability?.rewardsActivityAvailable).toBe(false);

    const activeReader: ReadOnlyFirestoreReader = {
      ...deniedReader,
      getUserDoc: async () =>
        docSnap({
          uid: 'alice_uid',
          creatorStatus: 'pending_review',
          consecutiveStreakDays: 4,
          lastQualifiedDayId: '2026-05-15',
          qualifyingDayHistory: ['2026-05-12', '2026-05-13', '2026-05-14', '2026-05-15'],
          followersCount: 64,
        }),
      getDailyActivityDoc: async (_uid, dayId) =>
        docSnap({ dayId, activeMillis: 35 * 60_000 }),
      getDailyClaimDoc: async () => docSnap(null),
      getMonthlyClaimDoc: async () => docSnap(null),
      getCampaignClaims: async () =>
        querySnap([{ id: 'followers_50', data: { campaignId: 'followers_50' } }]),
    };

    const summary = await fetchReadOnlyEconomySummary('alice_uid', activeReader, todayMs);
    expect(summary.readOnlyAvailability?.creatorStatusAvailable).toBe(true);
    expect(summary.readOnlyAvailability?.creatorEarningsAvailable).toBe(false);
    expect(summary.readOnlyAvailability?.rewardsActivityAvailable).toBe(true);
    expect(summary.rewards.dailyActiveMinutes).toBe(35);
    expect(summary.rewards.dailyClaimed).toBe(false);
    expect(summary.rewards.dailyEligible).toBe(true);
    expect(summary.rewards.consecutiveStreakDays).toBe(4);
    expect(summary.rewards.monthlyQualifyingDays).toBe(4);
    expect(summary.rewards.claimedCampaignIds).toEqual(['followers_50']);
    expect(summary.rewards.followersCount).toBe(64);
  });

  test('3. Redacts sensitive payoutDestination, payoutDestinationEncrypted, and legacy bank fields via strict allowlist', async () => {
    const legacyWithdrawal = {
      id: 'wd_legacy_1',
      creatorUid: 'alice_uid',
      creatorName: 'Alice',
      currency: 'PKR',
      amountUsdCents: 5000,
      amountLocal: 14000,
      payoutMethod: 'bank_transfer',
      payoutDestination: 'PK36MEZN0002810104421999',
      payoutDestinationEncrypted: 'enc_v1_secret_blob',
      payoutDestinationMasked: '****1999',
      hasEncryptedDestination: true,
      bankAccount: '02810104421999',
      accountNumber: '02810104421999',
      iban: 'PK36MEZN0002810104421999',
      routingNumber: '021000021',
      swiftCode: 'MEZNPKKA',
      payoutAccountSecret: 'secret_val',
      status: 'paid',
      payoutProviderConfigured: true,
      idempotencyKey: 'wd_idem_1',
      createdAt: 1700000000000,
    };

    const sanitized = sanitizeReadOnlyWithdrawal(legacyWithdrawal);
    expect(sanitized.id).toBe('wd_legacy_1');
    expect(sanitized.payoutDestinationMasked).toBe('****1999');
    expect(sanitized.payoutProviderConfigured).toBe(false);
    for (const forbidden of [
      'payoutDestination',
      'payoutDestinationEncrypted',
      'bankAccount',
      'accountNumber',
      'iban',
      'routingNumber',
      'swiftCode',
      'payoutAccountSecret',
    ]) {
      expect(forbidden in sanitized).toBe(false);
    }

    const sanitizedApp = sanitizeReadOnlyCreatorApplication('alice_uid', {
      uid: 'other_uid_ignored',
      displayName: 'Alice',
      declaredAge: 24,
      accountAgeDaysAtApply: 90,
      followersCountAtApply: 100,
      identityVerificationStatus: 'verified',
      payoutCountry: 'PK',
      payoutAccountSummary: 'Meezan ending 1999',
      termsAccepted: true,
      status: 'approved',
      payoutDestination: 'RAW_SECRET_IBAN',
      iban: 'PK36MEZN0002810104421999',
      createdAt: 1700000000000,
    });
    expect(sanitizedApp.uid).toBe('alice_uid');
    expect('payoutDestination' in sanitizedApp).toBe(false);
    expect('iban' in sanitizedApp).toBe(false);

    const mixedReader: ReadOnlyFirestoreReader = {
      ...makePermissionDeniedReader(),
      getCreatorApplicationDoc: async () =>
        docSnap({
          uid: 'alice_uid',
          displayName: 'Alice',
          declaredAge: 24,
          accountAgeDaysAtApply: 90,
          followersCountAtApply: 100,
          identityVerificationStatus: 'verified',
          payoutCountry: 'PK',
          payoutAccountSummary: 'Meezan ending 1999',
          termsAccepted: true,
          status: 'approved',
          iban: 'PK36MEZN0002810104421999',
          createdAt: 1700000000000,
        }),
      getCreatorEarningsLedger: async () =>
        querySnap([
          {
            id: 'earn_1',
            data: {
              creatorUid: 'alice_uid',
              giftName: 'Rose',
              purchasedDiamondsUsed: 25,
              rewardDiamondsUsed: 0,
              creatorShareCents: 6,
              status: 'available',
              createdAt: 1700000005000,
            },
          },
          {
            id: 'earn_other',
            data: {
              creatorUid: 'bob_uid',
              giftName: 'SecretOther',
              creatorShareCents: 9999,
              createdAt: 1700000009000,
            },
          },
        ]),
      getUserWithdrawals: async () =>
        querySnap([
          { id: 'wd_legacy_1', data: legacyWithdrawal },
          {
            id: 'wd_other_user',
            data: {
              ...legacyWithdrawal,
              id: 'wd_other_user',
              creatorUid: 'bob_uid',
            },
          },
        ]),
      getUserOrders: async () =>
        querySnap([
          { id: 'ord_alice', data: { uid: 'alice_uid', packageName: 'Starter', createdAt: 1 } },
          { id: 'ord_bob', data: { uid: 'bob_uid', packageName: 'BobOrder', createdAt: 2 } },
        ]),
    };

    const studio = await fetchReadOnlyCreatorStudioSummary('alice_uid', mixedReader);
    expect(studio.applicationAvailable).toBe(true);
    expect(studio.earningsHistory.map(e => e.id)).toEqual(['earn_1']);
    expect(studio.withdrawals.map(w => w.id)).toEqual(['wd_legacy_1']);
    expect('iban' in (studio.withdrawals[0] as any)).toBe(false);
    expect('payoutDestinationEncrypted' in (studio.withdrawals[0] as any)).toBe(false);

    const ledger = await fetchReadOnlyEconomyLedger('alice_uid', 40, mixedReader);
    expect(ledger.withdrawals.map(w => w.id)).toEqual(['wd_legacy_1']);
    expect(ledger.orders.map(o => o.id)).toEqual(['ord_alice']);
    expect('payoutDestination' in (ledger.withdrawals[0] as any)).toBe(false);
    expect('accountNumber' in (ledger.withdrawals[0] as any)).toBe(false);

    // Invalid or placeholder UID must return empty/unavailable cleanly
    const anonStudio = await fetchReadOnlyCreatorStudioSummary('user_current', mixedReader);
    expect(anonStudio.applicationAvailable).toBe(false);
    expect(anonStudio.withdrawals).toEqual([]);
  });

  test('4. Rejects invalid fields on PATCH /api/economy/prestige-settings, allows owner REST fallback on PERMISSION_DENIED, and keeps financial routes failing closed', async () => {
    expect(() => validateAndParsePrestigePatch(null)).toThrow();
    expect(() => validateAndParsePrestigePatch({})).toThrow();
    expect(() => validateAndParsePrestigePatch({ vipTier: 'diamond_elite' })).toThrow();
    expect(() => validateAndParsePrestigePatch({ holderLevel: 6 })).toThrow();
    expect(() =>
      validateAndParsePrestigePatch({ showHolderBadge: 'false' as any })
    ).toThrow();
    expect(() =>
      validateAndParsePrestigePatch({ purchasedDiamondsBalance: 999999 })
    ).toThrow();

    expect(
      validateAndParsePrestigePatch({
        showHolderBadge: false,
        showPrivateBalanceOnProfile: true,
      })
    ).toEqual({
      showHolderBadge: false,
      showPrivateBalanceOnProfile: true,
    });

    const userRestStore = new Map<string, Record<string, any>>([
      [
        'alice_uid',
        {
          uid: 'alice_uid',
          prestigeSettings: {
            showHolderBadge: true,
            showVipBadge: false,
            showCreatorBadge: true,
            showVerifiedBadge: true,
            showPrivateBalanceOnProfile: false,
          },
        },
      ],
    ]);
    const restWrites: Array<{ uid: string; token: string; prestigeSettings: Record<string, any> }> = [];

    const app = express();
    app.use(express.json());
    const deniedDb = {
      doc: () => ({
        get: async () => {
          const err: any = new Error('7 PERMISSION_DENIED: Missing or insufficient permissions.');
          err.code = 7;
          throw err;
        },
        update: async () => {
          const err: any = new Error('7 PERMISSION_DENIED: Missing or insufficient permissions.');
          err.code = 7;
          throw err;
        },
      }),
      collection: () => ({
        where: () => ({ orderBy: () => ({ limit: () => ({ get: async () => { const err: any = new Error('7 PERMISSION_DENIED'); err.code = 7; throw err; } }) }) }),
        get: async () => {
          const err: any = new Error('7 PERMISSION_DENIED');
          err.code = 7;
          throw err;
        },
      }),
      runTransaction: async () => {
        const err: any = new Error('7 PERMISSION_DENIED');
        err.code = 7;
        throw err;
      },
    };

    registerEconomyRoutes({
      app,
      getDb: () => deniedDb,
      getNow: () => 1_700_000_000_000,
      requireAuthUser: async (req, res) => {
        const auth = String(req.headers.authorization || '');
        if (auth === 'Bearer token_alice') {
          return {
            uid: 'alice_uid',
            token: 'token_alice',
            decoded: { uid: 'alice_uid', email_verified: true },
          };
        }
        res.status(401).json({ error: 'Unauthorized' });
        return null;
      },
      withLock: async (_k, fn) => fn(),
      enforceRateLimit: () => true,
      isAdminPermissionDenied: err =>
        err?.code === 7 || String(err?.message || '').includes('PERMISSION_DENIED'),
      fetchUserPrestigeDocRest: async (uid, _token) => userRestStore.get(uid) || null,
      patchUserPrestigeSettingsRest: async (uid, token, prestigeSettings) => {
        restWrites.push({ uid, token, prestigeSettings });
        const existing = userRestStore.get(uid) || {};
        userRestStore.set(uid, { ...existing, prestigeSettings });
      },
    });

    const srv = await new Promise<http.Server>(resolveSrv => {
      const s = app.listen(0, '127.0.0.1', () => resolveSrv(s));
    });
    const baseUrl = `http://127.0.0.1:${(srv.address() as any).port}`;

    try {
      // Unauthenticated request rejected
      const unauth = await fetch(`${baseUrl}/api/economy/prestige-settings`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ showHolderBadge: false }),
      });
      expect(unauth.status).toBe(401);

      // Unexpected field or financial field rejected with 400
      const badField = await fetch(`${baseUrl}/api/economy/prestige-settings`, {
        method: 'PATCH',
        headers: {
          Authorization: 'Bearer token_alice',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          showHolderBadge: false,
          vipTier: 'diamond_elite',
          uid: 'bob_uid',
        }),
      });
      expect(badField.status).toBe(400);
      expect((await badField.json()).code).toBe('invalid_prestige_settings');
      expect(restWrites.length).toBe(0);

      // Valid owner toggle succeeds via owner REST fallback on Admin PERMISSION_DENIED
      // and preserves existing showVipBadge: false setting
      const okRes = await fetch(`${baseUrl}/api/economy/prestige-settings`, {
        method: 'PATCH',
        headers: {
          Authorization: 'Bearer token_alice',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ showHolderBadge: false }),
      });
      expect(okRes.status).toBe(200);
      const okJson: any = await okRes.json();
      expect(okJson.success).toBe(true);
      expect(okJson.prestigeSettings).toEqual({
        showHolderBadge: false,
        showVipBadge: false,
        showCreatorBadge: true,
        showVerifiedBadge: true,
        showPrivateBalanceOnProfile: false,
      });
      expect(restWrites).toEqual([
        {
          uid: 'alice_uid',
          token: 'token_alice',
          prestigeSettings: okJson.prestigeSettings,
        },
      ]);

      // Financial routes STILL return 503 when Admin SDK denies access (no client REST write fallback)
      const rewardClaim = await fetch(`${baseUrl}/api/rewards/claim-weekly`, {
        method: 'POST',
        headers: {
          Authorization: 'Bearer token_alice',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({}),
      });
      expect(rewardClaim.status).toBe(503);

      const giftSend = await fetch(`${baseUrl}/api/economy/gifts/send`, {
        method: 'POST',
        headers: {
          Authorization: 'Bearer token_alice',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          recipientUid: 'bob_uid',
          giftId: 'gift_heart',
          quantity: 1,
          contextType: 'user_profile',
          fundingSource: 'purchased_first',
          idempotencyKey: 'g_1',
        }),
      });
      expect(giftSend.status).toBe(503);

      // Withdrawals remain permanently locked (403)
      const withdrawReq = await fetch(`${baseUrl}/api/economy/creator/withdrawals`, {
        method: 'POST',
        headers: {
          Authorization: 'Bearer token_alice',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          currency: 'USD',
          amountUsdCents: 2500,
          payoutMethod: 'bank_transfer',
          payoutDestination: '1234',
        }),
      });
      expect(withdrawReq.status).toBe(403);
    } finally {
      await new Promise<void>(resolveClose => srv.close(() => resolveClose()));
    }
  });

  test('5. EconomyHubModal allows prestige badge toggles in read-only mode and hydrates readOnlyCreatorStudio', () => {
    const source = readFileSync(
      resolve(process.cwd(), 'src/components/economy/EconomyHubModal.tsx'),
      'utf8'
    );
    expect(source).toContain('fetchReadOnlyCreatorStudioSummary');
    expect(source).toContain('readOnlyStudio={readOnlyCreatorStudio}');
    // handleTogglePrestige no longer calls blockIfReadOnly()
    const handleToggleSection = source.slice(
      source.indexOf('const handleTogglePrestige'),
      source.indexOf('const handleCreatorApply')
    );
    expect(handleToggleSection).not.toContain('blockIfReadOnly');
  });
});
