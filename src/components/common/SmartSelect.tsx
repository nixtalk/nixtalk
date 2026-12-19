import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown } from 'lucide-react';

export interface SmartSelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SmartSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: SmartSelectOption[];
  placeholder?: string;
  ariaLabel?: string;
  id?: string;
  disabled?: boolean;
  className?: string;
  menuClassName?: string;
  maxMenuHeight?: number;
}

export interface DropdownPositionInput {
  triggerRect: {
    top: number;
    bottom: number;
    left: number;
    right: number;
    width: number;
    height: number;
  };
  viewportWidth: number;
  viewportHeight: number;
  optionCount: number;
  optionHeight?: number;
  maxMenuHeight?: number;
  margin?: number;
  gap?: number;
  minPreferredDownHeight?: number;
}

export interface DropdownPositionResult {
  placement: 'bottom' | 'top';
  top: number;
  bottom: number;
  left: number;
  width: number;
  maxHeight: number;
}

/**
 * Computes viewport-aware positioning for portal-rendered dropdown menus.
 * Prefers opening downward whenever reasonable room exists; otherwise flips upward
 * while clamping height and horizontal bounds strictly inside the viewport.
 */
export function computeDropdownPosition(input: DropdownPositionInput): DropdownPositionResult {
  const {
    triggerRect,
    viewportWidth,
    viewportHeight,
    optionCount,
    optionHeight = 44,
    maxMenuHeight = 280,
    margin = 8,
    gap = 4,
    minPreferredDownHeight = 200,
  } = input;

  const safeViewportW = Math.max(200, viewportWidth);
  const safeViewportH = Math.max(160, viewportHeight);
  const desiredHeight = Math.min(
    maxMenuHeight,
    Math.max(optionHeight, optionCount * optionHeight + 12)
  );

  const spaceBelow = Math.max(0, safeViewportH - triggerRect.bottom - gap - margin);
  const spaceAbove = Math.max(0, triggerRect.top - gap - margin);

  const opensDown =
    spaceBelow >= Math.min(desiredHeight, minPreferredDownHeight) || spaceBelow >= spaceAbove;
  const placement: 'bottom' | 'top' = opensDown ? 'bottom' : 'top';
  const available = placement === 'bottom' ? spaceBelow : spaceAbove;
  const maxHeight = Math.max(0, Math.min(maxMenuHeight, available));

  const maxAllowedWidth = Math.max(120, safeViewportW - margin * 2);
  const width = Math.min(Math.max(triggerRect.width, 160), maxAllowedWidth);
  const left = Math.max(
    margin,
    Math.min(triggerRect.left, safeViewportW - margin - width)
  );

  const renderedHeight = Math.min(desiredHeight, maxHeight);
  const top =
    placement === 'bottom'
      ? Math.max(margin, Math.min(triggerRect.bottom + gap, safeViewportH - margin - renderedHeight))
      : Math.max(margin, triggerRect.top - gap - renderedHeight);
  const bottom = Math.max(margin, safeViewportH - triggerRect.top + gap);

  return {
    placement,
    top,
    bottom,
    left,
    width,
    maxHeight,
  };
}

