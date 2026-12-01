import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  Bookmark,
  Calendar,
  CalendarRange,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileSearch,
  Headphones,
  HelpCircle,
  LayoutGrid,
  Lightbulb,
  Link2,
  LogIn,
  Mail,
  Moon,
  NotebookPen,
  Plus,
  Send,
  Sun,
  Trash2,
  User,
  UserCheck,
} from 'lucide-react';
import { getCurrentMonthKey } from '../data/devotionalLoader';
import { FAQ_ITEMS } from '../data/studyData';
import { useAppState } from '../contexts/AppStateContext';
import PWAInstallButton from '../components/PWAInstallButton';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function FAQView({ onBack }: { onBack: () => void }) {
  const { isDarkMode } = useAppState();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-4 pb-8">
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
        <h1 className="text-lg font-extrabold">Help &amp; FAQ</h1>
      </div>

      <div className="space-y-2.5">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={item.q}
              className={`rounded-2xl border overflow-hidden ${
                isDarkMode ? 'bg-[#111827] border-[#243041]' : 'bg-white border-[#E5E7EB]'
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full flex items-center justify-between gap-3 p-4 text-left font-bold text-sm"
              >
                <span>{item.q}</span>
                {isOpen ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
              </button>
              {isOpen ? (
                <div className={`px-4 pb-4 text-sm leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  {item.a}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ConnectView({ onBack }: { onBack: () => void }) {
  const { isDarkMode, showToast } = useAppState();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Prayer Request / General Inquiry');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@') || !message.trim()) {
      showToast('Please enter a valid email and message.');
      return;
    }
    showToast('Your message has been prepared. Thank you for reaching out!');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="space-y-4 pb-8">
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
        <h1 className="text-lg font-extrabold">Connect With Us</h1>
      </div>

      <div
        className={`rounded-2xl border p-5 space-y-3 ${
          isDarkMode ? 'bg-[#111827] border-[#243041]' : 'bg-white border-[#E5E7EB]'
        }`}
      >
        <h2 className="text-base font-bold">The Bible Devotional</h2>
        <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
          We would love to hear from you — questions, testimonies, prayer requests, or partnership enquiries.
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          <a
            href="mailto:support@hearttoheartministry.com?subject=App%20Support"
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold ${
              isDarkMode ? 'bg-[#A7B9FF] text-[#09111F]' : 'bg-[#0B1F4D] text-white'
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            Email Support
          </a>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className={`rounded-2xl border p-5 space-y-3 ${
          isDarkMode ? 'bg-[#111827] border-[#243041]' : 'bg-white border-[#E5E7EB]'
        }`}
      >
        <h3 className="text-base font-bold">Send a Message</h3>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name (optional)"
          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none ${
            isDarkMode ? 'bg-[#0B1220] border-[#243041] text-white' : 'bg-[#F8FAFC] border-[#E5E7EB] text-slate-900'
          }`}
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email address"
          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none ${
            isDarkMode ? 'bg-[#0B1220] border-[#243041] text-white' : 'bg-[#F8FAFC] border-[#E5E7EB] text-slate-900'
          }`}
        />
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Subject"
          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none ${
            isDarkMode ? 'bg-[#0B1220] border-[#243041] text-white' : 'bg-[#F8FAFC] border-[#E5E7EB] text-slate-900'
          }`}
        />
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your message or prayer request..."
          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none ${
            isDarkMode ? 'bg-[#0B1220] border-[#243041] text-white' : 'bg-[#F8FAFC] border-[#E5E7EB] text-slate-900'
          }`}
        />
        <button
          type="submit"
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold ${
            isDarkMode ? 'bg-[#A7B9FF] text-[#09111F]' : 'bg-[#0B1F4D] text-white'
          }`}
        >
          <Send className="w-4 h-4" />
          Send Message
        </button>
      </form>
    </div>
  );
}

export default function ProfilePage() {
  const {
    isDarkMode,
    setIsDarkMode,
    session,
    profileState,
    devotionalState,
    bibleState,
    updateProfile,
    updateBiblePreferences,
    addPrayerEntry,
    togglePrayerAnswered,
    deletePrayerEntry,
    toggleDevotionalBookmark,
    toggleVerseBookmark,
    setModalView,
  } = useAppState();

  const [displayName, setDisplayName] = useState(profileState.displayName || 'Friend');
  const [prayerText, setPrayerText] = useState('');
  const [section, setSection] = useState<'prayer' | 'bookmarks' | 'settings'>('prayer');
  const isOnline = useOnlineStatus();
  const { isInstalled, isInstallable, isIOS } = usePWAInstall();

  useEffect(() => {
    setDisplayName(profileState.displayName || 'Friend');
  }, [profileState.displayName]);

  const handleAddPrayer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prayerText.trim()) return;
    addPrayerEntry(prayerText);
    setPrayerText('');
  };

  const extraPages = [
    { label: 'Audio Library', icon: Headphones, onClick: () => setModalView({ type: 'audioPlayer' }) },
    {
      label: 'Monthly Devotionals',
      icon: Calendar,
      onClick: () => setModalView({ type: 'monthDevotionals', month: getCurrentMonthKey() }),
    },
    { label: 'Word Study', icon: FileSearch, onClick: () => setModalView({ type: 'wordStudy', initialWord: 'faith' }) },
    { label: 'Study Themes', icon: Lightbulb, onClick: () => setModalView({ type: 'studyThemes' }) },
    { label: 'Bible Timeline', icon: CalendarRange, onClick: () => setModalView({ type: 'timeline' }) },
    { label: 'Cross References', icon: Link2, onClick: () => setModalView({ type: 'crossReferences' }) },
    { label: 'Saved Notes', icon: NotebookPen, onClick: () => setModalView({ type: 'savedNotes' }) },
    { label: 'Help & FAQ', icon: HelpCircle, onClick: () => setModalView({ type: 'faq' }) },
    { label: 'Connect With Us', icon: Mail, onClick: () => setModalView({ type: 'connect' }) },
  ];

  return (
    <div className="space-y-5 pb-8">
      {/* Profile Header */}
      <div
        className={`rounded-2xl border p-5 flex flex-wrap items-center justify-between gap-4 ${
          isDarkMode ? 'bg-[#111827] border-[#243041]' : 'bg-white border-[#E5E7EB]'
        }`}
      >
        <div className="flex items-center gap-3.5">
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center ${
              isDarkMode ? 'bg-[#1B2A45] text-[#A7B9FF]' : 'bg-[#EAF0FF] text-[#0B1F4D]'
            }`}
          >
            {session.mode === 'authenticated' ? <UserCheck className="w-6 h-6" /> : <User className="w-6 h-6" />}
          </div>
          <div>
            <h1 className="text-xl font-extrabold">{profileState.displayName || 'Friend'}</h1>
            <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              {session.mode === 'authenticated' && session.user
                ? `Signed in · ${session.user.email}`
                : 'Guest Mode · Sign in to customize your own profile'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <PWAInstallButton />

          <button
            type="button"
            onClick={() => setModalView({ type: 'auth' })}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold ${
              isDarkMode ? 'bg-[#A7B9FF] text-[#09111F]' : 'bg-[#0B1F4D] text-white'
            }`}
          >
            <LogIn className="w-4 h-4" />
            {session.mode === 'authenticated' ? 'Account' : 'Sign In / Create Account'}
          </button>

          <button
            type="button"
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border ${
              isDarkMode
                ? 'bg-[#172334] border-[#243041] text-[#A7B9FF]'
                : 'bg-[#F8FAFC] border-[#E5E7EB] text-[#0B1F4D]'
            }`}
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            {isDarkMode ? 'Light' : 'Dark'}
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Devotionals Read', value: devotionalState.readIds.length },
          { label: 'Bookmarks', value: devotionalState.bookmarks.length + bibleState.bookmarks.length },
          { label: 'Saved Notes', value: bibleState.notes.length },
          { label: 'Prayers', value: profileState.prayerJournal.length },
        ].map((stat) => (
          <div
            key={stat.label}
            className={`rounded-2xl border p-4 text-center ${
              isDarkMode ? 'bg-[#111827] border-[#243041]' : 'bg-white border-[#E5E7EB]'
            }`}
          >
            <p className={`text-2xl font-extrabold ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
              {stat.value}
            </p>
            <p className={`text-xs mt-0.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* All Pages & Features Not in Bottom Nav */}
      <div
        className={`rounded-2xl border p-4 space-y-3 ${
          isDarkMode ? 'bg-[#111827] border-[#243041]' : 'bg-white border-[#E5E7EB]'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-bold">More Pages &amp; Study Tools</h2>
          <button
            type="button"
            onClick={() => setModalView({ type: 'allPages' })}
            className={`inline-flex items-center gap-1 text-xs font-bold ${
              isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            View All Pages
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {extraPages.map((page) => {
            const Icon = page.icon;
            return (
              <button
                key={page.label}
                type="button"
                onClick={page.onClick}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition ${
                  isDarkMode
                    ? 'bg-[#0B1220] border-[#243041] text-[#A7B9FF] hover:border-[#A7B9FF]'
                    : 'bg-[#F8FAFC] border-[#E5E7EB] text-[#0B1F4D] hover:border-[#0B1F4D]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {page.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Section Switcher */}
      <div className="flex gap-2 border-b border-slate-200 dark:border-slate-700 pb-2">
        {(
          [
            { id: 'prayer', label: 'Prayer Journal' },
            { id: 'bookmarks', label: 'Bookmarks' },
            { id: 'settings', label: 'Settings' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSection(tab.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
              section === tab.id
                ? isDarkMode
                  ? 'bg-[#A7B9FF] text-[#09111F]'
                  : 'bg-[#0B1F4D] text-white'
                : isDarkMode
                  ? 'text-slate-300 hover:bg-slate-800'
                  : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {section === 'prayer' ? (
        <div className="space-y-4">
          <form onSubmit={handleAddPrayer} className="flex gap-2">
            <input
              type="text"
              value={prayerText}
              onChange={(e) => setPrayerText(e.target.value)}
              placeholder="Write a personal prayer request or praise..."
              className={`flex-1 px-3.5 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 ${
                isDarkMode
                  ? 'bg-[#111827] border-[#243041] text-white focus:ring-[#A7B9FF]'
                  : 'bg-white border-[#E5E7EB] text-slate-900 focus:ring-[#0B1F4D]'
              }`}
            />
            <button
              type="submit"
              className={`inline-flex items-center gap-1 px-4 py-2.5 rounded-xl text-sm font-semibold ${
                isDarkMode ? 'bg-[#A7B9FF] text-[#09111F]' : 'bg-[#0B1F4D] text-white'
              }`}
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          </form>

          {profileState.prayerJournal.length === 0 ? (
            <div
              className={`rounded-2xl border p-6 text-center text-sm ${
                isDarkMode ? 'bg-[#111827] border-[#243041] text-slate-400' : 'bg-white border-[#E5E7EB] text-slate-500'
              }`}
            >
              Your prayer journal is empty. Add a prayer above to keep track of what you are lifting up to God.
            </div>
          ) : (
            <div className="space-y-2.5">
              {profileState.prayerJournal.map((entry) => (
                <div
                  key={entry.id}
                  className={`rounded-2xl border p-4 flex items-start justify-between gap-3 ${
                    isDarkMode ? 'bg-[#111827] border-[#243041]' : 'bg-white border-[#E5E7EB]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => togglePrayerAnswered(entry.id)}
                    className="flex items-start gap-2.5 text-left flex-1"
                  >
                    <CheckCircle2
                      className={`w-5 h-5 shrink-0 mt-0.5 ${
                        entry.answered ? 'text-emerald-500' : 'opacity-30'
                      }`}
                    />
                    <div>
                      <p className={`text-sm leading-relaxed ${entry.answered ? 'line-through opacity-65' : ''}`}>
                        {entry.body}
                      </p>
                      <p className="text-[11px] opacity-55 mt-1">
                        {new Date(entry.createdAt).toLocaleDateString()} {entry.answered ? '· Answered' : ''}
                      </p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => deletePrayerEntry(entry.id)}
                    aria-label="Delete prayer"
                    className="p-1.5 rounded-lg text-red-500 hover:bg-red-500/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : null}

      {section === 'bookmarks' ? (
        <div className="space-y-4">
          <div className="space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider opacity-75">
              Bookmarked Devotionals ({devotionalState.bookmarks.length})
            </h2>
            {devotionalState.bookmarks.length === 0 ? (
              <p className="text-sm opacity-70">No bookmarked devotionals yet.</p>
            ) : (
              devotionalState.bookmarks.map((dev) => (
                <div
                  key={dev.id}
                  className={`rounded-xl border p-3.5 flex items-center justify-between gap-3 ${
                    isDarkMode ? 'bg-[#111827] border-[#243041]' : 'bg-white border-[#E5E7EB]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setModalView({ type: 'devotionalDetail', devotional: dev })}
                    className="text-left flex-1"
                  >
                    <p className={`text-xs font-bold ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>{dev.date}</p>
                    <p className="text-sm font-bold">{dev.title}</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleDevotionalBookmark(dev)}
                    aria-label="Remove bookmark"
                    className="p-1.5 rounded-lg opacity-75 hover:opacity-100"
                  >
                    <Bookmark className="w-4 h-4 fill-current" />
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider opacity-75">
              Bookmarked Bible Verses ({bibleState.bookmarks.length})
            </h2>
            {bibleState.bookmarks.length === 0 ? (
              <p className="text-sm opacity-70">No bookmarked Bible verses yet.</p>
            ) : (
              bibleState.bookmarks.map((v) => (
                <div
                  key={v.key}
                  className={`rounded-xl border p-3.5 flex items-center justify-between gap-3 ${
                    isDarkMode ? 'bg-[#111827] border-[#243041]' : 'bg-white border-[#E5E7EB]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setModalView({
                        type: 'bibleReader',
                        bookTitle: v.book,
                        chapter: v.chapter,
                        highlightVerse: v.verse,
                      })
                    }
                    className="text-left flex-1"
                  >
                    <p className={`text-xs font-bold ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
                      {v.book} {v.chapter}:{v.verse}
                    </p>
                    <p className="text-xs mt-1">{v.text}</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleVerseBookmark(v)}
                    aria-label="Remove verse bookmark"
                    className="p-1.5 rounded-lg opacity-75 hover:opacity-100"
                  >
                    <Bookmark className="w-4 h-4 fill-current" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      ) : null}

      {section === 'settings' ? (
        <div
          className={`rounded-2xl border p-5 space-y-4 ${
            isDarkMode ? 'bg-[#111827] border-[#243041]' : 'bg-white border-[#E5E7EB]'
          }`}
        >
          <div>
            <label className="block text-xs font-bold uppercase mb-1.5 opacity-75">Display Name</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className={`flex-1 px-3.5 py-2 rounded-xl border text-sm outline-none ${
                  isDarkMode ? 'bg-[#0B1220] border-[#243041] text-white' : 'bg-[#F8FAFC] border-[#E5E7EB] text-slate-900'
                }`}
              />
              <button
                type="button"
                onClick={() => updateProfile({ displayName: displayName.trim() || 'Friend' })}
                className={`px-4 py-2 rounded-xl text-xs font-semibold ${
                  isDarkMode ? 'bg-[#A7B9FF] text-[#09111F]' : 'bg-[#0B1F4D] text-white'
                }`}
              >
                Save
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-700">
            <div>
              <p className="text-sm font-semibold">Bible Font Size</p>
              <p className="text-xs opacity-65">Currently {Math.round(bibleState.fontScale * 100)}%</p>
            </div>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => updateBiblePreferences({ fontScale: Math.max(0.85, Number((bibleState.fontScale - 0.1).toFixed(2))) })}
                className="px-3 py-1.5 rounded-lg border border-current/20 text-xs font-bold"
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => updateBiblePreferences({ fontScale: 1 })}
                className="px-3 py-1.5 rounded-lg border border-current/20 text-xs font-bold"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => updateBiblePreferences({ fontScale: Math.min(1.45, Number((bibleState.fontScale + 0.1).toFixed(2))) })}
                className="px-3 py-1.5 rounded-lg border border-current/20 text-xs font-bold"
              >
                A+
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-2">
              <Bell className="w-4 h-4 opacity-75" />
              <span className="text-sm font-semibold">Daily Devotional Reminders</span>
            </div>
            <button
              type="button"
              onClick={() =>
                updateProfile({
                  notificationPrefs: {
                    ...profileState.notificationPrefs,
                    morningDevotional: !profileState.notificationPrefs.morningDevotional,
                  },
                })
              }
              className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                profileState.notificationPrefs.morningDevotional
                  ? isDarkMode
                    ? 'bg-[#A7B9FF] text-[#09111F]'
                    : 'bg-[#0B1F4D] text-white'
                  : 'bg-slate-200 dark:bg-slate-800'
              }`}
            >
              {profileState.notificationPrefs.morningDevotional ? 'Enabled' : 'Off'}
            </button>
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-slate-700 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-sm font-semibold">Install App &amp; Offline Access</p>
                <p className="text-xs opacity-65">
                  {isInstalled
                    ? 'Running as an installed Progressive Web App.'
                    : isInstallable || isIOS
                      ? 'Install The Bible Devotional on your home screen for full-screen offline reading.'
                      : 'Open the live app URL in Chrome, Edge, or Safari to add it to your home screen.'}{' '}
                  ({isOnline ? 'Online' : 'Offline'})
                </p>
              </div>
              <PWAInstallButton />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
