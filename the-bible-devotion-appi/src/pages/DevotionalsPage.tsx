import React, { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Clock,
  Download,
  HandHeart,
  Headphones,
  Share2,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  getCurrentMonthKey,
  getDevotionalsByMonth,
  getTodayDevotional,
  MONTH_KEYS,
} from '../data/devotionalLoader';
import { useAppState } from '../contexts/AppStateContext';
import type { AudioTrack, Devotional } from '../types';

function makeAudioTrack(item: Devotional): AudioTrack {
  const text = [item.title, item.verse, item.fullBody, item.confession, item.prayer].filter(Boolean).join('\n\n');
  return {
    id: `devotional-${item.id}`,
    title: item.title,
    host: 'The Bible Devotional',
    duration: `${item.readTime} min read`,
    durationSeconds: Math.max(60, Math.ceil(text.split(/\s+/).length / 2.4)),
    type: 'Devotional',
    description: item.verse || item.date,
    text,
  };
}

export function DevotionalDetailView({
  devotional,
  onBack,
}: {
  devotional: Devotional;
  onBack: () => void;
}) {
  const {
    isDarkMode,
    isDevotionalBookmarked,
    isDevotionalDownloaded,
    toggleDevotionalBookmark,
    toggleDevotionalDownload,
    playTrack,
    setModalView,
    shareContent,
  } = useAppState();

  const bookmarked = isDevotionalBookmarked(devotional.id);
  const downloaded = isDevotionalDownloaded(devotional.id);

  const handleListen = () => {
    const track = makeAudioTrack(devotional);
    playTrack(track);
  };

  const handleOpenAudioPlayer = () => {
    const track = makeAudioTrack(devotional);
    playTrack(track);
    setModalView({ type: 'audioPlayer', initialTrack: track });
  };

  return (
    <div className="space-y-4 pb-8">
      <div className="flex items-center justify-between gap-2">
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

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => toggleDevotionalDownload(devotional)}
            aria-label={downloaded ? 'Remove offline download' : 'Download devotional offline'}
            className={`p-2 rounded-xl border transition ${
              downloaded
                ? isDarkMode
                  ? 'bg-[#1B2A45] border-[#A7B9FF] text-[#A7B9FF]'
                  : 'bg-[#EAF0FF] border-[#0B1F4D] text-[#0B1F4D]'
                : isDarkMode
                  ? 'border-[#243041] text-slate-300'
                  : 'border-[#E5E7EB] text-slate-600'
            }`}
          >
            <Download className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => toggleDevotionalBookmark(devotional)}
            aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark devotional'}
            className={`p-2 rounded-xl border transition ${
              bookmarked
                ? isDarkMode
                  ? 'bg-[#1B2A45] border-[#A7B9FF] text-[#A7B9FF]'
                  : 'bg-[#EAF0FF] border-[#0B1F4D] text-[#0B1F4D]'
                : isDarkMode
                  ? 'border-[#243041] text-slate-300'
                  : 'border-[#E5E7EB] text-slate-600'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-current' : ''}`} />
          </button>

          <button
            type="button"
            onClick={() =>
              shareContent(
                devotional.title,
                `"${devotional.verse}"\n\n${devotional.fullBody}\n\n— The Bible Devotional`,
              )
            }
            aria-label="Share devotional"
            className={`p-2 rounded-xl border transition ${
              isDarkMode ? 'border-[#243041] text-slate-300' : 'border-[#E5E7EB] text-slate-600'
            }`}
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <article
        className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
          isDarkMode ? 'bg-[#111827] border-[#243041]' : 'bg-white border-[#E5E7EB]'
        }`}
      >
        <div>
          <span className={`text-xs font-bold uppercase tracking-wider ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
            {devotional.date}
          </span>
          <h1 className="text-2xl font-extrabold mt-1">{devotional.title}</h1>
          <div className={`flex items-center gap-1.5 text-xs mt-2 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            <Clock className="w-3.5 h-3.5" />
            <span>{devotional.readTime} min read</span>
          </div>
        </div>

        {devotional.verse ? (
          <blockquote
            className={`rounded-xl p-4 text-sm italic leading-relaxed border-l-4 ${
              isDarkMode
                ? 'bg-[#172334] border-[#A7B9FF] text-slate-200'
                : 'bg-[#F3F7FF] border-[#0B1F4D] text-[#111827]'
            }`}
          >
            {/^[“"‘']/.test(devotional.verse) ? devotional.verse : `“${devotional.verse}”`}
          </blockquote>
        ) : null}

        {devotional.fullBody ? (
          <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
            <p className={`text-base leading-relaxed whitespace-pre-line ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>
              {devotional.fullBody}
            </p>
          </div>
        ) : null}
      </article>

      {devotional.confession ? (
        <section
          className={`rounded-2xl border p-5 space-y-2 ${
            isDarkMode
              ? 'bg-[#1B2A45] border-[#2D436B] text-[#DCE7FF]'
              : 'bg-[#EAF0FF] border-[#D1DFFE] text-[#0B1F4D]'
          }`}
        >
          <div className="flex items-center gap-2 font-bold text-base">
            <HandHeart className="w-5 h-5" />
            <h2>Your Confession</h2>
          </div>
          <p className="text-sm leading-relaxed">{devotional.confession}</p>
        </section>
      ) : null}

      {devotional.prayer ? (
        <section
          className={`rounded-2xl border p-5 space-y-2 ${
            isDarkMode
              ? 'bg-[#172033] border-[#293652] text-slate-200'
              : 'bg-[#F2F7FF] border-[#DCE7FF] text-[#122C5C]'
          }`}
        >
          <div className="flex items-center gap-2 font-bold text-base">
            <Sparkles className="w-5 h-5" />
            <h2>Prayer</h2>
          </div>
          <p className="text-sm leading-relaxed">{devotional.prayer}</p>
        </section>
      ) : null}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <button
          type="button"
          onClick={handleOpenAudioPlayer}
          className={`inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl border text-sm font-semibold ${
            isDarkMode
              ? 'border-[#243041] text-[#A7B9FF] hover:bg-[#172334]'
              : 'border-[#0B1F4D]/30 text-[#0B1F4D] hover:bg-[#F3F7FF]'
          }`}
        >
          <Headphones className="w-4 h-4" />
          Audio Player
        </button>

        <button
          type="button"
          onClick={handleListen}
          className={`inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl border text-sm font-semibold ${
            isDarkMode
              ? 'border-[#243041] text-[#A7B9FF] hover:bg-[#172334]'
              : 'border-[#0B1F4D]/30 text-[#0B1F4D] hover:bg-[#F3F7FF]'
          }`}
        >
          <Volume2 className="w-4 h-4" />
          Listen (TTS)
        </button>

        <button
          type="button"
          onClick={() =>
            shareContent(
              devotional.title,
              `"${devotional.verse}"\n\n${devotional.fullBody}\n\n— The Bible Devotional`,
            )
          }
          className={`inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold ${
            isDarkMode ? 'bg-[#A7B9FF] text-[#09111F]' : 'bg-[#0B1F4D] text-white'
          }`}
        >
          <Share2 className="w-4 h-4" />
          Share
        </button>
      </div>
    </div>
  );
}

