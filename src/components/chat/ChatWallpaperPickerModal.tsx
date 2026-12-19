import React, { useState, useMemo } from 'react';
import { Check, Sparkles, Sliders, RotateCcw, Wand2, Sun, Moon } from 'lucide-react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import {
  AUTO_CONTEXT_WALLPAPER_ID,
  CHAT_WALLPAPERS,
  ChatWallpaperKind,
  ConversationWallpaperMeta,
  MIN_WALLPAPER_DIM,
  MAX_WALLPAPER_DIM,
  clampWallpaperDim,
  resolveConversationContextWallpaper,
  resolveWallpaperPreset,
} from '../../data/chatWallpapers';
import { ChatWallpaperLayer } from './ChatWallpaperLayer';
import { useTheme } from '../../context/ThemeContext';

interface ChatWallpaperPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: 'conversation' | 'global_default';
  currentWallpaperValue?: string | null;
  currentDimPercent?: number;
  conversationMeta?: ConversationWallpaperMeta | null;
  isSaving?: boolean;
  onSelectWallpaper: (presetId: string) => Promise<void> | void;
  onUpdateDimPercent?: (dimPercent: number) => Promise<void> | void;
  onClearWallpaper?: () => Promise<void> | void;
}

export const ChatWallpaperPickerModal: React.FC<ChatWallpaperPickerModalProps> = ({
  isOpen,
  onClose,
  mode,
  currentWallpaperValue,
  currentDimPercent = 0,
  conversationMeta,
  isSaving = false,
  onSelectWallpaper,
  onUpdateDimPercent,
  onClearWallpaper,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const contextRecommendedPreset = useMemo(
    () => resolveConversationContextWallpaper(conversationMeta),
    [conversationMeta]
  );

  const initialToken = useMemo(() => {
    const trimmed = String(currentWallpaperValue || '').trim();
    if (!trimmed || trimmed === AUTO_CONTEXT_WALLPAPER_ID) {
      return AUTO_CONTEXT_WALLPAPER_ID;
    }
    return resolveWallpaperPreset(trimmed)?.id || AUTO_CONTEXT_WALLPAPER_ID;
  }, [currentWallpaperValue]);

  const [selectedCategory, setSelectedCategory] = useState<'all' | ChatWallpaperKind>('all');
  const [selectedToken, setSelectedToken] = useState<string>(initialToken);
  const [localDim, setLocalDim] = useState<number>(() => clampWallpaperDim(currentDimPercent));
  const [previewDark, setPreviewDark] = useState<boolean>(isDark);

  React.useEffect(() => {
    if (isOpen) {
      setSelectedToken(initialToken);
      setLocalDim(clampWallpaperDim(currentDimPercent));
      setPreviewDark(isDark);
    }
  }, [isOpen, initialToken, currentDimPercent, isDark]);

  const filteredPresets = useMemo(() => {
    if (selectedCategory === 'all') return CHAT_WALLPAPERS;
    return CHAT_WALLPAPERS.filter(
      item => item.kind === selectedCategory || item.id === 'default'
    );
  }, [selectedCategory]);

  const previewPreset = useMemo(() => {
    if (selectedToken === AUTO_CONTEXT_WALLPAPER_ID) {
      return contextRecommendedPreset;
    }
    return resolveWallpaperPreset(selectedToken) || CHAT_WALLPAPERS[0];
  }, [selectedToken, contextRecommendedPreset]);

  const previewLabel =
    selectedToken === AUTO_CONTEXT_WALLPAPER_ID
      ? `Auto · ${contextRecommendedPreset.name}`
      : previewPreset.name;

  const handleApply = async () => {
    const valToSave =
      selectedToken === AUTO_CONTEXT_WALLPAPER_ID
        ? mode === 'conversation'
          ? ''
          : AUTO_CONTEXT_WALLPAPER_ID
        : previewPreset.id;
    await onSelectWallpaper(valToSave);
    if (onUpdateDimPercent && localDim !== clampWallpaperDim(currentDimPercent)) {
      await onUpdateDimPercent(localDim);
    }
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={mode === 'global_default' ? 'Default Chat Wallpaper' : 'Conversation Wallpaper'}
      description={
        mode === 'global_default'
          ? 'Applied across your chats unless you choose a custom wallpaper inside a chat.'
          : 'Pick an automatic space-aware monochrome doodle or a custom built-in backdrop.'
      }
      maxWidth="lg"
    >
      <div className="space-y-4">
        {/* Live Message Legibility Preview Frame with Light/Dark Toggle */}
        <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-[#2B2363] h-40">
          <ChatWallpaperLayer
            preset={previewPreset}
            dimPercent={localDim}
            isDark={previewDark}
            className="absolute inset-0"
          />
          <div className="relative z-10 h-full p-3.5 flex flex-col justify-end gap-2">
            <div
              className={`self-start max-w-[78%] rounded-2xl rounded-tl-sm px-3.5 py-2 text-xs shadow-xs border ${
                previewDark
                  ? 'bg-[#221B54] text-white border-[#2B2363]'
                  : 'bg-[#F4F2FF] text-[#1E1B4B] border-slate-200/80'
              }`}
            >
              ¡Hola! Ready to practice Spanish idioms for 15 minutes?
            </div>
            <div className="self-end max-w-[78%] rounded-2xl rounded-tr-sm px-3.5 py-2 text-xs bg-[#5141A8] text-white shadow-xs">
              Sounds great! Starting with travel phrases now.
            </div>
          </div>
          <div className="absolute top-2.5 left-2.5 right-2.5 z-10 flex items-center justify-between gap-2 pointer-events-none">
            <button
              type="button"
              onClick={() => setPreviewDark(prev => !prev)}
              aria-label={previewDark ? 'Switch preview to light mode' : 'Switch preview to dark mode'}
              className="pointer-events-auto inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/90 dark:bg-[#130F35]/90 backdrop-blur-xs text-[10px] font-semibold text-[#25213D] dark:text-slate-200 border border-slate-200/70 dark:border-[#2B2363] hover:border-[#7655F6] cursor-pointer"
            >
              {previewDark ? (
                <>
                  <Moon className="w-3 h-3 text-[#7655F6]" />
                  <span>Dark Preview</span>
                </>
              ) : (
                <>
                  <Sun className="w-3 h-3 text-amber-500" />
                  <span>Light Preview</span>
                </>
              )}
            </button>
            <div className="px-2.5 py-1 rounded-lg bg-white/90 dark:bg-[#130F35]/90 backdrop-blur-xs text-[10px] font-semibold text-[#25213D] dark:text-slate-200 border border-slate-200/70 dark:border-[#2B2363] max-w-[60%] truncate">
              {previewLabel}
            </div>
          </div>
        </div>

        {/* Auto Space-Aware Recommendation Card */}
        <button
          type="button"
          onClick={() => setSelectedToken(AUTO_CONTEXT_WALLPAPER_ID)}
          className={`w-full p-3 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-all cursor-pointer min-h-[56px] ${
            selectedToken === AUTO_CONTEXT_WALLPAPER_ID
              ? 'border-[#7655F6] bg-[#7655F6]/8 dark:bg-[#7655F6]/15'
              : 'border-slate-200 dark:border-[#2B2363] bg-slate-50 dark:bg-[#130F35] hover:border-[#7655F6]/50'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#7655F6]/15 text-[#7655F6] flex items-center justify-center shrink-0">
              <Wand2 className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold text-[#25213D] dark:text-white truncate">
                Auto (Space-Aware Monochrome Doodles)
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                {mode === 'conversation'
                  ? `Matches this chat space (${contextRecommendedPreset.name})`
                  : 'Adapts cleanly to each room topic, category, or language'}
              </div>
            </div>
          </div>
          {selectedToken === AUTO_CONTEXT_WALLPAPER_ID && (
            <span className="w-5 h-5 rounded-full bg-[#7655F6] text-white flex items-center justify-center shrink-0">
              <Check className="w-3 h-3" />
            </span>
          )}
        </button>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {(
            [
              { id: 'all' as const, label: 'All Curated' },
              { id: 'doodle' as const, label: 'Doodles' },
              { id: 'pattern' as const, label: 'Patterns' },
              { id: 'gradient' as const, label: 'Gradients' },
              { id: 'solid' as const, label: 'Solids' },
            ]
          ).map(tab => {
            const active = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedCategory(tab.id)}
                className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#7655F6] text-white'
                    : 'bg-slate-100 dark:bg-[#130F35] text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#221B54]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Preset Swatches Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 max-h-56 overflow-y-auto scroll-touch pr-1">
          {filteredPresets.map(preset => {
            const isSelected = selectedToken === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => setSelectedToken(preset.id)}
                className={`group relative rounded-2xl overflow-hidden border-2 text-left transition-all cursor-pointer h-24 flex flex-col justify-end p-2.5 ${
                  isSelected
                    ? 'border-[#7655F6] ring-2 ring-[#7655F6]/25'
                    : 'border-slate-200 dark:border-[#2B2363] hover:border-[#7655F6]/60'
                }`}
              >
                <ChatWallpaperLayer
                  preset={preset}
                  dimPercent={preset.kind === 'default' ? 0 : Math.min(20, localDim)}
                  isDark={isDark}
                  className="absolute inset-0"
                />
                {isSelected && (
                  <span className="absolute top-2 right-2 z-10 w-5 h-5 rounded-full bg-[#7655F6] text-white flex items-center justify-center shadow">
                    <Check className="w-3 h-3" />
                  </span>
                )}
                <div className="relative z-10 rounded-lg bg-white/90 dark:bg-[#130F35]/90 backdrop-blur-xs px-2 py-1 border border-slate-200/60 dark:border-[#2B2363]/70">
                  <div className="text-[11px] font-bold text-[#25213D] dark:text-white truncate">
                    {preset.name}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Dim / Contrast Slider */}
        {onUpdateDimPercent && previewPreset.kind !== 'default' && (
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#25213D] dark:text-white flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-[#7655F6]" />
                <span>Contrast Dim Overlay</span>
              </span>
              <span className="font-bold text-[#7655F6] tabular-nums">{localDim}%</span>
            </div>
            <input
              type="range"
              min={MIN_WALLPAPER_DIM}
              max={MAX_WALLPAPER_DIM}
              step={5}
              value={localDim}
              aria-label="Wallpaper contrast dim percentage"
              onChange={e => setLocalDim(clampWallpaperDim(Number(e.target.value)))}
              className="w-full accent-[#7655F6] cursor-pointer"
            />
          </div>
        )}

        {/* Footer Actions */}
        <div className="pt-2 border-t border-slate-200 dark:border-[#2B2363] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {mode === 'conversation' && currentWallpaperValue && onClearWallpaper && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
                disabled={isSaving}
                onClick={async () => {
                  await onClearWallpaper();
                  onClose();
                }}
                className="min-h-[44px] sm:min-h-[36px]"
              >
                Use Auto / Default
              </Button>
            )}
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onClose}
              disabled={isSaving}
              className="min-h-[44px] sm:min-h-[36px]"
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="primary"
              size="sm"
              isLoading={isSaving}
              leftIcon={<Sparkles className="w-3.5 h-3.5" />}
              onClick={handleApply}
              className="min-h-[44px] sm:min-h-[36px]"
            >
              Apply Wallpaper
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
