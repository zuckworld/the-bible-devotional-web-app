import React from 'react';
import {
  ArrowLeft,
  BookMarked,
  BookOpen,
  Calendar,
  CalendarRange,
  FileSearch,
  Headphones,
  HelpCircle,
  Home,
  Lightbulb,
  Link2,
  Mail,
  Music,
  NotebookPen,
  Search,
  UserCircle,
  UserCheck,
} from 'lucide-react';
import { getCurrentMonthKey } from '../data/devotionalLoader';
import { useAppState } from '../contexts/AppStateContext';

interface DirectoryItem {
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  onClick: () => void;
}

export default function AllPagesView({ onBack }: { onBack: () => void }) {
  const { isDarkMode, setActiveTab, setModalView, session } = useAppState();

  const openTab = (tab: 'home' | 'bible' | 'hymns' | 'study' | 'devotionals' | 'profile') => {
    setModalView(null);
    setActiveTab(tab);
  };

  const groups: Array<{ heading: string; items: DirectoryItem[] }> = [
    {
      heading: 'Primary Tabs',
      items: [
        { title: 'Today (Home)', subtitle: 'Daily devotional, progress & books', icon: Home, onClick: () => openTab('home') },
        { title: 'Bible (KJV)', subtitle: '66 canonical books & chapter reader', icon: BookOpen, onClick: () => openTab('bible') },
        { title: 'Hymns', subtitle: 'Public-domain lyrics & stories', icon: Music, onClick: () => openTab('hymns') },
        { title: 'Study & Search', subtitle: 'Search Scripture, hymns & devotions', icon: Search, onClick: () => openTab('study') },
        { title: 'Devotionals', subtitle: 'Daily & 12-month devotional library', icon: BookMarked, onClick: () => openTab('devotionals') },
        { title: 'Profile & Settings', subtitle: 'Journal, bookmarks, stats & settings', icon: UserCircle, onClick: () => openTab('profile') },
      ],
    },
    {
      heading: 'Bible Study & Listening Pages',
      items: [
        {
          title: 'Audio & Speech Player',
          subtitle: 'Listen to devotionals, hymns & Bible',
          icon: Headphones,
          onClick: () => setModalView({ type: 'audioPlayer' }),
        },
        {
          title: 'Monthly Devotionals',
          subtitle: 'Browse all 365 days by month',
          icon: Calendar,
          onClick: () => setModalView({ type: 'monthDevotionals', month: getCurrentMonthKey() }),
        },
        {
          title: 'Word Study',
          subtitle: "Easton's Dictionary & Bible references",
          icon: FileSearch,
          onClick: () => setModalView({ type: 'wordStudy', initialWord: 'faith' }),
        },
        {
          title: 'Study Themes',
          subtitle: 'Faith, Grace, Prayer, Hope & Love',
          icon: Lightbulb,
          onClick: () => setModalView({ type: 'studyThemes' }),
        },
        {
          title: 'Bible Timeline',
          subtitle: 'Biblical chronology from Genesis to Revelation',
          icon: CalendarRange,
          onClick: () => setModalView({ type: 'timeline' }),
        },
        {
          title: 'Cross References',
          subtitle: 'Connect related passages across Scripture',
          icon: Link2,
          onClick: () => setModalView({ type: 'crossReferences' }),
        },
        {
          title: 'Saved Notes',
          subtitle: 'Personal reflections attached to verses',
          icon: NotebookPen,
          onClick: () => setModalView({ type: 'savedNotes' }),
        },
      ],
    },
    {
      heading: 'Account & Support',
      items: [
        {
          title: session.mode === 'authenticated' ? 'Account & Profile Switcher' : 'Sign In / Guest Mode',
          subtitle:
            session.mode === 'authenticated' && session.user
              ? `Signed in as ${session.user.name}`
              : 'Currently in Guest Mode · Tap to sign in',
          icon: UserCheck,
          onClick: () => setModalView({ type: 'auth' }),
        },
        {
          title: 'Help & FAQ',
          subtitle: 'Answers on offline reading, audio & notes',
          icon: HelpCircle,
          onClick: () => setModalView({ type: 'faq' }),
        },
        {
          title: 'Connect With Us',
          subtitle: 'Prayer requests, feedback & support',
          icon: Mail,
          onClick: () => setModalView({ type: 'connect' }),
        },
      ],
    },
  ];

  return (
    <div className="space-y-6 pb-8">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold ${
            isDarkMode ? 'text-[#A7B9FF] hover:bg-slate-800' : 'text-[#0B1F4D] hover:bg-slate-100'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <h1 className="text-lg font-extrabold">All Pages &amp; Features</h1>
      </div>

      {groups.map((group) => (
        <section key={group.heading} className="space-y-2.5">
          <h2 className={`text-xs font-bold uppercase tracking-wider ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            {group.heading}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {group.items.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={item.onClick}
                  className={`flex items-start gap-3 text-left rounded-2xl border p-4 transition ${
                    isDarkMode
                      ? 'bg-[#111827] border-[#243041] hover:border-[#A7B9FF]'
                      : 'bg-white border-[#E5E7EB] hover:border-[#0B1F4D]'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      isDarkMode ? 'bg-[#1B2A45] text-[#A7B9FF]' : 'bg-[#EAF0FF] text-[#0B1F4D]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className={`text-sm font-bold ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
                      {item.title}
                    </p>
                    <p className={`text-xs mt-0.5 leading-snug ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                      {item.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
