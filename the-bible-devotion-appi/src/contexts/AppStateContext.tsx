import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type {
  ActiveModalView,
  AudioTrack,
  BibleTheme,
  Devotional,
  PrayerEntry,
  ReadingHistoryEntry,
  SessionState,
  TabId,
  VerseBookmark,
  VerseNote,
} from '../types';

interface BibleState {
  bookmarks: VerseBookmark[];
  highlights: string[];
  notes: VerseNote[];
  history: ReadingHistoryEntry[];
  fontScale: number;
  theme: BibleTheme;
}

interface ProfileState {
  displayName: string;
  language: string;
  prayerJournal: PrayerEntry[];
  notificationPrefs: {
    morningDevotional: boolean;
    prayerReminder: boolean;
    readingReminder: boolean;
  };
}

interface DevotionalState {
  readIds: string[];
  bookmarks: Devotional[];
  downloads: Devotional[];
}

interface AudioState {
  currentTrack: AudioTrack | null;
  isPlaying: boolean;
  position: number;
  duration: number;
  speed: number;
  downloaded: AudioTrack[];
  recentlyPlayed: AudioTrack[];
}

interface StoredAccount {
  id: string;
  name: string;
  email: string;
  password: string;
}

interface AppStateContextValue {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  modalView: ActiveModalView;
  setModalView: (view: ActiveModalView) => void;
  session: SessionState;
  signInAccount: (email: string, password: string) => { ok: boolean; error?: string };
  registerAccount: (name: string, email: string, password: string) => { ok: boolean; error?: string };
  continueAsGuest: () => void;
  logout: () => void;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;
  bibleState: BibleState;
  profileState: ProfileState;
  devotionalState: DevotionalState;
  audioState: AudioState;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  addReadingHistory: (book: string, chapter: number) => void;
  toggleVerseBookmark: (verse: VerseBookmark) => void;
  toggleVerseHighlight: (key: string) => void;
  saveBibleNote: (entry: Omit<VerseNote, 'updatedAt'>) => void;
  deleteBibleNote: (key: string) => void;
  updateBiblePreferences: (patch: Partial<Pick<BibleState, 'fontScale' | 'theme'>>) => void;
  recordDevotionalRead: (id: string) => void;
  toggleDevotionalBookmark: (item: Devotional) => void;
  toggleDevotionalDownload: (item: Devotional) => void;
  isDevotionalBookmarked: (id: string) => boolean;
  isDevotionalDownloaded: (id: string) => boolean;
  updateProfile: (patch: Partial<ProfileState>) => void;
  addPrayerEntry: (body: string) => void;
  togglePrayerAnswered: (id: string) => void;
  deletePrayerEntry: (id: string) => void;
  playTrack: (track: AudioTrack) => void;
  togglePlayback: () => void;
  seekAudio: (nextPos: number) => void;
  setAudioSpeed: (speed: number) => void;
  toggleAudioDownload: (track: AudioTrack) => void;
  clearTrack: () => void;
  shareContent: (title: string, text: string) => Promise<void>;
}

const STORAGE_KEYS = {
  session: 'h2h.web.session',
  accounts: 'h2h.web.accounts',
  darkMode: 'h2h.web.darkMode',
  bible: 'h2h.web.bible',
  profile: 'h2h.web.profile',
  devotional: 'h2h.web.devotional',
  audio: 'h2h.web.audio',
};

function getScopeId(session: SessionState): string {
  return session.mode === 'authenticated' && session.user ? session.user.id : 'guest';
}

function scopedKey(base: string, scope: string): string {
  return scope === 'guest' ? base : `${base}.${scope}`;
}

const defaultBibleState: BibleState = {
  bookmarks: [],
  highlights: [],
  notes: [],
  history: [],
  fontScale: 1,
  theme: 'paper',
};

const defaultProfileState: ProfileState = {
  displayName: 'Friend',
  language: 'en',
  prayerJournal: [],
  notificationPrefs: {
    morningDevotional: true,
    prayerReminder: true,
    readingReminder: true,
  },
};

const defaultDevotionalState: DevotionalState = {
  readIds: [],
  bookmarks: [],
  downloads: [],
};

const defaultAudioState: AudioState = {
  currentTrack: null,
  isPlaying: false,
  position: 0,
  duration: 180,
  speed: 1,
  downloaded: [],
  recentlyPlayed: [],
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return { ...fallback, ...(JSON.parse(raw) as Partial<T>) };
  } catch {
    return fallback;
  }
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

