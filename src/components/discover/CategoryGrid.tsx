import React from 'react';
import {
  Languages,
  Users,
  Utensils,
  Music,
  Gamepad2,
  Film,
  Trophy,
  Plane,
  Palette,
  BookOpen,
  Cpu,
  Briefcase,
  GraduationCap,
  FlaskConical,
  Leaf,
  PawPrint,
  Shirt,
  HeartPulse,
  Sun,
  Globe2,
  Sparkles,
  Scale,
  ArrowUpRight,
} from 'lucide-react';
import { CanonicalCategory, CategoryIconKey, getVisibleCategories } from '../../data/categories';

const CATEGORY_ICON_MAP: Record<CategoryIconKey, React.ComponentType<any>> = {
  Languages,
  Users,
  Utensils,
  Music,
  Gamepad2,
  Film,
  Trophy,
  Plane,
  Palette,
  BookOpen,
  Cpu,
  Briefcase,
  GraduationCap,
  FlaskConical,
  Leaf,
  PawPrint,
  Shirt,
  HeartPulse,
  Sun,
  Globe2,
  Sparkles,
  Scale,
};

export function CategoryIcon({
  iconKey,
  className = 'w-4 h-4',
}: {
  iconKey: CategoryIconKey;
  className?: string;
}) {
  const IconComponent = CATEGORY_ICON_MAP[iconKey] || Globe2;
  return <IconComponent className={className} strokeWidth={2} />;
}

interface CategoryGridProps {
  selectedCategoryId?: string;
  publicLiveCounts?: Record<string, number>;
  publicScheduledCounts?: Record<string, number>;
  interestedPeopleCounts?: Record<string, number>;
  showAll?: boolean;
  showDescriptions?: boolean;
  limitCount?: number;
  onSelectCategory: (category: CanonicalCategory) => void;
  onToggleShowAll?: () => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({
  selectedCategoryId,
  publicLiveCounts = {},
  publicScheduledCounts = {},
  interestedPeopleCounts = {},
  showAll = false,
  showDescriptions = false,
  limitCount = 6,
  onSelectCategory,
  onToggleShowAll,
}) => {
  const allCategories = getVisibleCategories();
  const visible = showAll ? allCategories : allCategories.slice(0, limitCount);

  return (
    <div className="space-y-3">
      <div
        className={`grid gap-2.5 ${
          showAll
            ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'
            : 'grid-cols-2 sm:grid-cols-3'
        }`}
      >
        {visible.map(cat => {
          const liveCount = publicLiveCounts[cat.id] || 0;
          const scheduledCount = publicScheduledCounts[cat.id] || 0;
          const interestedCount = interestedPeopleCounts[cat.id] || 0;
          const isSelected = selectedCategoryId === cat.id || selectedCategoryId === cat.name;

          const statusParts: string[] = [];
          if (liveCount > 0) statusParts.push(`${liveCount} live`);
          if (scheduledCount > 0) statusParts.push(`${scheduledCount} upcoming`);
          if (interestedCount > 0) {
            statusParts.push(`${interestedCount} ${interestedCount === 1 ? 'person' : 'people'}`);
          }
          const statusText = statusParts.length > 0 ? statusParts.join(' · ') : 'Explore topic';

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className={`group text-left p-3.5 rounded-2xl border transition-all cursor-pointer min-h-[74px] flex flex-col justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7655F6] ${
                isSelected
                  ? 'bg-[#7655F6]/10 dark:bg-[#7655F6]/20 border-[#7655F6]'
                  : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] hover:border-[#7655F6]/50'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-[#7655F6] text-white'
                      : 'bg-slate-100 dark:bg-[#130F35] text-[#7655F6] dark:text-[#A085FF] group-hover:bg-[#7655F6]/15'
                  }`}
                >
                  <CategoryIcon iconKey={cat.icon} className="w-4 h-4" />
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#7655F6] transition-colors shrink-0" />
              </div>

              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-bold text-[#25213D] dark:text-white truncate">
                  {cat.shortName}
                </div>
                {showDescriptions && (
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 mt-0.5 leading-snug">
                    {cat.description}
                  </p>
                )}
                <div
                  className={`text-[11px] tabular-nums mt-0.5 truncate ${
                    liveCount > 0
                      ? 'text-[#24C58A] font-semibold'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {statusText}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {onToggleShowAll && allCategories.length > limitCount && (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={onToggleShowAll}
            className="min-h-[44px] sm:min-h-[36px] px-4 py-1.5 text-xs font-semibold text-[#7655F6] dark:text-[#A085FF] hover:bg-[#7655F6]/10 rounded-xl transition-colors cursor-pointer"
          >
            {showAll ? 'Show Fewer Categories' : `Explore All ${allCategories.length} Categories`}
          </button>
        </div>
      )}
    </div>
  );
};
