import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithPopup,
  signOut,
  updateProfile,
  applyActionCode,
  verifyPasswordResetCode,
  confirmPasswordReset,
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  serverTimestamp as firestoreTimestamp,
} from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType, safeFirestoreWrite, testConnection } from '../lib/firebase';
import { UserProfile, ProficiencyLevel, GenderOption } from '../types';
import { getCountryFlag, getCountryByCode } from '../data/countries';
import { getLanguageCode, resolveSupportedLanguage } from '../lib/languageUtils';
import {
  getBadgeSignature,
  normalizeFieldVisibility,
  removeStoredAccountEmail,
  syncOwnPublicProfile,
} from '../lib/userService';
import { backfillBlockIndex } from '../lib/blockIndex';
import { mergePublicAndPrivateFinancialData, PRIVATE_FINANCIAL_FIELDS } from '../lib/economyConfig';
import { clearUserTranslationCache } from '../lib/translationService';
import { realtimeWsClient } from '../lib/realtimeWsClient';
import {
  parseFirebaseAuthError,
  resolveAppActionUrl,
  validateEmailFormat,
  validatePasswordPolicy,
} from '../lib/authValidation';

interface AuthContextType {
  user: User | null;
  isEmailVerified: boolean;
  hasPasswordProvider: boolean;
  userProfile: UserProfile | null;
  loading: boolean;
  profileLoading: boolean;
  profileError: string | null;
  error: string | null;
  clearError: () => void;
  retryProfileSync: () => Promise<void>;
  refreshUserProfile: () => Promise<void>;
  registerWithEmail: (email: string, pass: string, displayName: string) => Promise<void>;
  checkEmailVerification: () => Promise<boolean>;
  verifyEmailActionCode: (oobCode: string) => Promise<{ verified: boolean; alreadySignedIn: boolean }>;
  resendVerificationEmail: () => Promise<void>;
  sendPasswordReset: (email: string) => Promise<{ neutralMessage: string }>;
  verifyResetActionCode: (oobCode: string) => Promise<{ email: string }>;
  confirmResetPassword: (oobCode: string, newPassword: string) => Promise<void>;
  changePassword: (currentPassword: string, newPassword: string) => Promise<void>;
  loginWithEmail: (email: string, pass: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  updateProfileData: (data: Partial<UserProfile>) => Promise<void>;
  completeOnboarding: (data: {
    displayName: string;
    nativeLanguages: string[];
    learningLanguages: string[];
    proficiencyLevels: Record<string, ProficiencyLevel>;
    learningGoals: string[];
    interests: string[];
    bio?: string;
    gender?: GenderOption | null;
    countryCode?: string;
    countryName?: string;
    countryFlag?: string;
    nativeLanguageCode?: string;
    targetLanguageCode?: string;
    primaryLearningGoal?: string;
  }) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [authRevision, setAuthRevision] = useState<number>(0);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [profileLoading, setProfileLoading] = useState<boolean>(false);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const isEmailVerified = Boolean(user?.emailVerified === true);
  const hasPasswordProvider = Boolean(
    user?.providerData?.some(p => p?.providerId === 'password')
  );

  const clearError = () => setError(null);

  // Test Firestore connection on boot
  useEffect(() => {
    testConnection();
  }, []);

  const buildUserProfile = (firebaseUser: User, data: Record<string, any>): UserProfile => {
    const cCode = data.countryCode || '';
    const cFlag = data.countryFlag || (cCode ? getCountryFlag(cCode) : '') || '';
    const cName = data.countryName || '';

    const nativeLangs = data.nativeLanguages || ['English'];
    const learningLangs = data.learningLanguages || ['Spanish'];
    const nativeCode = data.nativeLanguageCode || getLanguageCode(nativeLangs[0] || 'English');
    const targetCode = data.targetLanguageCode || getLanguageCode(learningLangs[0] || 'Spanish');

    const rawPreferredTransLang =
      typeof data.preferredTranslationLanguage === 'string' && data.preferredTranslationLanguage.trim()
        ? data.preferredTranslationLanguage.trim()
        : typeof data.preferredTranslationLanguageCode === 'string' && data.preferredTranslationLanguageCode.trim()
        ? data.preferredTranslationLanguageCode.trim()
        : nativeLangs[0] || nativeCode || 'English';
    const resolvedTransLang = resolveSupportedLanguage(rawPreferredTransLang);
    const preferredTranslationLanguage =
      resolvedTransLang?.name ||
      (typeof data.preferredTranslationLanguage === 'string' && data.preferredTranslationLanguage.trim()) ||
      nativeLangs[0] ||
      'English';
    const preferredTranslationLanguageCode =
      resolvedTransLang?.code ||
      (typeof data.preferredTranslationLanguageCode === 'string' && data.preferredTranslationLanguageCode.trim()) ||
      getLanguageCode(preferredTranslationLanguage);
    const autoTranslateMessages = data.autoTranslateMessages === true;

    const resolvedPhoto =
      typeof data.photoURL === 'string'
        ? data.photoURL
        : typeof data.avatar === 'string'
        ? data.avatar
        : firebaseUser.photoURL || '';

    const purchasedDiamondsBalance =
      typeof data.purchasedDiamondsBalance === 'number' ? data.purchasedDiamondsBalance : 0;
    const rewardDiamondsBalance =
      typeof data.rewardDiamondsBalance === 'number' ? data.rewardDiamondsBalance : 0;
    const legacyDiamondsBalance =
      typeof data.legacyDiamondsBalance === 'number' ? data.legacyDiamondsBalance : 0;
    const computedSpendable =
      typeof data.spendableDiamondBalance === 'number'
        ? data.spendableDiamondBalance
        : typeof data.diamondsBalance === 'number'
        ? data.diamondsBalance
        : purchasedDiamondsBalance + rewardDiamondsBalance + legacyDiamondsBalance;

    return {
      uid: firebaseUser.uid,
      id: firebaseUser.uid,
      email: firebaseUser.email || '',
      displayName: data.displayName || firebaseUser.displayName || 'Language Learner',
      name: data.displayName || firebaseUser.displayName || 'Language Learner',
      photoURL: resolvedPhoto,
      avatar: resolvedPhoto,
      bio: data.bio || '',
      gender: data.gender || null,
      countryCode: cCode,
      countryName: cName,
      countryFlag: cFlag,
      nativeLanguages: nativeLangs,
      learningLanguages: learningLangs,
      nativeLanguageCode: nativeCode,
      targetLanguageCode: targetCode,
      preferredTranslationLanguage,
      preferredTranslationLanguageCode,
      autoTranslateMessages,
      primaryLearningGoal: data.primaryLearningGoal || (data.learningGoals?.[0] || 'Conversation'),
      proficiencyLevels: data.proficiencyLevels || { [learningLangs[0] || 'Spanish']: 'A1' },
      learningGoals: data.learningGoals || ['Conversation'],
      interests: data.interests || ['Culture'],
      hoursSpoken: typeof data.hoursSpoken === 'number' ? data.hoursSpoken : 0,
      streakDays: typeof data.streakDays === 'number' ? data.streakDays : 0,
      totalActiveTimeMillis: typeof data.totalActiveTimeMillis === 'number' ? data.totalActiveTimeMillis : 0,
      followersCount: typeof data.followersCount === 'number' ? data.followersCount : 0,
      followingCount: typeof data.followingCount === 'number' ? data.followingCount : 0,
      diamondsBalance: computedSpendable,
      purchasedDiamondsBalance,
      rewardDiamondsBalance,
      legacyDiamondsBalance,
      spendableDiamondBalance: computedSpendable,
      lifetimeEligibleSpent: typeof data.lifetimeEligibleSpent === 'number' ? data.lifetimeEligibleSpent : 0,
      holderLevel: typeof data.holderLevel === 'number' ? data.holderLevel : 0,
      holderLevelName: typeof data.holderLevelName === 'string' ? data.holderLevelName : undefined,
      vipTier: typeof data.vipTier === 'string' ? (data.vipTier as any) : 'none',
      vipTierName: typeof data.vipTierName === 'string' ? data.vipTierName : undefined,
      creatorStatus: typeof data.creatorStatus === 'string' ? (data.creatorStatus as any) : 'none',
      creatorVerified: data.creatorVerified === true,
      prestigeSettings: data.prestigeSettings || undefined,
      socialLinks: data.socialLinks || undefined,
      onboardingCompleted: Boolean(data.onboardingCompleted),
      messagePrivacy: data.messagePrivacy || 'mutual_followers',
      profileVisibility: data.profileVisibility || 'public',
      groupDiscovery: data.groupDiscovery || undefined,
      fieldVisibility: normalizeFieldVisibility(data.fieldVisibility),
      sendReadReceipts: data.sendReadReceipts !== false,
      showOnlineStatus: data.showOnlineStatus !== false,
      aiProcessing: data.aiProcessing !== false,
      isLiveStreaming: Boolean(data.isLiveStreaming),
      currentStreamRoomId: data.currentStreamRoomId || undefined,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
      status: 'online',
      joinedDate: 'Member',
    };
  };

  // Fetch or create user profile from Firestore — STRICTLY verified users only
  const syncUserProfile = useCallback(async (firebaseUser: User) => {
    if (!firebaseUser?.uid || firebaseUser.emailVerified !== true) {
      setUserProfile(null);
      setProfileLoading(false);
      return;
    }

    setProfileLoading(true);
    setProfileError(null);
    const userDocRef = doc(db, 'users', firebaseUser.uid);
    const finDocRef = doc(db, 'users', firebaseUser.uid, 'private', 'financial');
    try {
      // Ensure fresh ID token claim (`email_verified: true`) before protected Firestore access
      await firebaseUser.getIdToken(false).catch(() => {});
      const [docSnap, finSnap] = await Promise.all([
        getDoc(userDocRef),
        getDoc(finDocRef).catch(() => null),
      ]);
      if (docSnap.exists()) {
        const merged = mergePublicAndPrivateFinancialData(
          docSnap.data(),
          finSnap && finSnap.exists() ? finSnap.data() : null
        );
        const built = buildUserProfile(firebaseUser, merged);
        setUserProfile(built);
        void syncOwnPublicProfile(firebaseUser.uid, built);
        void removeStoredAccountEmail(firebaseUser.uid, docSnap.data());
        void backfillBlockIndex(firebaseUser.uid);
      } else {
        const defaultCountry = getCountryByCode('PK');
        const initialProfileData = {
          uid: firebaseUser.uid,
          displayName: firebaseUser.displayName || 'New Learner',
          photoURL: firebaseUser.photoURL || '',
          bio: 'Passionate about languages!',
          countryCode: defaultCountry?.code || 'PK',
          countryName: defaultCountry?.name || 'Pakistan',
          countryFlag: defaultCountry?.flag || '🇵🇰',
          nativeLanguages: ['English'],
          learningLanguages: ['Spanish'],
          nativeLanguageCode: 'en',
          targetLanguageCode: 'es',
          preferredTranslationLanguage: 'English',
          preferredTranslationLanguageCode: 'en',
          autoTranslateMessages: false,
          primaryLearningGoal: 'Casual Conversation & Slang',
          proficiencyLevels: { Spanish: 'A1' as ProficiencyLevel },
          learningGoals: ['Casual Conversation & Slang'],
          interests: ['Culture', 'Travel'],
          hoursSpoken: 0,
          streakDays: 0,
          diamondsBalance: 0,
          onboardingCompleted: false,
          messagePrivacy: 'mutual_followers' as const,
          profileVisibility: 'public' as const,
          sendReadReceipts: true,
          showOnlineStatus: true,
          aiProcessing: true,
          createdAt: firestoreTimestamp(),
          updatedAt: firestoreTimestamp(),
        };

        try {
          await setDoc(userDocRef, initialProfileData);
          const createdProfile: UserProfile = {
            ...initialProfileData,
            email: firebaseUser.email || '',
            id: firebaseUser.uid,
            name: initialProfileData.displayName,
            avatar: initialProfileData.photoURL,
            status: 'online',
          };
          setUserProfile(createdProfile);
          void syncOwnPublicProfile(firebaseUser.uid, createdProfile);
        } catch (writeErr: any) {
          setProfileError(writeErr?.message || 'Unable to initialize user profile.');
          handleFirestoreError(writeErr, OperationType.CREATE, `users/${firebaseUser.uid}`);
        }
      }
    } catch (err: any) {
      if (err?.code === 'auth/internal-error') {
        console.warn('[Auth]: Transient Auth Error, reloading page...');
        window.location.reload();
      } else if (err?.code === 'auth/user-token-expired' || err?.code === 'auth/invalid-user-token') {
        setProfileError('Your session expired. Please sign in again.');
        setError('Your session expired. Please sign in again.');
      } else {
        setProfileError(err?.message || 'Failed to load user profile.');
        handleFirestoreError(err, OperationType.GET, `users/${firebaseUser.uid}`);
      }
    } finally {
      setProfileLoading(false);
    }
  }, []);

  const retryProfileSync = async () => {
    const current = auth.currentUser;
    if (!current) return;
    await current.reload().catch(() => {});
    if (current.emailVerified) {
      await current.getIdToken(true).catch(() => {});
      await syncUserProfile(current);
    }
  };

  const refreshUserProfile = useCallback(async () => {
    const current = auth.currentUser;
    if (!current || !current.emailVerified) return;
    await syncUserProfile(current);
  }, [syncUserProfile]);

  // 1. Primary Firebase Auth state listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async currentUser => {
      if (currentUser && !currentUser.emailVerified) {
        // Reload once on boot in case user clicked verification link in external tab/browser
        try {
          await currentUser.reload();
          if (currentUser.emailVerified) {
            await currentUser.getIdToken(true);
          }
        } catch {
          // Keep current state safely; verification screen handles retry/network errors
        }
      }
      setUser(auth.currentUser || currentUser);
      setAuthRevision(rev => rev + 1);
      if (!currentUser || !currentUser.emailVerified) {
        setUserProfile(null);
        setProfileError(null);
        setProfileLoading(false);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // 2. Verified-Session Lifecycle (Profile Sync, Firestore Presence, WebSocket Signaling)
  // Strictly isolated: NEVER runs for unauthenticated or unverified accounts
  useEffect(() => {
    let heartbeatInterval: any = null;
    let visibilityHandler: (() => void) | null = null;
    let unloadHandler: (() => void) | null = null;
    let unsubOwnProfile: (() => void) | null = null;
    let unsubPrivateFin: (() => void) | null = null;
    let latestPublicData: Record<string, any> | null = null;
    let latestPrivateData: Record<string, any> | null = null;
    let activeVerifiedUid: string | null = null;

    const markUserPresence = (uid: string, online: boolean) => {
      if (!uid || uid === 'user_current') return;
      const userDocRef = doc(db, 'users', uid);
      void safeFirestoreWrite(() =>
        updateDoc(userDocRef, {
          isOnline: online,
          lastActiveAt: firestoreTimestamp(),
        })
      ).catch(() => {});
      if (
        latestPublicData?.profileVisibility !== 'private' &&
        latestPublicData?.accountDeleted !== true
      ) {
        void updateDoc(doc(db, 'publicProfiles', uid), {
          isOnline: online,
          lastActiveAt: firestoreTimestamp(),
        }).catch(() => {});
      }
    };

    const clearPresenceListeners = () => {
      if (unsubOwnProfile) {
        try { unsubOwnProfile(); } catch {}
        unsubOwnProfile = null;
      }
      if (unsubPrivateFin) {
        try { unsubPrivateFin(); } catch {}
        unsubPrivateFin = null;
      }
      if (heartbeatInterval) {
        clearInterval(heartbeatInterval);
        heartbeatInterval = null;
      }
      if (visibilityHandler) {
        document.removeEventListener('visibilitychange', visibilityHandler);
        visibilityHandler = null;
      }
      if (unloadHandler) {
        window.removeEventListener('pagehide', unloadHandler);
        window.removeEventListener('beforeunload', unloadHandler);
        unloadHandler = null;
      }
    };

    if (loading) {
      return () => clearPresenceListeners();
    }

    const activeUser = auth.currentUser || user;
    if (!activeUser || activeUser.emailVerified !== true) {
      realtimeWsClient.disconnect();
      setUserProfile(null);
      return () => clearPresenceListeners();
    }

    let cancelled = false;
    activeVerifiedUid = activeUser.uid;

    (async () => {
      await syncUserProfile(activeUser);
      if (cancelled || auth.currentUser?.uid !== activeUser.uid) return;

      if (activeUser.uid !== 'user_current') {
        const emitMergedProfile = () => {
          if (!latestPublicData) return;
          const merged = mergePublicAndPrivateFinancialData(latestPublicData, latestPrivateData);
          const nextProfile = buildUserProfile(activeUser, merged);
          setUserProfile(nextProfile);
          return nextProfile;
        };
        let publishedBadges: string | null = null;

        unsubOwnProfile = onSnapshot(
          doc(db, 'users', activeUser.uid),
          snap => {
            if (!snap.exists()) return;
            latestPublicData = snap.data();
            const currentProfile = emitMergedProfile();
            const badges = getBadgeSignature(latestPublicData);
            if (publishedBadges !== null && publishedBadges !== badges && currentProfile) {
              void syncOwnPublicProfile(activeUser.uid, currentProfile);
            }
            publishedBadges = badges;
            if (auth.currentUser && typeof latestPublicData.photoURL === 'string' && auth.currentUser.photoURL !== latestPublicData.photoURL) {
              updateProfile(auth.currentUser, { photoURL: latestPublicData.photoURL }).catch(() => {});
            }
          },
          err => {
            console.warn('[AuthProfileSync]: Listener notice:', err);
          }
        );

        unsubPrivateFin = onSnapshot(
          doc(db, 'users', activeUser.uid, 'private', 'financial'),
          snap => {
            latestPrivateData = snap.exists() ? snap.data() : null;
            emitMergedProfile();
          },
          err => {
            console.warn('[AuthPrivateSync]: Listener notice:', err);
          }
        );

        realtimeWsClient.setUser(activeUser.uid, activeUser.displayName || undefined);

        const isTabVisible = typeof document === 'undefined' || document.visibilityState === 'visible';
        markUserPresence(activeUser.uid, isTabVisible);

        heartbeatInterval = setInterval(() => {
          const visible = typeof document === 'undefined' || document.visibilityState === 'visible';
          const onlineNet = typeof navigator === 'undefined' || navigator.onLine !== false;
          if (visible && onlineNet && auth.currentUser?.uid === activeUser.uid && auth.currentUser.emailVerified) {
            markUserPresence(activeUser.uid, true);
          }
        }, 300000);

        visibilityHandler = () => {
          if (auth.currentUser?.uid !== activeUser.uid || !auth.currentUser.emailVerified) return;
          if (document.visibilityState === 'visible') {
            void realtimeWsClient.connect();
          }
        };
        document.addEventListener('visibilitychange', visibilityHandler);

        unloadHandler = () => {
          if (auth.currentUser?.uid === activeUser.uid && auth.currentUser.emailVerified) {
            markUserPresence(activeUser.uid, false);
          }
        };
        window.addEventListener('pagehide', unloadHandler);
        window.addEventListener('beforeunload', unloadHandler);
      }
    })();

    return () => {
      cancelled = true;
      clearPresenceListeners();
      if (activeVerifiedUid && (!auth.currentUser || !auth.currentUser.emailVerified)) {
        realtimeWsClient.disconnect();
      }
    };
  }, [loading, user?.uid, isEmailVerified, authRevision, syncUserProfile]);

  // Email Registration with Firebase's Built-In Email Verification Link
  const registerWithEmail = async (email: string, pass: string, displayName: string) => {
    setError(null);
    const emailCheck = validateEmailFormat(email);
    if (!emailCheck.valid) {
      const msg = emailCheck.error || 'Please enter a valid email address.';
      setError(msg);
      throw new Error(msg);
    }
    const passCheck = validatePasswordPolicy(pass);
    if (!passCheck.valid) {
      const msg = passCheck.error || 'Invalid password.';
      setError(msg);
      throw new Error(msg);
    }

    try {
      const cred = await createUserWithEmailAndPassword(auth, emailCheck.normalized, pass);
      if (displayName.trim()) {
        await updateProfile(cred.user, { displayName: displayName.trim() });
      }
      setUser(cred.user);
      setAuthRevision(rev => rev + 1);

      try {
        const actionCodeSettings = {
          url: resolveAppActionUrl(),
          handleCodeInApp: true,
        };
        try {
          await sendEmailVerification(cred.user, actionCodeSettings);
        } catch (continueErr: any) {
          if (
            continueErr?.code === 'auth/unauthorized-continue-uri' ||
            continueErr?.code === 'auth/invalid-continue-uri'
          ) {
            await sendEmailVerification(cred.user);
          } else {
            throw continueErr;
          }
        }
      } catch (vErr: any) {
        const userFriendlyMsg = parseFirebaseAuthError(vErr, 'verify');
        setError(`Account created, but verification email could not be sent right now: ${userFriendlyMsg}`);
      }
    } catch (err: any) {
      const msg = parseFirebaseAuthError(err, 'register');
      setError(msg);
      throw new Error(msg);
    }
  };

  // Reloads current Firebase user & forces JWT refresh so email_verified claim updates everywhere
  const checkEmailVerification = async (): Promise<boolean> => {
    const activeUser = auth.currentUser;
    if (!activeUser) return false;
    setError(null);
    try {
      await activeUser.reload();
      const refreshedUser = auth.currentUser;
      if (!refreshedUser) {
        setUser(null);
        setAuthRevision(rev => rev + 1);
        return false;
      }
      if (refreshedUser.emailVerified) {
        await refreshedUser.getIdToken(true);
      }
      setUser(refreshedUser);
      setAuthRevision(rev => rev + 1);
      if (refreshedUser.emailVerified) {
        await syncUserProfile(refreshedUser);
      }
      return Boolean(refreshedUser.emailVerified);
    } catch (err: any) {
      const msg = parseFirebaseAuthError(err, 'verify');
      setError(msg);
      throw new Error(msg);
    }
  };

  // Applies Firebase Email Verification Action Code (?mode=verifyEmail&oobCode=...)
  const verifyEmailActionCode = async (
    oobCode: string
  ): Promise<{ verified: boolean; alreadySignedIn: boolean }> => {
    setError(null);
    try {
      await applyActionCode(auth, oobCode);
      if (auth.currentUser) {
        await auth.currentUser.reload();
        if (auth.currentUser.emailVerified) {
          await auth.currentUser.getIdToken(true);
        }
        setUser(auth.currentUser);
        setAuthRevision(rev => rev + 1);
        if (auth.currentUser.emailVerified) {
          await syncUserProfile(auth.currentUser);
        }
        return { verified: Boolean(auth.currentUser.emailVerified), alreadySignedIn: true };
      }
      return { verified: true, alreadySignedIn: false };
    } catch (err: any) {
      // If user clicked an already-applied verification link while signed in, reload first before failing
      if (auth.currentUser) {
        try {
          await auth.currentUser.reload();
          if (auth.currentUser.emailVerified) {
            await auth.currentUser.getIdToken(true);
            setUser(auth.currentUser);
            setAuthRevision(rev => rev + 1);
            await syncUserProfile(auth.currentUser);
            return { verified: true, alreadySignedIn: true };
          }
        } catch {
          // Fall through to error mapping
        }
      }
      const msg = parseFirebaseAuthError(err, 'verify');
      setError(msg);
      throw new Error(msg);
    }
  };

  // Resends Firebase verification email link to logged-in user
  const resendVerificationEmail = async (): Promise<void> => {
    const activeUser = auth.currentUser;
    if (!activeUser) throw new Error('No user is currently signed in.');
    setError(null);
    try {
      await activeUser.reload().catch(() => {});
      const refreshed = auth.currentUser;
      if (refreshed?.emailVerified) {
        await refreshed.getIdToken(true).catch(() => {});
        setUser(refreshed);
        setAuthRevision(rev => rev + 1);
        await syncUserProfile(refreshed);
        return;
      }

      const targetUser = refreshed || activeUser;
      const actionCodeSettings = {
        url: resolveAppActionUrl(),
        handleCodeInApp: true,
      };
      try {
        await sendEmailVerification(targetUser, actionCodeSettings);
      } catch (continueErr: any) {
        if (
          continueErr?.code === 'auth/unauthorized-continue-uri' ||
          continueErr?.code === 'auth/invalid-continue-uri'
        ) {
          await sendEmailVerification(targetUser);
        } else {
          throw continueErr;
        }
      }
    } catch (err: any) {
      const msg = parseFirebaseAuthError(err, 'verify');
      setError(msg);
      throw new Error(msg);
    }
  };

  // Password Reset Request (anti-enumeration safe: auth/user-not-found resolves neutrally)
  const sendPasswordReset = async (email: string): Promise<{ neutralMessage: string }> => {
    setError(null);
    const emailCheck = validateEmailFormat(email);
    if (!emailCheck.valid) {
      const msg = emailCheck.error || 'Please enter a valid email address.';
      setError(msg);
      throw new Error(msg);
    }
    const neutralMessage =
      'If an account exists for this email address, you will receive a password reset link shortly. Please check your inbox and spam folder.';
    try {
      try {
        await sendPasswordResetEmail(auth, emailCheck.normalized, {
          url: resolveAppActionUrl(),
          handleCodeInApp: true,
        });
      } catch (continueErr: any) {
        if (
          continueErr?.code === 'auth/unauthorized-continue-uri' ||
          continueErr?.code === 'auth/invalid-continue-uri'
        ) {
          await sendPasswordResetEmail(auth, emailCheck.normalized);
        } else {
          throw continueErr;
        }
      }
      return { neutralMessage };
    } catch (err: any) {
      if (err?.code === 'auth/user-not-found') {
        return { neutralMessage };
      }
      const msg = parseFirebaseAuthError(err, 'reset_request');
      setError(msg);
      throw new Error(msg);
    }
  };

  const verifyResetActionCode = async (oobCode: string): Promise<{ email: string }> => {
    setError(null);
    try {
      const verifiedEmail = await verifyPasswordResetCode(auth, oobCode);
      return { email: verifiedEmail };
    } catch (err: any) {
      const msg = parseFirebaseAuthError(err, 'reset_confirm');
      throw new Error(msg);
    }
  };

  const confirmResetPassword = async (oobCode: string, newPassword: string): Promise<void> => {
    setError(null);
    const passCheck = validatePasswordPolicy(newPassword);
    if (!passCheck.valid) {
      throw new Error(passCheck.error || 'Invalid password.');
    }
    try {
      await confirmPasswordReset(auth, oobCode, newPassword);
    } catch (err: any) {
      const msg = parseFirebaseAuthError(err, 'reset_confirm');
      throw new Error(msg);
    }
  };

  // Authenticated In-App Password Change with Mandatory Current-Password Reauthentication
  const changePassword = async (currentPassword: string, newPassword: string): Promise<void> => {
    const activeUser = auth.currentUser;
    if (!activeUser || !activeUser.email) {
      throw new Error('You must be signed in with an email/password account to change your password.');
    }
    const hasPw = activeUser.providerData?.some(p => p?.providerId === 'password');
    if (!hasPw) {
      throw new Error(
        'Your account uses Google Sign-In. Manage your password in Google Account settings or use Forgot Password to set a sign-in password.'
      );
    }
    if (!currentPassword) {
      throw new Error('Please enter your current password.');
    }
    const passCheck = validatePasswordPolicy(newPassword);
    if (!passCheck.valid) {
      throw new Error(passCheck.error || 'New password does not meet requirements.');
    }
    if (currentPassword === newPassword) {
      throw new Error('New password must be different from your current password.');
    }

    try {
      const credential = EmailAuthProvider.credential(activeUser.email, currentPassword);
      await reauthenticateWithCredential(activeUser, credential);
      await updatePassword(activeUser, newPassword);
      await activeUser.getIdToken(true).catch(() => {});
      setUser(auth.currentUser);
      setAuthRevision(rev => rev + 1);
    } catch (err: any) {
      const msg = parseFirebaseAuthError(err, 'change_password');
      throw new Error(msg);
    }
  };

  // Email Login
  const loginWithEmail = async (email: string, pass: string) => {
    setError(null);
    const emailCheck = validateEmailFormat(email);
    if (!emailCheck.valid) {
      const msg = emailCheck.error || 'Please enter a valid email address.';
      setError(msg);
      throw new Error(msg);
    }
    try {
      const cred = await signInWithEmailAndPassword(auth, emailCheck.normalized, pass);
      if (cred.user && !cred.user.emailVerified) {
        await cred.user.reload().catch(() => {});
      }
      if (cred.user?.emailVerified) {
        await cred.user.getIdToken(true).catch(() => {});
      }
      setUser(auth.currentUser || cred.user);
      setAuthRevision(rev => rev + 1);
    } catch (err: any) {
      const msg = parseFirebaseAuthError(err, 'login');
      setError(msg);
      throw new Error(msg);
    }
  };

  // Google Login
  const loginWithGoogle = async () => {
    setError(null);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      if (cred.user?.emailVerified) {
        await cred.user.getIdToken(true).catch(() => {});
      }
      setUser(auth.currentUser || cred.user);
      setAuthRevision(rev => rev + 1);
    } catch (err: any) {
      const msg = parseFirebaseAuthError(err, 'login');
      setError(msg);
      throw new Error(msg);
    }
  };

  // Logout
  const logout = async () => {
    setError(null);
    const signingOutUid = auth.currentUser?.uid || user?.uid || null;
    const wasVerified = Boolean(auth.currentUser?.emailVerified);
    try {
      if (auth.currentUser && wasVerified) {
        try {
          await updateDoc(doc(db, 'users', auth.currentUser.uid), {
            isOnline: false,
            lastActiveAt: firestoreTimestamp(),
          });
          if (
            userProfile?.profileVisibility !== 'private' &&
            (userProfile as any)?.accountDeleted !== true
          ) {
            await updateDoc(doc(db, 'publicProfiles', auth.currentUser.uid), {
              isOnline: false,
              lastActiveAt: firestoreTimestamp(),
            }).catch(() => {});
          }
        } catch {}
      }
      realtimeWsClient.disconnect();
      await signOut(auth);
      clearUserTranslationCache(signingOutUid);
      setUser(null);
      setUserProfile(null);
      setProfileError(null);
      setAuthRevision(rev => rev + 1);
    } catch (err: any) {
      setError(err?.message || 'Failed to sign out.');
    }
  };

  // Update Profile Data
  const updateProfileData = async (data: Partial<UserProfile>) => {
    if (!user || !user.emailVerified) {
      throw new Error('Verified authentication is required to update profile.');
    }
    setError(null);
    const userDocRef = doc(db, 'users', user.uid);

    const updatePayload: Record<string, any> = {
      ...data,
      updatedAt: firestoreTimestamp(),
    };

    delete updatePayload.id;
    delete updatePayload.uid;
    delete updatePayload.email;
    delete updatePayload.name;
    delete updatePayload.status;
    delete updatePayload.joinedDate;
    delete updatePayload.createdAt;
    delete updatePayload.diamondsBalance;
    delete updatePayload.role;
    for (const privKey of PRIVATE_FINANCIAL_FIELDS) {
      delete updatePayload[privKey];
    }

    const hasPhotoChange = data.photoURL !== undefined || data.avatar !== undefined;
    const nextPhotoUrl = hasPhotoChange ? (data.photoURL ?? data.avatar ?? '') : undefined;
    if (hasPhotoChange) {
      updatePayload.photoURL = nextPhotoUrl;
      updatePayload.avatar = nextPhotoUrl;
    }

    if (data.preferredTranslationLanguage !== undefined) {
      const resolved = resolveSupportedLanguage(data.preferredTranslationLanguage);
      if (resolved) {
        updatePayload.preferredTranslationLanguage = resolved.name;
        updatePayload.preferredTranslationLanguageCode = resolved.code;
      } else {
        updatePayload.preferredTranslationLanguageCode =
          data.preferredTranslationLanguageCode || getLanguageCode(data.preferredTranslationLanguage);
      }
    } else if (data.preferredTranslationLanguageCode !== undefined) {
      const resolved = resolveSupportedLanguage(data.preferredTranslationLanguageCode);
      if (resolved) {
        updatePayload.preferredTranslationLanguage = resolved.name;
        updatePayload.preferredTranslationLanguageCode = resolved.code;
      }
    }

    try {
      await updateDoc(userDocRef, updatePayload);

      if (auth.currentUser && (hasPhotoChange || data.displayName !== undefined)) {
        const authUpdates: { displayName?: string; photoURL?: string } = {};
        if (hasPhotoChange) authUpdates.photoURL = nextPhotoUrl;
        if (data.displayName !== undefined) authUpdates.displayName = data.displayName;
        updateProfile(auth.currentUser, authUpdates).catch(() => {});
      }

      if (hasPhotoChange || data.displayName !== undefined) {
        (async () => {
          try {
            const convSnap = await getDocs(
              query(
                collection(db, 'conversations'),
                where('participantUids', 'array-contains', user.uid),
                limit(50)
              )
            );
            if (!convSnap.empty) {
              const batch = writeBatch(db);
              convSnap.docs.forEach(convDoc => {
                const updates: Record<string, any> = {};
                if (hasPhotoChange) {
                  updates[`participants.${user.uid}.photoURL`] = nextPhotoUrl;
                }
                if (data.displayName !== undefined) {
                  updates[`participants.${user.uid}.displayName`] = data.displayName;
                }
                batch.update(convDoc.ref, updates);
              });
              await batch.commit();
            }
          } catch {
            // Non-blocking best-effort snapshot sync
          }
        })();
      }

      if (
        data.messagePrivacy !== undefined ||
        data.profileVisibility !== undefined ||
        data.groupDiscovery !== undefined ||
        data.fieldVisibility !== undefined ||
        data.sendReadReceipts !== undefined ||
        data.showOnlineStatus !== undefined
      ) {
        const privacyMirror: Record<string, any> = {
          uid: user.uid,
          updatedAt: firestoreTimestamp(),
        };
        if (data.messagePrivacy !== undefined) privacyMirror.messagePrivacy = data.messagePrivacy;
        if (data.profileVisibility !== undefined) privacyMirror.profileVisibility = data.profileVisibility;
        if (data.groupDiscovery !== undefined) privacyMirror.groupDiscovery = data.groupDiscovery;
        if (data.fieldVisibility !== undefined) privacyMirror.fieldVisibility = data.fieldVisibility;
        if (data.sendReadReceipts !== undefined) privacyMirror.sendReadReceipts = data.sendReadReceipts;
        if (data.showOnlineStatus !== undefined) privacyMirror.showOnlineStatus = data.showOnlineStatus;
        setDoc(doc(db, 'users', user.uid, 'privacy', 'settings'), privacyMirror, { merge: true }).catch(() => {});
      }
      setUserProfile(prev => {
        if (!prev) return null;
        const nextProfile = {
          ...prev,
          ...data,
          name: data.displayName !== undefined ? data.displayName : prev.displayName,
          photoURL: hasPhotoChange ? nextPhotoUrl : prev.photoURL,
          avatar: hasPhotoChange ? nextPhotoUrl : prev.avatar,
        };
        void syncOwnPublicProfile(user.uid, nextProfile);
        return nextProfile;
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
    }
  };

  // Complete Onboarding
  const completeOnboarding = async (onboardingData: {
    displayName: string;
    nativeLanguages: string[];
    learningLanguages: string[];
    proficiencyLevels: Record<string, ProficiencyLevel>;
    learningGoals: string[];
    interests: string[];
    bio?: string;
    gender?: GenderOption | null;
    countryCode?: string;
    countryName?: string;
    countryFlag?: string;
    nativeLanguageCode?: string;
    targetLanguageCode?: string;
    primaryLearningGoal?: string;
  }) => {
    if (!user || !user.emailVerified) {
      throw new Error('Verified sign-in is required to complete onboarding.');
    }
    setError(null);
    const userDocRef = doc(db, 'users', user.uid);

    const payload: any = {
      displayName: onboardingData.displayName,
      nativeLanguages: onboardingData.nativeLanguages,
      learningLanguages: onboardingData.learningLanguages,
      proficiencyLevels: onboardingData.proficiencyLevels,
      learningGoals: onboardingData.learningGoals,
      interests: onboardingData.interests,
      bio: onboardingData.bio || '',
      onboardingCompleted: true,
      updatedAt: firestoreTimestamp(),
    };

    if (onboardingData.countryCode) payload.countryCode = onboardingData.countryCode;
    if (onboardingData.countryName) payload.countryName = onboardingData.countryName;
    if (onboardingData.countryFlag) payload.countryFlag = onboardingData.countryFlag;
    if (onboardingData.gender !== undefined) payload.gender = onboardingData.gender || null;
    if (onboardingData.nativeLanguageCode) payload.nativeLanguageCode = onboardingData.nativeLanguageCode;
    if (onboardingData.targetLanguageCode) payload.targetLanguageCode = onboardingData.targetLanguageCode;
    if (onboardingData.primaryLearningGoal) payload.primaryLearningGoal = onboardingData.primaryLearningGoal;

    try {
      await updateDoc(userDocRef, payload);
      setUserProfile(prev => {
        if (!prev) return null;
        const nextProfile = {
          ...prev,
          ...payload,
          name: onboardingData.displayName,
          onboardingCompleted: true,
        };
        void syncOwnPublicProfile(user.uid, nextProfile);
        return nextProfile;
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isEmailVerified,
        hasPasswordProvider,
        userProfile,
        loading,
        profileLoading,
        profileError,
        error,
        clearError,
        retryProfileSync,
        refreshUserProfile,
        registerWithEmail,
        checkEmailVerification,
        verifyEmailActionCode,
        resendVerificationEmail,
        sendPasswordReset,
        verifyResetActionCode,
        confirmResetPassword,
        changePassword,
        loginWithEmail,
        loginWithGoogle,
        logout,
        updateProfileData,
        completeOnboarding,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
