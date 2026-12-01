import React from 'react';
import {
  BookMarked,
  BookOpen,
  Home,
  LayoutGrid,
  LogIn,
  Moon,
  Music,
  Search,
  Sun,
  UserCheck,
  UserCircle,
} from 'lucide-react';
import { AppStateProvider, useAppState } from './contexts/AppStateContext';
import HomePage from './pages/HomePage';
import BiblePage, { BibleReaderView } from './pages/BiblePage';
import HymnsPage, { HymnDetailView } from './pages/HymnsPage';
import StudyPage, {
  CrossReferencesView,
  SavedNotesView,
  StudyThemesView,
  TimelineView,
  WordStudyView,
} from './pages/StudyPage';
import DevotionalsPage, { DevotionalDetailView, MonthDevotionalView } from './pages/DevotionalsPage';
import ProfilePage, { ConnectView, FAQView } from './pages/ProfilePage';
import AudioPage from './pages/AudioPage';
import AuthView from './pages/AuthView';
import AllPagesView from './pages/AllPagesView';
import MiniAudioPlayer from './components/MiniAudioPlayer';
import PWAInstallButton from './components/PWAInstallButton';
import OfflineIndicator from './components/OfflineIndicator';
import SplashScreen from './components/SplashScreen';
import type { TabId } from './types';
import appIconImg from './assets/images/bible_devotional_icon_1796104437647.jpg';

const TABS: Array<{ id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'bible', label: 'Bible', icon: BookOpen },
  { id: 'hymns', label: 'Hymns', icon: Music },
  { id: 'study', label: 'Study', icon: Search },
  { id: 'devotionals', label: 'Devotionals', icon: BookMarked },
  { id: 'profile', label: 'Profile', icon: UserCircle },
];

