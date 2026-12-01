import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Headphones,
  Highlighter,
  Loader2,
  NotebookPen,
  Search,
} from 'lucide-react';
import { BIBLE_BOOKS, fetchChapterVerses } from '../data/bibleBooks';
import { useAppState } from '../contexts/AppStateContext';
import type { BibleTheme, BibleVerse } from '../types';
import WordLookupModal from '../components/WordLookupModal';

export function BibleReaderView({
  bookTitle,
  initialChapter,
  highlightVerse,
  onBack,
}: {
  bookTitle: string;
  initialChapter: number;
  highlightVerse?: number;
  onBack: () => void;
}) {
  const {
    isDarkMode,
    bibleState,
    addReadingHistory,
    toggleVerseBookmark,
    toggleVerseHighlight,
    saveBibleNote,
    updateBiblePreferences,
    playTrack,
    setModalView,
  } = useAppState();

  const bookMeta = BIBLE_BOOKS.find((b) => b.name === bookTitle) || BIBLE_BOOKS[0];
  const [chapter, setChapter] = useState<number>(Math.max(1, Math.min(initialChapter, bookMeta.chapterCount)));
  const [verses, setVerses] = useState<BibleVerse[]>([]);
  const [loading, setLoading] = useState(true);
  const [sourceLabel, setSourceLabel] = useState<'live' | 'cache' | 'bundled'>('bundled');
  const [selectedVerse, setSelectedVerse] = useState<BibleVerse | null>(null);
  const [lookupWord, setLookupWord] = useState<string | null>(null);
  const [lookupVerseContext, setLookupVerseContext] = useState<{
    book: string;
    chapter: number;
    verse: number;
    text: string;
  } | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [editingNoteVerse, setEditingNoteVerse] = useState<BibleVerse | null>(null);

  useEffect(() => {
    setChapter(Math.max(1, Math.min(initialChapter, bookMeta.chapterCount)));
  }, [bookTitle, initialChapter, bookMeta.chapterCount]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setSelectedVerse(null);
    addReadingHistory(bookMeta.name, chapter);

    fetchChapterVerses(bookMeta.name, chapter)
      .then((res) => {
        if (!active) return;
        setVerses(res.verses);
        setSourceLabel(res.source);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [bookMeta.name, chapter, addReadingHistory]);

  const readerThemeClasses: Record<BibleTheme, string> = {
    paper: 'bg-[#FAFAF8] text-[#111827] border-[#E5E7EB]',
    sepia: 'bg-[#F5ECD9] text-[#3E2D1C] border-[#DECBA8]',
    night: 'bg-[#0B1220] text-[#F5F7FA] border-[#243041]',
  };

  const handleListenChapter = () => {
    const fullText = verses.map((v) => `Verse ${v.verse}. ${v.text}`).join(' ');
    if (!fullText) return;
    const track = {
      id: `bible-${bookMeta.name}-${chapter}`,
      title: `${bookMeta.name} ${chapter} (KJV)`,
      host: 'Holy Bible · KJV',
      duration: `${Math.max(1, Math.ceil(fullText.split(/\s+/).length / 150))} min`,
      durationSeconds: Math.max(45, Math.ceil(fullText.split(/\s+/).length / 2.4)),
      type: 'Bible' as const,
      description: `${verses.length} verses`,
      text: `${bookMeta.name}, Chapter ${chapter}. ${fullText}`,
    };
    playTrack(track);
    setModalView({ type: 'audioPlayer', initialTrack: track });
  };

  return (
    <div className={`rounded-2xl border overflow-hidden ${readerThemeClasses[bibleState.theme]}`}>
      {/* Reader Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-current/10">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 text-sm font-semibold hover:opacity-80"
        >
          <ArrowLeft className="w-4 h-4" />
          Books
        </button>

        <div className="text-center">
          <h2 className="text-base font-bold">
            {bookMeta.name} · Chapter {chapter}
          </h2>
          <p className="text-[11px] opacity-65">KJV · {sourceLabel === 'live' ? 'Live' : sourceLabel === 'cache' ? 'Cached' : 'Offline'}</p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleListenChapter}
            disabled={verses.length === 0}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-current/20 hover:bg-current/5 disabled:opacity-40"
          >
            <Headphones className="w-3.5 h-3.5" />
            Listen
          </button>
        </div>
      </div>

      {/* Theme & Font Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-current/10 text-xs">
        <div className="flex items-center gap-1.5">
          {(['paper', 'sepia', 'night'] as BibleTheme[]).map((themeOption) => (
            <button
              key={themeOption}
              type="button"
              onClick={() => updateBiblePreferences({ theme: themeOption })}
              className={`px-2.5 py-1 rounded-lg capitalize font-semibold border transition ${
                bibleState.theme === themeOption
                  ? 'bg-[#0B1F4D] text-white border-[#0B1F4D]'
                  : 'border-current/20 opacity-75 hover:opacity-100'
              }`}
            >
              {themeOption}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => updateBiblePreferences({ fontScale: Math.max(0.85, Number((bibleState.fontScale - 0.1).toFixed(2))) })}
            className="px-2 py-1 rounded-lg border border-current/20 font-semibold"
          >
            A-
          </button>
          <button
            type="button"
            onClick={() => updateBiblePreferences({ fontScale: 1 })}
            className="px-2 py-1 rounded-lg border border-current/20 font-semibold"
          >
            {Math.round(bibleState.fontScale * 100)}%
          </button>
          <button
            type="button"
            onClick={() => updateBiblePreferences({ fontScale: Math.min(1.45, Number((bibleState.fontScale + 0.1).toFixed(2))) })}
            className="px-2 py-1 rounded-lg border border-current/20 font-semibold"
          >
            A+
          </button>
        </div>
      </div>

      {/* Chapter Scroller */}
      <div className="flex items-center gap-1.5 overflow-x-auto px-4 py-2.5 border-b border-current/10">
        {Array.from({ length: bookMeta.chapterCount }, (_, idx) => idx + 1).map((ch) => (
          <button
            key={ch}
            type="button"
            onClick={() => setChapter(ch)}
            className={`px-3 py-1 rounded-lg text-xs font-bold shrink-0 border transition ${
              ch === chapter
                ? 'bg-[#0B1F4D] text-white border-[#0B1F4D]'
                : 'border-current/20 opacity-80 hover:opacity-100'
            }`}
          >
            {ch}
          </button>
        ))}
      </div>

      {/* Verses Body */}
      <div className="p-4 sm:p-6 space-y-3 min-h-[340px]">
        <p className="text-xs opacity-60">Tip: Click any word for Word Study, or click a verse number to bookmark, highlight, or add a note.</p>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-14 gap-3">
            <Loader2 className="w-7 h-7 animate-spin opacity-70" />
            <p className="text-sm opacity-75">Loading {bookMeta.name} {chapter}...</p>
          </div>
        ) : verses.length === 0 ? (
          <div className="py-12 text-center space-y-2">
            <p className="text-sm font-semibold">This chapter could not be fetched while offline.</p>
            <p className="text-xs opacity-75">
              Bundled offline chapters include Genesis 1, Psalms 23, Proverbs 3, John 3, Romans 8, 1 Corinthians 13,
              Philippians 4, Hebrews 11, and 1 Peter 1.
            </p>
          </div>
        ) : (
          <div className="space-y-3" style={{ fontSize: `${Math.round(16 * bibleState.fontScale)}px`, lineHeight: 1.7 }}>
            {verses.map((v) => {
              const key = `${bookMeta.name}:${chapter}:${v.verse}`;
              const isBookmarked = bibleState.bookmarks.some((b) => b.key === key);
              const isHighlighted = bibleState.highlights.includes(key) || highlightVerse === v.verse;
              const existingNote = bibleState.notes.find((n) => n.key === key);
              const isSelected = selectedVerse?.verse === v.verse;

              return (
                <div
                  key={v.verse}
                  className={`rounded-xl px-2.5 py-2 transition ${
                    isHighlighted
                      ? bibleState.theme === 'night'
                        ? 'bg-amber-500/15'
                        : 'bg-amber-200/45'
                      : ''
                  } ${isSelected ? 'ring-1 ring-[#0B1F4D]/40 dark:ring-[#A7B9FF]/40' : ''}`}
                >
                  <div className="flex items-start gap-2.5">
                    <button
                      type="button"
                      onClick={() => setSelectedVerse(isSelected ? null : v)}
                      className={`text-xs font-extrabold pt-1 shrink-0 px-1.5 py-0.5 rounded ${
                        bibleState.theme === 'night'
                          ? 'text-[#A7B9FF] hover:bg-slate-800'
                          : 'text-[#0B1F4D] hover:bg-slate-200/60'
                      }`}
                      title="Verse actions"
                    >
                      {v.verse}
                    </button>

                    <div className="flex-1">
                      <p>
                        {v.text.split(/(\s+)/).map((token, idx) => {
                          if (!token.trim()) return <span key={idx}>{token}</span>;
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => {
                                setLookupWord(token);
                                setLookupVerseContext({
                                  book: bookMeta.name,
                                  chapter,
                                  verse: v.verse,
                                  text: v.text,
                                });
                              }}
                              className="inline text-left hover:underline decoration-dotted underline-offset-4 cursor-pointer"
                            >
                              {token}
                            </button>
                          );
                        })}
                      </p>

                      {existingNote ? (
                        <p className="text-xs mt-1.5 px-2.5 py-1.5 rounded-lg border border-current/15 opacity-85">
                          <span className="font-bold">Note:</span> {existingNote.note}
                        </p>
                      ) : null}

                      {isSelected ? (
                        <div className="flex flex-wrap items-center gap-2 mt-2 pt-2 border-t border-current/10 text-xs">
                          <button
                            type="button"
                            onClick={() =>
                              toggleVerseBookmark({
                                key,
                                book: bookMeta.name,
                                chapter,
                                verse: v.verse,
                                text: v.text,
                              })
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-current/20 font-semibold"
                          >
                            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                            {isBookmarked ? 'Bookmarked' : 'Bookmark'}
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleVerseHighlight(key)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-current/20 font-semibold"
                          >
                            <Highlighter className="w-3.5 h-3.5" />
                            {bibleState.highlights.includes(key) ? 'Unhighlight' : 'Highlight'}
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setEditingNoteVerse(v);
                              setNoteDraft(existingNote?.note || '');
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-current/20 font-semibold"
                          >
                            <NotebookPen className="w-3.5 h-3.5" />
                            {existingNote ? 'Edit Note' : 'Add Note'}
                          </button>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Inline Note Composer */}
      {editingNoteVerse ? (
        <div className="px-4 py-3 border-t border-current/15 bg-current/5 space-y-2">
          <p className="text-xs font-bold">
            Note for {bookMeta.name} {chapter}:{editingNoteVerse.verse}
          </p>
          <textarea
            rows={2}
            value={noteDraft}
            onChange={(e) => setNoteDraft(e.target.value)}
            placeholder="Write your reflection..."
            className={`w-full rounded-xl border p-2.5 text-sm outline-none ${
              isDarkMode || bibleState.theme === 'night'
                ? 'bg-[#0B1220] border-[#243041] text-white'
                : 'bg-white border-slate-300 text-slate-900'
            }`}
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setEditingNoteVerse(null)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold opacity-80"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                if (noteDraft.trim()) {
                  saveBibleNote({
                    key: `${bookMeta.name}:${chapter}:${editingNoteVerse.verse}`,
                    book: bookMeta.name,
                    chapter,
                    verse: editingNoteVerse.verse,
                    text: editingNoteVerse.text,
                    note: noteDraft.trim(),
                  });
                }
                setEditingNoteVerse(null);
              }}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#0B1F4D] text-white"
            >
              Save Note
            </button>
          </div>
        </div>
      ) : null}

      {/* Bottom Prev / Next Chapter Bar */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-current/15">
        <button
          type="button"
          onClick={() => setChapter((c) => Math.max(1, c - 1))}
          disabled={chapter <= 1}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-current/20 text-xs font-semibold disabled:opacity-35"
        >
          <ChevronLeft className="w-4 h-4" />
          Previous
        </button>

        <span className="text-xs font-bold">
          Chapter {chapter} of {bookMeta.chapterCount}
        </span>

        <button
          type="button"
          onClick={() => setChapter((c) => Math.min(bookMeta.chapterCount, c + 1))}
          disabled={chapter >= bookMeta.chapterCount}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-current/20 text-xs font-semibold disabled:opacity-35"
        >
          Next
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <WordLookupModal
        word={lookupWord}
        verseContext={lookupVerseContext}
        onClose={() => setLookupWord(null)}
        onOpenBibleRef={(b, ch, v) => {
          setModalView({ type: 'bibleReader', bookTitle: b, chapter: ch, highlightVerse: v });
        }}
      />
    </div>
  );
}

export default function BiblePage() {
  const { isDarkMode, setModalView } = useAppState();
  const [searchQuery, setSearchQuery] = useState('');
  const [testament, setTestament] = useState<'ALL' | 'OT' | 'NT'>('ALL');

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BIBLE_BOOKS.filter((book) => {
      if (testament !== 'ALL' && book.testament !== testament) return false;
      if (q && !book.name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [searchQuery, testament]);

  return (
    <div className="space-y-4 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className={`text-2xl font-extrabold ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
            Bible · KJV
          </h1>
          <p className={`text-xs mt-0.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            66 canonical books · Tap any book to read
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          {(['ALL', 'OT', 'NT'] as const).map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setTestament(filter)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                testament === filter
                  ? isDarkMode
                    ? 'bg-[#A7B9FF] text-[#09111F] border-[#A7B9FF]'
                    : 'bg-[#0B1F4D] text-white border-[#0B1F4D]'
                  : isDarkMode
                    ? 'bg-[#111827] border-[#243041] text-slate-300'
                    : 'bg-white border-[#E5E7EB] text-slate-600'
              }`}
            >
              {filter === 'ALL' ? 'All (66)' : filter === 'OT' ? 'Old Testament' : 'New Testament'}
            </button>
          ))}
        </div>
      </div>

      <div className="relative">
        <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`} />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search Bible books (e.g., Psalms, John, Romans)..."
          className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 ${
            isDarkMode
              ? 'bg-[#111827] border-[#243041] text-[#F5F7FA] focus:ring-[#A7B9FF]'
              : 'bg-white border-[#E5E7EB] text-[#111827] focus:ring-[#0B1F4D]'
          }`}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {filteredBooks.map((book) => (
          <button
            key={book.book_num}
            type="button"
            onClick={() => setModalView({ type: 'bibleReader', bookTitle: book.name, chapter: 1 })}
            className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition ${
              isDarkMode
                ? 'bg-[#111827] border-[#243041] hover:border-[#A7B9FF]'
                : 'bg-white border-[#E5E7EB] hover:border-[#0B1F4D]'
            }`}
          >
            <div>
              <p className={`font-bold text-sm ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>{book.name}</p>
              <p className={`text-xs mt-0.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                {book.chapterCount} {book.chapterCount === 1 ? 'chapter' : 'chapters'} · {book.testament}
              </p>
            </div>
            <ChevronRight className={`w-4 h-4 ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
