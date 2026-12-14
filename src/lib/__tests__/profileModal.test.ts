import { describe, it, expect } from 'vitest';
import { UserProfile } from '../../types';

/**
 * Pure helper replicating default profile fallback logic when fetching profile fails or record is missing.
 */
export function getFallbackUserProfile(participantUid: string): UserProfile {
  return {
    uid: participantUid,
    displayName: 'NixTalk Member',
    onboardingCompleted: true,
    nativeLanguages: ['English'],
    learningLanguages: ['Spanish'],
    proficiencyLevels: { Spanish: 'B1' },
    learningGoals: ['Fluency'],
    interests: ['Language Practice'],
    hoursSpoken: 0,
    streakDays: 1,
  };
}

/**
 * Pure helper validating modal visibility and body scroll lock state transition.
 */
export function computeBodyScrollLock(isOpen: boolean, participantUid: string | null): boolean {
  return Boolean(isOpen && participantUid);
}

describe('Participant Profile Modal State & Fallbacks', () => {
  it('generates a valid fallback profile when user record is absent', () => {
    const fallback = getFallbackUserProfile('uid_test_123');
    expect(fallback.uid).toBe('uid_test_123');
    expect(fallback.displayName).toBe('NixTalk Member');
    expect(fallback.nativeLanguages).toContain('English');
    expect(fallback.learningLanguages).toContain('Spanish');
  });

  it('correctly calculates body scroll lock state when modal is open with active participant', () => {
    expect(computeBodyScrollLock(true, 'user_456')).toBe(true);
    expect(computeBodyScrollLock(false, 'user_456')).toBe(false);
    expect(computeBodyScrollLock(true, null)).toBe(false);
  });
});
