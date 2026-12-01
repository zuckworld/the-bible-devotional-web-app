import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { BookOpen, ExternalLink, Loader2, X } from 'lucide-react';
import { LOCAL_BIBLE_DICTIONARY, type LocalDictionaryEntry } from '../data/studyData';
import { searchLocalBibleVerses } from '../data/bibleBooks';
import { useAppState } from '../contexts/AppStateContext';

interface WordLookupModalProps {
  word: string | null;
  verseContext?: { book: string; chapter: number; verse: number; text: string } | null;
  onClose: () => void;
  onOpenBibleRef?: (book: string, chapter: number, verse?: number) => void;
}

interface RemoteDef {
  phonetic?: string;
  partOfSpeech: string;
  definitions: Array<{ definition: string; example?: string }>;
}

export default function WordLookupModal({
  word,
  verseContext,
  onClose,
  onOpenBibleRef,
}: WordLookupModalProps) {
  const { isDarkMode, saveBibleNote } = useAppState();
  const [loading, setLoading] = useState(false);
  const [localEntry, setLocalEntry] = useState<LocalDictionaryEntry | null>(null);
  const [remoteDefs, setRemoteDefs] = useState<RemoteDef[]>([]);
  const [phonetic, setPhonetic] = useState('');
  const [noteText, setNoteText] = useState('');

  const cleanWord = (word || '').replace(/[^a-zA-Z'-]/g, '').toLowerCase();

  useEffect(() => {
    if (!cleanWord) return;
    let active = true;
    setLoading(true);
    setLocalEntry(null);
    setRemoteDefs([]);
    setPhonetic('');
    setNoteText('');

    const local = LOCAL_BIBLE_DICTIONARY[cleanWord];
    if (local) {
      setLocalEntry(local);
      setLoading(false);
      return;
    }

    axios
      .get(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(cleanWord)}`)
      .then((res) => {
        if (!active) return;
        const first = res.data?.[0];
        if (first) {
          setPhonetic(first.phonetics?.[0]?.text || '');
          const meanings = (first.meanings || []).slice(0, 2).map((m: any) => ({
            partOfSpeech: m.partOfSpeech || 'word',
            definitions: (m.definitions || []).slice(0, 3),
          }));
          setRemoteDefs(meanings);
        }
      })
      .catch(() => {
        // leave empty graceful state
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [cleanWord]);

  if (!word) return null;

  const relatedVerses = searchLocalBibleVerses(cleanWord, 5);

  const handleSaveNote = () => {
    if (!verseContext) return;
    const textToSave = noteText.trim() || `Word study on "${cleanWord}"`;
    saveBibleNote({
      key: `${verseContext.book}:${verseContext.chapter}:${verseContext.verse}`,
      book: verseContext.book,
      chapter: verseContext.chapter,
      verse: verseContext.verse,
      text: verseContext.text,
      note: textToSave,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/50 p-3 sm:p-4">
      <div
        className={`w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-2xl border p-5 shadow-xl ${
          isDarkMode
            ? 'bg-[#111827] border-[#243041] text-[#F5F7FA]'
            : 'bg-white border-[#E5E7EB] text-[#111827]'
        }`}
      >
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-700">
          <div>
            <span
              className={`text-xs font-bold uppercase tracking-wider ${
                isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'
              }`}
            >
              Word Study · {localEntry ? "Easton's Dictionary" : 'Reference'}
            </span>
            <h3 className="text-2xl font-extrabold capitalize mt-0.5">{cleanWord || word}</h3>
            {phonetic ? (
              <p className={`text-sm mt-0.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{phonetic}</p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close word lookup"
            className={`p-1.5 rounded-full ${
              isDarkMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-500'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-4 space-y-4">
          {loading ? (
            <div className="flex items-center justify-center py-6">
              <Loader2 className="w-6 h-6 animate-spin text-[#0B1F4D] dark:text-[#A7B9FF]" />
            </div>
          ) : localEntry ? (
            <div className="space-y-2">
              <p className={`text-xs font-semibold ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
                {localEntry.partOfSpeech}
              </p>
              <p className="text-sm leading-relaxed">{localEntry.definition}</p>
              <p className={`text-xs italic ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                {localEntry.summary}
              </p>
            </div>
          ) : remoteDefs.length > 0 ? (
            <div className="space-y-3">
              {remoteDefs.map((meaning, idx) => (
                <div key={`${meaning.partOfSpeech}-${idx}`}>
                  <p className={`text-xs font-bold uppercase ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
                    {meaning.partOfSpeech}
                  </p>
                  <ul className="mt-1 space-y-1.5 text-sm">
                    {meaning.definitions.map((d, i) => (
                      <li key={i} className="leading-relaxed">
                        {i + 1}. {d.definition}
                        {d.example ? (
                          <span className={`block text-xs italic mt-0.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                            “{d.example}”
                          </span>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <p className={`text-sm ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              No dictionary definition was found locally or online for “{cleanWord}”. Explore related verses or web
              references below.
            </p>
          )}

          <div>
            <h4 className={`text-sm font-bold mb-2 ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
              Related Bible Verses
            </h4>
            {relatedVerses.length === 0 ? (
              <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                No cached KJV verses matched this word yet. Open chapters in the Bible tab to expand local search.
              </p>
            ) : (
              <div className="space-y-2">
                {relatedVerses.map((v) => (
                  <button
                    key={`${v.book}:${v.chapter}:${v.verse}`}
                    type="button"
                    onClick={() => {
                      if (onOpenBibleRef) {
                        onOpenBibleRef(v.book, v.chapter, v.verse);
                        onClose();
                      }
                    }}
                    className={`w-full text-left p-2.5 rounded-xl border text-xs transition ${
                      isDarkMode
                        ? 'bg-[#0B1220] border-[#243041] hover:border-[#A7B9FF]'
                        : 'bg-[#F8FAFC] border-[#E5E7EB] hover:border-[#0B1F4D]'
                    }`}
                  >
                    <span className={`font-bold flex items-center gap-1 ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
                      <BookOpen className="w-3.5 h-3.5" />
                      {v.book} {v.chapter}:{v.verse}
                    </span>
                    <span className="block mt-1 leading-relaxed">{v.text}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {verseContext ? (
            <div className="pt-2 border-t border-slate-200 dark:border-slate-700">
              <label className={`block text-xs font-bold mb-1.5 ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
                Save Note on {verseContext.book} {verseContext.chapter}:{verseContext.verse}
              </label>
              <textarea
                rows={2}
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Write a personal reflection on this verse..."
                className={`w-full rounded-xl border p-2.5 text-sm outline-none focus:ring-2 ${
                  isDarkMode
                    ? 'bg-[#0B1220] border-[#243041] text-white focus:ring-[#A7B9FF]'
                    : 'bg-[#F8FAFC] border-[#E5E7EB] text-slate-900 focus:ring-[#0B1F4D]'
                }`}
              />
            </div>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-slate-200 dark:border-slate-700">
          <a
            href={`https://www.google.com/search?q=${encodeURIComponent(`${cleanWord} Bible meaning`)}`}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border ${
              isDarkMode ? 'border-[#243041] text-[#A7B9FF]' : 'border-[#E5E7EB] text-[#0B1F4D]'
            }`}
          >
            Search web <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={onClose}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold ${
              isDarkMode ? 'text-slate-300 hover:bg-slate-800' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Close
          </button>
          {verseContext ? (
            <button
              type="button"
              onClick={handleSaveNote}
              className={`px-4 py-2 rounded-xl text-xs font-semibold ${
                isDarkMode ? 'bg-[#A7B9FF] text-[#09111F]' : 'bg-[#0B1F4D] text-white'
              }`}
            >
              Save note
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
