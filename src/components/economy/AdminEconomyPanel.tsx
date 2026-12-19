import React, { useEffect, useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Crown,
  Loader2,
  Plus,
  RefreshCw,
  Settings,
  ShieldCheck,
  Users,
  Wallet,
  XCircle,
  AlertTriangle,
} from 'lucide-react';
import { Button } from '../common/Button';
import {
  actionAdminWithdrawal,
  createAdminPlan,
  fetchAdminCreatorApplications,
  fetchAdminEconomyAnalytics,
  fetchAdminEconomyConfig,
  fetchAdminOrders,
  fetchAdminPlans,
  fetchAdminWithdrawals,
  revealAdminWithdrawalPayoutDetails,
  reviewAdminCreatorApplication,
  toggleAdminPlanStatus,
  updateAdminEconomyConfig,
  updateAdminPlan,
} from '../../lib/economyService';
import type {
  BusinessDecisionItem,
  CreatorApplication,
  EconomyAnalyticsSnapshot,
  EconomyAuditLogEntry,
  EconomyConfigDocument,
  HolderCalculationMethod,
  HolderLevelTier,
  PaymentOrder,
  VipTierDefinition,
  WithdrawalRequest,
  WithdrawalStatus,
} from '../../types/economy';

interface AdminEconomyPanelProps {
  onConfigUpdated?: () => void;
}

type AdminSection = 'analytics' | 'config' | 'plans' | 'creators' | 'withdrawals' | 'orders' | 'decisions';

