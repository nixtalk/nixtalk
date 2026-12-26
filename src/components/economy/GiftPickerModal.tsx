import React, { useEffect, useMemo, useState } from 'react';
import {
  Gift,
  Gem,
  Crown,
  Lock,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Minus,
  Plus,
  Sparkles,
} from 'lucide-react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { SmartSelect } from '../common/SmartSelect';
import { auth } from '../../lib/firebase';
import { fetchReadOnlyEconomySummary } from '../../lib/economyReadOnlyFallback';
import {
  fetchEconomySummary,
  generateClientIdempotencyKey,
  sendVirtualGift,
} from '../../lib/economyService';
import {
  DEFAULT_GIFT_CATALOG,
  isVipRankSufficient,
  resolveGiftDiscountPct,
} from '../../lib/economyConfig';
import { filterGiftCatalogItems } from '../../lib/diamondPrestigeConfig';
import type {
  EconomySummaryResponse,
  GiftCatalogItem,
  GiftTransactionRecord,
} from '../../types/economy';

export interface GiftRecipientOption {
  uid: string;
  name: string;
  roleLabel?: string;
}

interface GiftPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  contextType: 'private_chat' | 'voice_room' | 'user_profile' | 'creator_profile';
  contextId?: string;
  recipients: GiftRecipientOption[];
  initialRecipientUid?: string;
  onGiftSent?: (gift: GiftTransactionRecord) => void;
  onOpenWallet?: () => void;
}