export const SmartSelect: React.FC<SmartSelectProps> = ({
  value,
  onChange,
  options,
  placeholder = 'Select...',
  ariaLabel,
  id,
  disabled = false,
  className = '',
  menuClassName = '',
  maxMenuHeight = 280,
}) => {
  const generatedId = useId();
  const triggerId = id || `smart-select-${generatedId}`;
  const listboxId = `${triggerId}-listbox`;

  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const typeaheadRef = useRef<{ buffer: string; timer: ReturnType<typeof setTimeout> | null }>({
    buffer: '',
    timer: null,
  });

  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [position, setPosition] = useState<DropdownPositionResult | null>(null);

  const selectedIndex = useMemo(
    () => options.findIndex(opt => opt.value === value),
    [options, value]
  );
  const selectedOption = selectedIndex >= 0 ? options[selectedIndex] : null;

  const updatePosition = useCallback(() => {
    const triggerEl = triggerRef.current;
    if (!triggerEl || typeof window === 'undefined') return;
    const rect = triggerEl.getBoundingClientRect();
    setPosition(
      computeDropdownPosition({
        triggerRect: rect,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        optionCount: options.length,
        optionHeight: 44,
        maxMenuHeight,
      })
    );
  }, [maxMenuHeight, options.length]);

  const findNextEnabled = useCallback(
    (start: number, delta: 1 | -1): number => {
      if (options.length === 0) return -1;
      let idx = start;
      for (let i = 0; i < options.length; i += 1) {
        idx = (idx + delta + options.length) % options.length;
        if (!options[idx]?.disabled) return idx;
      }
      return -1;
    },
    [options]
  );

  const openMenu = useCallback(
    (preferredIndex?: number) => {
      if (disabled || options.length === 0) return;
      updatePosition();
      const nextIdx =
        preferredIndex !== undefined && preferredIndex >= 0 && !options[preferredIndex]?.disabled
          ? preferredIndex
          : selectedIndex >= 0 && !options[selectedIndex]?.disabled
          ? selectedIndex
          : findNextEnabled(-1, 1);
      setHighlightedIndex(nextIdx);
      setIsOpen(true);
    },
    [disabled, findNextEnabled, options, selectedIndex, updatePosition]
  );

  const closeMenu = useCallback((restoreFocus = false) => {
    setIsOpen(false);
    setHighlightedIndex(-1);
    if (restoreFocus) {
      triggerRef.current?.focus();
    }
  }, []);

  const handleSelectOption = useCallback(
    (opt: SmartSelectOption) => {
      if (opt.disabled) return;
      onChange(opt.value);
      closeMenu(true);
    },
    [closeMenu, onChange]
  );

  // Reposition smoothly on viewport resize and ancestor scrolling (capture phase)
  useEffect(() => {
    if (!isOpen) return;
    updatePosition();

    let rafId: number | null = null;
    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        updatePosition();
      });
    };

    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('scroll', scheduleUpdate, true);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('scroll', scheduleUpdate, true);
    };
  }, [isOpen, updatePosition]);

  // Dismiss on outside pointer interaction
  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (triggerRef.current?.contains(target) || menuRef.current?.contains(target)) {
        return;
      }
      closeMenu(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [closeMenu, isOpen]);

  // Close on Escape globally (stop propagation so surrounding Modal doesn't close)
  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        closeMenu(true);
      }
    };
    window.addEventListener('keydown', handleEscape, true);
    return () => {
      window.removeEventListener('keydown', handleEscape, true);
    };
  }, [closeMenu, isOpen]);

  // Keep highlighted option visible inside the scrollable menu
  useEffect(() => {
    if (!isOpen || highlightedIndex < 0) return;
    const el = optionRefs.current[highlightedIndex];
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ block: 'nearest' });
    }
  }, [highlightedIndex, isOpen]);

  // Cleanup typeahead timer
  useEffect(() => {
    return () => {
      if (typeaheadRef.current.timer) {
        clearTimeout(typeaheadRef.current.timer);
      }
    };
  }, []);

  const handleTypeahead = (char: string) => {
    const store = typeaheadRef.current;
    if (store.timer) clearTimeout(store.timer);
    store.buffer += char.toLowerCase();
    store.timer = setTimeout(() => {
      store.buffer = '';
      store.timer = null;
    }, 500);

    const startIdx = isOpen && highlightedIndex >= 0 ? highlightedIndex : -1;
    const query = store.buffer;
    for (let i = 1; i <= options.length; i += 1) {
      const idx = (startIdx + i) % options.length;
      const opt = options[idx];
      if (!opt.disabled && opt.label.toLowerCase().replace(/^[^\p{L}\p{N}]+/u, '').startsWith(query)) {
        if (!isOpen) {
          openMenu(idx);
        } else {
          setHighlightedIndex(idx);
        }
        return;
      }
    }
    for (let i = 1; i <= options.length; i += 1) {
      const idx = (startIdx + i) % options.length;
      const opt = options[idx];
      if (!opt.disabled && opt.label.toLowerCase().includes(query)) {
        if (!isOpen) {
          openMenu(idx);
        } else {
          setHighlightedIndex(idx);
        }
        return;
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (!isOpen) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        openMenu(selectedIndex >= 0 ? selectedIndex : findNextEnabled(-1, 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        openMenu(selectedIndex >= 0 ? selectedIndex : findNextEnabled(options.length, -1));
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openMenu();
      } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        handleTypeahead(e.key);
      }
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setHighlightedIndex(prev => findNextEnabled(prev, 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setHighlightedIndex(prev => findNextEnabled(prev < 0 ? options.length : prev, -1));
        break;
      case 'Home':
        e.preventDefault();
        setHighlightedIndex(findNextEnabled(-1, 1));
        break;
      case 'End':
        e.preventDefault();
        setHighlightedIndex(findNextEnabled(options.length, -1));
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        if (highlightedIndex >= 0 && options[highlightedIndex]) {
          handleSelectOption(options[highlightedIndex]);
        }
        break;
      case 'Tab':
        closeMenu(false);
        break;
      default:
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
          handleTypeahead(e.key);
        }
        break;
    }
  };

  const activeDescendantId =
    isOpen && highlightedIndex >= 0 ? `${listboxId}-opt-${highlightedIndex}` : undefined;

  const defaultTriggerClasses =
    'w-full min-h-[44px] px-3 py-2 text-xs font-medium rounded-xl bg-white dark:bg-[#18143F] border border-[#E2E8F0] dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6] focus:ring-2 focus:ring-[#7655F6]/20';

  const menuStyle: React.CSSProperties | undefined = position
    ? {
        position: 'fixed',
        left: `${position.left}px`,
        width: `${position.width}px`,
        maxHeight: `${position.maxHeight}px`,
        ...(position.placement === 'bottom'
          ? { top: `${position.top}px` }
          : { bottom: `${position.bottom}px` }),
      }
    : undefined;

  return (
    <>
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        disabled={disabled}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={isOpen ? listboxId : undefined}
        aria-activedescendant={activeDescendantId}
        onClick={() => (isOpen ? closeMenu(false) : openMenu())}
        onKeyDown={handleKeyDown}
        className={`flex items-center justify-between gap-2 text-left transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
          className || defaultTriggerClasses
        }`}
      >
        <span className="truncate flex-1 min-w-0">
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 shrink-0 text-slate-400 transition-transform duration-150 ${
            isOpen ? 'rotate-180 text-[#7655F6] dark:text-[#A085FF]' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {isOpen &&
        position &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={menuRef}
            id={listboxId}
            role="listbox"
            aria-label={ariaLabel || placeholder}
            style={menuStyle}
            data-placement={position.placement}
            className={`z-[90] overflow-y-auto overscroll-contain rounded-2xl bg-white dark:bg-[#18143F] border border-[#E2E8F0] dark:border-[#2B2363] shadow-xl py-1.5 ${menuClassName}`}
          >
            {options.map((opt, idx) => {
              const isSelected = opt.value === value;
              const isHighlighted = idx === highlightedIndex;
              return (
                <button
                  key={`${opt.value}-${idx}`}
                  ref={el => {
                    optionRefs.current[idx] = el;
                  }}
                  id={`${listboxId}-opt-${idx}`}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  disabled={opt.disabled}
                  onMouseEnter={() => {
                    if (!opt.disabled) setHighlightedIndex(idx);
                  }}
                  onClick={() => handleSelectOption(opt)}
                  className={`w-full min-h-[44px] px-3.5 py-2 text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                    isSelected
                      ? 'bg-[#F5F3FF] dark:bg-[#7655F6]/20 text-[#7655F6] dark:text-[#A085FF] font-semibold'
                      : isHighlighted
                      ? 'bg-[#F8FAFC] dark:bg-[#221B54] text-[#25213D] dark:text-white'
                      : 'text-[#25213D] dark:text-slate-100 hover:bg-[#F8FAFC] dark:hover:bg-[#221B54]'
                  }`}
                >
                  <span className="truncate flex-1 min-w-0">{opt.label}</span>
                  {isSelected && (
                    <Check className="w-4 h-4 shrink-0 text-[#7655F6] dark:text-[#A085FF]" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>,
          document.body
        )}
    </>
  );
};
