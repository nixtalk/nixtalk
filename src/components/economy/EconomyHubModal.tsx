import React, { useEffect, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Coins,
  Crown,
  Flame,
  Gem,
  History,
  Loader2,
  Shield,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Trophy,
  AlertCircle,
} from 'lucide-react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { SmartSelect } from '../common/SmartSelect';
import { CreatorReadOnlyFallback } from './CreatorReadOnlyFallback';
import { DiamondLeaderboardsPanel } from './DiamondLeaderboardsPanel';
import { VipPrestigeBadge } from './VipPrestigeBadge';
import {
  evaluateProposedVipPrestige,
  PROPOSED_VIP_PRESTIGE_TIERS,
} from '../../lib/diamondPrestigeConfig';
import {
  applyForCreatorMonetization,
  cancelCreatorWithdrawal,
  claimGrowthCampaign,
  claimMonthlyReward,
  claimWeeklyReward,
  createPackageCheckout,
  createSandboxCheckoutOrder,
  fetchCreatorStudioSummary,
  fetchEconomyLedger,
  fetchEconomySummary,
  fetchPaymentAdapters,
  fetchSandboxOrders,
  generateClientIdempotencyKey,
  requestCreatorWithdrawal,
  simulateSandboxPaymentWebhook,
  updatePrestigeDisplaySettings,
  type CreatorStudioSummaryResponse,
  type EconomyLedgerResponse,
} from '../../lib/economyService';
import { claimDailyActivityReward } from '../../lib/rewardService';
import { auth } from '../../lib/firebase';
import {
  fetchReadOnlyEconomyLedger,
  fetchReadOnlyEconomySummary,
} from '../../lib/economyReadOnlyFallback';
import type {
  CurrencyCode,
  EconomySummaryResponse,
  PaymentAdapterInfo,
  PaymentProviderId,
  SandboxOrderRecord,
  SandboxSimulationResult,
  SandboxSimulationScenario,
} from '../../types/economy';
import { AdminEconomyPanel } from './AdminEconomyPanel';
import { PreviewFinancialSection } from './PreviewFinancialSection';

export type EconomyHubTab =
  | 'wallet'
  | 'rewards'
  | 'packages'
  | 'prestige'
  | 'leaderboards'
  | 'creator'
  | 'ledgers'
  | 'admin';

interface EconomyHubModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: EconomyHubTab;
  onProfileRefreshRequested?: () => void;
}

