import { describe, expect, test, vi } from 'vitest';

vi.mock('../firebase', () => ({ db: {}, auth: { currentUser: null } }));
import { getFieldAudience } from '../profileAudience';
import { splitProfileByAudience } from '../profileAccess';

const isRemoval = (value: any) => value?._methodName === 'deleteField';

describe('Profile fields and their audience', () => {
  test('a hidden field leaves the public copy and goes only where its owner wants', () => {
    const profile = { fieldVisibility: { bio: 'only_me', nativeLanguage: 'followers', learningStreak: 'mutual_followers' } };
    const split = splitProfileByAudience({ displayName: 'A', bio: 'b', nativeLanguages: ['Urdu'], streakDays: 4, countryCode: 'PK' }, profile);
    expect(split.everyone).toMatchObject({ displayName: 'A', countryCode: 'PK' });
    for (const field of ['bio', 'nativeLanguages', 'streakDays']) expect(isRemoval(split.everyone[field])).toBe(true);
    expect(split.followers).toEqual({ nativeLanguages: ['Urdu'] });
    expect(split.mutual_followers).toEqual({ streakDays: 4 });
    expect(JSON.stringify([split.followers, split.mutual_followers])).not.toContain('"b"');
  });
  test('a "partners" account shows its details to followers only', () => {
    const split = splitProfileByAudience({ displayName: 'A', bio: 'b' }, { profileVisibility: 'partners' });
    expect(split.followers).toEqual({ bio: 'b' });
    expect(isRemoval(split.everyone.bio)).toBe(true);
  });
  test('hidden online status is for nobody', () => {
    expect(getFieldAudience({ showOnlineStatus: false }, 'onlineStatus')).toBe('only_me');
    expect(getFieldAudience({}, 'onlineStatus')).toBe('everyone');
  });
});