function AppShell() {
  const {
    activeTab,
    setActiveTab,
    modalView,
    setModalView,
    session,
    isDarkMode,
    setIsDarkMode,
    toastMessage,
    recordDevotionalRead,
  } = useAppState();

  const renderMainContent = () => {
    if (modalView) {
      switch (modalView.type) {
        case 'bibleReader':
          return (
            <BibleReaderView
              bookTitle={modalView.bookTitle}
              initialChapter={modalView.chapter}
              highlightVerse={modalView.highlightVerse}
              onBack={() => setModalView(null)}
            />
          );
        case 'devotionalDetail':
          return <DevotionalDetailView devotional={modalView.devotional} onBack={() => setModalView(null)} />;
        case 'monthDevotionals':
          return (
            <MonthDevotionalView
              month={modalView.month}
              onBack={() => setModalView(null)}
              onSelectDevotional={(item) => {
                recordDevotionalRead(item.id);
                setModalView({ type: 'devotionalDetail', devotional: item });
              }}
            />
          );
        case 'hymnDetail':
          return <HymnDetailView hymn={modalView.hymn} onBack={() => setModalView(null)} />;
        case 'audioPlayer':
          return <AudioPage onBack={() => setModalView(null)} />;
        case 'wordStudy':
          return <WordStudyView initialWord={modalView.initialWord} onBack={() => setModalView(null)} />;
        case 'studyThemes':
          return <StudyThemesView onBack={() => setModalView(null)} />;
        case 'timeline':
          return <TimelineView onBack={() => setModalView(null)} />;
        case 'crossReferences':
          return <CrossReferencesView onBack={() => setModalView(null)} />;
        case 'savedNotes':
          return <SavedNotesView onBack={() => setModalView(null)} />;
        case 'faq':
          return <FAQView onBack={() => setModalView(null)} />;
        case 'connect':
          return <ConnectView onBack={() => setModalView(null)} />;
        case 'auth':
          return <AuthView onBack={() => setModalView(null)} />;
        case 'allPages':
          return <AllPagesView onBack={() => setModalView(null)} />;
      }
    }

    switch (activeTab) {
      case 'home':
        return <HomePage />;
      case 'bible':
        return <BiblePage />;
      case 'hymns':
        return <HymnsPage />;
      case 'study':
        return <StudyPage />;
      case 'devotionals':
        return <DevotionalsPage />;
      case 'profile':
        return <ProfilePage />;
    }
  };

  return (
    <div
      className={`min-h-screen transition-colors ${
        isDarkMode ? 'bg-[#0B1220] text-[#F5F7FA]' : 'bg-[#FAFAF8] text-[#111827]'
      }`}
    >
      {/* Top Desktop/Tablet Navigation */}
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur-md ${
          isDarkMode ? 'bg-[#0B1220]/90 border-[#243041]' : 'bg-white/90 border-[#E5E7EB]'
        }`}
      >
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              setModalView(null);
              setActiveTab('home');
            }}
            className="flex items-center gap-2.5 text-left"
          >
            <img src={appIconImg} alt="The Bible Devotional" referrerPolicy="no-referrer" className="w-8 h-8 rounded-lg object-cover" />
            <div>
              <span className={`font-extrabold text-sm block leading-tight ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
                The Bible Devotional
              </span>
              <span className={`text-[11px] block ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                KJV Bible &amp; Daily Study
              </span>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-1">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = !modalView && activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setModalView(null);
                    setActiveTab(tab.id);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition ${
                    active
                      ? isDarkMode
                        ? 'bg-[#1B2A45] text-[#A7B9FF]'
                        : 'bg-[#EAF0FF] text-[#0B1F4D]'
                      : isDarkMode
                        ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                        : 'text-slate-600 hover:text-[#0B1F4D] hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5">
            <PWAInstallButton compact />

            <button
              type="button"
              onClick={() => setModalView({ type: 'allPages' })}
              aria-label="All pages directory"
              title="All Pages"
              className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl border text-xs font-semibold transition ${
                isDarkMode
                  ? 'bg-[#111827] border-[#243041] text-[#A7B9FF] hover:border-[#A7B9FF]'
                  : 'bg-[#F8FAFC] border-[#E5E7EB] text-[#0B1F4D] hover:border-[#0B1F4D]'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span className="hidden sm:inline">All Pages</span>
            </button>

            <button
              type="button"
              onClick={() => setModalView({ type: 'auth' })}
              aria-label="Account or Guest Mode"
              className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl border text-xs font-semibold transition ${
                session.mode === 'authenticated'
                  ? isDarkMode
                    ? 'bg-[#1B2A45] border-[#A7B9FF] text-[#A7B9FF]'
                    : 'bg-[#EAF0FF] border-[#0B1F4D]/30 text-[#0B1F4D]'
                  : isDarkMode
                    ? 'bg-[#111827] border-[#243041] text-slate-300'
                    : 'bg-[#F8FAFC] border-[#E5E7EB] text-[#0B1F4D]'
              }`}
            >
              {session.mode === 'authenticated' ? <UserCheck className="w-4 h-4" /> : <LogIn className="w-4 h-4" />}
              <span className="hidden sm:inline">
                {session.mode === 'authenticated' && session.user ? session.user.name : 'Guest · Sign In'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsDarkMode(!isDarkMode)}
              aria-label="Toggle dark mode"
              className={`p-2 rounded-xl border transition ${
                isDarkMode
                  ? 'bg-[#111827] border-[#243041] text-[#A7B9FF]'
                  : 'bg-[#F8FAFC] border-[#E5E7EB] text-[#0B1F4D]'
              }`}
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 pt-5 pb-28 md:pb-12">{renderMainContent()}</main>

      {/* Persistent Mini Audio Player */}
      <MiniAudioPlayer />

      {/* Mobile Bottom Tab Bar */}
      <nav
        className={`md:hidden fixed bottom-0 left-0 right-0 z-30 border-t rounded-t-2xl px-1 py-2 ${
          isDarkMode ? 'bg-[#111827]/95 border-[#243041]' : 'bg-white/95 border-[#E5E7EB]'
        } backdrop-blur-md`}
      >
        <div className="grid grid-cols-6 gap-1">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = !modalView && activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setModalView(null);
                  setActiveTab(tab.id);
                }}
                className={`flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-bold transition ${
                  active
                    ? isDarkMode
                      ? 'text-[#A7B9FF]'
                      : 'text-[#0B1F4D]'
                    : isDarkMode
                      ? 'text-slate-500'
                      : 'text-slate-500'
                }`}
              >
                <Icon className="w-5 h-5 mb-0.5" />
                <span className="truncate max-w-full">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Offline Status Banner */}
      <OfflineIndicator />

      {/* Toast Notification */}
      {toastMessage ? (
        <div className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-[#0B1F4D] text-white text-xs font-semibold shadow-lg">
          {toastMessage}
        </div>
      ) : null}
    </div>
  );
}

export default function App() {
  return (
    <AppStateProvider>
      <SplashScreen />
      <AppShell />
    </AppStateProvider>
  );
}
