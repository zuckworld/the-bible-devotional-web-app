import React, { useMemo, useState } from 'react';
import axios from 'axios';
import {
  ArrowLeft,
  BookOpen,
  CalendarRange,
  FileSearch,
  Headphones,
  Lightbulb,
  Link2,
  Loader2,
  NotebookPen,
  Search,
  Trash2,
} from 'lucide-react';
import { searchDevotionals } from '../data/devotionalLoader';
import { searchHymns } from '../data/hymnsLoader';
import { parseBibleReference, searchLocalBibleVerses } from '../data/bibleBooks';
import {
  CROSS_REFERENCES,
  LOCAL_BIBLE_DICTIONARY,
  STUDY_THEMES,
  TIMELINE_EVENTS,
} from '../data/studyData';
import { useAppState } from '../contexts/AppStateContext';

export function WordStudyView({
  initialWord = 'faith',
  onBack,
}: {
  initialWord?: string;
  onBack: () => void;
}) {
  const { isDarkMode, setModalView } = useAppState();
  const [query, setQuery] = useState(initialWord);
  const [searchedWord, setSearchedWord] = useState(initialWord.toLowerCase());
  const [loading, setLoading] = useState(false);
  const [remoteResult, setRemoteResult] = useState<{
    phonetic?: string;
    meanings: Array<{ partOfSpeech: string; definitions: Array<{ definition: string; example?: string }> }>;
  } | null>(null);

  const localEntry = LOCAL_BIBLE_DICTIONARY[searchedWord.trim().toLowerCase()] || null;
  const quickTerms = Object.keys(LOCAL_BIBLE_DICTIONARY);
  const verseMatches = useMemo(() => searchLocalBibleVerses(searchedWord, 8), [searchedWord]);

  const runSearch = async (term = query) => {
    const clean = term.trim().toLowerCase();
    if (!clean) return;
    setSearchedWord(clean);
    setRemoteResult(null);
    if (LOCAL_BIBLE_DICTIONARY[clean]) return;

    setLoading(true);
    try {
      const res = await axios.get(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(clean)}`);
      const first = res.data?.[0];
      if (first) {
        setRemoteResult({
          phonetic: first.phonetics?.[0]?.text,
          meanings: (first.meanings || []).slice(0, 2),
        });
      }
    } catch {
      setRemoteResult(null);
    } finally {
      setLoading(false);
    }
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
          Study Tools
        </button>
        <h1 className="text-lg font-extrabold">Word Study</h1>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runSearch(query);
        }}
        className="flex gap-2"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter a biblical or English word..."
          className={`flex-1 px-4 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 ${
            isDarkMode
              ? 'bg-[#111827] border-[#243041] text-[#F5F7FA] focus:ring-[#A7B9FF]'
              : 'bg-white border-[#E5E7EB] text-[#111827] focus:ring-[#0B1F4D]'
          }`}
        />
        <button
          type="submit"
          className={`px-4 py-2.5 rounded-xl text-sm font-semibold ${
            isDarkMode ? 'bg-[#A7B9FF] text-[#09111F]' : 'bg-[#0B1F4D] text-white'
          }`}
        >
          Search
        </button>
      </form>

      <div className="flex flex-wrap gap-1.5">
        {quickTerms.map((term) => (
          <button
            key={term}
            type="button"
            onClick={() => {
              setQuery(term);
              runSearch(term);
            }}
            className={`px-3 py-1 rounded-xl text-xs font-semibold border capitalize ${
              searchedWord === term
                ? isDarkMode
                  ? 'bg-[#A7B9FF] text-[#09111F] border-[#A7B9FF]'
                  : 'bg-[#0B1F4D] text-white border-[#0B1F4D]'
                : isDarkMode
                  ? 'bg-[#111827] border-[#243041] text-slate-300'
                  : 'bg-white border-[#E5E7EB] text-slate-700'
            }`}
          >
            {term}
          </button>
        ))}
      </div>

      <div
        className={`rounded-2xl border p-5 space-y-3 ${
          isDarkMode ? 'bg-[#111827] border-[#243041]' : 'bg-white border-[#E5E7EB]'
        }`}
      >
        <div className="flex items-center gap-2">
          <FileSearch className={`w-5 h-5 ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`} />
          <h2 className="text-xl font-extrabold capitalize">{searchedWord}</h2>
        </div>

        {loading ? (
          <div className="py-6 flex justify-center">
            <Loader2 className="w-6 h-6 animate-spin" />
          </div>
        ) : localEntry ? (
          <div className="space-y-2">
            <p className={`text-xs font-bold ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
              {localEntry.partOfSpeech}
            </p>
            <p className="text-sm leading-relaxed">{localEntry.definition}</p>
            <p className={`text-xs italic ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              {localEntry.summary}
            </p>
          </div>
        ) : remoteResult ? (
          <div className="space-y-3">
            {remoteResult.phonetic ? <p className="text-xs opacity-70">{remoteResult.phonetic}</p> : null}
            {remoteResult.meanings.map((m, idx) => (
              <div key={idx}>
                <p className={`text-xs font-bold uppercase ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
                  {m.partOfSpeech}
                </p>
                {m.definitions.slice(0, 3).map((d, i) => (
                  <p key={i} className="text-sm mt-1 leading-relaxed">
                    {i + 1}. {d.definition}
                  </p>
                ))}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm opacity-75">
            No dictionary entry found for “{searchedWord}”. Explore matching verses below or try one of the quick
            biblical terms above.
          </p>
        )}
      </div>

      <div
        className={`rounded-2xl border p-5 space-y-3 ${
          isDarkMode ? 'bg-[#111827] border-[#243041]' : 'bg-white border-[#E5E7EB]'
        }`}
      >
        <h3 className={`text-base font-bold ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
          Bible References
        </h3>
        {verseMatches.length === 0 ? (
          <p className="text-sm opacity-75">No cached Bible verses matched this word yet.</p>
        ) : (
          <div className="space-y-2.5">
            {verseMatches.map((m) => (
              <button
                key={`${m.book}:${m.chapter}:${m.verse}`}
                type="button"
                onClick={() =>
                  setModalView({ type: 'bibleReader', bookTitle: m.book, chapter: m.chapter, highlightVerse: m.verse })
                }
                className={`w-full text-left p-3 rounded-xl border transition ${
                  isDarkMode
                    ? 'bg-[#0B1220] border-[#243041] hover:border-[#A7B9FF]'
                    : 'bg-[#F8FAFC] border-[#E5E7EB] hover:border-[#0B1F4D]'
                }`}
              >
                <p className={`text-xs font-bold ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
                  {m.book} {m.chapter}:{m.verse}
                </p>
                <p className="text-sm mt-1 leading-relaxed">{m.text}</p>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function StudyThemesView({ onBack }: { onBack: () => void }) {
  const { isDarkMode, setModalView } = useAppState();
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
        <h1 className="text-lg font-extrabold">Study Themes</h1>
      </div>

      <div className="space-y-3">
        {STUDY_THEMES.map((theme) => (
          <div
            key={theme.slug}
            className={`rounded-2xl border p-5 space-y-3 ${
              isDarkMode ? 'bg-[#111827] border-[#243041]' : 'bg-white border-[#E5E7EB]'
            }`}
          >
            <span
              className={`inline-block px-2.5 py-1 rounded-lg text-xs font-bold border ${
                isDarkMode ? 'border-[#A7B9FF]/40 text-[#A7B9FF]' : 'border-[#0B1F4D]/30 text-[#0B1F4D]'
              }`}
            >
              Theme
            </span>
            <h2 className={`text-lg font-bold ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>{theme.name}</h2>
            <p className="text-sm leading-relaxed opacity-85">{theme.description}</p>
            <div className="flex flex-wrap gap-2 pt-1">
              {theme.verses.map((refStr) => {
                const parsed = parseBibleReference(refStr);
                return (
                  <button
                    key={refStr}
                    type="button"
                    onClick={() => {
                      if (parsed) {
                        setModalView({
                          type: 'bibleReader',
                          bookTitle: parsed.bookTitle,
                          chapter: parsed.chapter,
                          highlightVerse: parsed.verse,
                        });
                      }
                    }}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold border ${
                      isDarkMode
                        ? 'bg-[#172334] border-[#243041] text-[#A7B9FF]'
                        : 'bg-[#F3F7FF] border-[#DCE7FF] text-[#0B1F4D]'
                    }`}
                  >
                    {refStr}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TimelineView({ onBack }: { onBack: () => void }) {
  const { isDarkMode, setModalView } = useAppState();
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
        <h1 className="text-lg font-extrabold">Bible Timeline</h1>
      </div>

      <div className="space-y-3">
        {TIMELINE_EVENTS.map((ev) => {
          const parsed = parseBibleReference(ev.reference);
          return (
            <div
              key={ev.title}
              className={`rounded-2xl border p-5 space-y-2 ${
                isDarkMode ? 'bg-[#111827] border-[#243041]' : 'bg-white border-[#E5E7EB]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`px-2.5 py-0.5 rounded-lg text-xs font-bold border ${
                    isDarkMode ? 'border-[#A7B9FF]/40 text-[#A7B9FF]' : 'border-[#0B1F4D]/30 text-[#0B1F4D]'
                  }`}
                >
                  {ev.category}
                </span>
                <span className="text-xs font-bold opacity-75">{ev.period}</span>
              </div>
              <h2 className={`text-lg font-bold ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>{ev.title}</h2>
              <p className="text-sm leading-relaxed opacity-85">{ev.description}</p>
              {parsed ? (
                <button
                  type="button"
                  onClick={() =>
                    setModalView({
                      type: 'bibleReader',
                      bookTitle: parsed.bookTitle,
                      chapter: parsed.chapter,
                      highlightVerse: parsed.verse,
                    })
                  }
                  className={`inline-flex items-center gap-1.5 text-xs font-bold pt-1 hover:underline ${
                    isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Read {ev.reference}
                </button>
              ) : (
                <p className="text-xs font-semibold opacity-70">{ev.reference}</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function CrossReferencesView({ onBack }: { onBack: () => void }) {
  const { isDarkMode, setModalView } = useAppState();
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
        <h1 className="text-lg font-extrabold">Cross References</h1>
      </div>

      <div className="space-y-3">
        {CROSS_REFERENCES.map((item) => (
          <div
            key={item.topic}
            className={`rounded-2xl border p-5 space-y-2.5 ${
              isDarkMode ? 'bg-[#111827] border-[#243041]' : 'bg-white border-[#E5E7EB]'
            }`}
          >
            <span
              className={`inline-block px-2.5 py-0.5 rounded-lg text-xs font-bold border ${
                isDarkMode ? 'border-[#A7B9FF]/40 text-[#A7B9FF]' : 'border-[#0B1F4D]/30 text-[#0B1F4D]'
              }`}
            >
              {item.category}
            </span>
            <h2 className={`text-lg font-bold ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>{item.topic}</h2>
            <p className="text-sm leading-relaxed opacity-85">{item.summary}</p>
            <div className="flex flex-wrap gap-2 pt-1">
              {item.references.map((refStr) => {
                const parsed = parseBibleReference(refStr);
                return (
                  <button
                    key={refStr}
                    type="button"
                    onClick={() => {
                      if (parsed) {
                        setModalView({
                          type: 'bibleReader',
                          bookTitle: parsed.bookTitle,
                          chapter: parsed.chapter,
                          highlightVerse: parsed.verse,
                        });
                      }
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                      isDarkMode
                        ? 'bg-[#172334] border-[#243041] text-[#A7B9FF]'
                        : 'bg-[#F3F7FF] border-[#DCE7FF] text-[#0B1F4D]'
                    }`}
                  >
                    {refStr}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SavedNotesView({ onBack }: { onBack: () => void }) {
  const { isDarkMode, bibleState, deleteBibleNote, setModalView } = useAppState();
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
        <h1 className="text-lg font-extrabold">Saved Notes ({bibleState.notes.length})</h1>
      </div>

      {bibleState.notes.length === 0 ? (
        <div
          className={`rounded-2xl border p-6 text-center text-sm ${
            isDarkMode ? 'bg-[#111827] border-[#243041] text-slate-300' : 'bg-white border-[#E5E7EB] text-slate-600'
          }`}
        >
          Your Bible notes and personal reflections will appear here. Open any Bible chapter and tap a verse number to
          save a note.
        </div>
      ) : (
        <div className="space-y-3">
          {bibleState.notes.map((n) => (
            <div
              key={n.key}
              className={`rounded-2xl border p-4 space-y-2 ${
                isDarkMode ? 'bg-[#111827] border-[#243041]' : 'bg-white border-[#E5E7EB]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setModalView({
                      type: 'bibleReader',
                      bookTitle: n.book,
                      chapter: n.chapter,
                      highlightVerse: n.verse,
                    })
                  }
                  className={`text-sm font-bold hover:underline ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}
                >
                  {n.book} {n.chapter}:{n.verse}
                </button>
                <button
                  type="button"
                  onClick={() => deleteBibleNote(n.key)}
                  aria-label="Delete note"
                  className="p-1.5 rounded-lg text-red-500 hover:bg-red-500/10"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm leading-relaxed">{n.note}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function StudyPage() {
  const { isDarkMode, setModalView, bibleState, recordDevotionalRead } = useAppState();
  const [searchQuery, setSearchQuery] = useState('');

  const trimmed = searchQuery.trim();
  const showResults = trimmed.length >= 2;

  const devMatches = useMemo(() => (showResults ? searchDevotionals(trimmed, 8) : []), [showResults, trimmed]);
  const hymnMatches = useMemo(() => (showResults ? searchHymns(trimmed, 8) : []), [showResults, trimmed]);
  const bibleMatches = useMemo(() => (showResults ? searchLocalBibleVerses(trimmed, 8) : []), [showResults, trimmed]);
  const noteMatches = useMemo(() => {
    if (!showResults) return [];
    const needle = trimmed.toLowerCase();
    return bibleState.notes.filter((n) => `${n.book} ${n.note}`.toLowerCase().includes(needle));
  }, [bibleState.notes, showResults, trimmed]);

  const toolCards = [
    {
      title: 'Word Study',
      subtitle: 'Look up biblical terms and definitions',
      icon: FileSearch,
      action: () => setModalView({ type: 'wordStudy', initialWord: 'faith' }),
    },
    {
      title: 'Themes',
      subtitle: 'Explore key biblical themes',
      icon: Lightbulb,
      action: () => setModalView({ type: 'studyThemes' }),
    },
    {
      title: 'Chronology',
      subtitle: 'Track biblical events in order',
      icon: CalendarRange,
      action: () => setModalView({ type: 'timeline' }),
    },
    {
      title: 'Cross References',
      subtitle: 'Trace related passages across Scripture',
      icon: Link2,
      action: () => setModalView({ type: 'crossReferences' }),
    },
    {
      title: 'Audio Bible & Devotions',
      subtitle: 'Listen aloud with speech synthesis',
      icon: Headphones,
      action: () => setModalView({ type: 'audioPlayer' }),
    },
    {
      title: 'Saved Notes',
      subtitle: `${bibleState.notes.length} personal Bible reflections`,
      icon: NotebookPen,
      action: () => setModalView({ type: 'savedNotes' }),
    },
  ];

  return (
    <div className="space-y-5 pb-8">
      <div>
        <h1 className={`text-2xl font-extrabold ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
          Study &amp; Search
        </h1>
        <p className={`text-sm mt-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
          Search devotionals, hymns, notes, and Scriptures, or open a study tool below.
        </p>
      </div>

      <div className="relative">
        <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`} />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search devotionals, hymns, Bible verses, or notes (min 2 chars)..."
          className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 ${
            isDarkMode
              ? 'bg-[#111827] border-[#243041] text-[#F5F7FA] focus:ring-[#A7B9FF]'
              : 'bg-white border-[#E5E7EB] text-[#111827] focus:ring-[#0B1F4D]'
          }`}
        />
      </div>

      {showResults ? (
        <div className="space-y-4">
          {devMatches.length === 0 && hymnMatches.length === 0 && bibleMatches.length === 0 && noteMatches.length === 0 ? (
            <div className="py-6 text-center text-sm opacity-75">No matching results found for “{trimmed}”.</div>
          ) : null}

          {devMatches.length > 0 ? (
            <section className="space-y-2">
              <h2 className="text-sm font-bold uppercase tracking-wider opacity-75">
                Devotionals ({devMatches.length})
              </h2>
              <div className="space-y-2">
                {devMatches.map((dev) => (
                  <button
                    key={dev.id}
                    type="button"
                    onClick={() => {
                      recordDevotionalRead(dev.id);
                      setModalView({ type: 'devotionalDetail', devotional: dev });
                    }}
                    className={`w-full text-left rounded-xl border p-3.5 ${
                      isDarkMode ? 'bg-[#111827] border-[#243041]' : 'bg-white border-[#E5E7EB]'
                    }`}
                  >
                    <p className={`text-xs font-bold ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>{dev.date}</p>
                    <p className="text-sm font-bold mt-0.5">{dev.title}</p>
                    <p className="text-xs opacity-75 line-clamp-2 mt-1">{dev.body}</p>
                  </button>
                ))}
              </div>
            </section>
          ) : null}

          {hymnMatches.length > 0 ? (
            <section className="space-y-2">
              <h2 className="text-sm font-bold uppercase tracking-wider opacity-75">Hymns ({hymnMatches.length})</h2>
              <div className="space-y-2">
                {hymnMatches.map((hymn) => (
                  <button
                    key={hymn.id}
                    type="button"
                    onClick={() => setModalView({ type: 'hymnDetail', hymn })}
                    className={`w-full text-left rounded-xl border p-3.5 ${
                      isDarkMode ? 'bg-[#111827] border-[#243041]' : 'bg-white border-[#E5E7EB]'
                    }`}
                  >
                    <p className="text-sm font-bold">{hymn.title}</p>
                    <p className="text-xs opacity-75">{hymn.author}</p>
                  </button>
                ))}
              </div>
            </section>
          ) : null}

          {bibleMatches.length > 0 ? (
            <section className="space-y-2">
              <h2 className="text-sm font-bold uppercase tracking-wider opacity-75">
                Bible Verses ({bibleMatches.length})
              </h2>
              <div className="space-y-2">
                {bibleMatches.map((v) => (
                  <button
                    key={`${v.book}:${v.chapter}:${v.verse}`}
                    type="button"
                    onClick={() =>
                      setModalView({
                        type: 'bibleReader',
                        bookTitle: v.book,
                        chapter: v.chapter,
                        highlightVerse: v.verse,
                      })
                    }
                    className={`w-full text-left rounded-xl border p-3.5 ${
                      isDarkMode ? 'bg-[#111827] border-[#243041]' : 'bg-white border-[#E5E7EB]'
                    }`}
                  >
                    <p className={`text-xs font-bold ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
                      {v.book} {v.chapter}:{v.verse}
                    </p>
                    <p className="text-xs mt-1">{v.text}</p>
                  </button>
                ))}
              </div>
            </section>
          ) : null}

          {noteMatches.length > 0 ? (
            <section className="space-y-2">
              <h2 className="text-sm font-bold uppercase tracking-wider opacity-75">
                Saved Notes ({noteMatches.length})
              </h2>
              <div className="space-y-2">
                {noteMatches.map((n) => (
                  <button
                    key={n.key}
                    type="button"
                    onClick={() => setModalView({ type: 'savedNotes' })}
                    className={`w-full text-left rounded-xl border p-3.5 ${
                      isDarkMode ? 'bg-[#111827] border-[#243041]' : 'bg-white border-[#E5E7EB]'
                    }`}
                  >
                    <p className="text-xs font-bold">
                      {n.book} {n.chapter}:{n.verse}
                    </p>
                    <p className="text-xs mt-1">{n.note}</p>
                  </button>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      ) : null}

      {/* Study Tool Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {toolCards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.title}
              type="button"
              onClick={card.action}
              className={`text-left rounded-2xl border p-5 transition ${
                isDarkMode
                  ? 'bg-[#111827] border-[#243041] hover:border-[#A7B9FF]'
                  : 'bg-white border-[#E5E7EB] hover:border-[#0B1F4D]'
              }`}
            >
              <Icon className={`w-7 h-7 ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`} />
              <h3 className={`text-base font-bold mt-3 ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
                {card.title}
              </h3>
              <p className={`text-xs mt-1 leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                {card.subtitle}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
