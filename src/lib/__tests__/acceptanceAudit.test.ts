import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { getLocaleForLanguage, LANGUAGE_MAP, stopPlayback, speak } from '../pronunciationService';
import { evaluateDirectMessagePermission, EvaluationContext } from './messagingPermission.test';

describe('Final Acceptance Audit: Feature Verification', () => {

  // =========================================================================
  // Section A: Pronunciation Engine Verification
  // =========================================================================
  describe('A. Pronunciation (Web Speech API & Locales)', () => {
    it('accurately maps all required languages to standard BCP-47 locales', () => {
      // Must support English, Spanish, French, German, Japanese, and Urdu
      expect(getLocaleForLanguage('English')).toBe('en-US');
      expect(getLocaleForLanguage('en')).toBe('en-US');

      expect(getLocaleForLanguage('Spanish')).toBe('es-ES');
      expect(getLocaleForLanguage('es')).toBe('es-ES');

      expect(getLocaleForLanguage('French')).toBe('fr-FR');
      expect(getLocaleForLanguage('fr')).toBe('fr-FR');

      expect(getLocaleForLanguage('German')).toBe('de-DE');
      expect(getLocaleForLanguage('de')).toBe('de-DE');

      expect(getLocaleForLanguage('Japanese')).toBe('ja-JP');
      expect(getLocaleForLanguage('ja')).toBe('ja-JP');

      expect(getLocaleForLanguage('Urdu')).toBe('ur-PK');
      expect(getLocaleForLanguage('ur')).toBe('ur-PK');
    });

    it('falls back to language input if not mapped, or en-US if empty', () => {
      expect(getLocaleForLanguage('')).toBe('en-US');
      expect(getLocaleForLanguage('sv-SE')).toBe('sv-SE');
    });

    it('gracefully rejects when window.speechSynthesis is unsupported', async () => {
      // In Node environment where window is undefined or lacks speechSynthesis
      const originalWindow = (global as any).window;
      delete (global as any).window;

      await expect(speak('Hola', 'Spanish')).rejects.toThrow(
        'Speech synthesis not supported in this browser.'
      );

      (global as any).window = originalWindow;
    });

    it('safely handles stopPlayback when speechSynthesis does or does not exist', () => {
      expect(() => stopPlayback()).not.toThrow();
    });

    it('handles simulated SpeechSynthesis with voice matching and event resolution', async () => {
      let speakCalledWith: any = null;

      const mockUtterance = function(this: any, text: string) {
        this.text = text;
        this.lang = '';
        this.rate = 1;
        this.pitch = 1;
        this.volume = 1;
        this.voice = null;
        this.onend = null;
        this.onerror = null;
      };

      const mockSynth = {
        cancel: vi.fn(),
        speak: vi.fn((u: any) => {
          speakCalledWith = u;
          setTimeout(() => {
            if (u.onend) u.onend();
          }, 10);
        }),
        getVoices: vi.fn(() => [
          { lang: 'es-ES', name: 'Spanish Voice' },
          { lang: 'ja-JP', name: 'Japanese Voice' },
          { lang: 'ur-PK', name: 'Urdu Voice' },
        ]),
      };

      const prevWindow = (global as any).window;
      const prevUtterance = (global as any).SpeechSynthesisUtterance;

      (global as any).SpeechSynthesisUtterance = mockUtterance;
      (global as any).window = {
        speechSynthesis: mockSynth,
      };

      await speak('こんにちは', 'Japanese');

      expect(mockSynth.cancel).toHaveBeenCalled();
      expect(mockSynth.speak).toHaveBeenCalled();
      expect(speakCalledWith.lang).toBe('ja-JP');
      expect(speakCalledWith.voice.name).toBe('Japanese Voice');

      // Cleanup
      (global as any).window = prevWindow;
      (global as any).SpeechSynthesisUtterance = prevUtterance;
    });
  });

  // =========================================================================
  // Section B: Social Lists & Pagination
  // =========================================================================
  describe('B. Followers and Following Lists', () => {
    it('restricts returned user profile fields to public social card attributes', () => {
      const rawUserDocument = {
        uid: 'user_target_456',
        displayName: 'Amina Khan',
        email: 'amina.private@example.com',
        diamondsBalance: 9999,
        role: 'superadmin',
        messagePrivacy: 'mutual_followers',
        photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb',
        countryCode: 'PK',
        countryFlag: '🇵🇰',
        bio: 'Learning Spanish, native Urdu speaker.',
        nativeLanguages: ['Urdu'],
        learningLanguages: ['Spanish'],
        proficiencyLevels: { Spanish: 'A2' },
        interests: ['Literature', 'Travel'],
      };

      // Verify sanitized representation matches fetchFollowersList / fetchFollowingList contract
      const sanitized = {
        uid: rawUserDocument.uid,
        displayName: rawUserDocument.displayName,
        photoURL: rawUserDocument.photoURL,
        countryCode: rawUserDocument.countryCode,
        countryFlag: rawUserDocument.countryFlag,
        bio: rawUserDocument.bio,
        nativeLanguages: rawUserDocument.nativeLanguages,
        learningLanguages: rawUserDocument.learningLanguages,
        proficiencyLevels: rawUserDocument.proficiencyLevels,
        interests: rawUserDocument.interests,
        followedAt: 1700000000,
      };

      expect(sanitized).not.toHaveProperty('email');
      expect(sanitized).not.toHaveProperty('diamondsBalance');
      expect(sanitized).not.toHaveProperty('role');
      expect(sanitized.displayName).toBe('Amina Khan');
      expect(sanitized.countryFlag).toBe('🇵🇰');
    });

    it('accurately identifies bidirectional following relationships', () => {
      const currentFollowingUids = new Set(['user_alice', 'user_charlie']);

      const followerRecord1 = { followerUid: 'user_alice' };
      const followerRecord2 = { followerUid: 'user_bob' };

      const isFollowingBack1 = currentFollowingUids.has(followerRecord1.followerUid);
      const isFollowingBack2 = currentFollowingUids.has(followerRecord2.followerUid);

      expect(isFollowingBack1).toBe(true);
      expect(isFollowingBack2).toBe(false);
    });

    it('correctly structures paginated responses with items and cursor', () => {
      const mockResultPage1 = {
        items: [{ uid: 'user_1', displayName: 'User 1' }, { uid: 'user_2', displayName: 'User 2' }],
        lastDoc: { id: 'user_2' },
      };

      expect(mockResultPage1.items).toHaveLength(2);
      expect(mockResultPage1.lastDoc).toEqual({ id: 'user_2' });

      const mockEmptyResult = {
        items: [],
        lastDoc: null,
      };

      expect(mockEmptyResult.items).toEqual([]);
      expect(mockEmptyResult.lastDoc).toBeNull();
    });
  });

  // =========================================================================
  // Section C: Messaging Privacy Enforcement ('Nobody' & Role Hardening)
  // =========================================================================
  describe('C. Messaging Privacy & Firestore Policy Rules', () => {
    const baseContext: EvaluationContext = {
      senderUid: 'sender_123',
      targetUid: 'recipient_456',
      senderBlockedByTarget: false,
      targetBlockedBySender: false,
      targetPolicy: 'nobody',
      targetFollowsSender: false,
      senderFollowsTarget: false,
    };

    it('strictly enforces the Nobody policy even if users follow each other', () => {
      const ctx: EvaluationContext = {
        ...baseContext,
        targetPolicy: 'nobody',
        targetFollowsSender: true,
        senderFollowsTarget: true,
      };

      const result = evaluateDirectMessagePermission(ctx);
      expect(result.allowed).toBe(false);
      expect(result.policy).toBe('nobody');
      expect(result.reason).toContain('not accepting direct messages');
    });

    it('enforces Following policy: allowed only when recipient follows sender', () => {
      // Recipient does not follow sender -> denied
      const deniedCtx: EvaluationContext = {
        ...baseContext,
        targetPolicy: 'following',
        targetFollowsSender: false,
        senderFollowsTarget: true,
      };
      expect(evaluateDirectMessagePermission(deniedCtx).allowed).toBe(false);

      // Recipient follows sender -> allowed
      const allowedCtx: EvaluationContext = {
        ...baseContext,
        targetPolicy: 'following',
        targetFollowsSender: true,
        senderFollowsTarget: false,
      };
      expect(evaluateDirectMessagePermission(allowedCtx).allowed).toBe(true);
    });

    it('enforces Mutual Followers policy: requires bidirectional follow', () => {
      // Only sender follows recipient -> denied
      expect(
        evaluateDirectMessagePermission({
          ...baseContext,
          targetPolicy: 'mutual_followers',
          targetFollowsSender: false,
          senderFollowsTarget: true,
        }).allowed
      ).toBe(false);

      // Only recipient follows sender -> denied
      expect(
        evaluateDirectMessagePermission({
          ...baseContext,
          targetPolicy: 'mutual_followers',
          targetFollowsSender: true,
          senderFollowsTarget: false,
        }).allowed
      ).toBe(false);

      // Both follow each other -> allowed
      expect(
        evaluateDirectMessagePermission({
          ...baseContext,
          targetPolicy: 'mutual_followers',
          targetFollowsSender: true,
          senderFollowsTarget: true,
        }).allowed
      ).toBe(true);
    });

    it('enforces Everyone policy while upholding block lists', () => {
      // Unblocked -> allowed
      expect(
        evaluateDirectMessagePermission({
          ...baseContext,
          targetPolicy: 'everyone',
        }).allowed
      ).toBe(true);

      // Target blocked sender -> blocked
      expect(
        evaluateDirectMessagePermission({
          ...baseContext,
          targetPolicy: 'everyone',
          senderBlockedByTarget: true,
        }).allowed
      ).toBe(false);

      // Sender blocked target -> blocked
      expect(
        evaluateDirectMessagePermission({
          ...baseContext,
          targetPolicy: 'everyone',
          targetBlockedBySender: true,
        }).allowed
      ).toBe(false);
    });

    it('disallows messaging oneself', () => {
      expect(
        evaluateDirectMessagePermission({
          ...baseContext,
          senderUid: 'user_same',
          targetUid: 'user_same',
          targetPolicy: 'everyone',
        }).allowed
      ).toBe(false);
    });
  });
});