export const AdminEconomyPanel: React.FC<AdminEconomyPanelProps> = ({ onConfigUpdated }) => {
  const [section, setSection] = useState<AdminSection>('analytics');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [config, setConfig] = useState<EconomyConfigDocument | null>(null);
  const [decisions, setDecisions] = useState<BusinessDecisionItem[]>([]);
  const [auditLogs, setAuditLogs] = useState<EconomyAuditLogEntry[]>([]);
  const [analytics, setAnalytics] = useState<EconomyAnalyticsSnapshot | null>(null);
  const [applications, setApplications] = useState<CreatorApplication[]>([]);
  const [withdrawals, setWithdrawals] = useState<WithdrawalRequest[]>([]);
  const [orders, setOrders] = useState<PaymentOrder[]>([]);
  const [holderPlans, setHolderPlans] = useState<HolderLevelTier[]>([]);
  const [vipPlans, setVipPlans] = useState<VipTierDefinition[]>([]);
  const [auditActionFilter, setAuditActionFilter] = useState<string>('all');

  // Plan management editor state
  const [planTypeInput, setPlanTypeInput] = useState<'holder' | 'vip'>('holder');
  const [editingPlanId, setEditingPlanId] = useState<string | null>(null);
  const [planIdInput, setPlanIdInput] = useState<string>('');
  const [planNameInput, setPlanNameInput] = useState<string>('');
  const [planOrderInput, setPlanOrderInput] = useState<number>(7);
  const [planThresholdInput, setPlanThresholdInput] = useState<number>(500000);
  const [planColorInput, setPlanColorInput] = useState<string>('#7655F6');
  const [planPrivilegesInput, setPlanPrivilegesInput] = useState<string>('');
  const [planBusy, setPlanBusy] = useState<string | null>(null);

  // Quick-edit state for high-value economy controls
  const [dailyMins, setDailyMins] = useState<number>(30);
  const [dailyReward, setDailyReward] = useState<number>(5);
  const [weeklyReward, setWeeklyReward] = useState<number>(10);
  const [monthlyReward, setMonthlyReward] = useState<number>(50);
  const [altModelEnabled, setAltModelEnabled] = useState<boolean>(false);
  const [holderMethod, setHolderMethod] = useState<HolderCalculationMethod>('rolling_7d_avg');
  const [discountsEnabled, setDiscountsEnabled] = useState<boolean>(false);
  const [maxDiscountPct, setMaxDiscountPct] = useState<number>(0);
  const [creatorSharePct, setCreatorSharePct] = useState<number>(50);
  const [diamondNetCents, setDiamondNetCents] = useState<number>(0.5);
  const [minWithdrawPkr, setMinWithdrawPkr] = useState<number>(10000);
  const [minWithdrawUsdCents, setMinWithdrawUsdCents] = useState<number>(2500);
  const [changeReason, setChangeReason] = useState<string>('Admin configuration update');
  const [payoutRefsById, setPayoutRefsById] = useState<Record<string, string>>({});
  const [revealedPayoutsById, setRevealedPayoutsById] = useState<Record<string, string>>({});
  const [revealingId, setRevealingId] = useState<string | null>(null);

  const loadAll = async () => {
    setLoading(true);
    setError(null);
    try {
      const [cfgRes, anaRes, appsRes, wdRes, ordRes, plansRes] = await Promise.all([
        fetchAdminEconomyConfig(),
        fetchAdminEconomyAnalytics(),
        fetchAdminCreatorApplications(),
        fetchAdminWithdrawals(),
        fetchAdminOrders().catch(() => ({ orders: [] as PaymentOrder[] })),
        fetchAdminPlans().catch(() => null),
      ]);
      setConfig(cfgRes.config);
      setDecisions(cfgRes.businessDecisions || []);
      setAuditLogs(cfgRes.auditLogs || []);
      setAnalytics(anaRes);
      setApplications(appsRes.applications || []);
      setWithdrawals(wdRes.withdrawals || []);
      setOrders(ordRes.orders || []);
      if (plansRes) {
        setHolderPlans(plansRes.holderLevels || []);
        setVipPlans(plansRes.vipTiers || []);
      } else {
        setHolderPlans(cfgRes.config.holderPolicy.levels || []);
        setVipPlans(cfgRes.config.vipPolicy.tiers || []);
      }

      setDailyMins(cfgRes.config.rewards.dailyRequiredMinutes);
      setDailyReward(cfgRes.config.rewards.dailyRewardDiamonds);
      setWeeklyReward(cfgRes.config.rewards.weeklyRewardDiamonds);
      setMonthlyReward(cfgRes.config.rewards.monthlyRewardDiamonds);
      setAltModelEnabled(cfgRes.config.rewards.alternativeModel.enabled);
      setHolderMethod(cfgRes.config.holderPolicy.calculationMethod);
      setDiscountsEnabled(cfgRes.config.benefitPolicy.tierDiscountsEnabled);
      setMaxDiscountPct(cfgRes.config.benefitPolicy.maxDiscountPct);
      setCreatorSharePct(cfgRes.config.creatorPolicy.creatorSharePct);
      setDiamondNetCents(cfgRes.config.creatorPolicy.diamondNetValueUsdCents);
      setMinWithdrawPkr(cfgRes.config.creatorPolicy.minWithdrawalPkr);
      setMinWithdrawUsdCents(cfgRes.config.creatorPolicy.minWithdrawalUsdCents);
    } catch (err: any) {
      setError(err?.message || 'Admin authorization failed.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadAll();
  }, []);

  const handleSaveConfig = async () => {
    if (!config || saving) return;
    setSaving(true);
    setError(null);
    setNotice(null);
    try {
      const clampedCreatorPct = Math.max(0, Math.min(80, Math.round(creatorSharePct)));
      const res = await updateAdminEconomyConfig(
        {
          rewards: {
            ...config.rewards,
            dailyRequiredMinutes: Math.max(1, Math.round(dailyMins)),
            dailyRewardDiamonds: Math.max(0, Math.round(dailyReward)),
            weeklyRewardDiamonds: Math.max(0, Math.round(weeklyReward)),
            monthlyRewardDiamonds: Math.max(0, Math.round(monthlyReward)),
            alternativeModel: {
              ...config.rewards.alternativeModel,
              enabled: altModelEnabled,
            },
          },
          holderPolicy: {
            ...config.holderPolicy,
            calculationMethod: holderMethod,
          },
          benefitPolicy: {
            ...config.benefitPolicy,
            tierDiscountsEnabled: discountsEnabled,
            mode: discountsEnabled ? 'tier_all_gifts' : 'privileges_only',
            maxDiscountPct: discountsEnabled ? Math.max(0, Math.min(50, maxDiscountPct)) : 0,
          },
          creatorPolicy: {
            ...config.creatorPolicy,
            creatorSharePct: clampedCreatorPct,
            platformSharePct: 100 - clampedCreatorPct,
            diamondNetValueUsdCents: Math.max(0.05, Number(diamondNetCents) || 0.5),
            minWithdrawalPkr: Math.max(100, Math.round(minWithdrawPkr)),
            minWithdrawalUsdCents: Math.max(100, Math.round(minWithdrawUsdCents)),
          },
        },
        changeReason
      );
      setConfig(res.config);
      setNotice(`Saved economy configuration v${res.config.version} with immutable history & audit log.`);
      onConfigUpdated?.();
      await loadAll();
    } catch (err: any) {
      setError(err?.message || 'Failed to save configuration.');
    } finally {
      setSaving(false);
    }
  };

  const handleReviewCreator = async (uid: string, decision: 'approve' | 'reject' | 'suspend') => {
    setError(null);
    try {
      await reviewAdminCreatorApplication(uid, decision, `Reviewed (${decision}) in Admin Panel`);
      setNotice(`Creator application ${decision}d.`);
      await loadAll();
      onConfigUpdated?.();
    } catch (err: any) {
      setError(err?.message || 'Could not update application.');
    }
  };

  const handleRevealPayout = async (withdrawalId: string) => {
    setError(null);
    setRevealingId(withdrawalId);
    try {
      const res = await revealAdminWithdrawalPayoutDetails(withdrawalId);
      setRevealedPayoutsById(prev => ({ ...prev, [withdrawalId]: res.payoutDestination }));
      setNotice(`Audited payout destination revealed for ${withdrawalId.slice(0, 8)}.`);
    } catch (err: any) {
      setError(err?.message || 'Could not reveal payout details.');
    } finally {
      setRevealingId(null);
    }
  };

  const handleWithdrawalAction = async (withdrawalId: string, nextStatus: WithdrawalStatus) => {
    setError(null);
    const refVal = (payoutRefsById[withdrawalId] || '').trim();
    if (nextStatus === 'paid' && !refVal) {
      setError('Enter the external bank/payment transaction reference before marking a withdrawal as paid.');
      return;
    }
    try {
      await actionAdminWithdrawal(
        withdrawalId,
        nextStatus,
        `Status transitioned to ${nextStatus}`,
        nextStatus === 'paid' ? refVal : undefined
      );
      setNotice(`Withdrawal ${withdrawalId.slice(0, 8)} moved to ${nextStatus}.`);
      setRevealedPayoutsById(prev => {
        const next = { ...prev };
        delete next[withdrawalId];
        return next;
      });
      await loadAll();
      onConfigUpdated?.();
    } catch (err: any) {
      setError(err?.message || 'Could not transition withdrawal status.');
    }
  };

  if (loading && !analytics) {
    return (
      <div className="py-12 flex flex-col items-center justify-center gap-2 text-slate-500">
        <Loader2 className="w-6 h-6 animate-spin text-[#7655F6]" />
        <span className="text-xs font-medium">Loading Economy Governance...</span>
      </div>
    );
  }

      const resetPlanForm = () => {
    setEditingPlanId(null);
    setPlanIdInput('');
    setPlanNameInput('');
    setPlanPrivilegesInput('');
    setPlanOrderInput(planTypeInput === 'holder' ? holderPlans.length + 1 : vipPlans.length + 1);
    setPlanThresholdInput(50000);
    setPlanColorInput('#7655F6');
  };

  const handleSavePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    setPlanBusy('save_plan');
    setError(null);
    setNotice(null);
    const privileges = planPrivilegesInput
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);
    try {
      if (editingPlanId) {
        await updateAdminPlan({
          planType: planTypeInput,
          planId: editingPlanId,
          patch:
            planTypeInput === 'holder'
              ? {
                  name: planNameInput.trim(),
                  level: Number(planOrderInput),
                  minPurchasedBalance: Number(planThresholdInput),
                  badgeColor: planColorInput,
                  privileges,
                }
              : {
                  name: planNameInput.trim(),
                  rank: Number(planOrderInput),
                  minLifetimeEligibleSpent: Number(planThresholdInput),
                  badgeColor: planColorInput,
                  privileges,
                },
          reason: `Updated ${planTypeInput.toUpperCase()} plan ${editingPlanId}`,
        });
        setNotice(`Updated ${planTypeInput.toUpperCase()} plan '${planNameInput.trim()}'.`);
      } else {
        await createAdminPlan({
          planType: planTypeInput,
          plan:
            planTypeInput === 'holder'
              ? {
                  id: planIdInput.trim(),
                  name: planNameInput.trim(),
                  level: Number(planOrderInput),
                  minPurchasedBalance: Number(planThresholdInput),
                  badgeColor: planColorInput,
                  privileges,
                  active: true,
                }
              : {
                  id: planIdInput.trim(),
                  name: planNameInput.trim(),
                  rank: Number(planOrderInput),
                  minLifetimeEligibleSpent: Number(planThresholdInput),
                  badgeColor: planColorInput,
                  privileges,
                  active: true,
                },
          reason: `Created ${planTypeInput.toUpperCase()} plan ${planIdInput.trim()}`,
        });
        setNotice(`Created ${planTypeInput.toUpperCase()} plan '${planNameInput.trim()}'.`);
      }
      resetPlanForm();
      await loadAll();
      onConfigUpdated?.();
    } catch (err: any) {
      setError(err?.message || 'Failed to save plan.');
    } finally {
      setPlanBusy(null);
    }
  };

  const handleTogglePlan = async (planType: 'holder' | 'vip', planId: string, nextActive: boolean) => {
    setPlanBusy(`${planType}_${planId}`);
    setError(null);
    setNotice(null);
    try {
      await toggleAdminPlanStatus({
        planType,
        planId,
        active: nextActive,
        reason: `${nextActive ? 'Activated' : 'Deactivated'} ${planType.toUpperCase()} plan ${planId}`,
      });
      setNotice(`Plan '${planId}' ${nextActive ? 'activated' : 'deactivated'}.`);
      await loadAll();
      onConfigUpdated?.();
    } catch (err: any) {
      setError(err?.message || 'Failed to toggle plan status.');
    } finally {
      setPlanBusy(null);
    }
  };

  const startEditHolderPlan = (lvl: HolderLevelTier) => {
    setPlanTypeInput('holder');
    setEditingPlanId(lvl.id);
    setPlanIdInput(lvl.id);
    setPlanNameInput(lvl.name);
    setPlanOrderInput(lvl.level);
    setPlanThresholdInput(lvl.minPurchasedBalance);
    setPlanColorInput(lvl.badgeColor || '#7655F6');
    setPlanPrivilegesInput((lvl.privileges || []).join(', '));
  };

  const startEditVipPlan = (tier: VipTierDefinition) => {
    setPlanTypeInput('vip');
    setEditingPlanId(tier.id);
    setPlanIdInput(tier.id);
    setPlanNameInput(tier.name);
    setPlanOrderInput(tier.rank);
    setPlanThresholdInput(tier.minLifetimeEligibleSpent);
    setPlanColorInput(tier.badgeColor || '#F59E0B');
    setPlanPrivilegesInput((tier.privileges || []).join(', '));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-[#2B2363]">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#7655F6]" />
          <span className="text-xs font-bold text-[#25213D] dark:text-white">
            Economy Governance {config ? `· Config v${config.version}` : ''}
          </span>
        </div>
        <Button variant="ghost" size="sm" leftIcon={<RefreshCw className="w-3.5 h-3.5" />} onClick={loadAll}>
          Refresh
        </Button>
      </div>

      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-1.5">
        {[
          { id: 'analytics' as const, label: 'Analytics', icon: BarChart3 },
          { id: 'config' as const, label: 'Rules & Pricing', icon: Settings },
          { id: 'plans' as const, label: `VIP & Holder Plans (${holderPlans.length + vipPlans.length})`, icon: Crown },
          { id: 'creators' as const, label: `Creators (${applications.length})`, icon: Users },
          { id: 'withdrawals' as const, label: `Withdrawals (${withdrawals.length})`, icon: Wallet },
          { id: 'orders' as const, label: `Orders (${orders.length})`, icon: ClipboardList },
          { id: 'decisions' as const, label: `Decisions (${decisions.length})`, icon: ShieldCheck },
        ].map(tab => {
          const Icon = tab.icon;
          const active = section === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSection(tab.id)}
              className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                active
                  ? 'bg-[#7655F6] text-white'
                  : 'bg-slate-100 dark:bg-[#130F35] text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#221B54]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {notice && (
        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs text-emerald-700 dark:text-emerald-300">
          {notice}
        </div>
      )}
      {error && (
        <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-xs text-rose-600 dark:text-rose-300">
          {error}
        </div>
      )}

      {/* 1. Analytics Snapshot */}
      {section === 'analytics' && analytics && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]">
              <div className="text-[11px] text-slate-500">DAU / WAU / MAU</div>
              <div className="text-sm font-bold text-[#25213D] dark:text-white tabular-nums mt-0.5">
                {analytics.users.dau} / {analytics.users.wau} / {analytics.users.mau}
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]">
              <div className="text-[11px] text-slate-500">Purchased Remaining</div>
              <div className="text-sm font-bold text-[#7655F6] tabular-nums mt-0.5">
                {analytics.diamonds.purchasedRemainingTotal.toLocaleString()} 💎
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]">
              <div className="text-[11px] text-slate-500">Reward Remaining</div>
              <div className="text-sm font-bold text-[#24C58A] tabular-nums mt-0.5">
                {analytics.diamonds.rewardRemainingTotal.toLocaleString()} 💎
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]">
              <div className="text-[11px] text-slate-500">Creator Payable</div>
              <div className="text-sm font-bold text-amber-600 dark:text-amber-400 tabular-nums mt-0.5">
                ${(
                  (analytics.creators.totalCreatorEarningsAvailableCents +
                    analytics.creators.totalCreatorEarningsReservedCents) /
                  100
                ).toFixed(2)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-1.5">
              <div className="font-bold text-[#25213D] dark:text-white">Diamond Circulation</div>
              <div className="flex justify-between">
                <span className="text-slate-500">Purchased Issued / Spent</span>
                <span className="font-semibold tabular-nums">
                  {analytics.diamonds.purchasedIssuedTotal.toLocaleString()} / {analytics.diamonds.purchasedSpentTotal.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Reward Issued / Spent</span>
                <span className="font-semibold tabular-nums">
                  {analytics.diamonds.rewardIssuedTotal.toLocaleString()} / {analytics.diamonds.rewardSpentTotal.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Gift Volume ({analytics.gifts.totalTransactions} tx)</span>
                <span className="font-semibold tabular-nums">
                  {analytics.gifts.totalVolumeDiamonds.toLocaleString()} 💎
                </span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-1.5">
              <div className="font-bold text-[#25213D] dark:text-white">Retention &amp; Cash Health</div>
              <div className="flex justify-between">
                <span className="text-slate-500">D1 / D7 / D30 Active %</span>
                <span className="font-semibold tabular-nums">
                  {analytics.users.retentionEstimate.day1ActivePct}% / {analytics.users.retentionEstimate.day7ActivePct}% / {analytics.users.retentionEstimate.day30ActivePct}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Gross Paid / Refunded Cash</span>
                <span className="font-semibold tabular-nums">
                  ${(analytics.businessHealth.grossPurchaseCashCents / 100).toFixed(2)} / ${(analytics.businessHealth.refundedPurchaseCashCents / 100).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Pending Hold / Recovery Debt</span>
                <span className="font-semibold tabular-nums">
                  ${(analytics.creators.totalCreatorEarningsPendingCents / 100).toFixed(2)} / ${((analytics.creators.totalCreatorRecoveryDebtCents || 0) / 100).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Platform Share / Creator Share</span>
                <span className="font-semibold tabular-nums">
                  ${(analytics.businessHealth.platformRevenueShareCents / 100).toFixed(2)} / ${(analytics.businessHealth.creatorShareObligationCents / 100).toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {analytics.businessHealth.notes.length > 0 && (
            <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-800 dark:text-amber-200 space-y-1">
              <div className="font-bold flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" /> Economy Health Notes
              </div>
              {analytics.businessHealth.notes.map((n, idx) => (
                <p key={idx}>• {n}</p>
              ))}
            </div>
          )}

          {auditLogs.length > 0 && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  Recent Audit Logs
                </span>
                <select
                  value={auditActionFilter}
                  onChange={e => setAuditActionFilter(e.target.value)}
                  className="px-2 py-1 rounded-lg bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[11px]"
                >
                  <option value="all">All Actions</option>
                  {Array.from(new Set(auditLogs.map(l => l.action))).map(actionName => (
                    <option key={actionName} value={actionName}>
                      {actionName}
                    </option>
                  ))}
                </select>
              </div>
              <div className="max-h-40 overflow-y-auto divide-y divide-slate-100 dark:divide-[#2B2363] rounded-xl border border-slate-200 dark:border-[#2B2363] px-3">
                {auditLogs
                  .filter(log => auditActionFilter === 'all' || log.action === auditActionFilter)
                  .slice(0, 15)
                  .map(log => (
                    <div key={log.id} className="py-2 text-xs flex items-center justify-between gap-2">
                      <span className="truncate font-medium text-[#25213D] dark:text-slate-200">
                        {log.summary}
                      </span>
                      <span className="text-[10px] text-slate-400 shrink-0">{log.action}</span>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 2. Dynamic Economy Config Editor */}
      {section === 'config' && (
        <div className="space-y-3 text-xs">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <label className="space-y-1">
              <span className="font-semibold text-slate-600 dark:text-slate-300 block">
                Daily Active Mins
              </span>
              <input
                type="number"
                min={1}
                value={dailyMins}
                onChange={e => setDailyMins(Number(e.target.value))}
                className="w-full min-h-[40px] px-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-slate-600 dark:text-slate-300 block">
                Daily Reward 💎
              </span>
              <input
                type="number"
                min={0}
                value={dailyReward}
                onChange={e => setDailyReward(Number(e.target.value))}
                className="w-full min-h-[40px] px-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-slate-600 dark:text-slate-300 block">
                Weekly Streak 💎
              </span>
              <input
                type="number"
                min={0}
                value={weeklyReward}
                onChange={e => setWeeklyReward(Number(e.target.value))}
                className="w-full min-h-[40px] px-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-slate-600 dark:text-slate-300 block">
                Monthly 20d 💎
              </span>
              <input
                type="number"
                min={0}
                value={monthlyReward}
                onChange={e => setMonthlyReward(Number(e.target.value))}
                className="w-full min-h-[40px] px-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <label className="space-y-1">
              <span className="font-semibold text-slate-600 dark:text-slate-300 block">
                Holder Calculation Method
              </span>
              <select
                value={holderMethod}
                onChange={e => setHolderMethod(e.target.value as HolderCalculationMethod)}
                className="w-full min-h-[40px] px-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]"
              >
                <option value="rolling_7d_avg">Rolling 7-Day Average (Recommended)</option>
                <option value="rolling_14d_avg">Rolling 14-Day Average</option>
                <option value="monthly_snapshot">Monthly Snapshot</option>
                <option value="instant">Instant Purchased Balance</option>
              </select>
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-slate-600 dark:text-slate-300 block">
                Creator Revenue Share (%)
              </span>
              <input
                type="number"
                min={0}
                max={80}
                value={creatorSharePct}
                onChange={e => setCreatorSharePct(Number(e.target.value))}
                className="w-full min-h-[40px] px-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <label className="space-y-1">
              <span className="font-semibold text-slate-600 dark:text-slate-300 block">
                Net Cents / Purchased 💎
              </span>
              <input
                type="number"
                step="0.05"
                min="0.05"
                value={diamondNetCents}
                onChange={e => setDiamondNetCents(Number(e.target.value))}
                className="w-full min-h-[40px] px-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-slate-600 dark:text-slate-300 block">
                Min Withdraw (PKR)
              </span>
              <input
                type="number"
                min={100}
                value={minWithdrawPkr}
                onChange={e => setMinWithdrawPkr(Number(e.target.value))}
                className="w-full min-h-[40px] px-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-slate-600 dark:text-slate-300 block">
                Min Withdraw (USD cents)
              </span>
              <input
                type="number"
                min={100}
                value={minWithdrawUsdCents}
                onChange={e => setMinWithdrawUsdCents(Number(e.target.value))}
                className="w-full min-h-[40px] px-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]"
              />
            </label>
          </div>

          <div className="flex flex-wrap gap-4 py-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={altModelEnabled}
                onChange={e => setAltModelEnabled(e.target.checked)}
                className="accent-[#7655F6]"
              />
              <span>Enable Experimental Graduated Reward Model (Off by default)</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={discountsEnabled}
                onChange={e => setDiscountsEnabled(e.target.checked)}
                className="accent-[#7655F6]"
              />
              <span>Enable VIP Tier Gift Discounts (Off by default)</span>
            </label>
          </div>

          {discountsEnabled && (
            <label className="block space-y-1 max-w-xs">
              <span className="font-semibold text-slate-600 dark:text-slate-300 block">
                Max Discount Cap (%)
              </span>
              <input
                type="number"
                min={0}
                max={50}
                value={maxDiscountPct}
                onChange={e => setMaxDiscountPct(Number(e.target.value))}
                className="w-full min-h-[40px] px-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]"
              />
            </label>
          )}

          <label className="block space-y-1">
            <span className="font-semibold text-slate-600 dark:text-slate-300 block">
              Audit Log Reason
            </span>
            <input
              type="text"
              value={changeReason}
              onChange={e => setChangeReason(e.target.value)}
              className="w-full min-h-[40px] px-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]"
            />
          </label>

          <div className="flex justify-end">
            <Button variant="primary" size="sm" isLoading={saving} onClick={handleSaveConfig}>
              Publish Config Version
            </Button>
          </div>
        </div>
      )}

      {/* 2B. VIP & Holder Plan Management CRUD */}
      {section === 'plans' && (
        <div className="space-y-4 text-xs">
          <form
            onSubmit={handleSavePlan}
            className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-[#25213D] dark:text-white flex items-center gap-1.5">
                <Plus className="w-3.5 h-3.5 text-[#7655F6]" />
                {editingPlanId ? `Edit ${planTypeInput.toUpperCase()} Plan: ${editingPlanId}` : 'Create VIP or Holder Plan'}
              </span>
              {editingPlanId && (
                <button
                  type="button"
                  onClick={resetPlanForm}
                  className="text-[11px] font-semibold text-slate-500 hover:underline cursor-pointer"
                >
                  Cancel Edit
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <select
                value={planTypeInput}
                disabled={Boolean(editingPlanId)}
                onChange={e => setPlanTypeInput(e.target.value as 'holder' | 'vip')}
                className="min-h-[40px] px-3 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363]"
              >
                <option value="holder">Holder Level</option>
                <option value="vip">Lifetime VIP Tier</option>
              </select>
              <input
                type="text"
                required
                disabled={Boolean(editingPlanId)}
                placeholder="ID (e.g. holder_7 or royal_vip)"
                value={planIdInput}
                onChange={e => setPlanIdInput(e.target.value)}
                className="min-h-[40px] px-3 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363]"
              />
              <input
                type="text"
                required
                placeholder="Display Name"
                value={planNameInput}
                onChange={e => setPlanNameInput(e.target.value)}
                className="min-h-[40px] px-3 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363]"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <label className="space-y-1">
                <span className="text-[11px] text-slate-500 block">
                  {planTypeInput === 'holder' ? 'Level #' : 'Rank #'}
                </span>
                <input
                  type="number"
                  min={1}
                  max={50}
                  required
                  value={planOrderInput}
                  onChange={e => setPlanOrderInput(Number(e.target.value))}
                  className="w-full min-h-[40px] px-3 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363]"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[11px] text-slate-500 block">
                  {planTypeInput === 'holder' ? 'Min Purchased Balance' : 'Min Lifetime Spent'}
                </span>
                <input
                  type="number"
                  min={0}
                  required
                  value={planThresholdInput}
                  onChange={e => setPlanThresholdInput(Number(e.target.value))}
                  className="w-full min-h-[40px] px-3 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363]"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[11px] text-slate-500 block">Badge Color (hex)</span>
                <input
                  type="text"
                  value={planColorInput}
                  onChange={e => setPlanColorInput(e.target.value)}
                  className="w-full min-h-[40px] px-3 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] font-mono"
                />
              </label>
            </div>
            <input
              type="text"
              placeholder="Privileges (comma-separated, e.g. Custom Frame, Priority Support)"
              value={planPrivilegesInput}
              onChange={e => setPlanPrivilegesInput(e.target.value)}
              className="w-full min-h-[40px] px-3 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363]"
            />
            <div className="flex justify-end">
              <Button type="submit" variant="primary" size="sm" isLoading={planBusy === 'save_plan'}>
                {editingPlanId ? 'Save Plan Changes' : 'Create Plan'}
              </Button>
            </div>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-2">
              <div className="font-bold text-[#25213D] dark:text-white">Holder Levels</div>
              {holderPlans.map(lvl => {
                const isActive = lvl.active !== false;
                return (
                  <div
                    key={lvl.id}
                    className={`p-3 rounded-2xl border space-y-1.5 ${
                      isActive
                        ? 'bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363]'
                        : 'opacity-65 bg-slate-100 dark:bg-[#0f0c29] border-dashed border-slate-300 dark:border-[#2B2363]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-bold">
                      <span style={{ color: lvl.badgeColor }}>
                        L{lvl.level} · {lvl.name} {!isActive ? '(Inactive)' : ''}
                      </span>
                      <span className="tabular-nums">{lvl.minPurchasedBalance.toLocaleString()} 💎</span>
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {lvl.privileges.join(' · ') || 'No privileges configured'}
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                      <Button variant="ghost" size="sm" onClick={() => startEditHolderPlan(lvl)}>
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        isLoading={planBusy === `holder_${lvl.id}`}
                        onClick={() => handleTogglePlan('holder', lvl.id, !isActive)}
                      >
                        {isActive ? 'Deactivate' : 'Activate'}
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="space-y-2">
              <div className="font-bold text-[#25213D] dark:text-white">Lifetime VIP Tiers</div>
              {vipPlans.map(tier => {
                const isActive = tier.active !== false;
                return (
                  <div
                    key={tier.id}
                    className={`p-3 rounded-2xl border space-y-1.5 ${
                      isActive
                        ? 'bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363]'
                        : 'opacity-65 bg-slate-100 dark:bg-[#0f0c29] border-dashed border-slate-300 dark:border-[#2B2363]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-bold">
                      <span style={{ color: tier.badgeColor }}>
                        R{tier.rank} · {tier.name} {!isActive ? '(Inactive)' : ''}
                      </span>
                      <span className="tabular-nums">{tier.minLifetimeEligibleSpent.toLocaleString()} 💎 spent</span>
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {tier.privileges.join(' · ') || 'No privileges configured'}
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                      <Button variant="ghost" size="sm" onClick={() => startEditVipPlan(tier)}>
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        isLoading={planBusy === `vip_${tier.id}`}
                        onClick={() => handleTogglePlan('vip', tier.id, !isActive)}
                      >
                        {isActive ? 'Deactivate' : 'Activate'}
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-1.5">
            <div className="font-bold text-[#25213D] dark:text-white">Recent Plan Audit Logs</div>
            {auditLogs.filter(a => a.action === 'plan_created' || a.action === 'plan_updated').length === 0 ? (
              <p className="text-slate-500">No plan modifications logged yet.</p>
            ) : (
              auditLogs
                .filter(a => a.action === 'plan_created' || a.action === 'plan_updated')
                .slice(0, 8)
                .map(log => (
                  <div key={log.id} className="flex justify-between gap-2 border-b border-slate-200/50 dark:border-[#2B2363] pb-1">
                    <span className="truncate">{log.summary}</span>
                    <span className="text-slate-500 shrink-0">v{log.newVersion ?? '?'}</span>
                  </div>
                ))
            )}
          </div>
        </div>
      )}

      {/* 3. Creator Applications Review */}
      {section === 'creators' && (
        <div className="space-y-2.5 max-h-72 overflow-y-auto">
          {applications.length === 0 ? (
            <p className="text-xs text-slate-500 py-6 text-center">No creator applications submitted yet.</p>
          ) : (
            applications.map(app => (
              <div
                key={app.uid}
                className="p-3 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] flex flex-wrap items-center justify-between gap-2 text-xs"
              >
                <div className="min-w-0">
                  <div className="font-bold text-[#25213D] dark:text-white truncate">
                    {app.displayName} ({app.payoutCountry})
                  </div>
                  <div className="text-slate-500 dark:text-slate-400">
                    Age {app.declaredAge ?? 'Exception'} · {app.accountAgeDaysAtApply}d acct · {app.followersCountAtApply} followers · ID: {app.identityVerificationStatus} ·{' '}
                    <span className="font-semibold capitalize">{app.status.replace('_', ' ')}</span>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <Button
                    variant="primary"
                    size="sm"
                    leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
                    onClick={() => handleReviewCreator(app.uid, 'approve')}
                  >
                    Approve
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    leftIcon={<XCircle className="w-3.5 h-3.5" />}
                    onClick={() => handleReviewCreator(app.uid, 'reject')}
                  >
                    Reject
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    leftIcon={<AlertTriangle className="w-3.5 h-3.5 text-amber-500" />}
                    onClick={() => handleReviewCreator(app.uid, 'suspend')}
                  >
                    Suspend
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* 4. Withdrawal Requests Queue */}
      {section === 'withdrawals' && (
        <div className="space-y-2.5 max-h-72 overflow-y-auto">
          {withdrawals.length === 0 ? (
            <p className="text-xs text-slate-500 py-6 text-center">No withdrawal requests found.</p>
          ) : (
            withdrawals.map(wd => {
              const revealed = revealedPayoutsById[wd.id];
              return (
                <div
                  key={wd.id}
                  className="p-3 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="font-bold text-[#25213D] dark:text-white">
                        {wd.creatorName} · ${(wd.amountUsdCents / 100).toFixed(2)} ({wd.currency} {wd.amountLocal})
                      </div>
                      <div className="text-slate-500 dark:text-slate-400">
                        {wd.payoutMethod} ({wd.payoutDestinationMasked}) · Status:{' '}
                        <span className="font-semibold capitalize">{wd.status.replace('_', ' ')}</span>
                        {wd.externalPayoutRef ? ` · Ref: ${wd.externalPayoutRef}` : ''}
                      </div>
                      {revealed && (
                        <div className="mt-1 px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-800 dark:text-amber-200 font-mono text-[11px] break-all">
                          Destination: {revealed}
                        </div>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {wd.hasEncryptedDestination && (
                        <Button
                          variant="ghost"
                          size="sm"
                          isLoading={revealingId === wd.id}
                          onClick={() => {
                            if (revealed) {
                              setRevealedPayoutsById(prev => {
                                const next = { ...prev };
                                delete next[wd.id];
                                return next;
                              });
                            } else {
                              void handleRevealPayout(wd.id);
                            }
                          }}
                        >
                          {revealed ? 'Hide Details' : 'Reveal Details'}
                        </Button>
                      )}
                      {wd.status === 'pending_review' && (
                        <>
                          <Button variant="primary" size="sm" onClick={() => handleWithdrawalAction(wd.id, 'approved')}>
                            Approve
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleWithdrawalAction(wd.id, 'rejected')}>
                            Reject
                          </Button>
                        </>
                      )}
                      {(wd.status === 'approved' || wd.status === 'processing') && (
                        <>
                          <input
                            type="text"
                            placeholder="External payout ref"
                            value={payoutRefsById[wd.id] || ''}
                            onChange={e =>
                              setPayoutRefsById(prev => ({ ...prev, [wd.id]: e.target.value }))
                            }
                            className="min-h-[32px] px-2.5 rounded-lg bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-xs"
                          />
                          <Button
                            variant="primary"
                            size="sm"
                            disabled={!(payoutRefsById[wd.id] || '').trim()}
                            onClick={() => handleWithdrawalAction(wd.id, 'paid')}
                          >
                            Mark Paid
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleWithdrawalAction(wd.id, 'failed')}>
                            Mark Failed
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* 5. Diamond Orders & Refunds Audit */}
      {section === 'orders' && (
        <div className="space-y-2.5 max-h-72 overflow-y-auto">
          {orders.length === 0 ? (
            <p className="text-xs text-slate-500 py-6 text-center">No Diamond purchase orders recorded yet.</p>
          ) : (
            orders.map(ord => (
              <div
                key={ord.id}
                className="p-3 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] flex flex-wrap items-center justify-between gap-2 text-xs"
              >
                <div className="min-w-0">
                  <div className="font-bold text-[#25213D] dark:text-white truncate">
                    {ord.packageName} ({ord.diamonds + (ord.bonusDiamonds || 0)} 💎) · {ord.provider.toUpperCase()}
                  </div>
                  <div className="text-slate-500 dark:text-slate-400">
                    Order {ord.id.slice(0, 14)} · {ord.currency}{' '}
                    {ord.currency === 'USD' ? `$${(ord.amountCents / 100).toFixed(2)}` : `${Math.round(ord.amountCents / 100)}`}
                    {ord.refundedAmountCents ? ` · Refunded: ${(ord.refundedAmountCents / 100).toFixed(2)}` : ''}
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold capitalize bg-slate-200/70 dark:bg-[#221B54] text-[#25213D] dark:text-white">
                  {ord.status.replace(/_/g, ' ')}
                </span>
              </div>
            ))
          )}
        </div>
      )}

      {/* 6. Unresolved Business Decisions */}
      {section === 'decisions' && (
        <div className="space-y-2 max-h-72 overflow-y-auto">
          {decisions.map(d => (
            <div
              key={d.id}
              className="p-3 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-xs space-y-1"
            >
              <div className="font-bold text-[#25213D] dark:text-white">{d.topic}</div>
              <div className="text-slate-600 dark:text-slate-300">
                <span className="font-semibold">Live: </span>
                {d.currentBehavior}
              </div>
              <div className="text-amber-700 dark:text-amber-300">
                <span className="font-semibold">Proposed: </span>
                {d.proposedOption}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
