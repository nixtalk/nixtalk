import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Camera,
  Check,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import {
  GenderOption,
  ProficiencyLevel,
  UserProfile,
  UserSocialLinks,
} from '../../types';
import { COUNTRIES, getCountryByCode } from '../../data/countries';
import { LANGUAGES } from '../../data/languages';
import { getLanguageCode } from '../../lib/languageUtils';
import { normalizeSocialLink, SocialPlatform } from '../../lib/socialLinks';
import { Avatar } from '../common/Avatar';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile;
  onUpdateProfile: (updated: Partial<UserProfile>) => Promise<void> | void;
  onOpenPhotoModal: () => void;
}

const GOAL_OPTIONS = [
  'Casual Chit-Chat & Slang',
  'Pronunciation & Accent',
  'Travel Preparation',
  'Business & Workplace',
  'Exams (IELTS, PTE, JLPT, DELE)',
  'Reading & Literature',
];

const INTEREST_OPTIONS = [
  'Travel',
  'Culinary Traditions',
  'Music & Cinema',
  'Tech & AI',
  'Anime & Manga',
  'Gaming',
  'Books & Philosophy',
  'Outdoor Sports',
];

const PROFICIENCY_LEVELS: { value: ProficiencyLevel; label: string }[] = [
  { value: 'A1', label: 'A1 · Beginner' },
  { value: 'A2', label: 'A2 · Elementary' },
  { value: 'B1', label: 'B1 · Intermediate' },
  { value: 'B2', label: 'B2 · Upper Intermediate' },
  { value: 'C1', label: 'C1 · Advanced' },
  { value: 'C2', label: 'C2 · Mastery' },
];