export function MonthDevotionalView({
  month,
  onBack,
  onSelectDevotional,
}: {
  month: string;
  onBack: () => void;
  onSelectDevotional: (item: Devotional) => void;
}) {
  const { isDarkMode } = useAppState();
  const items = getDevotionalsByMonth(month);

  return (
    <div className="space-y-4 pb-8">
      <div className="flex items-center gap-3">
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
        <h1 className="text-xl font-extrabold">{month} Devotionals ({items.length})</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectDevotional(item)}
            className={`text-left rounded-2xl border p-4 transition ${
              isDarkMode
                ? 'bg-[#111827] border-[#243041] hover:border-[#A7B9FF]'
                : 'bg-white border-[#E5E7EB] hover:border-[#0B1F4D]'
            }`}
          >
            <span className={`text-xs font-bold ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>{item.date}</span>
            <h2 className="text-base font-bold mt-1">{item.title}</h2>
            <p className={`text-xs mt-1.5 line-clamp-2 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              {item.body}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function DevotionalsPage() {
  const { isDarkMode, setModalView, recordDevotionalRead, playTrack, shareContent } = useAppState();
  const [selectedMonth, setSelectedMonth] = useState<string>(getCurrentMonthKey());

  const todayDevotional = getTodayDevotional();
  const monthlyDevotionals = getDevotionalsByMonth(selectedMonth);

  const openDevotional = (item: Devotional) => {
    recordDevotionalRead(item.id);
    setModalView({ type: 'devotionalDetail', devotional: item });
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="flex items-center justify-between">
        <h1 className={`text-2xl font-extrabold ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
          Devotionals
        </h1>
        <span className={`text-xs font-semibold ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
          365-Day Library
        </span>
      </div>

      {/* Today's Devotion Card */}
      <div
        className={`rounded-2xl border p-5 space-y-4 ${
          isDarkMode ? 'bg-[#111827] border-[#243041]' : 'bg-white border-[#E5E7EB]'
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className={`text-xs font-bold uppercase tracking-wider ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
              TODAY'S DEVOTION
            </p>
            <p className={`text-xs mt-0.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              {todayDevotional.date}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              shareContent(
                todayDevotional.title,
                `"${todayDevotional.verse}"\n\n${todayDevotional.body}\n\n— The Bible Devotional`,
              )
            }
            aria-label="Share today's devotional"
            className={`p-2 rounded-xl border ${
              isDarkMode ? 'border-[#243041] text-slate-300' : 'border-[#E5E7EB] text-slate-600'
            }`}
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>

        <h2 className="text-xl font-bold">{todayDevotional.title}</h2>

        {todayDevotional.verse ? (
          <p className={`text-sm italic leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
            {/^[“"‘']/.test(todayDevotional.verse) ? todayDevotional.verse : `“${todayDevotional.verse}”`}
          </p>
        ) : null}

        {todayDevotional.body ? (
          <p className={`text-sm leading-relaxed line-clamp-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            {todayDevotional.body}
          </p>
        ) : null}

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => openDevotional(todayDevotional)}
            className={`px-4 py-2.5 rounded-xl text-sm font-semibold ${
              isDarkMode ? 'bg-[#A7B9FF] text-[#09111F]' : 'bg-[#0B1F4D] text-white'
            }`}
          >
            Read full devotion
          </button>
          <button
            type="button"
            onClick={() => {
              const track = makeAudioTrack(todayDevotional);
              playTrack(track);
              setModalView({ type: 'audioPlayer', initialTrack: track });
            }}
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold border ${
              isDarkMode
                ? 'border-[#243041] text-[#A7B9FF] hover:bg-[#172334]'
                : 'border-[#0B1F4D]/30 text-[#0B1F4D] hover:bg-[#F3F7FF]'
            }`}
          >
            <Headphones className="w-4 h-4" />
            Listen
          </button>
        </div>
      </div>

      {/* Browse by Month */}
      <section className="space-y-3">
        <h2 className="text-base font-bold">Browse by Month</h2>
        <div className="flex flex-wrap gap-2">
          {MONTH_KEYS.map((month) => (
            <button
              key={month}
              type="button"
              onClick={() => setSelectedMonth(month)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                selectedMonth === month
                  ? isDarkMode
                    ? 'bg-[#A7B9FF] text-[#09111F] border-[#A7B9FF]'
                    : 'bg-[#0B1F4D] text-white border-[#0B1F4D]'
                  : isDarkMode
                    ? 'bg-[#111827] border-[#243041] text-slate-300 hover:border-[#A7B9FF]'
                    : 'bg-white border-[#E5E7EB] text-[#0B1F4D] hover:border-[#0B1F4D]'
              }`}
            >
              {month}
            </button>
          ))}
        </div>
      </section>

      {/* Monthly Devotions Grid */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold">{selectedMonth} Devotions</h2>
          <button
            type="button"
            onClick={() => setModalView({ type: 'monthDevotionals', month: selectedMonth })}
            className={`text-xs font-bold ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}
          >
            See all ({monthlyDevotionals.length})
          </button>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-2">
          {monthlyDevotionals.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openDevotional(item)}
              className={`w-28 shrink-0 rounded-2xl border p-3 text-center transition ${
                isDarkMode
                  ? 'bg-[#172334] border-[#243041] hover:border-[#A7B9FF]'
                  : 'bg-[#EEF2F7] border-[#E5E7EB] hover:border-[#0B1F4D]'
              }`}
            >
              <span className={`text-xl font-extrabold block ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
                {String(item.day).padStart(2, '0')}
              </span>
              <div className="h-px bg-current opacity-15 my-2" />
              <span className="text-xs font-semibold line-clamp-2 leading-snug">{item.title}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