function readInitialSession(): SessionState {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.session);
    if (!raw) return { mode: 'guest', user: null };
    const parsed = JSON.parse(raw) as SessionState;
    if (parsed?.mode === 'authenticated' && parsed.user?.id) return parsed;
  } catch {
    // ignore
  }
  return { mode: 'guest', user: null };
}

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [modalView, setModalView] = useState<ActiveModalView>(null);
  const [session, setSession] = useState<SessionState>(() => readInitialSession());
  const scope = getScopeId(session);

  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(scopedKey(STORAGE_KEYS.darkMode, scope)) === 'true';
    } catch {
      return false;
    }
  });
  const [bibleState, setBibleState] = useState<BibleState>(() =>
    readStorage(scopedKey(STORAGE_KEYS.bible, scope), defaultBibleState),
  );
  const [profileState, setProfileState] = useState<ProfileState>(() =>
    readStorage(scopedKey(STORAGE_KEYS.profile, scope), defaultProfileState),
  );
  const [devotionalState, setDevotionalState] = useState<DevotionalState>(() =>
    readStorage(scopedKey(STORAGE_KEYS.devotional, scope), defaultDevotionalState),
  );
  const [audioState, setAudioState] = useState<AudioState>(() => {
    const stored = readStorage(STORAGE_KEYS.audio, defaultAudioState);
    return { ...stored, isPlaying: false };
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  }, []);

  const loadScopedUserData = useCallback((nextSession: SessionState) => {
    const nextScope = getScopeId(nextSession);
    try {
      setIsDarkMode(localStorage.getItem(scopedKey(STORAGE_KEYS.darkMode, nextScope)) === 'true');
    } catch {
      setIsDarkMode(false);
    }
    setBibleState(readStorage(scopedKey(STORAGE_KEYS.bible, nextScope), defaultBibleState));
    const loadedProfile = readStorage(scopedKey(STORAGE_KEYS.profile, nextScope), {
      ...defaultProfileState,
      displayName: nextSession.user?.name || 'Friend',
    });
    setProfileState(loadedProfile);
    setDevotionalState(readStorage(scopedKey(STORAGE_KEYS.devotional, nextScope), defaultDevotionalState));
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(session));
    } catch {
      // ignore
    }
  }, [session]);

  useEffect(() => {
    try {
      localStorage.setItem(scopedKey(STORAGE_KEYS.darkMode, scope), String(isDarkMode));
    } catch {
      // ignore
    }
  }, [isDarkMode, scope]);

  useEffect(() => {
    try {
      localStorage.setItem(scopedKey(STORAGE_KEYS.bible, scope), JSON.stringify(bibleState));
    } catch {
      // ignore
    }
  }, [bibleState, scope]);

  useEffect(() => {
    try {
      localStorage.setItem(scopedKey(STORAGE_KEYS.profile, scope), JSON.stringify(profileState));
    } catch {
      // ignore
    }
  }, [profileState, scope]);

  useEffect(() => {
    try {
      localStorage.setItem(scopedKey(STORAGE_KEYS.devotional, scope), JSON.stringify(devotionalState));
    } catch {
      // ignore
    }
  }, [devotionalState, scope]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.audio,
        JSON.stringify({
          ...audioState,
          isPlaying: false,
        }),
      );
    } catch {
      // ignore
    }
  }, [audioState]);

  // Speech synthesis helper
  const startSpeechFromOffset = useCallback((track: AudioTrack, offsetSeconds: number, rate: number) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    const fullText = track.text || track.description || track.title;
    const totalSeconds = Math.max(15, track.durationSeconds || 120);
    const ratio = Math.max(0, Math.min(0.95, offsetSeconds / totalSeconds));
    const startChar = Math.floor(fullText.length * ratio);
    const slice = fullText.slice(startChar).trim() || fullText;

    const utterance = new SpeechSynthesisUtterance(slice);
    utterance.lang = 'en-US';
    utterance.rate = rate;
    utterance.onend = () => {
      setAudioState((prev) => ({
        ...prev,
        isPlaying: false,
        position: prev.duration,
      }));
    };
    utterance.onerror = () => {
      setAudioState((prev) => ({ ...prev, isPlaying: false }));
    };

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }, []);

  useEffect(() => {
    if (!audioState.isPlaying || !audioState.duration) return;
    const interval = window.setInterval(() => {
      setAudioState((prev) => {
        if (!prev.isPlaying) return prev;
        const nextPos = Math.min(prev.duration, prev.position + prev.speed);
        if (nextPos >= prev.duration) {
          return { ...prev, position: prev.duration, isPlaying: false };
        }
        return { ...prev, position: nextPos };
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [audioState.isPlaying, audioState.duration]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const playTrack = useCallback(
    (track: AudioTrack) => {
      const duration = Math.max(30, track.durationSeconds || Math.ceil((track.text?.split(/\s+/).length || 80) / 2.4));
      const normalizedTrack: AudioTrack = { ...track, durationSeconds: duration };

      setAudioState((prev) => ({
        ...prev,
        currentTrack: normalizedTrack,
        isPlaying: true,
        position: 0,
        duration,
        recentlyPlayed: [normalizedTrack, ...prev.recentlyPlayed.filter((t) => t.id !== normalizedTrack.id)].slice(
          0,
          15,
        ),
      }));

      startSpeechFromOffset(normalizedTrack, 0, audioState.speed);
    },
    [audioState.speed, startSpeechFromOffset],
  );

  const togglePlayback = useCallback(() => {
    if (!audioState.currentTrack) return;
    const nextPlaying = !audioState.isPlaying;

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (nextPlaying) {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        } else {
          const resetPos = audioState.position >= audioState.duration ? 0 : audioState.position;
          startSpeechFromOffset(audioState.currentTrack, resetPos, audioState.speed);
        }
      } else {
        window.speechSynthesis.pause();
      }
    }

    setAudioState((prev) => ({
      ...prev,
      isPlaying: nextPlaying,
      position: nextPlaying && prev.position >= prev.duration ? 0 : prev.position,
    }));
  }, [audioState.currentTrack, audioState.duration, audioState.isPlaying, audioState.position, audioState.speed, startSpeechFromOffset]);

  const seekAudio = useCallback(
    (nextPos: number) => {
      if (!audioState.currentTrack) return;
      const clamped = Math.max(0, Math.min(audioState.duration, nextPos));
      setAudioState((prev) => ({ ...prev, position: clamped }));
      if (audioState.isPlaying) {
        startSpeechFromOffset(audioState.currentTrack, clamped, audioState.speed);
      }
    },
    [audioState.currentTrack, audioState.duration, audioState.isPlaying, audioState.speed, startSpeechFromOffset],
  );

  const setAudioSpeed = useCallback(
    (speed: number) => {
      setAudioState((prev) => ({ ...prev, speed }));
      if (audioState.isPlaying && audioState.currentTrack) {
        startSpeechFromOffset(audioState.currentTrack, audioState.position, speed);
      }
    },
    [audioState.currentTrack, audioState.isPlaying, audioState.position, startSpeechFromOffset],
  );

  const toggleAudioDownload = useCallback(
    (track: AudioTrack) => {
      setAudioState((prev) => {
        const exists = prev.downloaded.some((t) => t.id === track.id);
        showToast(exists ? 'Removed from offline audio' : 'Saved for offline listening');
        return {
          ...prev,
          downloaded: exists ? prev.downloaded.filter((t) => t.id !== track.id) : [track, ...prev.downloaded],
        };
      });
    },
    [showToast],
  );

  const clearTrack = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setAudioState((prev) => ({ ...prev, currentTrack: null, isPlaying: false, position: 0 }));
  }, []);

  const addReadingHistory = useCallback((book: string, chapter: number) => {
    const key = `${book}:${chapter}`;
    setBibleState((prev) => ({
      ...prev,
      history: [{ key, book, chapter, readAt: new Date().toISOString() }, ...prev.history.filter((h) => h.key !== key)].slice(
        0,
        20,
      ),
    }));
  }, []);

  const toggleVerseBookmark = useCallback(
    (verse: VerseBookmark) => {
      setBibleState((prev) => {
        const exists = prev.bookmarks.some((b) => b.key === verse.key);
        showToast(exists ? 'Verse bookmark removed' : `Bookmarked ${verse.book} ${verse.chapter}:${verse.verse}`);
        return {
          ...prev,
          bookmarks: exists ? prev.bookmarks.filter((b) => b.key !== verse.key) : [verse, ...prev.bookmarks],
        };
      });
    },
    [showToast],
  );

  const toggleVerseHighlight = useCallback(
    (key: string) => {
      setBibleState((prev) => {
        const exists = prev.highlights.includes(key);
        showToast(exists ? 'Highlight removed' : 'Verse highlighted');
        return {
          ...prev,
          highlights: exists ? prev.highlights.filter((k) => k !== key) : [key, ...prev.highlights],
        };
      });
    },
    [showToast],
  );

  const saveBibleNote = useCallback(
    (entry: Omit<VerseNote, 'updatedAt'>) => {
      setBibleState((prev) => ({
        ...prev,
        notes: [
          { ...entry, updatedAt: new Date().toISOString() },
          ...prev.notes.filter((n) => n.key !== entry.key),
        ].slice(0, 100),
      }));
      showToast(`Saved note for ${entry.book} ${entry.chapter}:${entry.verse}`);
    },
    [showToast],
  );

  const deleteBibleNote = useCallback(
    (key: string) => {
      setBibleState((prev) => ({
        ...prev,
        notes: prev.notes.filter((n) => n.key !== key),
      }));
      showToast('Note deleted');
    },
    [showToast],
  );

  const updateBiblePreferences = useCallback((patch: Partial<Pick<BibleState, 'fontScale' | 'theme'>>) => {
    setBibleState((prev) => ({ ...prev, ...patch }));
  }, []);

  const recordDevotionalRead = useCallback((id: string) => {
    if (!id) return;
    setDevotionalState((prev) => ({
      ...prev,
      readIds: [id, ...prev.readIds.filter((item) => item !== id)].slice(0, 365),
    }));
  }, []);

  const toggleDevotionalBookmark = useCallback(
    (item: Devotional) => {
      setDevotionalState((prev) => {
        const exists = prev.bookmarks.some((b) => b.id === item.id);
        showToast(exists ? 'Removed from bookmarks' : 'Added to bookmarks');
        return {
          ...prev,
          bookmarks: exists ? prev.bookmarks.filter((b) => b.id !== item.id) : [item, ...prev.bookmarks],
        };
      });
    },
    [showToast],
  );

  const toggleDevotionalDownload = useCallback(
    (item: Devotional) => {
      setDevotionalState((prev) => {
        const exists = prev.downloads.some((d) => d.id === item.id);
        showToast(exists ? 'Removed offline devotional' : 'Saved devotional offline');
        return {
          ...prev,
          downloads: exists ? prev.downloads.filter((d) => d.id !== item.id) : [item, ...prev.downloads],
        };
      });
    },
    [showToast],
  );

  const isDevotionalBookmarked = useCallback(
    (id: string) => devotionalState.bookmarks.some((b) => b.id === id),
    [devotionalState.bookmarks],
  );

  const isDevotionalDownloaded = useCallback(
    (id: string) => devotionalState.downloads.some((d) => d.id === id),
    [devotionalState.downloads],
  );

  const updateProfile = useCallback(
    (patch: Partial<ProfileState>) => {
      setProfileState((prev) => ({ ...prev, ...patch }));
      showToast('Preferences saved');
    },
    [showToast],
  );

  const addPrayerEntry = useCallback(
    (body: string) => {
      const clean = body.trim();
      if (!clean) return;
      setProfileState((prev) => ({
        ...prev,
        prayerJournal: [
          { id: `prayer_${Date.now()}`, body: clean, createdAt: new Date().toISOString(), answered: false },
          ...prev.prayerJournal,
        ].slice(0, 100),
      }));
      showToast('Prayer added to journal');
    },
    [showToast],
  );

  const togglePrayerAnswered = useCallback((id: string) => {
    setProfileState((prev) => ({
      ...prev,
      prayerJournal: prev.prayerJournal.map((p) => (p.id === id ? { ...p, answered: !p.answered } : p)),
    }));
  }, []);

  const deletePrayerEntry = useCallback(
    (id: string) => {
      setProfileState((prev) => ({
        ...prev,
        prayerJournal: prev.prayerJournal.filter((p) => p.id !== id),
      }));
      showToast('Prayer removed');
    },
    [showToast],
  );

  const shareContent = useCallback(
    async (title: string, text: string) => {
      try {
        if (navigator.share) {
          await navigator.share({ title, text });
          return;
        }
      } catch {
        // user cancelled or unsupported in iframe -> copy to clipboard
      }
      try {
        await navigator.clipboard.writeText(`${title}\n\n${text}`);
        showToast('Copied to clipboard to share');
      } catch {
        showToast('Ready to share');
      }
    },
    [showToast],
  );

  const signInAccount = useCallback(
    (email: string, password: string): { ok: boolean; error?: string } => {
      const normalizedEmail = email.trim().toLowerCase();
      if (!normalizedEmail.includes('@') || !password.trim()) {
        return { ok: false, error: 'Please enter a valid email and password.' };
      }

      let accounts: StoredAccount[] = [];
      try {
        accounts = JSON.parse(localStorage.getItem(STORAGE_KEYS.accounts) || '[]') as StoredAccount[];
      } catch {
        accounts = [];
      }

      const found = accounts.find((a) => a.email === normalizedEmail);
      if (!found || found.password !== password) {
        return { ok: false, error: 'Invalid email or password. Create an account if you are new.' };
      }

      const nextSession: SessionState = {
        mode: 'authenticated',
        user: { id: found.id, name: found.name, email: found.email },
      };
      setSession(nextSession);
      loadScopedUserData(nextSession);
      showToast(`Welcome back, ${found.name}`);
      return { ok: true };
    },
    [loadScopedUserData, showToast],
  );

  const registerAccount = useCallback(
    (name: string, email: string, password: string): { ok: boolean; error?: string } => {
      const cleanName = name.trim();
      const normalizedEmail = email.trim().toLowerCase();
      if (!cleanName || !normalizedEmail.includes('@') || password.trim().length < 4) {
        return { ok: false, error: 'Enter your name, valid email, and a password (at least 4 characters).' };
      }

      let accounts: StoredAccount[] = [];
      try {
        accounts = JSON.parse(localStorage.getItem(STORAGE_KEYS.accounts) || '[]') as StoredAccount[];
      } catch {
        accounts = [];
      }

      if (accounts.some((a) => a.email === normalizedEmail)) {
        return { ok: false, error: 'An account with this email already exists. Please sign in.' };
      }

      const id = `user_${normalizedEmail.replace(/[^a-z0-9]/g, '_')}`;
      const newAccount: StoredAccount = { id, name: cleanName, email: normalizedEmail, password };
      try {
        localStorage.setItem(STORAGE_KEYS.accounts, JSON.stringify([...accounts, newAccount]));
      } catch {
        // ignore
      }

      const nextSession: SessionState = {
        mode: 'authenticated',
        user: { id, name: cleanName, email: normalizedEmail },
      };
      setSession(nextSession);
      loadScopedUserData(nextSession);
      showToast(`Account created for ${cleanName}`);
      return { ok: true };
    },
    [loadScopedUserData, showToast],
  );

  const continueAsGuest = useCallback(() => {
    const guestSession: SessionState = { mode: 'guest', user: null };
    setSession(guestSession);
    loadScopedUserData(guestSession);
    showToast('Continuing in Guest Mode');
  }, [loadScopedUserData, showToast]);

  const logout = useCallback(() => {
    const guestSession: SessionState = { mode: 'guest', user: null };
    setSession(guestSession);
    loadScopedUserData(guestSession);
    showToast('Signed out · Guest Mode active');
  }, [loadScopedUserData, showToast]);

  const value = useMemo<AppStateContextValue>(
    () => ({
      activeTab,
      setActiveTab,
      modalView,
      setModalView,
      session,
      signInAccount,
      registerAccount,
      continueAsGuest,
      logout,
      isDarkMode,
      setIsDarkMode,
      bibleState,
      profileState,
      devotionalState,
      audioState,
      toastMessage,
      showToast,
      addReadingHistory,
      toggleVerseBookmark,
      toggleVerseHighlight,
      saveBibleNote,
      deleteBibleNote,
      updateBiblePreferences,
      recordDevotionalRead,
      toggleDevotionalBookmark,
      toggleDevotionalDownload,
      isDevotionalBookmarked,
      isDevotionalDownloaded,
      updateProfile,
      addPrayerEntry,
      togglePrayerAnswered,
      deletePrayerEntry,
      playTrack,
      togglePlayback,
      seekAudio,
      setAudioSpeed,
      toggleAudioDownload,
      clearTrack,
      shareContent,
    }),
    [
      activeTab,
      modalView,
      session,
      signInAccount,
      registerAccount,
      continueAsGuest,
      logout,
      isDarkMode,
      bibleState,
      profileState,
      devotionalState,
      audioState,
      toastMessage,
      showToast,
      addReadingHistory,
      toggleVerseBookmark,
      toggleVerseHighlight,
      saveBibleNote,
      deleteBibleNote,
      updateBiblePreferences,
      recordDevotionalRead,
      toggleDevotionalBookmark,
      toggleDevotionalDownload,
      isDevotionalBookmarked,
      isDevotionalDownloaded,
      updateProfile,
      addPrayerEntry,
      togglePrayerAnswered,
      deletePrayerEntry,
      playTrack,
      togglePlayback,
      seekAudio,
      setAudioSpeed,
      toggleAudioDownload,
      clearTrack,
      shareContent,
    ],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider');
  return ctx;
}
