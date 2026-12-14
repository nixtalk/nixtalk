import React, { useState, useMemo } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  Check,
  Search,
  User,
  Shield,
  Sparkles,
  Globe2,
  BookOpen,
  Target,
  Heart,
  Smile,
} from 'lucide-react';
import { ProficiencyLevel, GenderOption } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../common/Button';
import { COUNTRIES, getCountryByCode } from '../../data/countries';
import { LANGUAGES, Language, searchLanguages } from '../../data/languages';

export const OnboardingScreen: React.FC = () => {
  const { user, userProfile, completeOnboarding } = useAuth();

  const [step, setStep] = useState(1);
  const [displayName, setDisplayName] = useState(
    userProfile?.displayName || user?.displayName || ''
  );
  const [selectedCountryCode, setSelectedCountryCode] = useState<string>(
    userProfile?.countryCode || 'PK'
  );
  const [bio, setBio] = useState(
    userProfile?.bio || 'Excited to practice conversational fluency!'
  );
  const [gender, setGender] = useState<GenderOption | null>(userProfile?.gender || null);

  // Native Languages
  const [selectedNative, setSelectedNative] = useState<string[]>(
    userProfile?.nativeLanguages?.length ? userProfile.nativeLanguages : ['English']
  );
  const [nativeSearch, setNativeSearch] = useState('');
  const [nativeCategory, setNativeCategory] = useState<string>('All');

  // Target Learning Language
  const [selectedLearning, setSelectedLearning] = useState<string>(
    userProfile?.learningLanguages?.[0] || 'Spanish'
  );
  const [learningSearch, setLearningSearch] = useState('');
  const [learningCategory, setLearningCategory] = useState<string>('All');

  // Level & Goals
  const [selectedLevel, setSelectedLevel] = useState<ProficiencyLevel>(
    userProfile?.proficiencyLevels?.[selectedLearning] || 'A2'
  );
  const [selectedGoals, setSelectedGoals] = useState<string[]>(
    userProfile?.learningGoals?.length
      ? userProfile.learningGoals
      : ['Casual Chit-Chat & Slang', 'Pronunciation & Accent']
  );
  const [selectedInterests, setSelectedInterests] = useState<string[]>(
    userProfile?.interests?.length
      ? userProfile.interests
      : ['Travel', 'Culinary Traditions', 'Music & Cinema']
  );

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const categories = [
    'All',
    'Popular',
    'European',
    'Asian',
    'Middle Eastern & African',
    'Americas & Others',
  ];

  const filteredNativeLanguages = useMemo(() => {
    return searchLanguages(nativeSearch, nativeCategory);
  }, [nativeSearch, nativeCategory]);

  const filteredLearningLanguages = useMemo(() => {
    return searchLanguages(learningSearch, learningCategory);
  }, [learningSearch, learningCategory]);

  const proficiencyLevels: { level: ProficiencyLevel; title: string; desc: string }[] = [
    { level: 'A1', title: 'Beginner', desc: 'Can understand basic phrases, greetings, and simple words.' },
    { level: 'A2', title: 'Elementary', desc: 'Can handle routine daily tasks, short sentences, and simple questions.' },
    { level: 'B1', title: 'Intermediate', desc: 'Can converse casually about hobbies, work, travel, and everyday events.' },
    { level: 'B2', title: 'Upper Intermediate', desc: 'Can speak fluidly, debate opinions, and comprehend complex idioms.' },
    { level: 'C1', title: 'Advanced', desc: 'Can express nuanced ideas spontaneously with rich vocabulary.' },
    { level: 'C2', title: 'Mastery / Native-like', desc: 'Near-native accuracy with deep cultural & linguistic nuance.' },
  ];

  const goalOptions = [
    'Casual Chit-Chat & Slang',
    'Pronunciation & Accent',
    'Travel Preparation',
    'Business & Workplace',
    'Exams (DELE, JLPT, DELF, IELTS)',
    'Literature & Philosophy',
    'Cultural Immersion',
    'Career Advancement',
  ];

  const interestOptions = [
    'Travel',
    'Culinary Traditions',
    'Music & Cinema',
    'Tech & AI',
    'Anime & Manga',
    'Gaming',
    'Books & Philosophy',
    'Outdoor Sports',
    'Architecture',
    'Fashion & Style',
    'History & Politics',
    'Science & Innovation',
  ];

  const toggleNative = (langName: string) => {
    if (selectedNative.includes(langName)) {
      if (selectedNative.length > 1) {
        setSelectedNative(selectedNative.filter(l => l !== langName));
      }
    } else {
      setSelectedNative([...selectedNative, langName]);
    }
  };

  const toggleGoal = (goal: string) => {
    if (selectedGoals.includes(goal)) {
      if (selectedGoals.length > 1) {
        setSelectedGoals(selectedGoals.filter(g => g !== goal));
      }
    } else {
      setSelectedGoals([...selectedGoals, goal]);
    }
  };

  const toggleInterest = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      if (selectedInterests.length > 1) {
        setSelectedInterests(selectedInterests.filter(i => i !== interest));
      }
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  const handleFinish = async () => {
    if (!displayName.trim()) {
      setErrorMsg('Please enter a display name.');
      setStep(1);
      return;
    }

    setSubmitting(true);
    setErrorMsg('');
    const countryObj = getCountryByCode(selectedCountryCode) || {
      code: 'PK',
      name: 'Pakistan',
      flag: '🇵🇰',
    };

    const nativeLangs = selectedNative;
    const learningLang = selectedLearning;
    const nativeCode = LANGUAGES.find(l => l.name === nativeLangs[0])?.id || 'en';
    const targetCode = LANGUAGES.find(l => l.name === learningLang)?.id || 'es';

    try {
      await completeOnboarding({
        displayName: displayName.trim(),
        bio: bio.trim(),
        gender,
        countryCode: countryObj.code,
        countryName: countryObj.name,
        countryFlag: countryObj.flag,
        nativeLanguages: nativeLangs,
        learningLanguages: [learningLang],
        nativeLanguageCode: nativeCode,
        targetLanguageCode: targetCode,
        proficiencyLevels: { [learningLang]: selectedLevel },
        learningGoals: selectedGoals,
        primaryLearningGoal: selectedGoals[0],
        interests: selectedInterests,
      });
    } catch (err: any) {
      setErrorMsg(err?.message || 'Could not save profile. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F6FF] dark:bg-[#100D2B] text-slate-900 dark:text-slate-100 flex flex-col justify-between p-4 sm:p-8">
      {/* Top Header Bar */}
      <div className="max-w-3xl mx-auto w-full pt-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#7958F5]" />
            <span className="text-sm font-bold text-[#7958F5] dark:text-[#a085ff]">
              NixTalk Language Onboarding
            </span>
            <span className="text-slate-300 dark:text-slate-700">·</span>
            <span className="text-xs text-slate-500 font-medium">Step {step} of 4</span>
          </div>

          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4].map(s => (
              <div
                key={s}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  s === step
                    ? 'w-7 bg-[#7958F5]'
                    : s < step
                    ? 'w-3 bg-[#24C58A]'
                    : 'w-3 bg-slate-200 dark:bg-slate-800'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Main Step Container Card */}
      <main className="max-w-3xl mx-auto w-full my-auto">
        <div className="bg-white dark:bg-[#18143F] rounded-3xl border border-slate-200 dark:border-[#2B2363] shadow-xl p-6 sm:p-10 relative">
          {errorMsg && (
            <div className="mb-6 p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-600 dark:text-rose-400">
              {errorMsg}
            </div>
          )}

          {/* STEP 1: Name, Country, Bio & Searchable Native Languages */}
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                  Welcome to NixTalk! Let's get to know you.
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Set up your display name, country badge, and native language(s).
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Display Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={displayName}
                      onChange={e => setDisplayName(e.target.value)}
                      placeholder="e.g. Maya Chen"
                      className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:border-[#7958F5] focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Country Flag Badge
                  </label>
                  <select
                    value={selectedCountryCode}
                    onChange={e => setSelectedCountryCode(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:border-[#7958F5] focus:outline-none cursor-pointer"
                  >
                    {COUNTRIES.map(c => (
                      <option key={c.code} value={c.code}>
                        {c.flag} {c.name} ({c.code})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Bio / Greeting
                </label>
                <textarea
                  value={bio}
                  onChange={e => setBio(e.target.value)}
                  rows={2}
                  placeholder="Share a sentence about yourself or your language goals..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:border-[#7958F5] focus:outline-none resize-none"
                />
              </div>

              {/* Native Language Multi-Select with Search & Category Filters */}
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Native Language(s) <span className="text-[#7958F5] font-bold">({selectedNative.join(', ')})</span>
                  </label>
                  <span className="text-[11px] text-slate-400">Select all that you speak fluently</span>
                </div>

                {/* Search Bar & Category Pills */}
                <div className="space-y-2">
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={nativeSearch}
                      onChange={e => setNativeSearch(e.target.value)}
                      placeholder="Search languages by name, native script, or country..."
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:border-[#7958F5] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {categories.map(cat => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setNativeCategory(cat)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
                          nativeCategory === cat
                            ? 'bg-[#7958F5] text-white font-semibold'
                            : 'bg-slate-100 dark:bg-[#130F35] text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-[#2B2363]'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Grid of Languages */}
                <div className="max-h-48 overflow-y-auto pr-1 grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {filteredNativeLanguages.map(l => {
                    const isSelected = selectedNative.includes(l.name);
                    return (
                      <button
                        key={l.id}
                        type="button"
                        onClick={() => toggleNative(l.name)}
                        className={`p-2.5 rounded-xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                          isSelected
                            ? 'bg-[#7958F5]/10 border-[#7958F5] text-[#7958F5] dark:text-[#a085ff] shadow-xs'
                            : 'bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-300 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-lg shrink-0">{l.flag}</span>
                          <div className="truncate min-w-0">
                            <div className="text-xs font-bold truncate">{l.name}</div>
                            <div className="text-[10px] text-slate-400 truncate">{l.nativeName}</div>
                          </div>
                        </div>
                        {isSelected && <Check className="w-3.5 h-3.5 shrink-0 ml-1" />}
                      </button>
                    );
                  })}
                  {filteredNativeLanguages.length === 0 && (
                    <div className="col-span-full py-4 text-center text-xs text-slate-400 italic">
                      No matching languages found.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Dedicated Gender Question */}
          {step === 2 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#7958F5] mb-1">
                  <Shield className="w-4 h-4" />
                  <span>Discovery & Privacy Option</span>
                </div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                  What is your gender?
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  This helps personalize language-partner discovery filters. Your gender is private by default, and you control its visibility anytime.
                </p>
              </div>

              <div className="space-y-2.5">
                {[
                  { id: 'male', label: 'Male', description: 'Identify as Male' },
                  { id: 'female', label: 'Female', description: 'Identify as Female' },
                  { id: 'transgender', label: 'Transgender', description: 'Identify as Transgender' },
                  { id: 'non_binary', label: 'Non-binary', description: 'Identify as Non-binary' },
                  { id: 'prefer_not_to_say', label: 'Prefer not to say', description: 'Keep gender unspecified or private' },
                ].map(opt => {
                  const isSelected = gender === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setGender(gender === opt.id ? null : (opt.id as GenderOption))}
                      className={`w-full p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                        isSelected
                          ? 'bg-[#7958F5]/10 border-[#7958F5] shadow-xs ring-2 ring-[#7958F5]/30'
                          : 'bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] hover:border-slate-300'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-bold text-slate-900 dark:text-white">
                          {opt.label}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {opt.description}
                        </div>
                      </div>

                      {isSelected && (
                        <div className="w-6 h-6 rounded-full bg-[#7958F5] text-white flex items-center justify-center">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3: Target Learning Language Selection & CEFR Level */}
          {step === 3 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                  Which language do you want to learn first?
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Choose from 25+ global languages and specify your current speaking level.
                </p>
              </div>

              {/* Search Bar & Category Pills for Learning Languages */}
              <div className="space-y-3">
                <div className="space-y-2">
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={learningSearch}
                      onChange={e => setLearningSearch(e.target.value)}
                      placeholder="Search 25+ languages (e.g. Urdu, Japanese, Spanish, Arabic, French...)"
                      className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:border-[#7958F5] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {categories.map(cat => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setLearningCategory(cat)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
                          learningCategory === cat
                            ? 'bg-[#7958F5] text-white font-semibold'
                            : 'bg-slate-100 dark:bg-[#130F35] text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-[#2B2363]'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Scrollable Grid for Target Languages */}
                <div className="max-h-56 overflow-y-auto pr-1 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {filteredLearningLanguages.map(l => {
                    const isSelected = selectedLearning === l.name;
                    return (
                      <button
                        key={l.id}
                        type="button"
                        onClick={() => setSelectedLearning(l.name)}
                        className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                          isSelected
                            ? 'bg-[#7958F5]/10 border-[#7958F5] shadow-xs'
                            : 'bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] hover:border-slate-300'
                        }`}
                      >
                        <span className="text-2xl shrink-0">{l.flag}</span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                              {l.name} <span className="text-slate-400 font-normal">({l.nativeName})</span>
                            </h4>
                            {isSelected && <Check className="w-4 h-4 text-[#7958F5] shrink-0 ml-1" />}
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                            {l.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                  {filteredLearningLanguages.length === 0 && (
                    <div className="col-span-full py-4 text-center text-xs text-slate-400 italic">
                      No matching learning languages found.
                    </div>
                  )}
                </div>
              </div>

              {/* CEFR Speaking Proficiency Level */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Your Current Level in <span className="text-[#7958F5] font-bold">{selectedLearning}</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {proficiencyLevels.map(item => {
                    const isSelected = selectedLevel === item.level;
                    return (
                      <button
                        key={item.level}
                        type="button"
                        onClick={() => setSelectedLevel(item.level)}
                        className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#7958F5] text-white border-[#7958F5] shadow-xs'
                            : 'bg-slate-50 dark:bg-[#130F35] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-[#2B2363]'
                        }`}
                      >
                        <div className="font-bold text-xs">{item.level} - {item.title}</div>
                        <p className={`text-[10px] mt-0.5 line-clamp-2 ${
                          isSelected ? 'text-white/90' : 'text-slate-500 dark:text-slate-400'
                        }`}>
                          {item.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Priorities, Goals & Topics */}
          {step === 4 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                  What are your learning priorities & conversation topics?
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  We'll connect you with voice rooms and partners interested in the same themes.
                </p>
              </div>

              {/* Goals */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Learning Goals & Priorities
                </label>
                <div className="flex flex-wrap gap-2">
                  {goalOptions.map(goal => {
                    const isSelected = selectedGoals.includes(goal);
                    return (
                      <button
                        key={goal}
                        type="button"
                        onClick={() => toggleGoal(goal)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                          isSelected
                            ? 'bg-[#7958F5] text-white shadow-xs font-semibold'
                            : 'bg-slate-100 dark:bg-[#130F35] text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-[#2B2363]'
                        }`}
                      >
                        <span>{goal}</span>
                        {isSelected && <Check className="w-3 h-3" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Interests */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Topics of Conversation & Interests
                </label>
                <div className="flex flex-wrap gap-2">
                  {interestOptions.map(interest => {
                    const isSelected = selectedInterests.includes(interest);
                    return (
                      <button
                        key={interest}
                        type="button"
                        onClick={() => toggleInterest(interest)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                          isSelected
                            ? 'bg-[#3878F6] text-white shadow-xs font-semibold'
                            : 'bg-slate-100 dark:bg-[#130F35] text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-[#2B2363]'
                        }`}
                      >
                        <span>#{interest}</span>
                        {isSelected && <Check className="w-3 h-3" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Step Navigation Controls */}
          <div className="mt-8 pt-6 border-t border-slate-100 dark:border-[#2B2363] flex items-center justify-between">
            {step > 1 ? (
              <Button
                variant="outline"
                size="sm"
                leftIcon={<ArrowLeft className="w-4 h-4" />}
                onClick={() => setStep(step - 1)}
                disabled={submitting}
              >
                Back
              </Button>
            ) : (
              <div />
            )}

            {step < 4 ? (
              <Button
                variant="primary"
                size="sm"
                rightIcon={<ArrowRight className="w-4 h-4" />}
                onClick={() => {
                  if (step === 1 && !displayName.trim()) {
                    setErrorMsg('Please enter your display name.');
                    return;
                  }
                  setErrorMsg('');
                  setStep(step + 1);
                }}
              >
                Continue
              </Button>
            ) : (
              <Button
                variant="accent"
                size="md"
                isLoading={submitting}
                rightIcon={<Check className="w-4 h-4" />}
                onClick={handleFinish}
              >
                Complete & Enter NixTalk
              </Button>
            )}
          </div>
        </div>
      </main>

      <footer className="text-center text-xs text-slate-400 pb-2">
        NixTalk Language Community · 25+ Global Languages Supported
      </footer>
    </div>
  );
};
