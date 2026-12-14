import { describe, it, expect } from 'vitest';
import { LANGUAGES, getAllLanguages, getPopularLanguages, searchLanguages, getLanguageByName } from '../data/languages';
import { getFriendlyErrorMessage } from '../lib/messagingService';

describe('Phase 1: Searchable Language Catalog', () => {
  it('should contain 25+ global languages in the catalog', () => {
    const all = getAllLanguages();
    expect(all.length).toBeGreaterThanOrEqual(25);
  });

  it('should include popular languages with native names and flags', () => {
    const popular = getPopularLanguages();
    expect(popular.length).toBeGreaterThanOrEqual(8);

    const urdu = popular.find(l => l.id === 'urdu');
    expect(urdu).toBeDefined();
    expect(urdu?.nativeName).toBe('اردو');
    expect(urdu?.flag).toBe('🇵🇰');

    const spanish = popular.find(l => l.id === 'spanish');
    expect(spanish).toBeDefined();
    expect(spanish?.nativeName).toBe('Español');
  });

  it('should support searching by English name, native script, and tags', () => {
    const searchUrdu = searchLanguages('اردو');
    expect(searchUrdu.some(l => l.id === 'urdu')).toBe(true);

    const searchJapanese = searchLanguages('nihongo');
    expect(searchJapanese.some(l => l.id === 'japanese')).toBe(true);

    const searchArabic = searchLanguages('arabic');
    expect(searchArabic.some(l => l.id === 'arabic')).toBe(true);
  });

  it('should filter languages by category', () => {
    const asianLangs = searchLanguages('', 'Asian');
    expect(asianLangs.length).toBeGreaterThan(0);
    expect(asianLangs.every(l => l.category === 'Asian')).toBe(true);

    const europeanLangs = searchLanguages('', 'European');
    expect(europeanLangs.length).toBeGreaterThan(0);
    expect(europeanLangs.every(l => l.category === 'European')).toBe(true);
  });

  it('should retrieve a language by exact name', () => {
    const german = getLanguageByName('German');
    expect(german).toBeDefined();
    expect(german?.flag).toBe('🇩🇪');
  });
});

describe('Phase 2 & 5: Friendly Error Message Formatting', () => {
  it('should format raw JSON FirestoreErrorInfo into clean human-readable text', () => {
    const rawJsonError = JSON.stringify({
      error: "Function setDoc() called with invalid data. Unsupported field value: undefined",
      authInfo: { userId: "test_user_123" },
      operationType: "write",
      path: "conversations/direct_1_2/messages"
    });

    const formatted = getFriendlyErrorMessage(new Error(rawJsonError));
    expect(formatted).not.toContain('authInfo');
    expect(formatted).not.toContain('setDoc');
    expect(formatted).toBe('Unable to save message due to an invalid field value.');
  });

  it('should format permission denied errors safely', () => {
    const rawPermError = "Missing or insufficient permissions";
    const formatted = getFriendlyErrorMessage(new Error(rawPermError));
    expect(formatted).toBe('Permission denied: Direct messaging requires mutual following or updated user privacy settings.');
  });

  it('should handle standard plain string messages without breaking', () => {
    const msg = 'Direct messages require both users to follow each other.';
    const formatted = getFriendlyErrorMessage(new Error(msg));
    expect(formatted).toBe(msg);
  });

  it('should distinguish media upload server outages and quota errors from network connectivity issues', () => {
    const storageMsg = getFriendlyErrorMessage(
      new Error('Firebase Storage attachment upload failed. Storage service is unavailable.')
    );
    expect(storageMsg).toBe('Media upload server error. Please try again in a moment.');
    expect(storageMsg.toLowerCase()).not.toContain('internet connectivity');

    const quotaMsg = getFriendlyErrorMessage(
      new Error('FirebaseError: [code=resource-exhausted]: Quota limit exceeded.')
    );
    expect(quotaMsg).toBe('Service write quota reached. Please try again later.');
  });
});

