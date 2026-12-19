import {
  CANONICAL_CATEGORIES,
  CanonicalCategory,
  isExcludedLegacyCategory,
  resolveCanonicalCategory,
} from './categories';

export interface RoomCategoryDef {
  id: string;
  name: string;
  emoji: string;
  isAdultOnly?: boolean;
  description: string;
  suggestedTitles: string[];
  suggestedTopics: string[];
  defaultInterestTags: string[];
}

export const ROOM_CATEGORIES: RoomCategoryDef[] = CANONICAL_CATEGORIES.map(
  (cat: CanonicalCategory) => ({
    id: cat.id,
    name: cat.name,
    emoji: cat.emoji,
    description: cat.description,
    suggestedTitles: cat.suggestedTitles,
    suggestedTopics: cat.suggestedTopics,
    defaultInterestTags: cat.defaultInterestTags,
  })
);

export function getCategoryByName(categoryName: string): RoomCategoryDef {
  if (isExcludedLegacyCategory(categoryName)) {
    return ROOM_CATEGORIES[0];
  }
  const canonical = resolveCanonicalCategory(categoryName);
  if (canonical) {
    const matched = ROOM_CATEGORIES.find(c => c.id === canonical.id);
    if (matched) return matched;
  }
  return (
    ROOM_CATEGORIES.find(c => c.name.toLowerCase() === (categoryName || '').toLowerCase()) ||
    ROOM_CATEGORIES[0]
  );
}
