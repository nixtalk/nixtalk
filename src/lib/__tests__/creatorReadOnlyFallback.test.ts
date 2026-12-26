import React from 'react';
import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { CreatorReadOnlyFallback } from '../../components/economy/CreatorReadOnlyFallback';

describe('CreatorReadOnlyFallback (Diamond Economy Creator tab read-only mode)', () => {
  it('explains Starter Tier read-only limitation and does not render a loading spinner or write forms', () => {
    const html = renderToStaticMarkup(
      React.createElement(CreatorReadOnlyFallback, {
        creatorStatus: 'approved',
        creatorEarnings: {
          pendingCents: 1250,
          availableCents: 4500,
          reservedWithdrawalCents: 500,
          paidCents: 2000,
          reversedCents: 0,
          recoveryDebtCents: 0,
        },
      })
    );

    expect(html).toContain('Creator Studio — Read-Only Mode');
    expect(html).toContain('Firestore Starter Tier permissions');
    expect(html).toContain('$12.50');
    expect(html).toContain('$45.00');
    expect(html).toContain('$5.00');
    expect(html).toContain('$20.00');
    expect(html).toContain('approved');
    expect(html).not.toContain('animate-spin');
    expect(html).not.toContain('<form');
    expect(html).not.toContain('Submit Withdrawal');
    expect(html).not.toContain('Submit Creator Application');
    expect(html).not.toContain('Reversed:');
    expect(html).not.toContain('Recovery Debt:');
  });

  it('displays formatted non-approved statuses accurately', () => {
    const html = renderToStaticMarkup(
      React.createElement(CreatorReadOnlyFallback, {
        creatorStatus: 'pending_review',
        creatorEarnings: {
          pendingCents: 0,
          availableCents: 0,
          reservedWithdrawalCents: 0,
          paidCents: 0,
        },
      })
    );

    expect(html).toContain('pending review');
    expect(html).toContain('$0.00');
  });

  it('renders Unavailable instead of fabricating earnings or statuses when data is missing', () => {
    const html = renderToStaticMarkup(
      React.createElement(CreatorReadOnlyFallback, {
        creatorStatus: null,
        creatorEarnings: null,
      })
    );

    const unavailableMatches = html.match(/Unavailable/g) || [];
    expect(unavailableMatches.length).toBe(5);
    expect(html).not.toContain('$0.00');
    expect(html).not.toContain('approved');
    expect(html).not.toContain('pending review');
  });

  it('surfaces real reversed and recovery debt amounts only when positive', () => {
    const html = renderToStaticMarkup(
      React.createElement(CreatorReadOnlyFallback, {
        creatorStatus: 'approved',
        creatorEarnings: {
          pendingCents: 0,
          availableCents: 0,
          reservedWithdrawalCents: 0,
          paidCents: 0,
          reversedCents: 350,
          recoveryDebtCents: 125,
        },
      })
    );

    expect(html).toContain('Reversed: $3.50');
    expect(html).toContain('Recovery Debt: $1.25');
  });

  it('renders Unavailable when readOnlyAvailability indicates missing financial or user data even if numeric zeros exist', () => {
    const html = renderToStaticMarkup(
      React.createElement(CreatorReadOnlyFallback, {
        creatorStatus: 'none',
        creatorEarnings: {
          pendingCents: 0,
          availableCents: 0,
          reservedWithdrawalCents: 0,
          paidCents: 0,
        },
        readOnlyAvailability: {
          userDocAvailable: false,
          privateFinancialAvailable: false,
          configAvailable: true,
          walletBalancesAvailable: false,
          prestigeTierAvailable: false,
          creatorStatusAvailable: false,
          creatorEarningsAvailable: false,
          streakProgressAvailable: false,
          dailyActivityAvailable: false,
          dailyClaimAvailable: false,
          monthlyClaimAvailable: false,
          campaignClaimsAvailable: false,
          rewardsActivityAvailable: false,
          followersCountAvailable: false,
        },
      })
    );

    const unavailableMatches = html.match(/Unavailable/g) || [];
    expect(unavailableMatches.length).toBe(5);
    expect(html).not.toContain('$0.00');
  });

  it('renders owner-permitted read-only application, masked withdrawals, and earnings statement without write forms', () => {
    const html = renderToStaticMarkup(
      React.createElement(CreatorReadOnlyFallback, {
        creatorStatus: 'approved',
        creatorEarnings: {
          pendingCents: 250,
          availableCents: 1000,
          reservedWithdrawalCents: 0,
          paidCents: 0,
        },
        readOnlyStudio: {
          applicationAvailable: true,
          application: {
            uid: 'alice_uid',
            displayName: 'Alice',
            declaredAge: 24,
            accountAgeDaysAtApply: 90,
            followersCountAtApply: 120,
            identityVerificationStatus: 'verified',
            payoutCountry: 'PK',
            payoutAccountSummary: 'Meezan Bank ending 4421',
            termsAccepted: true,
            status: 'approved',
            createdAt: 1700000000000,
          },
          earningsHistoryAvailable: true,
          earningsHistory: [
            {
              id: 'earn_1',
              creatorUid: 'alice_uid',
              senderUid: 'bob_uid',
              giftTransactionId: 'gift_1',
              giftId: 'gift_crown',
              giftName: 'Crown',
              giftDiamondCost: 100,
              purchasedDiamondsUsed: 100,
              rewardDiamondsUsed: 0,
              legacyDiamondsUsed: 0,
              diamondNetValueUsdCentsSnapshot: 0.5,
              grossEligibleRevenueCents: 50,
              creatorSharePctSnapshot: 50,
              platformSharePctSnapshot: 50,
              creatorShareCents: 25,
              platformShareCents: 25,
              status: 'available',
              configVersion: 1,
              createdAt: 1700000000000,
            },
          ],
          withdrawalsAvailable: true,
          withdrawals: [
            {
              id: 'wd_1',
              creatorUid: 'alice_uid',
              creatorName: 'Alice',
              currency: 'PKR',
              amountUsdCents: 5000,
              amountLocal: 14000,
              payoutMethod: 'bank_transfer',
              payoutDestinationMasked: '****4421',
              status: 'paid',
              payoutProviderConfigured: false,
              createdAt: 1700000000000,
            },
          ],
        },
      })
    );

    expect(html).toContain('Creator Application (Read-Only)');
    expect(html).toContain('Meezan Bank ending 4421');
    expect(html).toContain('Withdrawals (Read-Only)');
    expect(html).toContain('PKR 14000');
    expect(html).toContain('****4421');
    expect(html).toContain('Creator Earnings Statement (1)');
    expect(html).toContain('Crown');
    expect(html).toContain('+$0.25');
    expect(html).not.toContain('<form');
    expect(html).not.toContain('Submit Withdrawal');
    expect(html).not.toContain('Submit Creator Application');
    expect(html).not.toContain('animate-spin');
  });

  it('is wired into EconomyHubModal only for isReadOnlyFallback && !creatorStudio while preserving normal loading and creatorStudio UI', () => {
    const source = readFileSync(
      resolve(process.cwd(), 'src/components/economy/EconomyHubModal.tsx'),
      'utf8'
    );

    expect(source).toContain("import { CreatorReadOnlyFallback } from './CreatorReadOnlyFallback';");
    expect(source).toContain(') : isReadOnlyFallback ? (');
    expect(source).toContain('<CreatorReadOnlyFallback');
    expect(source).toContain('creatorStatus={summary.wallet.creatorStatus}');
    expect(source).toContain('creatorEarnings={summary.wallet.creatorEarnings}');
    // Preserves normal spinner when not in read-only fallback mode
    expect(source).toContain('<Loader2 className="w-5 h-5 animate-spin text-[#7655F6]" />');
  });
});