export const GiftPickerModal: React.FC<GiftPickerModalProps> = ({
  isOpen,
  onClose,
  contextType,
  contextId,
  recipients,
  initialRecipientUid,
  onGiftSent,
  onOpenWallet,
}) => {
  const [summary, setSummary] = useState<EconomySummaryResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const [selectedRecipientUid, setSelectedRecipientUid] = useState<string>(
    initialRecipientUid || recipients[0]?.uid || ''
  );
  const [selectedGiftId, setSelectedGiftId] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | GiftCatalogItem['category']>('all');
  const [quantity, setQuantity] = useState<number>(1);
  const [fundingSource, setFundingSource] = useState<'purchased_first' | 'reward_first' | 'purchased_only'>('purchased_first');
  const [confirmStep, setConfirmStep] = useState(false);
  const [pendingIdempotencyKey, setPendingIdempotencyKey] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [isReadOnlyFallback, setIsReadOnlyFallback] = useState(false);
  const [failedImageIds, setFailedImageIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!isOpen) return;
    setError(null);
    setSuccessMsg(null);
    setConfirmStep(false);
    setPendingIdempotencyKey(null);
    setIsReadOnlyFallback(false);
    setSelectedCategory('all');
    setQuantity(1);
    setSelectedRecipientUid(initialRecipientUid || recipients[0]?.uid || '');
    setLoading(true);
    fetchEconomySummary()
      .then(res => {
        setSummary(res);
        const firstEligible = res.gifts.find(
          g =>
            g.active &&
            (!g.isRoomOnly || contextType === 'voice_room') &&
            (!g.limitedUntil || Date.parse(g.limitedUntil) >= Date.now())
        );
        setSelectedGiftId(prev => prev || firstEligible?.id || res.gifts[0]?.id || '');
      })
      .catch(async err => {
        const uid = auth.currentUser?.uid;
        if (err?.code === 'firestore_permission_denied' && uid && uid !== 'user_current') {
          try {
            const fallback = await fetchReadOnlyEconomySummary(uid);
            setSummary(fallback);
            setIsReadOnlyFallback(true);
            const fallbackGifts = fallback.gifts.length > 0 ? fallback.gifts : DEFAULT_GIFT_CATALOG;
            const firstEligible = fallbackGifts.find(
              g => g.active && (!g.isRoomOnly || contextType === 'voice_room')
            );
            setSelectedGiftId(prev => prev || firstEligible?.id || fallbackGifts[0]?.id || '');
            return;
          } catch {
            // Fall through to honest error state below
          }
        }
        setError(err?.message || 'Could not load Diamond wallet.');
      })
      .finally(() => setLoading(false));
  }, [isOpen, contextType, initialRecipientUid]);

  const selectedGift: GiftCatalogItem | undefined = useMemo(
    () => summary?.gifts.find(g => g.id === selectedGiftId),
    [summary, selectedGiftId]
  );

  const selectedRecipient = useMemo(
    () => recipients.find(r => r.uid === selectedRecipientUid) || recipients[0],
    [recipients, selectedRecipientUid]
  );

  const giftEligibility = (gift: GiftCatalogItem): { allowed: boolean; reason?: string } => {
    if (!summary) return { allowed: false, reason: 'Loading...' };
    if (gift.limitedUntil && Date.parse(gift.limitedUntil) < Date.now()) {
      return { allowed: false, reason: 'Offer expired' };
    }
    if (gift.isRoomOnly && contextType !== 'voice_room') {
      return { allowed: false, reason: 'Voice Rooms only' };
    }
    if (gift.minVipTier && !isVipRankSufficient(summary.wallet.vipTier, gift.minVipTier)) {
      return { allowed: false, reason: `Requires ${gift.minVipTier.replace('_', ' ')}` };
    }
    if (typeof gift.minHolderLevel === 'number' && summary.wallet.holderLevel < gift.minHolderLevel) {
      return { allowed: false, reason: `Requires Holder ${gift.minHolderLevel}` };
    }
    return { allowed: true };
  };

  const pricing = useMemo(() => {
    if (!summary || !selectedGift) {
      return { discountPct: 0, unitFinalCost: 0, totalCost: 0 };
    }
    const discountPct = resolveGiftDiscountPct(
      selectedGift,
      summary.wallet.holderLevel,
      summary.wallet.vipTier,
      summary.benefitPolicy
    );
    const unitFinalCost = Math.max(1, Math.round(selectedGift.diamondCost * (1 - discountPct / 100)));
    return {
      discountPct,
      unitFinalCost,
      totalCost: unitFinalCost * quantity,
    };
  }, [summary, selectedGift, quantity]);

  const availableForFunding = useMemo(() => {
    if (!summary) return 0;
    if (fundingSource === 'purchased_only') {
      return summary.wallet.purchasedDiamondsBalance;
    }
    return summary.wallet.spendableDiamondBalance;
  }, [summary, fundingSource]);

  const canAfford = pricing.totalCost > 0 && availableForFunding >= pricing.totalCost;

  const filteredGifts = useMemo(() => {
    const sourceGifts = summary?.gifts || [];
    return filterGiftCatalogItems(sourceGifts, {
      category: selectedCategory,
      includeExpired: true,
    });
  }, [summary, selectedCategory]);

  const handleOpenConfirm = () => {
    if (isReadOnlyFallback || !selectedGift || !selectedRecipientUid || !canAfford) return;
    setError(null);
    setPendingIdempotencyKey(generateClientIdempotencyKey('gift'));
    setConfirmStep(true);
  };

  const handleSendGift = async () => {
    if (!selectedGift || !selectedRecipientUid || submitting) return;
    setSubmitting(true);
    setError(null);
    setSuccessMsg(null);
    const idempotencyKey = pendingIdempotencyKey || generateClientIdempotencyKey('gift');
    if (!pendingIdempotencyKey) {
      setPendingIdempotencyKey(idempotencyKey);
    }
    try {
      const res = await sendVirtualGift({
        recipientUid: selectedRecipientUid,
        giftId: selectedGift.id,
        quantity,
        contextType,
        contextId,
        fundingSource,
        idempotencyKey,
      });
      setConfirmStep(false);
      setPendingIdempotencyKey(null);
      setSuccessMsg(
        `Sent ${quantity}x ${selectedGift.icon} ${selectedGift.name} to ${res.gift.recipientName}!`
      );
      const refreshed = await fetchEconomySummary().catch(() => null);
      if (refreshed) setSummary(refreshed);
      onGiftSent?.(res.gift);
      window.setTimeout(() => {
        onClose();
      }, 1100);
    } catch (err: any) {
      setError(err?.message || 'Unable to send gift.');
    } finally {
      setSubmitting(false);
    }
  };

  const categoryOptions: Array<{ id: 'all' | GiftCatalogItem['category']; label: string }> = [
    { id: 'all', label: 'All' },
    { id: 'social', label: 'Social' },
    { id: 'celebration', label: 'Celebrate' },
    { id: 'luxury', label: 'Luxury' },
    { id: 'vip', label: 'VIP' },
    { id: 'room', label: 'Room' },
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={confirmStep ? 'Confirm Gift Purchase' : 'Send Virtual Gift'} maxWidth="md">
      <div className="space-y-4">
        {loading && !summary ? (
          <div className="py-10 flex flex-col items-center justify-center gap-2 text-slate-500 dark:text-slate-400">
            <Loader2 className="w-6 h-6 animate-spin text-[#7655F6]" />
            <span className="text-xs font-medium">Loading gifts and balances...</span>
          </div>
        ) : confirmStep && selectedGift ? (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2.5 text-xs">
              <div className="flex items-center gap-3">
                <span className="text-3xl leading-none">{selectedGift.icon}</span>
                <div>
                  <div className="text-sm font-bold text-[#25213D] dark:text-white">
                    {quantity}x {selectedGift.name}
                  </div>
                  <div className="text-slate-500 dark:text-slate-400">
                    To {selectedRecipient?.name || 'Recipient'} · {contextType.replace(/_/g, ' ')}
                  </div>
                </div>
              </div>
              <div className="border-t border-slate-200 dark:border-[#2B2363] pt-2.5 space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Funding source</span>
                  <span className="font-semibold text-[#25213D] dark:text-white capitalize">
                    {fundingSource.replace(/_/g, ' ')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Unit cost</span>
                  <span className="font-semibold tabular-nums">{pricing.unitFinalCost.toLocaleString()} 💎</span>
                </div>
                {pricing.discountPct > 0 && (
                  <div className="flex justify-between text-[#24C58A]">
                    <span>Tier discount</span>
                    <span className="font-semibold">{pricing.discountPct}%</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-bold text-[#25213D] dark:text-white pt-1 border-t border-slate-200/70 dark:border-[#2B2363]">
                  <span>Total charge</span>
                  <span className="tabular-nums">{pricing.totalCost.toLocaleString()} 💎</span>
                </div>
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-xs text-rose-600 dark:text-rose-300 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="flex items-center justify-end gap-2">
              <Button
                variant="ghost"
                size="sm"
                disabled={submitting}
                onClick={() => {
                  setConfirmStep(false);
                  setPendingIdempotencyKey(null);
                  setError(null);
                }}
              >
                Back
              </Button>
              <Button
                variant="primary"
                size="sm"
                leftIcon={<Gift className="w-4 h-4" />}
                isLoading={submitting}
                disabled={submitting}
                onClick={handleSendGift}
              >
                Confirm &amp; Send ({pricing.totalCost.toLocaleString()} 💎)
              </Button>
            </div>
          </div>
        ) : (
          <>
            {isReadOnlyFallback && (
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-800 dark:text-amber-200 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  <strong>Read-only catalog preview:</strong> Sending gifts is disabled because server-side Firestore IAM access is unavailable on Starter Tier.
                </span>
              </div>
            )}

            {/* Recipient Selector (for multi-participant Voice Rooms) */}
            {recipients.length > 1 ? (
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 block">
                  Recipient
                </label>
                <SmartSelect
                  value={selectedRecipientUid}
                  onChange={val => {
                    setSelectedRecipientUid(val);
                    setConfirmStep(false);
                  }}
                  options={recipients.map(r => ({
                    value: r.uid,
                    label: `${r.name}${r.roleLabel ? ` (${r.roleLabel})` : ''}`,
                  }))}
                  placeholder="Select recipient"
                  ariaLabel="Select gift recipient"
                />
              </div>
            ) : recipients[0] ? (
              <div className="flex items-center justify-between text-xs px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]">
                <span className="text-slate-500 dark:text-slate-400">Sending to</span>
                <span className="font-bold text-[#25213D] dark:text-white">
                  {recipients[0].name}
                </span>
              </div>
            ) : (
              <div className="text-xs text-rose-500 p-3 rounded-xl bg-rose-500/10">
                No eligible recipient found in this conversation.
              </div>
            )}

            {/* Live Ledger Balances Bar */}
            {summary && (
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2.5 rounded-xl bg-[#F5F3FF] dark:bg-[#221B54] border border-[#7655F6]/25">
                  <div className="text-[10px] font-semibold text-slate-500 dark:text-slate-300">
                    Spendable
                  </div>
                  <div className="text-sm font-bold text-[#7655F6] dark:text-[#a085ff] tabular-nums">
                    {summary.wallet.spendableDiamondBalance.toLocaleString()} 💎
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]">
                  <div className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                    Purchased
                  </div>
                  <div className="text-sm font-bold text-[#25213D] dark:text-white tabular-nums">
                    {summary.wallet.purchasedDiamondsBalance.toLocaleString()}
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]">
                  <div className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                    Reward
                  </div>
                  <div className="text-sm font-bold text-[#24C58A] tabular-nums">
                    {summary.wallet.rewardDiamondsBalance.toLocaleString()}
                  </div>
                </div>
              </div>
            )}

            {/* Funding Preference Selector */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-600 dark:text-slate-300">
                  Funding Source
                </span>
                {onOpenWallet && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenWallet();
                    }}
                    className="min-h-[32px] px-2 text-xs font-semibold text-[#7655F6] hover:underline cursor-pointer"
                  >
                    Get Diamonds
                  </button>
                )}
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { id: 'purchased_first' as const, label: 'Purchased First' },
                  { id: 'reward_first' as const, label: 'Rewards First' },
                  { id: 'purchased_only' as const, label: 'Purchased Only' },
                ].map(opt => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setFundingSource(opt.id);
                      setConfirmStep(false);
                    }}
                    className={`min-h-[44px] px-2 py-1.5 rounded-xl text-[11px] font-semibold border transition-colors cursor-pointer ${
                      fundingSource === opt.id
                        ? 'bg-[#7655F6] text-white border-[#7655F6]'
                        : 'bg-white dark:bg-[#130F35] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#2B2363]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Purchased Diamonds support eligible Creators (50/50 revenue share) &amp; advance Lifetime VIP. Reward Diamonds are spendable gifts without cash payout.
              </p>
            </div>

            {/* Category Filter Row */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
              {categoryOptions.map(cat => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`min-h-[34px] px-3 rounded-xl text-[11px] font-semibold shrink-0 border transition-colors cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-[#7655F6] text-white border-[#7655F6]'
                      : 'bg-slate-50 dark:bg-[#130F35] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#2B2363]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Gift Catalog Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 max-h-60 overflow-y-auto pr-0.5">
              {filteredGifts.length === 0 ? (
                <div className="col-span-full py-6 text-center text-xs text-slate-500 dark:text-slate-400">
                  No gifts in this category right now.
                </div>
              ) : (
                filteredGifts.map(gift => {
                  const elig = giftEligibility(gift);
                  const isSelected = selectedGiftId === gift.id;
                  return (
                    <button
                      key={gift.id}
                      type="button"
                      disabled={!elig.allowed}
                      onClick={() => {
                        setSelectedGiftId(gift.id);
                        setConfirmStep(false);
                      }}
                      className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center gap-1 relative min-h-[88px] ${
                        !elig.allowed
                          ? 'opacity-50 bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] cursor-not-allowed'
                          : isSelected
                          ? 'bg-[#F5F3FF] dark:bg-[#221B54] border-[#7655F6] ring-1 ring-[#7655F6] cursor-pointer'
                          : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] hover:border-[#7655F6]/60 cursor-pointer'
                      }`}
                    >
                      {gift.isVipOnly && (
                        <Crown className="w-3.5 h-3.5 text-amber-500 absolute top-2 right-2" />
                      )}
                      {!elig.allowed && (
                        <Lock className="w-3.5 h-3.5 text-slate-400 absolute top-2 left-2" />
                      )}
                      {gift.animationKey && (
                        <span
                          className="absolute bottom-1.5 right-1.5 text-[#7655F6]/80"
                          title={`Animation preview: ${gift.animationKey.replace(/_/g, ' ')}`}
                        >
                          <Sparkles className="w-3 h-3" />
                        </span>
                      )}
                      {gift.imageUrl && !failedImageIds[gift.id] ? (
                        <img
                          src={gift.imageUrl}
                          alt={gift.name}
                          onError={() => setFailedImageIds(prev => ({ ...prev, [gift.id]: true }))}
                          className="w-9 h-9 object-contain my-0.5 rounded-lg"
                          loading="lazy"
                        />
                      ) : (
                        <span className="text-2xl leading-none py-1">{gift.icon}</span>
                      )}
                      <span className="text-xs font-bold text-[#25213D] dark:text-white truncate max-w-full">
                        {gift.name}
                      </span>
                      <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-400 tabular-nums">
                        {gift.diamondCost.toLocaleString()} 💎
                      </span>
                      <span className="text-[9px] font-medium text-slate-500 dark:text-slate-400">
                        {gift.isVipOnly ? 'Purchased only' : 'Purchased / Reward'}
                      </span>
                      {!elig.allowed && elig.reason && (
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">
                          {elig.reason}
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>

            {/* Quantity & Cost Summary */}
            {selectedGift && (
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Qty
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="w-11 h-11 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] flex items-center justify-center cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center text-sm font-bold tabular-nums text-[#25213D] dark:text-white">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(q => Math.min(99, q + 1))}
                    className="w-11 h-11 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] flex items-center justify-center cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-right">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Total {pricing.discountPct > 0 ? `(${pricing.discountPct}% tier discount)` : ''}
                  </div>
                  <div className="text-base font-bold text-[#25213D] dark:text-white tabular-nums flex items-center justify-end gap-1">
                    <Gem className="w-4 h-4 text-amber-500" />
                    <span>{pricing.totalCost.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            )}

            {error && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-xs text-rose-600 dark:text-rose-300 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {successMsg && (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-2 font-semibold">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-1">
              <Button variant="ghost" size="sm" onClick={onClose}>
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                leftIcon={<Gift className="w-4 h-4" />}
                disabled={
                  isReadOnlyFallback ||
                  !selectedRecipientUid ||
                  !selectedGift ||
                  !giftEligibility(selectedGift).allowed ||
                  !canAfford
                }
                onClick={handleOpenConfirm}
              >
                {isReadOnlyFallback
                  ? 'Sending Unavailable (Read-Only)'
                  : canAfford
                  ? `Review & Send (${pricing.totalCost.toLocaleString()})`
                  : 'Insufficient Diamonds'}
              </Button>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
};
