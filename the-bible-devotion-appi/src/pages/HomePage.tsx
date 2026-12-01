import React from 'react';
import {
  Bell,
  BookOpen,
  Headphones,
  Leaf,
  Lightbulb,
  Moon,
  PlayCircle,
  Share2,
  Sun,
} from 'lucide-react';
import { getTodayDevotional, getWeeklyDevotionals } from '../data/devotionalLoader';
import { AUTHOR_BOOKS } from '../data/studyData';
import { useAppState } from '../contexts/AppStateContext';
import type { AudioTrack, Devotional } from '../types';
import headerHeroImg from '../../assets/header-hero.jpg';

function buildDevotionalTrack(dev: Devotional): AudioTrack {
  const fullText = [dev.title, dev.verse, dev.fullBody, dev.confession, dev.prayer].filter(Boolean).join('\n\n');
  return {
    id: `devotional-${dev.id}`,
    title: dev.title,
    host: 'The Bible Devotional',
    duration: `${dev.readTime} min read`,
    durationSeconds: Math.max(60, Math.ceil(fullText.split(/\s+/).length / 2.4)),
    type: 'Devotional',
    description: dev.verse || dev.date,
    text: fullText,
  };
}

export default function HomePage() {
  const {
    isDarkMode,
    profileState,
    devotionalState,
    bibleState,
    setActiveTab,
    setModalView,
    recordDevotionalRead,
    playTrack,
    shareContent,
  } = useAppState();

  const todayDevotional = getTodayDevotional();
  const weeklyDevotionals = getWeeklyDevotionals();
  const daysRead = devotionalState.readIds.length;
  const progressPercentage = Math.min(100, Math.round((daysRead / 365) * 100));
  const lastRead = bibleState.history[0] || null;

  const formattedDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  const handleReadToday = () => {
    recordDevotionalRead(todayDevotional.id);
    setModalView({ type: 'devotionalDetail', devotional: todayDevotional });
  };

  const handleListenToday = () => {
    const track = buildDevotionalTrack(todayDevotional);
    playTrack(track);
    setModalView({ type: 'audioPlayer', initialTrack: track });
  };

  const exploreIcons = [Sun, Moon, Leaf];

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className={`text-xs font-bold tracking-widest uppercase ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
            THE BIBLE DEVOTIONAL · {formattedDate}
          </p>
          <h1 className={`text-2xl sm:text-3xl font-extrabold mt-0.5 ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
            Welcome{profileState.displayName ? `, ${profileState.displayName}` : ''}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setActiveTab('profile')}
          aria-label="Profile and reminders"
          className={`p-2.5 rounded-full border transition ${
            isDarkMode
              ? 'bg-[#111827] border-[#243041] text-[#A7B9FF] hover:border-[#A7B9FF]'
              : 'bg-white border-[#E5E7EB] text-[#0B1F4D] hover:border-[#0B1F4D]'
          }`}
        >
          <Bell className="w-5 h-5" />
        </button>
      </div>

      {/* Hero Daily Devotional Card */}
      <div
        className={`rounded-2xl border overflow-hidden shadow-sm ${
          isDarkMode ? 'bg-[#111827] border-[#243041]' : 'bg-white border-[#E5E7EB]'
        }`}
      >
        <div className="relative h-36 sm:h-44 overflow-hidden">
          <img src={headerHeroImg} alt="The Bible Devotional" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F4D]/90 via-[#0B1F4D]/45 to-transparent flex flex-col justify-end p-4 sm:p-5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-200">
              THE DAILY DEVOTIONAL · {todayDevotional.date}
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-white mt-0.5">{todayDevotional.title}</h2>
          </div>
        </div>

        <div className="p-4 sm:p-5 space-y-4">
          {todayDevotional.verse ? (
            <blockquote
              className={`rounded-xl px-4 py-3 text-sm italic leading-relaxed border-l-4 ${
                isDarkMode
                  ? 'bg-[#172334] border-[#A7B9FF] text-slate-200'
                  : 'bg-[#F3F7FF] border-[#0B1F4D] text-[#111827]'
              }`}
            >
              {/^[“"‘']/.test(todayDevotional.verse) ? todayDevotional.verse : `“${todayDevotional.verse}”`}
            </blockquote>
          ) : null}

          {todayDevotional.body ? (
            <p className={`text-sm leading-relaxed line-clamp-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
              {todayDevotional.body}
            </p>
          ) : null}

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleReadToday}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                isDarkMode ? 'bg-[#A7B9FF] text-[#09111F] hover:opacity-90' : 'bg-[#0B1F4D] text-white hover:bg-[#1D3A70]'
              }`}
            >
              Read now
            </button>
            <button
              type="button"
              onClick={handleListenToday}
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold border transition ${
                isDarkMode
                  ? 'border-[#243041] text-[#A7B9FF] hover:bg-[#172334]'
                  : 'border-[#0B1F4D]/30 text-[#0B1F4D] hover:bg-[#F3F7FF]'
              }`}
            >
              <Headphones className="w-4 h-4" />
              Listen
            </button>
            <button
              type="button"
              onClick={() =>
                shareContent(
                  todayDevotional.title,
                  `"${todayDevotional.verse}"\n\n${todayDevotional.body}\n\n— The Bible Devotional`,
                )
              }
              aria-label="Share today's devotional"
              className={`ml-auto p-2.5 rounded-xl border transition ${
                isDarkMode
                  ? 'border-[#243041] text-slate-300 hover:bg-[#172334]'
                  : 'border-[#E5E7EB] text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => setActiveTab('bible')}
          className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl font-semibold text-sm border transition ${
            isDarkMode
              ? 'bg-[#1B2A45] border-[#243041] text-[#A7B9FF] hover:border-[#A7B9FF]'
              : 'bg-[#EAF0FF] border-[#DCE7FF] text-[#0B1F4D] hover:bg-[#DCE7FF]'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          Bible
        </button>
        <button
          type="button"
          onClick={() => setModalView({ type: 'audioPlayer' })}
          className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl font-semibold text-sm border transition ${
            isDarkMode
              ? 'bg-[#1B2A45] border-[#243041] text-[#A7B9FF] hover:border-[#A7B9FF]'
              : 'bg-[#EAF0FF] border-[#DCE7FF] text-[#0B1F4D] hover:bg-[#DCE7FF]'
          }`}
        >
          <Headphones className="w-4 h-4" />
          Audio
        </button>
        <button
          type="button"
          onClick={() => setModalView({ type: 'studyThemes' })}
          className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl font-semibold text-sm border transition ${
            isDarkMode
              ? 'bg-[#1B2A45] border-[#243041] text-[#A7B9FF] hover:border-[#A7B9FF]'
              : 'bg-[#EAF0FF] border-[#DCE7FF] text-[#0B1F4D] hover:bg-[#DCE7FF]'
          }`}
        >
          <Lightbulb className="w-4 h-4" />
          Themes
        </button>
      </div>

      {/* Continue Reading Card */}
      {lastRead ? (
        <div
          className={`rounded-2xl border p-4 flex items-center justify-between gap-4 ${
            isDarkMode ? 'bg-[#111827] border-[#243041]' : 'bg-white border-[#E5E7EB]'
          }`}
        >
          <div>
            <p className={`text-xs font-bold uppercase tracking-wider ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
              Continue Reading
            </p>
            <p className="text-base font-bold mt-0.5">
              {lastRead.book} · Chapter {lastRead.chapter}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setModalView({ type: 'bibleReader', bookTitle: lastRead.book, chapter: lastRead.chapter })
            }
            className={`px-4 py-2 rounded-xl text-sm font-semibold ${
              isDarkMode ? 'bg-[#A7B9FF] text-[#09111F]' : 'bg-[#0B1F4D] text-white'
            }`}
          >
            Resume
          </button>
        </div>
      ) : null}

      {/* Explore Devotionals Grid */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">Explore Devotionals</h2>
          <button
            type="button"
            onClick={() => setActiveTab('devotionals')}
            className={`text-sm font-semibold ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}
          >
            See all
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {weeklyDevotionals.slice(0, 3).map((dev, index) => {
            const Icon = exploreIcons[index % exploreIcons.length];
            return (
              <button
                key={dev.id}
                type="button"
                onClick={() => {
                  recordDevotionalRead(dev.id);
                  setModalView({ type: 'devotionalDetail', devotional: dev });
                }}
                className={`text-left rounded-2xl border p-4 transition ${
                  isDarkMode
                    ? 'bg-[#172334] border-[#243041] hover:border-[#A7B9FF]'
                    : 'bg-[#EEF2F7] border-[#E5E7EB] hover:border-[#0B1F4D]'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 ${
                    isDarkMode ? 'bg-[#1B2A45] text-[#A7B9FF]' : 'bg-white text-[#0B1F4D]'
                  }`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <p className={`text-[11px] font-bold uppercase ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
                  {dev.date}
                </p>
                <p className="text-sm font-semibold mt-1 line-clamp-2">{dev.title}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Explore Guided Audio Topics */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold">Explore Guided Audio</h2>
        <div className="flex flex-wrap gap-2">
          {['Reflections', 'Inspiration', 'Teaching', 'Worship', 'Community', 'Growth'].map((label) => (
            <button
              key={label}
              type="button"
              onClick={() => setModalView({ type: 'audioPlayer' })}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                isDarkMode
                  ? 'bg-[#172334] border-[#243041] text-slate-200 hover:border-[#A7B9FF]'
                  : 'bg-[#EEF2F7] border-[#E5E7EB] text-[#111827] hover:border-[#0B1F4D]'
              }`}
            >
              <PlayCircle className={`w-3.5 h-3.5 ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`} />
              {label}
            </button>
          ))}
        </div>
      </section>

      {/* Reading Progress */}
      <div
        className={`rounded-2xl border p-5 flex items-center justify-between gap-4 ${
          isDarkMode ? 'bg-[#111827] border-[#243041]' : 'bg-white border-[#E5E7EB]'
        }`}
      >
        <div>
          <p className={`text-xs font-bold uppercase tracking-wider ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Your Progress
          </p>
          <p className={`text-3xl font-extrabold mt-1 ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
            {daysRead}
          </p>
          <p className={`text-xs mt-0.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Devotionals Read ({devotionalState.bookmarks.length} bookmarked)
          </p>
        </div>
        <div
          className={`w-20 h-20 rounded-full flex flex-col items-center justify-center border-4 ${
            isDarkMode ? 'bg-[#172334] border-[#A7B9FF]' : 'bg-[#F3F7FF] border-[#0B1F4D]'
          }`}
        >
          <span className={`text-lg font-extrabold ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
            {progressPercentage}%
          </span>
          <span className={`text-[10px] ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Yearly</span>
        </div>
      </div>

      {/* Author Books Section */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold">Other Books by the Author</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {AUTHOR_BOOKS.map((book) => (
            <button
              key={book.id}
              type="button"
              onClick={() =>
                setModalView({ type: 'bibleReader', bookTitle: book.bibleBook, chapter: book.chapter })
              }
              className={`rounded-xl border p-2.5 text-center transition ${
                isDarkMode
                  ? 'bg-[#111827] border-[#243041] hover:border-[#A7B9FF]'
                  : 'bg-white border-[#E5E7EB] hover:border-[#0B1F4D]'
              }`}
            >
              <img
                src={book.image}
                alt={book.title}
                className="w-full h-32 object-cover rounded-lg border border-amber-200/60"
              />
              <p className="text-xs font-semibold mt-2 line-clamp-2">{book.title}</p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
