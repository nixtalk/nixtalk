import { describe, it, expect } from 'vitest';
import { UserProfile } from '../../types';

describe('Gender Option & Discovery Filter Logic', () => {
  const mockUsers: Partial<UserProfile>[] = [
    { uid: 'u1', displayName: 'Elena', gender: 'female', learningLanguages: ['Spanish'] },
    { uid: 'u2', displayName: 'Marco', gender: 'male', learningLanguages: ['Spanish'] },
    { uid: 'u3', displayName: 'Alex', gender: 'non_binary', learningLanguages: ['Japanese'] },
    { uid: 'u4', displayName: 'Sam', gender: 'transgender', learningLanguages: ['French'] },
    { uid: 'u5', displayName: 'Taylor', gender: 'prefer_not_to_say', learningLanguages: ['German'] },
    { uid: 'u6', displayName: 'Jordan', gender: null, learningLanguages: ['Italian'] },
  ];

  it('filters users correctly by female gender', () => {
    const filter: string = 'female';
    const filtered = mockUsers.filter(
      u => filter === 'All' || (u.gender && u.gender.toLowerCase() === filter.toLowerCase())
    );
    expect(filtered).toHaveLength(1);
    expect(filtered[0].displayName).toBe('Elena');
  });

  it('filters users correctly by male gender', () => {
    const filter: string = 'male';
    const filtered = mockUsers.filter(
      u => filter === 'All' || (u.gender && u.gender.toLowerCase() === filter.toLowerCase())
    );
    expect(filtered).toHaveLength(1);
    expect(filtered[0].displayName).toBe('Marco');
  });

  it('filters users correctly by non_binary gender', () => {
    const filter: string = 'non_binary';
    const filtered = mockUsers.filter(
      u => filter === 'All' || (u.gender && u.gender.toLowerCase() === filter.toLowerCase())
    );
    expect(filtered).toHaveLength(1);
    expect(filtered[0].displayName).toBe('Alex');
  });

  it('returns all users when gender filter is set to "All"', () => {
    const filter: string = 'All';
    const filtered = mockUsers.filter(
      u => filter === 'All' || (u.gender && u.gender.toLowerCase() === filter.toLowerCase())
    );
    expect(filtered).toHaveLength(6);
  });

  it('does not misclassify users with missing or prefer_not_to_say gender as male or female', () => {
    const maleFilter: string = 'male';
    const unclassifiedUsers = mockUsers.filter(u => u.gender === null || u.gender === 'prefer_not_to_say');
    const matchesMale = unclassifiedUsers.filter(
      u => u.gender && u.gender.toLowerCase() === maleFilter.toLowerCase()
    );
    expect(matchesMale).toHaveLength(0);
  });
});

describe('Firebase Auth Error Parsing & Verification Diagnostics', () => {
  const parseAuthError = (err: any): string => {
    const code = err?.code || '';
    switch (code) {
      case 'auth/invalid-email':
        return 'Please enter a valid email address.';
      case 'auth/user-disabled':
        return 'This account has been disabled.';
      case 'auth/user-not-found':
      case 'auth/wrong-password':
      case 'auth/invalid-credential':
        return 'Incorrect email or password. Please verify your details.';
      case 'auth/email-already-in-use':
        return 'An account with this email already exists. Try signing in instead.';
      case 'auth/weak-password':
        return 'Password must be at least 6 characters long.';
      case 'auth/operation-not-allowed':
        return 'This sign-in provider is not enabled in the Firebase Console.';
      case 'auth/unauthorized-domain':
        return 'This domain is not authorized for Firebase Auth.';
      default:
        return err?.message || 'Authentication error occurred. Please try again.';
    }
  };

  it('parses invalid email error correctly', () => {
    expect(parseAuthError({ code: 'auth/invalid-email' })).toBe('Please enter a valid email address.');
  });

  it('parses email in use error correctly', () => {
    expect(parseAuthError({ code: 'auth/email-already-in-use' })).toBe(
      'An account with this email already exists. Try signing in instead.'
    );
  });

  it('parses unauthorized domain error correctly', () => {
    expect(parseAuthError({ code: 'auth/unauthorized-domain' })).toBe(
      'This domain is not authorized for Firebase Auth.'
    );
  });
});