export const EconomyHubModal: React.FC<EconomyHubModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'wallet',
  onProfileRefreshRequested,
}) => {
  const [activeTab, setActiveTab] = useState<EconomyHubTab>(initialTab);
  const [summary, setSummary] = useState<EconomySummaryResponse | null>(null);
  const [ledger, setLedger] = useState<EconomyLedgerResponse | null>(null);
  const [creatorStudio, setCreatorStudio] = useState<CreatorStudioSummaryResponse | null>(null);

  const [loading, setLoading] = useState(true);
  const [actionBusy, setActionBusy] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isReadOnlyFallback, setIsReadOnlyFallback] = useState(false);

  // Package checkout selection
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [provider, setProvider] = useState<PaymentProviderId>('stripe');
  const [adapters, setAdapters] = useState<PaymentAdapterInfo[]>([]);
  const [sandboxAvailable, setSandboxAvailable] = useState(false);
  const [sandboxOrders, setSandboxOrders] = useState<SandboxOrderRecord[]>([]);
  const [lastSandboxResult, setLastSandboxResult] = useState<SandboxSimulationResult | null>(null);
  const [historyFilter, setHistoryFilter] = useState<'all' | 'purchased' | 'rewards' | 'gifts' | 'orders' | 'creator' | 'withdrawals'>('all');
  const [giftDirectionFilter, setGiftDirectionFilter] = useState<'all' | 'sent' | 'received'>('all');

  // Creator Application Form
  const [declaredAge, setDeclaredAge] = useState<number>(21);
  const [payoutCountry, setPayoutCountry] = useState<string>('PK');
  const [payoutAccountSummary, setPayoutAccountSummary] = useState<string>('');
  const [termsAccepted, setTermsAccepted] = useState<boolean>(false);

  // Withdrawal Form
  const [wdCurrency, setWdCurrency] = useState<CurrencyCode>('PKR');
  const [wdUsdDollars, setWdUsdDollars] = useState<string>('36');
  const [wdMethod, setWdMethod] = useState<string>('bank_transfer');
  const [wdDestination, setWdDestination] = useState<string>('');

  const loadSummary = async () => {
    setLoading(true);
    setError(null);
    setIsReadOnlyFallback(false);
    try {
      const s = await fetchEconomySummary();
      setSummary(s);
    } catch (err: any) {
      const uid = auth.currentUser?.uid;
      if (err?.code === 'firestore_permission_denied' && uid && uid !== 'user_current') {
        try {
          const roSummary = await fetchReadOnlyEconomySummary(uid);
          setSummary(roSummary);
          setIsReadOnlyFallback(true);
          return;
        } catch (roErr: any) {
          setError(roErr?.message || err?.message || 'Unable to load Diamond wallet.');
          return;
        }
      }
      setError(err?.message || 'Unable to load Diamond wallet.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    setActiveTab(initialTab);
    setNotice(null);
    setError(null);
    setIsReadOnlyFallback(false);
    setLastSandboxResult(null);
    void loadSummary();
  }, [isOpen, initialTab]);

  useEffect(() => {
    if (!isOpen) return;
    if ((activeTab === 'ledgers' || activeTab === 'wallet' || activeTab === 'rewards' || activeTab === 'packages') && !ledger) {
      const uid = auth.currentUser?.uid;
      if (isReadOnlyFallback && uid && uid !== 'user_current') {
        fetchReadOnlyEconomyLedger(uid).then(setLedger).catch(() => {});
      } else {
        fetchEconomyLedger()
          .then(setLedger)
          .catch((err: any) => {
            if (err?.code === 'firestore_permission_denied' && uid && uid !== 'user_current') {
              fetchReadOnlyEconomyLedger(uid).then(setLedger).catch(() => {});
            }
          });
      }
    }
    if (activeTab === 'creator' && !creatorStudio && !isReadOnlyFallback) {
      fetchCreatorStudioSummary().then(setCreatorStudio).catch(() => {});
    }
    if (activeTab === 'packages' && adapters.length === 0) {
      fetchPaymentAdapters()
        .then(res => {
          setAdapters(res.adapters || []);
          setSandboxAvailable(Boolean(res.sandboxAvailable));
          if (res.sandboxAvailable && !isReadOnlyFallback) {
            fetchSandboxOrders().then(sbx => setSandboxOrders(sbx.orders || [])).catch(() => {});
          }
        })
        .catch(() => {});
    }
  }, [isOpen, activeTab, ledger, creatorStudio, adapters.length, isReadOnlyFallback]);

  const formatEconomyTimestamp = (val: any): string => {
    if (!val) return '';
    if (typeof val === 'number') return new Date(val).toLocaleString();
    if (typeof val === 'string') {
      const ms = Date.parse(val);
      return Number.isFinite(ms) ? new Date(ms).toLocaleString() : val;
    }
    if (typeof val?.seconds === 'number') return new Date(val.seconds * 1000).toLocaleString();
    return '';
  };

  const handleCreateSandboxOrder = async (packageId: string) => {
    setActionBusy(`sbx_${packageId}`);
    setError(null);
    setNotice(null);
    try {
      const res = await createSandboxCheckoutOrder({ packageId, provider, currency });
      setSandboxOrders(prev => [res.order, ...prev].slice(0, 15));
      setNotice(`Sandbox test order created (${res.order.id}). No real payment charged and production balances untouched.`);
    } catch (err: any) {
      setError(err?.message || 'Unable to create sandbox order.');
    } finally {
      setActionBusy(null);
    }
  };

  const handleSimulateSandboxScenario = async (orderId: string, scenario: SandboxSimulationScenario) => {
    setActionBusy(`sbx_sim_${orderId}_${scenario}`);
    setError(null);
    try {
      const res = await simulateSandboxPaymentWebhook({ orderId, scenario });
      setLastSandboxResult(res);
      setSandboxOrders(prev => prev.map(o => (o.id === res.order.id ? res.order : o)));
    } catch (err: any) {
      setError(err?.message || 'Sandbox simulation failed.');
    } finally {
      setActionBusy(null);
    }
  };

  const blockIfReadOnly = (): boolean => {
    if (!isReadOnlyFallback) return false;
    setError('Read-only preview mode: server-side financial actions are unavailable on Starter Tier.');
    return true;
  };

  const handleRewardAction = async (key: string, fn: () => Promise<any>) => {
    if (blockIfReadOnly()) return;
    setActionBusy(key);
    setError(null);
    setNotice(null);
    try {
      const res = await fn();
      setNotice(res?.message || 'Reward claimed!');
      await loadSummary();
      onProfileRefreshRequested?.();
    } catch (err: any) {
      setError(err?.message || 'Unable to complete action.');
    } finally {
      setActionBusy(null);
    }
  };

  const handleBuyPackage = async (packageId: string) => {
    if (blockIfReadOnly()) return;
    setActionBusy(`pkg_${packageId}`);
    setError(null);
    setNotice(null);
    try {
      const res = await createPackageCheckout({
        packageId,
        provider,
        currency,
        idempotencyKey: generateClientIdempotencyKey('ord'),
      });
      if (!res.providerAvailability.configured) {
        setNotice(
          `Order saved (${res.order.id.slice(0, 8)}): ${res.providerAvailability.statusMessage}. Live payment charges are disabled until merchant keys are configured.`
        );
      } else {
        setNotice(`Checkout session initialized for ${res.order.packageName}.`);
      }
      await loadSummary();
      setLedger(null);
    } catch (err: any) {
      setError(err?.message || 'Unable to create package order.');
    } finally {
      setActionBusy(null);
    }
  };

  const handleTogglePrestige = async (
    field: 'showHolderBadge' | 'showVipBadge' | 'showCreatorBadge' | 'showVerifiedBadge',
    val: boolean
  ) => {
    if (!summary || blockIfReadOnly()) return;
    try {
      const res = await updatePrestigeDisplaySettings({ [field]: val });
      setSummary({
        ...summary,
        wallet: {
          ...summary.wallet,
          prestigeSettings: res.prestigeSettings,
        },
      });
      onProfileRefreshRequested?.();
    } catch (err: any) {
      setError(err?.message || 'Could not update badge preference.');
    }
  };

  const handleCreatorApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (blockIfReadOnly()) return;
    setActionBusy('creator_apply');
    setError(null);
    setNotice(null);
    try {
      await applyForCreatorMonetization({
        declaredAge,
        payoutCountry,
        payoutAccountSummary,
        termsAccepted,
      });
      setNotice('Creator application submitted for review.');
      const fresh = await fetchCreatorStudioSummary();
      setCreatorStudio(fresh);
      await loadSummary();
      onProfileRefreshRequested?.();
    } catch (err: any) {
      setError(err?.message || 'Creator application failed.');
    } finally {
      setActionBusy(null);
    }
  };

  const handleWithdrawalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const usdCents = Math.round(Number(wdUsdDollars || 0) * 100);
    if (blockIfReadOnly()) return;
    setActionBusy('wd_submit');
    setError(null);
    setNotice(null);
    try {
      const res = await requestCreatorWithdrawal({
        currency: wdCurrency,
        amountUsdCents: usdCents,
        payoutMethod: wdMethod,
        payoutDestination: wdDestination,
        idempotencyKey: generateClientIdempotencyKey('wd'),
      });
      setNotice(
        `Withdrawal request submitted (${res.withdrawal.id.slice(0, 8)}). Funds reserved pending payout review.`
      );
      setWdDestination('');
      const fresh = await fetchCreatorStudioSummary();
      setCreatorStudio(fresh);
      await loadSummary();
      onProfileRefreshRequested?.();
    } catch (err: any) {
      setError(err?.message || 'Withdrawal request failed.');
    } finally {
      setActionBusy(null);
    }
  };

  const tabs: Array<{ id: EconomyHubTab; label: string; icon: any }> = [
    { id: 'wallet', label: 'Wallet', icon: Gem },
    { id: 'rewards', label: 'Rewards', icon: Flame },
    { id: 'packages', label: 'Get 💎', icon: ShoppingBag },
    { id: 'prestige', label: 'VIP & Holder', icon: Crown },
    { id: 'leaderboards', label: 'Leaderboards', icon: Trophy },
    { id: 'creator', label: 'Creator', icon: Sparkles },
    { id: 'ledgers', label: 'History', icon: History },
    ...(summary?.isAdmin ? [{ id: 'admin' as const, label: 'Admin', icon: Shield }] : []),
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="NixTalk Diamond Economy" maxWidth="2xl">
      <div className="space-y-4">
        {/* Top Tab Navigation */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {tabs.map(t => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setActiveTab(t.id);
                  setNotice(null);
                  setError(null);
                }}
                className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#7655F6] text-white'
                    : 'bg-slate-100 dark:bg-[#130F35] text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#221B54]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {isReadOnlyFallback && (
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-800 dark:text-amber-200 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              <strong>Read-only mode:</strong> Showing your permitted Wallet, VIP/Holder tiers, and ledger history from Firestore. Server-side actions (reward claims, purchases, badge updates, creator payouts, and admin controls) remain disabled on Starter Tier because server IAM access is unavailable.
            </span>
          </div>
        )}
        {notice && (
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs text-emerald-700 dark:text-emerald-300 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{notice}</span>
          </div>
        )}
        {error && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-xs text-rose-600 dark:text-rose-300 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {loading && !summary ? (
          <div className="py-12 flex flex-col items-center justify-center gap-2 text-slate-500">
            <Loader2 className="w-6 h-6 animate-spin text-[#7655F6]" />
            <span className="text-xs font-medium">Loading your Diamond accounts...</span>
          </div>
        ) : summary ? (
          <div className="max-h-[70vh] overflow-y-auto pr-0.5 space-y-4">
            {/* 1. WALLET OVERVIEW */}
            {activeTab === 'wallet' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <div className="p-3.5 rounded-2xl bg-[#F5F3FF] dark:bg-[#221B54] border border-[#7655F6]/25">
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-300">
                      Total Spendable
                    </div>
                    <div className="text-xl font-bold text-[#7655F6] dark:text-[#a085ff] tabular-nums mt-0.5">
                      {summary.wallet.spendableDiamondBalance.toLocaleString()} 💎
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]">
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Purchased 💎
                    </div>
                    <div className="text-xl font-bold text-[#25213D] dark:text-white tabular-nums mt-0.5">
                      {summary.wallet.purchasedDiamondsBalance.toLocaleString()}
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">VIP + Holder + Creator share</div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]">
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Reward 💎
                    </div>
                    <div className="text-xl font-bold text-[#24C58A] tabular-nums mt-0.5">
                      {summary.wallet.rewardDiamondsBalance.toLocaleString()}
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">Daily / Streak / Growth</div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]">
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Creator Cash
                    </div>
                    <div className="text-xl font-bold text-amber-600 dark:text-amber-400 tabular-nums mt-0.5">
                      ${(summary.wallet.creatorEarnings.availableCents / 100).toFixed(2)}
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      {summary.wallet.creatorStatus === 'approved' ? 'Available payout balance' : 'Apply in Creator tab'}
                    </div>
                  </div>
                </div>

                {summary.wallet.legacyDiamondsBalance > 0 && (
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-xs flex items-center justify-between">
                    <span className="text-slate-600 dark:text-slate-300">
                      Pre-migration Legacy Balance (spendable for gifts)
                    </span>
                    <span className="font-bold tabular-nums text-[#25213D] dark:text-white">
                      {summary.wallet.legacyDiamondsBalance.toLocaleString()} 💎
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#25213D] dark:text-white flex items-center gap-1.5">
                        <Award className="w-4 h-4 text-[#7655F6]" />
                        {summary.wallet.holderLevelName}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        Effective: {summary.wallet.holderEffectiveBalance.toLocaleString()} 💎
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Based on your Purchased Diamonds balance ({summary.holderPolicy.calculationMethod.replace(/_/g, ' ')}). Reward Diamonds do not grant Holder Level.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#25213D] dark:text-white flex items-center gap-1.5">
                        <Crown className="w-4 h-4 text-amber-500" />
                        {summary.wallet.vipTierName === 'None' ? 'No VIP Tier Yet' : summary.wallet.vipTierName}
                      </span>
                      <span className="text-[11px] text-slate-500 tabular-nums">
                        Spent: {summary.wallet.lifetimeEligibleSpent.toLocaleString()} 💎
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Permanent once earned through Purchased Diamond spending.
                    </p>
                    {summary.wallet.nextVipTier && (
                      <div className="space-y-1 pt-1">
                        <div className="flex justify-between text-[10px] font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                          <span>Next live tier: {summary.wallet.nextVipTier.name}</span>
                          <span>
                            {summary.wallet.lifetimeEligibleSpent.toLocaleString()} / {summary.wallet.nextVipTier.minLifetimeEligibleSpent.toLocaleString()} 💎
                          </span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-[#130F35] overflow-hidden">
                          <div
                            className="h-full bg-[#7655F6]"
                            style={{
                              width: `${Math.min(
                                100,
                                Math.round(
                                  (summary.wallet.lifetimeEligibleSpent /
                                    Math.max(1, summary.wallet.nextVipTier.minLifetimeEligibleSpent)) *
                                    100
                                )
                              )}%`,
                            }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button variant="primary" size="sm" onClick={() => setActiveTab('rewards')}>
                    Claim Daily / Streak Rewards
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setActiveTab('packages')}>
                    Get Diamonds
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setActiveTab('creator')}>
                    Creator Studio
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setActiveTab('ledgers')}>
                    Full History
                  </Button>
                </div>

                {(summary.wallet.creatorEarnings.pendingCents > 0 ||
                  summary.wallet.creatorEarnings.reservedWithdrawalCents > 0 ||
                  (summary.wallet.creatorEarnings.recoveryDebtCents || 0) > 0) && (
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs flex flex-wrap gap-x-4 gap-y-1 text-amber-800 dark:text-amber-200">
                    <span>Pending settlement: ${(summary.wallet.creatorEarnings.pendingCents / 100).toFixed(2)}</span>
                    <span>Reserved withdrawal: ${(summary.wallet.creatorEarnings.reservedWithdrawalCents / 100).toFixed(2)}</span>
                    {(summary.wallet.creatorEarnings.recoveryDebtCents || 0) > 0 && (
                      <span className="font-semibold text-rose-600 dark:text-rose-300">
                        Recovery hold: ${((summary.wallet.creatorEarnings.recoveryDebtCents || 0) / 100).toFixed(2)}
                      </span>
                    )}
                  </div>
                )}

                {ledger && (
                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#25213D] dark:text-white">Recent Activity</span>
                      <button
                        type="button"
                        onClick={() => setActiveTab('ledgers')}
                        className="text-[11px] font-semibold text-[#7655F6] hover:underline cursor-pointer"
                      >
                        View all
                      </button>
                    </div>
                    {ledger.purchasedLedger.length === 0 && ledger.rewardLedger.length === 0 && ledger.giftHistory.length === 0 ? (
                      <p className="text-slate-500">No recent Diamond transactions yet.</p>
                    ) : (
                      <div className="space-y-1.5">
                        {[
                          ...ledger.purchasedLedger.slice(0, 3).map(e => ({
                            id: `p_${e.id}`,
                            label: e.description,
                            delta: `${e.amount >= 0 ? '+' : ''}${e.amount} 💎`,
                            positive: e.amount >= 0,
                          })),
                          ...ledger.rewardLedger.slice(0, 3).map(e => ({
                            id: `r_${e.id}`,
                            label: e.description,
                            delta: `${e.amount >= 0 ? '+' : ''}${e.amount} 💎`,
                            positive: e.amount >= 0,
                          })),
                        ]
                          .slice(0, 5)
                          .map(item => (
                            <div key={item.id} className="flex justify-between gap-2 border-b border-slate-200/50 dark:border-[#2B2363] pb-1 last:border-b-0">
                              <span className="truncate text-slate-600 dark:text-slate-300">{item.label}</span>
                              <span className={`font-bold tabular-nums shrink-0 ${item.positive ? 'text-[#24C58A]' : 'text-rose-500'}`}>
                                {item.delta}
                              </span>
                            </div>
                          ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* 2. REWARDS & GROWTH CAMPAIGNS */}
            {activeTab === 'rewards' && (
              <div className="space-y-4 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 dark:text-slate-300">
                  <span>
                    Server UTC Day: <strong className="text-[#25213D] dark:text-white">{summary.rewards.dayId}</strong> · Cap resets daily at 00:00 UTC
                  </span>
                  <span>
                    Daily cap: {summary.rewards.dailyClaimed ? 'Claimed' : `${summary.rewards.dailyRewardDiamonds} 💎 available`} · Followers: {summary.rewards.followersCount}
                  </span>
                </div>
                {/* Daily / Weekly / Monthly Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2.5 flex flex-col justify-between">
                    <div>
                      <div className="font-bold text-sm text-[#25213D] dark:text-white">
                        Daily Practice
                      </div>
                      <p className="text-slate-500 dark:text-slate-400 mt-0.5">
                        {summary.rewards.dailyActiveMinutes} / {summary.rewards.dailyRequiredMinutes} active mins today
                      </p>
                      <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-[#2B2363] mt-2 overflow-hidden">
                        <div
                          className="h-full bg-[#24C58A]"
                          style={{
                            width: `${Math.min(
                              100,
                              Math.round(
                                (summary.rewards.dailyActiveMinutes /
                                  Math.max(1, summary.rewards.dailyRequiredMinutes)) *
                                  100
                              )
                            )}%`,
                          }}
                        />
                      </div>
                    </div>
                    <Button
                      variant="primary"
                      size="sm"
                      isLoading={actionBusy === 'daily'}
                      disabled={summary.rewards.dailyClaimed || !summary.rewards.dailyEligible}
                      onClick={() => handleRewardAction('daily', claimDailyActivityReward)}
                    >
                      {summary.rewards.dailyClaimed
                        ? 'Claimed Today'
                        : `Claim +${summary.rewards.dailyRewardDiamonds} 💎`}
                    </Button>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2.5 flex flex-col justify-between">
                    <div>
                      <div className="font-bold text-sm text-[#25213D] dark:text-white">
                        7-Day Streak Bonus
                      </div>
                      <p className="text-slate-500 dark:text-slate-400 mt-0.5">
                        {summary.rewards.consecutiveStreakDays} / {summary.rewards.weeklyConsecutiveDaysRequired} consecutive qualifying days
                        {summary.rewards.consecutiveStreakDays === 0 ? ' (New streak cycle)' : ''}
                      </p>
                    </div>
                    <Button
                      variant="primary"
                      size="sm"
                      isLoading={actionBusy === 'weekly'}
                      disabled={
                        summary.rewards.weeklyClaimedForCurrentStreak || !summary.rewards.weeklyEligible
                      }
                      onClick={() => handleRewardAction('weekly', claimWeeklyReward)}
                    >
                      {summary.rewards.weeklyClaimedForCurrentStreak
                        ? 'Streak Claimed (Cycle Complete)'
                        : `Claim +${summary.rewards.weeklyRewardDiamonds} 💎`}
                    </Button>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2.5 flex flex-col justify-between">
                    <div>
                      <div className="font-bold text-sm text-[#25213D] dark:text-white">
                        Monthly Engagement
                      </div>
                      <p className="text-slate-500 dark:text-slate-400 mt-0.5">
                        {summary.rewards.monthlyQualifyingDays} / {summary.rewards.monthlyQualifyingDaysRequired} days in {summary.rewards.monthId}
                      </p>
                    </div>
                    <Button
                      variant="primary"
                      size="sm"
                      isLoading={actionBusy === 'monthly'}
                      disabled={summary.rewards.monthlyClaimed || !summary.rewards.monthlyEligible}
                      onClick={() => handleRewardAction('monthly', claimMonthlyReward)}
                    >
                      {summary.rewards.monthlyClaimed
                        ? 'Claimed This Month'
                        : `Claim +${summary.rewards.monthlyRewardDiamonds} 💎`}
                    </Button>
                  </div>
                </div>

                {/* Growth Campaigns */}
                <div className="space-y-2">
                  <div className="font-bold text-[#25213D] dark:text-white flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-[#7655F6]" /> Growth &amp; Follower Campaigns
                  </div>
                  <div className="divide-y divide-slate-100 dark:divide-[#2B2363] rounded-2xl border border-slate-200 dark:border-[#2B2363]">
                    {summary.campaigns.map(c => {
                      const claimed = summary.rewards.claimedCampaignIds.includes(c.id);
                      return (
                        <div key={c.id} className="p-3.5 flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <div className="font-semibold text-[#25213D] dark:text-white">
                              {c.title}
                            </div>
                            <div className="text-slate-500 dark:text-slate-400">
                              {c.description}
                            </div>
                          </div>
                          <Button
                            variant={claimed ? 'ghost' : 'outline'}
                            size="sm"
                            isLoading={actionBusy === c.id}
                            disabled={claimed}
                            onClick={() => handleRewardAction(c.id, () => claimGrowthCampaign(c.id))}
                          >
                            {claimed ? 'Claimed' : `+${c.rewardDiamonds} 💎`}
                          </Button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {ledger && ledger.rewardLedger.length > 0 && (
                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2">
                    <div className="font-bold text-[#25213D] dark:text-white">Recent Reward Credits</div>
                    {ledger.rewardLedger.slice(0, 6).map(r => (
                      <div key={r.id} className="flex justify-between gap-2 border-b border-slate-200/50 dark:border-[#2B2363] pb-1 last:border-b-0">
                        <span className="truncate text-slate-600 dark:text-slate-300">{r.description}</span>
                        <span className="font-bold text-[#24C58A] tabular-nums shrink-0">+{r.amount} 💎</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 3. DIAMOND PACKAGES & REGIONAL PAYMENTS */}
            {activeTab === 'packages' && (
              <div className="space-y-4 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-600 dark:text-slate-300">Currency</span>
                    {(['USD', 'PKR'] as CurrencyCode[]).map(cur => (
                      <button
                        key={cur}
                        type="button"
                        onClick={() => {
                          setCurrency(cur);
                          setProvider(cur === 'PKR' ? 'payfast' : 'stripe');
                        }}
                        className={`px-3 py-1.5 rounded-xl font-bold cursor-pointer ${
                          currency === cur
                            ? 'bg-[#7655F6] text-white'
                            : 'bg-white dark:bg-[#18143F] text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {cur}
                      </button>
                    ))}
                  </div>

                  <div className="min-w-[200px] flex-1 sm:flex-none">
                    <SmartSelect
                      value={provider}
                      onChange={val => setProvider(val as PaymentProviderId)}
                      options={summary.paymentProviders.map(p => ({
                        value: p.provider,
                        label: `${p.label}${p.configured ? '' : ' (Setup pending)'}`,
                      }))}
                      placeholder="Select payment provider"
                      ariaLabel="Select payment provider"
                    />
                  </div>
                </div>

                {isReadOnlyFallback ? (
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-200 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>
                      <strong>Purchases unavailable (Read-Only):</strong> Order creation and sandbox writes require server-side Firestore IAM access, which is blocked on Starter Tier. No charges are made and no Diamonds are credited.
                    </span>
                  </div>
                ) : !summary.paymentProviders.find(p => p.provider === provider)?.configured ? (
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-800 dark:text-amber-200 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>
                      <strong>Gateway not active:</strong> {summary.paymentProviders.find(p => p.provider === provider)?.statusMessage}. Live charges are disabled and no Diamonds are credited without a verified server-side payment webhook.
                    </span>
                  </div>
                ) : null}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {summary.packages
                    .filter(p => p.active)
                    .sort((a, b) => a.displayPriority - b.displayPriority)
                    .map(pkg => (
                      <div
                        key={pkg.id}
                        className={`p-4 rounded-2xl border flex flex-col justify-between gap-3 ${
                          pkg.isFeatured
                            ? 'bg-[#F5F3FF] dark:bg-[#221B54] border-[#7655F6]'
                            : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363]'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-sm text-[#25213D] dark:text-white">
                              {pkg.name}
                            </span>
                            {pkg.badgeText && (
                              <span className="text-[10px] font-bold text-[#7655F6] dark:text-[#a085ff]">
                                {pkg.badgeText}
                              </span>
                            )}
                          </div>
                          <div className="text-lg font-bold text-amber-600 dark:text-amber-400 tabular-nums mt-1">
                            {pkg.diamonds.toLocaleString()} 💎
                            {pkg.bonusDiamonds > 0 ? ` + ${pkg.bonusDiamonds}` : ''}
                          </div>
                          <div className="text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                            {currency === 'PKR'
                              ? `PKR ${pkg.pricePkr.toLocaleString()}`
                              : `$${(pkg.priceUsdCents / 100).toFixed(2)} USD`}
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <Button
                            variant={pkg.isFeatured ? 'primary' : 'outline'}
                            size="sm"
                            isLoading={actionBusy === `pkg_${pkg.id}`}
                            disabled={
                              isReadOnlyFallback ||
                              !summary.paymentProviders.find(p => p.provider === provider)?.configured
                            }
                            onClick={() => handleBuyPackage(pkg.id)}
                          >
                            {isReadOnlyFallback
                              ? 'Unavailable (Read-Only)'
                              : !summary.paymentProviders.find(p => p.provider === provider)?.configured
                              ? 'Unavailable (Setup Pending)'
                              : 'Select Package'}
                          </Button>
                          {sandboxAvailable && !isReadOnlyFallback && (
                            <Button
                              variant="ghost"
                              size="sm"
                              isLoading={actionBusy === `sbx_${pkg.id}`}
                              onClick={() => handleCreateSandboxOrder(pkg.id)}
                            >
                              Test in Sandbox
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[11px] text-slate-500 dark:text-slate-400">
                  Displayed prices are proposed defaults awaiting final owner approval (`isProposedPricing: true`). Current Creator revenue-share valuation remains preserved at <strong>${(summary.creatorPolicy.diamondNetValueUsdCents / 100).toFixed(3)} USD</strong> per eligible Purchased Diamond ({summary.creatorPolicy.creatorSharePct}/{summary.creatorPolicy.platformSharePct} split). No live charges occur until merchant approval and billing are completed.
                </div>

                {adapters.length > 0 && (
                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2">
                    <div className="font-bold text-[#25213D] dark:text-white">Payment Rail Readiness</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {adapters.map(a => (
                        <div key={a.id} className="p-2.5 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-0.5">
                          <div className="flex items-center justify-between gap-2 font-semibold text-[#25213D] dark:text-white">
                            <span className="truncate">{a.label}</span>
                            <span className="text-[10px] shrink-0 text-amber-600 dark:text-amber-300">
                              {a.liveChargesEnabled
                                ? 'Live'
                                : a.id === 'xsolla'
                                ? a.configured
                                  ? 'Sandbox Ready'
                                  : 'Approval Pending'
                                : a.configured
                                ? 'Keys Ready'
                                : 'Pending'}
                            </span>
                          </div>
                          <div className="text-[10px] text-slate-500 dark:text-slate-400">
                            {a.regions.join(', ')} · {a.webhookVerificationMode.split(' ')[0]}
                          </div>
                          {a.id === 'xsolla' && (
                            <div className="text-[10px] text-amber-700 dark:text-amber-300/90 pt-0.5 leading-snug">
                              {a.statusMessage}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {sandboxAvailable && !isReadOnlyFallback && (
                  <div className="p-3.5 rounded-2xl bg-amber-500/5 border border-amber-500/30 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-amber-800 dark:text-amber-200">
                        Isolated Sandbox Test Mode (Dev Only — Zero Production Impact)
                      </span>
                    </div>
                    {sandboxOrders.length === 0 ? (
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        Click &quot;Test in Sandbox&quot; on any package above to simulate payment, webhook, refund, and chargeback scenarios.
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {sandboxOrders.slice(0, 3).map(ord => (
                          <div key={ord.id} className="p-2.5 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-semibold text-[#25213D] dark:text-white">
                                {ord.packageName} ({ord.id.slice(-8)}) · {ord.provider.toUpperCase()} · {ord.status}
                              </span>
                              <span className="tabular-nums text-[11px]">
                                Net Test: {Math.max(0, ord.creditedSandboxDiamonds - ord.debitedSandboxDiamonds)} 💎
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {(
                                [
                                  ['payment_succeeded', 'Pay OK'],
                                  ['payment_failed', 'Fail'],
                                  ['payment_cancelled', 'Cancel'],
                                  ['duplicate_webhook', 'Dup WH'],
                                  ['invalid_signature', 'Bad Sig'],
                                  ['wrong_amount', 'Wrong Amt'],
                                  ['wrong_currency', 'Wrong Cur'],
                                  ['partial_refund', 'Part Ref'],
                                  ['full_refund', 'Full Ref'],
                                  ['chargeback', 'Chargeback'],
                                  ['delayed_webhook', 'Delayed'],
                                  ['retry_recovery', 'Retry'],
                                ] as Array<[SandboxSimulationScenario, string]>
                              ).map(([scenario, label]) => (
                                <button
                                  key={scenario}
                                  type="button"
                                  disabled={Boolean(actionBusy)}
                                  onClick={() => handleSimulateSandboxScenario(ord.id, scenario)}
                                  className="px-2 py-1 rounded-lg text-[10px] font-semibold bg-slate-100 dark:bg-[#221B54] hover:bg-[#7655F6] hover:text-white transition-colors cursor-pointer"
                                >
                                  {label}
                                </button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    {lastSandboxResult && (
                      <div className="p-2.5 rounded-xl bg-white dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[11px] space-y-0.5">
                        <div className="font-semibold text-[#25213D] dark:text-white">
                          [{lastSandboxResult.statusCode}] {lastSandboxResult.scenario}: {lastSandboxResult.message}
                        </div>
                        <div className="text-slate-500">
                          Reconciled: {lastSandboxResult.reconciliation.balanced ? 'BALANCED' : 'CHECK'} · Credited {lastSandboxResult.reconciliation.creditedSandboxDiamonds} · Debited {lastSandboxResult.reconciliation.debitedSandboxDiamonds} · Production touched: false
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {ledger && ledger.orders.length > 0 && (
                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-1.5">
                    <div className="font-bold text-[#25213D] dark:text-white">Your Recent Orders</div>
                    {ledger.orders.slice(0, 5).map(o => (
                      <div key={o.id} className="flex flex-wrap justify-between gap-2 border-b border-slate-200/50 dark:border-[#2B2363] pb-1 last:border-b-0">
                        <span className="truncate">
                          {o.packageName} ({o.provider}) · <span className="capitalize">{o.status.replace(/_/g, ' ')}</span>
                        </span>
                        <span className="font-semibold tabular-nums">
                          {o.diamonds + o.bonusDiamonds} 💎
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                <PreviewFinancialSection mode="checkout" currency={currency} />
              </div>
            )}

            {/* 4. DUAL-TIER PRESTIGE (HOLDER 1-6 + LIFETIME VIP) */}
            {activeTab === 'prestige' && (
              <div className="space-y-4 text-xs">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2">
                  <div className="font-bold text-[#25213D] dark:text-white">
                    Badge Privacy Controls
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {[
                      { key: 'showHolderBadge' as const, label: 'Show Holder Level badge on profile' },
                      { key: 'showVipBadge' as const, label: 'Show Lifetime VIP badge on profile' },
                      { key: 'showCreatorBadge' as const, label: 'Show Creator badge on profile' },
                      { key: 'showVerifiedBadge' as const, label: 'Show Verified Creator check' },
                    ].map(opt => (
                      <label key={opt.key} className="flex items-center justify-between gap-2 py-1 cursor-pointer">
                        <span>{opt.label}</span>
                        <input
                          type="checkbox"
                          checked={summary.wallet.prestigeSettings[opt.key] !== false}
                          onChange={e => handleTogglePrestige(opt.key, e.target.checked)}
                          className="accent-[#7655F6]"
                        />
                      </label>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <div className="font-bold text-[#25213D] dark:text-white">
                      Holder Levels (Purchased Balance)
                    </div>
                    {summary.wallet.nextHolderLevel && (
                      <div className="p-3 rounded-xl bg-[#F5F3FF] dark:bg-[#221B54] border border-[#7655F6]/25 space-y-1.5">
                        <div className="flex justify-between text-[11px] font-semibold">
                          <span>Next: {summary.wallet.nextHolderLevel.name}</span>
                          <span className="tabular-nums">
                            {summary.wallet.holderEffectiveBalance.toLocaleString()} / {summary.wallet.nextHolderLevel.minPurchasedBalance.toLocaleString()} 💎
                          </span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-white/70 dark:bg-[#130F35] overflow-hidden">
                          <div
                            className="h-full bg-[#7655F6]"
                            style={{
                              width: `${Math.min(
                                100,
                                Math.round(
                                  (summary.wallet.holderEffectiveBalance /
                                    Math.max(1, summary.wallet.nextHolderLevel.minPurchasedBalance)) *
                                    100
                                )
                              )}%`,
                            }}
                          />
                        </div>
                      </div>
                    )}
                    {summary.holderPolicy.levels.map(lvl => {
                      const reached = summary.wallet.holderLevel >= lvl.level;
                      return (
                        <div
                          key={lvl.id}
                          className={`p-3 rounded-xl border ${
                            reached
                              ? 'bg-[#F5F3FF] dark:bg-[#221B54] border-[#7655F6]/40'
                              : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363]'
                          }`}
                        >
                          <div className="flex items-center justify-between font-bold">
                            <span style={{ color: lvl.badgeColor }}>
                              {lvl.name} {reached ? '✓' : ''}
                            </span>
                            <span className="tabular-nums">{lvl.minPurchasedBalance.toLocaleString()} 💎</span>
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                            {lvl.privileges.join(' · ')}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="space-y-2">
                    <div className="font-bold text-[#25213D] dark:text-white">
                      Lifetime VIP (Cumulative Purchased Spent)
                    </div>
                    {summary.wallet.nextVipTier && (
                      <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 space-y-1.5">
                        <div className="flex justify-between text-[11px] font-semibold">
                          <span>Next: {summary.wallet.nextVipTier.name}</span>
                          <span className="tabular-nums">
                            {summary.wallet.lifetimeEligibleSpent.toLocaleString()} / {summary.wallet.nextVipTier.minLifetimeEligibleSpent.toLocaleString()} 💎
                          </span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-white/70 dark:bg-[#130F35] overflow-hidden">
                          <div
                            className="h-full bg-amber-500"
                            style={{
                              width: `${Math.min(
                                100,
                                Math.round(
                                  (summary.wallet.lifetimeEligibleSpent /
                                    Math.max(1, summary.wallet.nextVipTier.minLifetimeEligibleSpent)) *
                                    100
                                )
                              )}%`,
                            }}
                          />
                        </div>
                      </div>
                    )}
                    {(() => {
                      const currentRank =
                        summary.vipPolicy.tiers.find(t => t.id === summary.wallet.vipTier)?.rank || 0;
                      return summary.vipPolicy.tiers.map(tier => {
                        const reached = currentRank >= tier.rank;
                        return (
                          <div
                            key={tier.id}
                            className={`p-3 rounded-xl border ${
                              reached
                                ? 'bg-amber-500/10 border-amber-500/40'
                                : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363]'
                            }`}
                          >
                            <div className="flex items-center justify-between font-bold">
                              <span style={{ color: tier.badgeColor }}>
                                {tier.name} {reached ? '✓' : ''}
                              </span>
                              <span className="tabular-nums">{tier.minLifetimeEligibleSpent.toLocaleString()} 💎 spent</span>
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                              {tier.privileges.join(' · ')}
                            </div>
                          </div>
                        );
                      });
                    })()}
                  </div>
                </div>

                {/* Proposed 6-Tier VIP Prestige Preview (Read-Only, Pending Owner Approval) */}
                {(() => {
                  const preview = evaluateProposedVipPrestige(summary.wallet.lifetimeEligibleSpent);
                  return (
                    <div className="p-4 rounded-2xl bg-[#F5F3FF] dark:bg-[#18143F] border border-[#7655F6]/30 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="font-bold text-[#25213D] dark:text-white flex items-center gap-2">
                            <span>Proposed 6-Tier VIP Prestige</span>
                            <VipPrestigeBadge tierId={preview.currentTier.id} size="sm" />
                          </div>
                          <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">
                            Preview only — thresholds and perks await owner approval before replacing live VIP tiers above.
                          </p>
                        </div>
                        <span className="text-[11px] font-semibold text-[#6240E8] dark:text-[#C4B5FD] tabular-nums">
                          {preview.lifetimePurchasedSpent.toLocaleString()} 💎 eligible spent
                        </span>
                      </div>

                      {preview.nextTier && (
                        <div className="space-y-1">
                          <div className="flex justify-between text-[11px] font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
                            <span>Progress to {preview.nextTier.name}</span>
                            <span>{preview.progressPct}% ({preview.remainingToNextTier.toLocaleString()} 💎 left)</span>
                          </div>
                          <div className="w-full h-2 rounded-full bg-white dark:bg-[#130F35] overflow-hidden">
                            <div
                              className={`h-full transition-all ${preview.currentTier.visualTheme.progressBarClass}`}
                              style={{ width: `${preview.progressPct}%` }}
                            />
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {PROPOSED_VIP_PRESTIGE_TIERS.map(tier => {
                          const reached = preview.currentTier.rank >= tier.rank;
                          return (
                            <div
                              key={tier.id}
                              className={`p-2.5 rounded-xl border text-[11px] space-y-1 ${
                                reached
                                  ? 'bg-white dark:bg-[#221B54] border-[#7655F6]/50'
                                  : 'bg-white/60 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363]'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-1">
                                <VipPrestigeBadge tierId={tier.id} size="sm" />
                                {reached && <CheckCircle2 className="w-3.5 h-3.5 text-[#24C58A] shrink-0" />}
                              </div>
                              <div className="font-semibold text-[#25213D] dark:text-white tabular-nums">
                                {tier.minLifetimePurchasedSpent.toLocaleString()}+ 💎
                              </div>
                              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                                {tier.visualTheme.identityLabel}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}

            {/* 4B. DIAMOND LEADERBOARDS (PREPARED — NOT ACTIVE) */}
            {activeTab === 'leaderboards' && (
              <DiamondLeaderboardsPanel
                isFeatureActive={false}
                isReadOnlyFallback={isReadOnlyFallback}
              />
            )}

            {/* 5. CREATOR MONETIZATION & WITHDRAWALS */}
            {activeTab === 'creator' && (
              <div className="space-y-4 text-xs">
                {creatorStudio ? (
                  <>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                      <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]">
                        <div className="text-[11px] text-slate-500">Pending</div>
                        <div className="text-base font-bold text-slate-600 dark:text-slate-300 tabular-nums">
                          ${(creatorStudio.creatorEarnings.pendingCents / 100).toFixed(2)}
                        </div>
                      </div>
                      <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]">
                        <div className="text-[11px] text-slate-500">Available</div>
                        <div className="text-base font-bold text-[#24C58A] tabular-nums">
                          ${(creatorStudio.creatorEarnings.availableCents / 100).toFixed(2)}
                        </div>
                      </div>
                      <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]">
                        <div className="text-[11px] text-slate-500">Reserved</div>
                        <div className="text-base font-bold text-amber-500 tabular-nums">
                          ${(creatorStudio.creatorEarnings.reservedWithdrawalCents / 100).toFixed(2)}
                        </div>
                      </div>
                      <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]">
                        <div className="text-[11px] text-slate-500">Paid Out</div>
                        <div className="text-base font-bold text-[#25213D] dark:text-white tabular-nums">
                          ${(creatorStudio.creatorEarnings.paidCents / 100).toFixed(2)}
                        </div>
                      </div>
                      <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]">
                        <div className="text-[11px] text-slate-500">Status</div>
                        <div className="text-sm font-bold text-[#7655F6] capitalize">
                          {creatorStudio.creatorStatus.replace('_', ' ')}
                        </div>
                      </div>
                    </div>

                    {creatorStudio.creatorStatus !== 'approved' ? (
                      <form
                        onSubmit={handleCreatorApply}
                        className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-3"
                      >
                        <div className="font-bold text-sm text-[#25213D] dark:text-white">
                          Creator Monetization Application (50/50 Revenue Share)
                        </div>
                        <p className="text-slate-500 dark:text-slate-400">
                          Eligibility: Age {creatorStudio.creatorPolicy.minAgeYears}+, {creatorStudio.creatorPolicy.minAccountAgeDays}+ day account, {creatorStudio.creatorPolicy.minGenuineFollowers}+ followers, good standing. Only Purchased Diamond gifts generate cash revenue share.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <label className="space-y-1">
                            <span className="font-semibold block">Age</span>
                            <input
                              type="number"
                              min={18}
                              required
                              value={declaredAge}
                              onChange={e => setDeclaredAge(Number(e.target.value))}
                              className="w-full min-h-[40px] px-3 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363]"
                            />
                          </label>
                          <label className="space-y-1">
                            <span className="font-semibold block">Payout Country Code</span>
                            <input
                              type="text"
                              required
                              maxLength={4}
                              value={payoutCountry}
                              onChange={e => setPayoutCountry(e.target.value.toUpperCase())}
                              className="w-full min-h-[40px] px-3 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363]"
                            />
                          </label>
                        </div>
                        <label className="block space-y-1">
                          <span className="font-semibold block">Payout Account Summary</span>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Meezan Bank IBAN ending 4421"
                            value={payoutAccountSummary}
                            onChange={e => setPayoutAccountSummary(e.target.value)}
                            className="w-full min-h-[40px] px-3 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363]"
                          />
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={termsAccepted}
                            onChange={e => setTermsAccepted(e.target.checked)}
                            className="accent-[#7655F6]"
                          />
                          <span>I confirm age 18+ and accept NixTalk Creator Monetization terms.</span>
                        </label>
                        <Button
                          type="submit"
                          variant="primary"
                          size="sm"
                          isLoading={actionBusy === 'creator_apply'}
                          disabled={!termsAccepted || creatorStudio.creatorStatus === 'pending_review'}
                        >
                          {creatorStudio.creatorStatus === 'pending_review'
                            ? 'Pending Admin Review'
                            : 'Submit Creator Application'}
                        </Button>
                      </form>
                    ) : (
                      <form
                        onSubmit={handleWithdrawalSubmit}
                        className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-3"
                      >
                        <div className="font-bold text-sm text-[#25213D] dark:text-white">
                          Request Withdrawal
                        </div>
                        <p className="text-slate-500 dark:text-slate-400">
                          Minimums: PKR {creatorStudio.creatorPolicy.minWithdrawalPkr.toLocaleString()} (Pakistan) or $
                          {(creatorStudio.creatorPolicy.minWithdrawalUsdCents / 100).toFixed(2)} USD (International).{' '}
                          {!creatorStudio.creatorPolicy.payoutProvidersConfigured &&
                            'Automated payout rails are pending configuration; requests undergo manual review.'}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          <select
                            value={wdCurrency}
                            onChange={e => setWdCurrency(e.target.value as CurrencyCode)}
                            className="min-h-[40px] px-3 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363]"
                          >
                            <option value="PKR">PKR</option>
                            <option value="USD">USD</option>
                          </select>
                          <input
                            type="number"
                            step="1"
                            min={1}
                            placeholder="USD equivalent ($)"
                            value={wdUsdDollars}
                            onChange={e => setWdUsdDollars(e.target.value)}
                            className="min-h-[40px] px-3 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363]"
                          />
                          <input
                            type="text"
                            placeholder="Destination (IBAN / Wallet)"
                            value={wdDestination}
                            onChange={e => setWdDestination(e.target.value)}
                            required
                            className="min-h-[40px] px-3 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363]"
                          />
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <select
                            value={wdMethod}
                            onChange={e => setWdMethod(e.target.value)}
                            className="min-h-[38px] px-3 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363]"
                          >
                            <option value="bank_transfer">Bank Transfer</option>
                            <option value="payoneer">Payoneer</option>
                            <option value="jazzcash">JazzCash</option>
                            <option value="easypaisa">EasyPaisa</option>
                          </select>
                          <Button type="submit" variant="primary" size="sm" isLoading={actionBusy === 'wd_submit'}>
                            Submit Withdrawal
                          </Button>
                        </div>

                        {creatorStudio.withdrawals.length > 0 && (
                          <div className="pt-2 border-t border-slate-200 dark:border-[#2B2363] space-y-1.5">
                            {creatorStudio.withdrawals.slice(0, 5).map(w => (
                              <div key={w.id} className="flex items-center justify-between gap-2">
                                <span>
                                  {w.currency} {w.amountLocal} ({w.status.replace('_', ' ')})
                                </span>
                                {w.status === 'pending_review' && (
                                  <button
                                    type="button"
                                    onClick={() => handleRewardAction(w.id, () => cancelCreatorWithdrawal(w.id))}
                                    className="text-rose-500 font-semibold hover:underline cursor-pointer"
                                  >
                                    Cancel
                                  </button>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </form>
                    )}
                    {(creatorStudio.creatorEarnings.reversedCents > 0 ||
                      (creatorStudio.creatorEarnings.recoveryDebtCents || 0) > 0) && (
                      <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-700 dark:text-rose-300 flex flex-wrap gap-x-4 gap-y-1">
                        <span>Reversed: ${(creatorStudio.creatorEarnings.reversedCents / 100).toFixed(2)}</span>
                        {(creatorStudio.creatorEarnings.recoveryDebtCents || 0) > 0 && (
                          <span className="font-semibold">
                            Recovery Debt: ${((creatorStudio.creatorEarnings.recoveryDebtCents || 0) / 100).toFixed(2)}
                          </span>
                        )}
                      </div>
                    )}

                    <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2">
                      <div className="font-bold text-[#25213D] dark:text-white">
                        Creator Earnings Statement ({creatorStudio.earningsHistory.length})
                      </div>
                      {creatorStudio.earningsHistory.length === 0 ? (
                        <p className="text-slate-500">No creator gift earnings recorded yet.</p>
                      ) : (
                        <div className="space-y-1.5 max-h-44 overflow-y-auto">
                          {creatorStudio.earningsHistory.slice(0, 15).map(entry => (
                            <div key={entry.id} className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/50 dark:border-[#2B2363] pb-1 last:border-b-0">
                              <div className="min-w-0">
                                <span className="font-semibold text-[#25213D] dark:text-white">
                                  {entry.giftName}
                                </span>{' '}
                                <span className="text-[11px] text-slate-500">
                                  ({entry.purchasedDiamondsUsed}P / {entry.rewardDiamondsUsed}R · {entry.status})
                                </span>
                              </div>
                              <span className={`font-bold tabular-nums ${entry.status === 'reversed' ? 'text-rose-500 line-through' : 'text-[#24C58A]'}`}>
                                +${(entry.creatorShareCents / 100).toFixed(2)}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </>
                ) : isReadOnlyFallback ? (
                  <CreatorReadOnlyFallback
                    creatorStatus={summary.wallet.creatorStatus}
                    creatorEarnings={summary.wallet.creatorEarnings}
                  />
                ) : (
                  <div className="py-8 flex items-center justify-center">
                    <Loader2 className="w-5 h-5 animate-spin text-[#7655F6]" />
                  </div>
                )}
              </div>
            )}

            {/* 6. SEPARATE LEDGERS HISTORY */}
            {activeTab === 'ledgers' && (
              <div className="space-y-4 text-xs">
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      ['all', 'All'],
                      ['purchased', 'Purchased'],
                      ['rewards', 'Rewards'],
                      ['gifts', 'Gifts'],
                      ['orders', 'Orders'],
                      ['creator', 'Creator'],
                      ['withdrawals', 'Withdrawals'],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setHistoryFilter(id)}
                      className={`min-h-[34px] px-3 rounded-xl font-semibold border cursor-pointer transition-colors ${
                        historyFilter === id
                          ? 'bg-[#7655F6] text-white border-[#7655F6]'
                          : 'bg-slate-50 dark:bg-[#130F35] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#2B2363]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <PreviewFinancialSection mode="history" />

                {ledger ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(historyFilter === 'all' || historyFilter === 'purchased') && (
                      <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2">
                        <div className="font-bold text-[#25213D] dark:text-white flex items-center gap-1.5">
                          <Coins className="w-3.5 h-3.5 text-[#7655F6]" /> Purchased Diamond Ledger
                        </div>
                        {ledger.purchasedLedger.length === 0 ? (
                          <p className="text-slate-500">No purchased Diamond entries yet.</p>
                        ) : (
                          ledger.purchasedLedger.slice(0, 20).map(e => (
                            <div key={e.id} className="space-y-0.5 border-b border-slate-200/50 dark:border-[#2B2363] pb-1.5">
                              <div className="flex justify-between gap-2">
                                <span className="truncate font-medium">{e.description}</span>
                                <span className={`font-bold tabular-nums shrink-0 ${e.amount >= 0 ? 'text-[#24C58A]' : 'text-rose-500'}`}>
                                  {e.amount >= 0 ? `+${e.amount}` : e.amount}
                                </span>
                              </div>
                              <div className="flex justify-between gap-2 text-[10px] text-slate-500">
                                <span>ID: {e.id.slice(0, 10)} · {e.kind.replace(/_/g, ' ')}</span>
                                <span>{formatEconomyTimestamp(e.createdAt)}</span>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    )}

                    {(historyFilter === 'all' || historyFilter === 'rewards') && (
                      <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2">
                        <div className="font-bold text-[#25213D] dark:text-white flex items-center gap-1.5">
                          <Flame className="w-3.5 h-3.5 text-[#24C58A]" /> Reward Diamond Ledger
                        </div>
                        {ledger.rewardLedger.length === 0 ? (
                          <p className="text-slate-500">No reward Diamond entries yet.</p>
                        ) : (
                          ledger.rewardLedger.slice(0, 20).map(e => (
                            <div key={e.id} className="space-y-0.5 border-b border-slate-200/50 dark:border-[#2B2363] pb-1.5">
                              <div className="flex justify-between gap-2">
                                <span className="truncate font-medium">{e.description}</span>
                                <span className={`font-bold tabular-nums shrink-0 ${e.amount >= 0 ? 'text-[#24C58A]' : 'text-rose-500'}`}>
                                  {e.amount >= 0 ? `+${e.amount}` : e.amount}
                                </span>
                              </div>
                              <div className="flex justify-between gap-2 text-[10px] text-slate-500">
                                <span>ID: {e.id.slice(0, 10)} · {e.kind.replace(/_/g, ' ')}</span>
                                <span>{formatEconomyTimestamp(e.createdAt)}</span>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    )}

                    {(historyFilter === 'all' || historyFilter === 'orders') && (
                      <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2">
                        <div className="font-bold text-[#25213D] dark:text-white">Purchase History</div>
                        {ledger.orders.length === 0 ? (
                          <p className="text-slate-500">No Diamond purchase orders yet.</p>
                        ) : (
                          ledger.orders.slice(0, 20).map(o => (
                            <div key={o.id} className="space-y-0.5 border-b border-slate-200/50 dark:border-[#2B2363] pb-1.5">
                              <div className="flex justify-between gap-2">
                                <span className="truncate font-medium">
                                  {o.packageName} ({o.provider})
                                </span>
                                <span className="font-bold tabular-nums shrink-0">
                                  {o.diamonds + o.bonusDiamonds} 💎
                                </span>
                              </div>
                              <div className="flex justify-between gap-2 text-[10px] text-slate-500">
                                <span className="capitalize">ID: {o.id.slice(0, 10)} · {o.status.replace(/_/g, ' ')}</span>
                                <span>{formatEconomyTimestamp(o.createdAt)}</span>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    )}

                    {(historyFilter === 'all' || historyFilter === 'creator' || historyFilter === 'withdrawals') && (
                      <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2">
                        <div className="font-bold text-[#25213D] dark:text-white">
                          {historyFilter === 'withdrawals' ? 'Withdrawals' : historyFilter === 'creator' ? 'Creator Earnings' : 'Creator Earnings & Withdrawals'}
                        </div>
                        {ledger.creatorLedger.length === 0 && ledger.withdrawals.length === 0 ? (
                          <p className="text-slate-500">No creator earnings or withdrawals yet.</p>
                        ) : (
                          <div className="space-y-1.5">
                            {(historyFilter === 'all' || historyFilter === 'creator') &&
                              ledger.creatorLedger.slice(0, 12).map(c => (
                                <div key={c.id} className="space-y-0.5 border-b border-slate-200/50 dark:border-[#2B2363] pb-1.5">
                                  <div className="flex justify-between gap-2">
                                    <span className="truncate font-medium">
                                      {c.giftName} ({c.creatorSharePctSnapshot}% share)
                                    </span>
                                    <span className={`font-bold tabular-nums shrink-0 ${c.status === 'reversed' ? 'text-rose-500 line-through' : 'text-[#24C58A]'}`}>
                                      +${(c.creatorShareCents / 100).toFixed(2)}
                                    </span>
                                  </div>
                                  <div className="flex justify-between gap-2 text-[10px] text-slate-500">
                                    <span className="capitalize">ID: {c.id.slice(0, 10)} · {c.status}</span>
                                    <span>{formatEconomyTimestamp(c.createdAt)}</span>
                                  </div>
                                </div>
                              ))}
                            {(historyFilter === 'all' || historyFilter === 'withdrawals') &&
                              ledger.withdrawals.slice(0, 12).map(w => (
                                <div key={w.id} className="space-y-0.5 border-b border-slate-200/50 dark:border-[#2B2363] pb-1.5">
                                  <div className="flex justify-between gap-2">
                                    <span className="truncate font-medium">
                                      Withdrawal ({w.payoutMethod})
                                    </span>
                                    <span className="font-bold text-amber-500 tabular-nums shrink-0">
                                      {w.currency} {w.amountLocal}
                                    </span>
                                  </div>
                                  <div className="flex justify-between gap-2 text-[10px] text-slate-500">
                                    <span className="capitalize">ID: {w.id.slice(0, 10)} · {w.status.replace(/_/g, ' ')}</span>
                                    <span>{formatEconomyTimestamp(w.createdAt)}</span>
                                  </div>
                                </div>
                              ))}
                          </div>
                        )}
                      </div>
                    )}

                    {(historyFilter === 'all' || historyFilter === 'gifts') && (
                      <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2.5 sm:col-span-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="font-bold text-[#25213D] dark:text-white">Gift History</div>
                          <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363]">
                            {([
                              ['all', 'All'],
                              ['received', 'Received'],
                              ['sent', 'Sent'],
                            ] as const).map(([id, label]) => (
                              <button
                                key={id}
                                type="button"
                                onClick={() => setGiftDirectionFilter(id)}
                                className={`px-2 py-0.5 rounded-md text-[10px] font-semibold transition-colors cursor-pointer ${
                                  giftDirectionFilter === id
                                    ? 'bg-[#7655F6] text-white'
                                    : 'text-slate-600 dark:text-slate-300'
                                }`}
                              >
                                {label}
                              </button>
                            ))}
                          </div>
                        </div>
                        {(() => {
                          const visibleGifts = ledger.giftHistory.filter((g: any) => {
                            if (giftDirectionFilter === 'all') return true;
                            const isSent = g.direction
                              ? g.direction === 'sent'
                              : g.senderUid === summary.wallet.uid;
                            return giftDirectionFilter === 'sent' ? isSent : !isSent;
                          });
                          if (visibleGifts.length === 0) {
                            return (
                              <p className="text-slate-500">
                                {giftDirectionFilter === 'received'
                                  ? 'No gifts received yet.'
                                  : giftDirectionFilter === 'sent'
                                  ? 'No gifts sent yet.'
                                  : 'No gifts sent or received yet.'}
                              </p>
                            );
                          }
                          return visibleGifts.slice(0, 20).map((g: any) => {
                            const isSent = g.direction
                              ? g.direction === 'sent'
                              : g.senderUid === summary.wallet.uid;
                            const counterparty = isSent
                              ? g.recipientName || 'NixTalk Member'
                              : g.senderName || 'NixTalk Member';
                            const rewardOnly =
                              Number(g.purchasedDiamondsUsed || 0) === 0 &&
                              Number(g.rewardDiamondsUsed || 0) > 0;
                            return (
                              <div key={g.id} className="space-y-0.5 border-b border-slate-200/50 dark:border-[#2B2363] pb-1.5 last:border-b-0">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="truncate font-medium flex items-center gap-1.5">
                                    {g.giftImageUrl ? (
                                      <img
                                        src={g.giftImageUrl}
                                        alt={g.giftName || 'Gift'}
                                        className="w-5 h-5 object-contain rounded shrink-0"
                                        loading="lazy"
                                      />
                                    ) : (
                                      <span className="shrink-0">{g.giftIcon}</span>
                                    )}
                                    <span className="truncate">
                                      {g.giftName} x{g.quantity} · {isSent ? `To ${counterparty}` : `From ${counterparty}`}
                                    </span>
                                  </span>
                                  <span className="font-bold tabular-nums shrink-0">{g.totalDiamondCost} 💎</span>
                                </div>
                                <div className="flex flex-wrap justify-between gap-2 text-[10px] text-slate-500">
                                  <span className="capitalize">
                                    {isSent ? 'Sent' : 'Received'} · {g.status || 'completed'}
                                    {!isSent && g.creatorEligible && Number(g.creatorEarningsCents || 0) > 0 && (
                                      <span className="text-[#24C58A] font-semibold ml-1.5">
                                        +${(Number(g.creatorEarningsCents) / 100).toFixed(2)} Creator share
                                      </span>
                                    )}
                                    {!isSent && rewardOnly && (
                                      <span className="text-slate-400 ml-1.5">
                                        (Reward-funded · $0 cash payout)
                                      </span>
                                    )}
                                  </span>
                                  <span>{formatEconomyTimestamp(g.createdAt)}</span>
                                </div>
                              </div>
                            );
                          });
                        })()}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="py-8 flex items-center justify-center">
                    <Loader2 className="w-5 h-5 animate-spin text-[#7655F6]" />
                  </div>
                )}
              </div>
            )}

            {/* 7. OWNER-ONLY ADMIN PANEL */}
            {activeTab === 'admin' && summary.isAdmin && (
              <AdminEconomyPanel onConfigUpdated={() => void loadSummary()} />
            )}
          </div>
        ) : null}
      </div>
    </Modal>
  );
};