export const EditProfileModal: React.FC<EditProfileModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onUpdateProfile,
  onOpenPhotoModal,
}) => {
  const initialLearningLangs = useMemo(() => {
    const raw = Array.isArray(currentUser.learningLanguages) ? currentUser.learningLanguages : [];
    const normalized = raw
      .map(item => (typeof item === 'string' ? item : (item as any)?.language))
      .filter((l): l is string => typeof l === 'string' && l.trim().length > 0);
    return normalized.length > 0 ? normalized : ['Spanish'];
  }, [currentUser.learningLanguages]);

  const initialNativeLangs = useMemo(() => {
    const raw = Array.isArray(currentUser.nativeLanguages) ? currentUser.nativeLanguages : [];
    const normalized = raw.filter((l): l is string => typeof l === 'string' && l.trim().length > 0);
    return normalized.length > 0 ? normalized : ['English'];
  }, [currentUser.nativeLanguages]);

  const [displayName, setDisplayName] = useState(currentUser.displayName || currentUser.name || '');
  const [username, setUsername] = useState(currentUser.username || '');
  const [countryCode, setCountryCode] = useState(currentUser.countryCode || 'PK');
  const [bio, setBio] = useState(currentUser.bio || '');
  const [gender, setGender] = useState<GenderOption | null>(currentUser.gender || null);

  const [nativeLanguages, setNativeLanguages] = useState<string[]>(initialNativeLangs);
  const [learningLanguages, setLearningLanguages] = useState<string[]>(initialLearningLangs);
  const [proficiencyLevels, setProficiencyLevels] = useState<Record<string, ProficiencyLevel>>(
    currentUser.proficiencyLevels || {}
  );
  const [learningGoals, setLearningGoals] = useState<string[]>(
    currentUser.learningGoals?.length ? currentUser.learningGoals : ['Casual Chit-Chat & Slang']
  );
  const [interests, setInterests] = useState<string[]>(
    currentUser.interests?.length ? currentUser.interests : ['Travel', 'Music & Cinema']
  );

  const [youtubeInput, setYoutubeInput] = useState(
    currentUser.socialLinks?.youtube?.url || currentUser.socialLinks?.youtube?.handle || ''
  );
  const [instagramInput, setInstagramInput] = useState(
    currentUser.socialLinks?.instagram?.url || currentUser.socialLinks?.instagram?.handle || ''
  );
  const [tiktokInput, setTiktokInput] = useState(
    currentUser.socialLinks?.tiktok?.url || currentUser.socialLinks?.tiktok?.handle || ''
  );
  const [socialErrors, setSocialErrors] = useState<Record<SocialPlatform, string | null>>({
    youtube: null,
    instagram: null,
    tiktok: null,
  });

  const [nativeQuery, setNativeQuery] = useState('');
  const [learningQuery, setLearningQuery] = useState('');
  const [showNativePicker, setShowNativePicker] = useState(false);
  const [showLearningPicker, setShowLearningPicker] = useState(false);

  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setDisplayName(currentUser.displayName || currentUser.name || '');
    setUsername(currentUser.username || '');
    setCountryCode(currentUser.countryCode || 'PK');
    setBio(currentUser.bio || '');
    setGender(currentUser.gender || null);
    setNativeLanguages(initialNativeLangs);
    setLearningLanguages(initialLearningLangs);
    setProficiencyLevels(currentUser.proficiencyLevels || {});
    setLearningGoals(
      currentUser.learningGoals?.length ? currentUser.learningGoals : ['Casual Chit-Chat & Slang']
    );
    setInterests(currentUser.interests?.length ? currentUser.interests : ['Travel']);
    setYoutubeInput(
      currentUser.socialLinks?.youtube?.url || currentUser.socialLinks?.youtube?.handle || ''
    );
    setInstagramInput(
      currentUser.socialLinks?.instagram?.url || currentUser.socialLinks?.instagram?.handle || ''
    );
    setTiktokInput(
      currentUser.socialLinks?.tiktok?.url || currentUser.socialLinks?.tiktok?.handle || ''
    );
    setSocialErrors({ youtube: null, instagram: null, tiktok: null });
    setSaveError(null);
    setShowNativePicker(false);
    setShowLearningPicker(false);
    setNativeQuery('');
    setLearningQuery('');
  }, [isOpen, currentUser, initialNativeLangs, initialLearningLangs]);

  const filteredNativeOptions = useMemo(() => {
    const q = nativeQuery.trim().toLowerCase();
    return LANGUAGES.filter(
      l =>
        !nativeLanguages.includes(l.name) &&
        (!q ||
          l.name.toLowerCase().includes(q) ||
          l.nativeName.toLowerCase().includes(q) ||
          l.tags.some(t => t.toLowerCase().includes(q)))
    );
  }, [nativeQuery, nativeLanguages]);

  const filteredLearningOptions = useMemo(() => {
    const q = learningQuery.trim().toLowerCase();
    return LANGUAGES.filter(
      l =>
        !learningLanguages.includes(l.name) &&
        (!q ||
          l.name.toLowerCase().includes(q) ||
          l.nativeName.toLowerCase().includes(q) ||
          l.tags.some(t => t.toLowerCase().includes(q)))
    );
  }, [learningQuery, learningLanguages]);

  const toggleGoal = (goal: string) => {
    setLearningGoals(prev => {
      if (prev.includes(goal)) {
        return prev.length > 1 ? prev.filter(g => g !== goal) : prev;
      }
      return [...prev, goal];
    });
  };

  const toggleInterest = (interest: string) => {
    setInterests(prev => {
      if (prev.includes(interest)) {
        return prev.length > 1 ? prev.filter(i => i !== interest) : prev;
      }
      return [...prev, interest];
    });
  };

  const handleAddNativeLanguage = (name: string) => {
    if (!nativeLanguages.includes(name)) {
      setNativeLanguages(prev => [...prev, name]);
    }
    setNativeQuery('');
    setShowNativePicker(false);
  };

  const handleRemoveNativeLanguage = (name: string) => {
    if (nativeLanguages.length <= 1) return;
    setNativeLanguages(prev => prev.filter(l => l !== name));
  };

  const handleAddLearningLanguage = (name: string) => {
    if (!learningLanguages.includes(name)) {
      setLearningLanguages(prev => [...prev, name]);
      setProficiencyLevels(prev => ({
        ...prev,
        [name]: prev[name] || 'B1',
      }));
    }
    setLearningQuery('');
    setShowLearningPicker(false);
  };

  const handleRemoveLearningLanguage = (name: string) => {
    if (learningLanguages.length <= 1) return;
    setLearningLanguages(prev => prev.filter(l => l !== name));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveError(null);

    const trimmedName = displayName.trim();
    if (trimmedName.length < 2) {
      setSaveError('Please enter a display name with at least 2 characters.');
      return;
    }

    const sanitizedUsername = username
      .trim()
      .replace(/^@+/, '')
      .replace(/[^a-zA-Z0-9._-]/g, '');

    if (username.trim() && sanitizedUsername.length < 2) {
      setSaveError('Username must contain at least 2 letters or numbers.');
      return;
    }

    // Validate optional social links
    const nextSocialErrors: Record<SocialPlatform, string | null> = {
      youtube: null,
      instagram: null,
      tiktok: null,
    };
    const nextSocialLinks: UserSocialLinks = {};

    if (youtubeInput.trim()) {
      const res = normalizeSocialLink('youtube', youtubeInput);
      if (!res.valid) nextSocialErrors.youtube = res.error || 'Invalid YouTube link or handle';
      else nextSocialLinks.youtube = { handle: res.handle, url: res.url };
    }
    if (instagramInput.trim()) {
      const res = normalizeSocialLink('instagram', instagramInput);
      if (!res.valid) nextSocialErrors.instagram = res.error || 'Invalid Instagram link or handle';
      else nextSocialLinks.instagram = { handle: res.handle, url: res.url };
    }
    if (tiktokInput.trim()) {
      const res = normalizeSocialLink('tiktok', tiktokInput);
      if (!res.valid) nextSocialErrors.tiktok = res.error || 'Invalid TikTok link or handle';
      else nextSocialLinks.tiktok = { handle: res.handle, url: res.url };
    }

    if (nextSocialErrors.youtube || nextSocialErrors.instagram || nextSocialErrors.tiktok) {
      setSocialErrors(nextSocialErrors);
      setSaveError('Please check the highlighted social link fields.');
      return;
    }

    const countryObj = getCountryByCode(countryCode) || COUNTRIES[0];
    const nextProficiencyLevels: Record<string, ProficiencyLevel> = { ...proficiencyLevels };
    learningLanguages.forEach(lang => {
      if (!nextProficiencyLevels[lang]) nextProficiencyLevels[lang] = 'B1';
    });

    const primaryNative = nativeLanguages[0] || 'English';
    const primaryTarget = learningLanguages[0] || 'Spanish';

    setIsSaving(true);
    try {
      await onUpdateProfile({
        uid: currentUser.uid,
        displayName: trimmedName,
        name: trimmedName,
        username: sanitizedUsername || undefined,
        bio: bio.trim(),
        gender,
        countryCode: countryObj.code,
        countryName: countryObj.name,
        countryFlag: countryObj.flag,
        nativeLanguages,
        nativeLanguageCode: getLanguageCode(primaryNative),
        learningLanguages,
        targetLanguageCode: getLanguageCode(primaryTarget),
        proficiencyLevels: nextProficiencyLevels,
        learningGoals,
        interests,
        socialLinks: nextSocialLinks,
        onboardingCompleted: true,
      });
      onClose();
    } catch (err: any) {
      setSaveError(err?.message || 'Could not save your profile changes. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const avatarUrl = currentUser.photoURL || currentUser.avatar || '';
  const shownName = displayName.trim() || currentUser.displayName || 'Member';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Profile" maxWidth="lg">
      <form onSubmit={handleSubmit} className="space-y-5">
        {saveError && (
          <div
            role="alert"
            className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 text-rose-700 dark:text-rose-300 text-xs flex items-start gap-2.5"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span className="font-medium">{saveError}</span>
          </div>
        )}

        {/* Photo Picker Row */}
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-[#2B2363]">
          <div className="flex items-center gap-3.5 min-w-0">
            <Avatar src={avatarUrl} name={shownName} size="lg" />
            <div className="min-w-0">
              <div className="text-sm font-semibold text-[#25213D] dark:text-white">
                Profile Photo
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Upload or crop your avatar
              </p>
            </div>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            leftIcon={<Camera className="w-4 h-4" />}
            onClick={() => {
              onClose();
              onOpenPhotoModal();
            }}
            className="shrink-0"
          >
            Change Photo
          </Button>
        </div>

        {/* Basic Identity */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="edit-profile-name"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              Display Name
            </label>
            <input
              id="edit-profile-name"
              type="text"
              value={displayName}
              onChange={e => setDisplayName(e.target.value)}
              required
              maxLength={80}
              placeholder="Your name"
              className="w-full min-h-[44px] text-sm px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:border-[#7655F6] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="edit-profile-username"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              Username <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-slate-400 select-none">
                @
              </span>
              <input
                id="edit-profile-username"
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value.replace(/^@+/, ''))}
                maxLength={32}
                placeholder="username"
                className="w-full min-h-[44px] text-sm pl-8 pr-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:border-[#7655F6] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="edit-profile-country"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              Country
            </label>
            <select
              id="edit-profile-country"
              value={countryCode}
              onChange={e => setCountryCode(e.target.value)}
              className="w-full min-h-[44px] text-sm px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:border-[#7655F6] focus:outline-none cursor-pointer"
            >
              {COUNTRIES.map(c => (
                <option key={c.code} value={c.code}>
                  {c.flag} {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="edit-profile-gender"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              Gender <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <select
              id="edit-profile-gender"
              value={gender || ''}
              onChange={e => setGender((e.target.value as GenderOption) || null)}
              className="w-full min-h-[44px] text-sm px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:border-[#7655F6] focus:outline-none cursor-pointer"
            >
              <option value="">Prefer not to specify</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="non_binary">Non-binary</option>
              <option value="transgender">Transgender</option>
              <option value="prefer_not_to_say">Prefer not to say</option>
            </select>
          </div>
        </div>

        {/* Bio */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor="edit-profile-bio"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Bio
            </label>
            <span className="text-[11px] text-slate-400 tabular-nums">{bio.length}/500</span>
          </div>
          <textarea
            id="edit-profile-bio"
            value={bio}
            onChange={e => setBio(e.target.value)}
            rows={3}
            maxLength={500}
            placeholder="Share what you want to practice and talk about..."
            className="w-full text-sm px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:border-[#7655F6] focus:outline-none resize-none"
          />
        </div>

        {/* Native Languages (Full LANGUAGES Catalog) */}
        <div className="pt-3 border-t border-slate-200 dark:border-[#2B2363] space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h4 className="text-xs font-semibold text-[#25213D] dark:text-white">
                Native Languages
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Select from all {LANGUAGES.length} supported languages
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowNativePicker(v => !v)}
              className="min-h-[44px] sm:min-h-[36px] px-3 rounded-xl border border-slate-200 dark:border-[#2B2363] text-xs font-semibold text-[#7655F6] dark:text-[#a085ff] hover:bg-[#F5F3FF] dark:hover:bg-[#221B54] flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Language</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {nativeLanguages.map(langName => {
              const meta = LANGUAGES.find(l => l.name.toLowerCase() === langName.toLowerCase());
              return (
                <div
                  key={langName}
                  className="inline-flex items-center gap-2 pl-3 pr-1.5 py-1 min-h-[38px] rounded-xl bg-slate-100 dark:bg-[#221B54] text-xs font-semibold text-[#25213D] dark:text-slate-100"
                >
                  <span>
                    {meta?.flag ? `${meta.flag} ` : ''}
                    {langName}
                  </span>
                  {nativeLanguages.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveNativeLanguage(langName)}
                      aria-label={`Remove native language ${langName}`}
                      className="min-w-[44px] min-h-[44px] sm:min-w-[28px] sm:min-h-[28px] rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-500 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {showNativePicker && (
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2.5">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={nativeQuery}
                  onChange={e => setNativeQuery(e.target.value)}
                  placeholder="Search languages..."
                  className="w-full min-h-[40px] pl-8 pr-3 text-xs rounded-lg bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6]"
                />
              </div>
              <div className="max-h-40 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {filteredNativeOptions.map(lang => (
                  <button
                    key={lang.id}
                    type="button"
                    onClick={() => handleAddNativeLanguage(lang.name)}
                    className="min-h-[44px] sm:min-h-[40px] px-2.5 py-1.5 rounded-lg text-left text-xs font-medium text-[#25213D] dark:text-slate-200 hover:bg-white dark:hover:bg-[#221B54] flex items-center gap-2 cursor-pointer"
                  >
                    <span>{lang.flag}</span>
                    <span className="truncate">{lang.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Learning Languages & Proficiency Levels (Full LANGUAGES Catalog) */}
        <div className="pt-3 border-t border-slate-200 dark:border-[#2B2363] space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h4 className="text-xs font-semibold text-[#25213D] dark:text-white">
                Learning Languages &amp; Levels
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Choose the languages you practice and your current level
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowLearningPicker(v => !v)}
              className="min-h-[44px] sm:min-h-[36px] px-3 rounded-xl border border-slate-200 dark:border-[#2B2363] text-xs font-semibold text-[#7655F6] dark:text-[#a085ff] hover:bg-[#F5F3FF] dark:hover:bg-[#221B54] flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Language</span>
            </button>
          </div>

          <div className="space-y-2">
            {learningLanguages.map(langName => {
              const meta = LANGUAGES.find(l => l.name.toLowerCase() === langName.toLowerCase());
              const currentLevel = proficiencyLevels[langName] || 'B1';
              return (
                <div
                  key={langName}
                  className="flex flex-wrap items-center justify-between gap-2.5 p-2.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]"
                >
                  <span className="text-xs font-semibold text-[#25213D] dark:text-white flex items-center gap-1.5 min-w-0">
                    <span>{meta?.flag || '🌐'}</span>
                    <span className="truncate">{langName}</span>
                  </span>
                  <div className="flex items-center gap-1.5 ml-auto">
                    <select
                      aria-label={`${langName} proficiency level`}
                      value={currentLevel}
                      onChange={e =>
                        setProficiencyLevels(prev => ({
                          ...prev,
                          [langName]: e.target.value as ProficiencyLevel,
                        }))
                      }
                      className="min-h-[44px] sm:min-h-[40px] text-xs px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6] cursor-pointer"
                    >
                      {PROFICIENCY_LEVELS.map(lvl => (
                        <option key={lvl.value} value={lvl.value}>
                          {lvl.label}
                        </option>
                      ))}
                    </select>
                    {learningLanguages.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveLearningLanguage(langName)}
                        aria-label={`Remove learning language ${langName}`}
                        className="min-w-[44px] min-h-[44px] sm:min-w-[40px] sm:min-h-[40px] rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-500 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {showLearningPicker && (
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2.5">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={learningQuery}
                  onChange={e => setLearningQuery(e.target.value)}
                  placeholder="Search languages..."
                  className="w-full min-h-[40px] pl-8 pr-3 text-xs rounded-lg bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6]"
                />
              </div>
              <div className="max-h-40 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {filteredLearningOptions.map(lang => (
                  <button
                    key={lang.id}
                    type="button"
                    onClick={() => handleAddLearningLanguage(lang.name)}
                    className="min-h-[44px] sm:min-h-[40px] px-2.5 py-1.5 rounded-lg text-left text-xs font-medium text-[#25213D] dark:text-slate-200 hover:bg-white dark:hover:bg-[#221B54] flex items-center gap-2 cursor-pointer"
                  >
                    <span>{lang.flag}</span>
                    <span className="truncate">{lang.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Goals */}
        <div className="pt-3 border-t border-slate-200 dark:border-[#2B2363]">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
            Learning Goals
          </label>
          <div className="flex flex-wrap gap-2">
            {GOAL_OPTIONS.map(goal => {
              const selected = learningGoals.includes(goal);
              return (
                <button
                  key={goal}
                  type="button"
                  onClick={() => toggleGoal(goal)}
                  className={`min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#7655F6] text-white'
                      : 'bg-slate-100 dark:bg-[#130F35] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#221B54]'
                  }`}
                >
                  {goal}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interests */}
        <div className="pt-3 border-t border-slate-200 dark:border-[#2B2363]">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
            Interests
          </label>
          <div className="flex flex-wrap gap-2">
            {INTEREST_OPTIONS.map(interest => {
              const selected = interests.includes(interest);
              return (
                <button
                  key={interest}
                  type="button"
                  onClick={() => toggleInterest(interest)}
                  className={`min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#25213D] dark:bg-[#7655F6] text-white'
                      : 'bg-slate-100 dark:bg-[#130F35] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#221B54]'
                  }`}
                >
                  {interest}
                </button>
              );
            })}
          </div>
        </div>

        {/* Social Links */}
        <div className="pt-3 border-t border-slate-200 dark:border-[#2B2363] space-y-3">
          <div>
            <h4 className="text-xs font-semibold text-[#25213D] dark:text-white">Social Links</h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Optional handles or full URLs shown on your profile
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                YouTube
              </label>
              <input
                type="text"
                value={youtubeInput}
                onChange={e => {
                  setYoutubeInput(e.target.value);
                  if (socialErrors.youtube) setSocialErrors(prev => ({ ...prev, youtube: null }));
                }}
                placeholder="@handle or URL"
                className={`w-full min-h-[44px] text-xs px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#130F35] border ${
                  socialErrors.youtube ? 'border-rose-500' : 'border-slate-200 dark:border-[#2B2363]'
                } text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6]`}
              />
              {socialErrors.youtube && (
                <p className="text-[11px] text-rose-500 mt-1">{socialErrors.youtube}</p>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                Instagram
              </label>
              <input
                type="text"
                value={instagramInput}
                onChange={e => {
                  setInstagramInput(e.target.value);
                  if (socialErrors.instagram) setSocialErrors(prev => ({ ...prev, instagram: null }));
                }}
                placeholder="@username or URL"
                className={`w-full min-h-[44px] text-xs px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#130F35] border ${
                  socialErrors.instagram ? 'border-rose-500' : 'border-slate-200 dark:border-[#2B2363]'
                } text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6]`}
              />
              {socialErrors.instagram && (
                <p className="text-[11px] text-rose-500 mt-1">{socialErrors.instagram}</p>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                TikTok
              </label>
              <input
                type="text"
                value={tiktokInput}
                onChange={e => {
                  setTiktokInput(e.target.value);
                  if (socialErrors.tiktok) setSocialErrors(prev => ({ ...prev, tiktok: null }));
                }}
                placeholder="@handle or URL"
                className={`w-full min-h-[44px] text-xs px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#130F35] border ${
                  socialErrors.tiktok ? 'border-rose-500' : 'border-slate-200 dark:border-[#2B2363]'
                } text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6]`}
              />
              {socialErrors.tiktok && (
                <p className="text-[11px] text-rose-500 mt-1">{socialErrors.tiktok}</p>
              )}
            </div>
          </div>
        </div>

        {/* Sticky / Footer Actions */}
        <div className="pt-3 border-t border-slate-200 dark:border-[#2B2363] flex items-center justify-end gap-2.5">
          <Button type="button" variant="ghost" size="sm" onClick={onClose} disabled={isSaving}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="sm"
            isLoading={isSaving}
            leftIcon={<Check className="w-4 h-4" />}
          >
            Save Changes
          </Button>
        </div>
      </form>
    </Modal>
  );
};
