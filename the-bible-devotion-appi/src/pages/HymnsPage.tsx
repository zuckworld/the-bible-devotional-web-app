import React, { useMemo, useState } from 'react';
import { ArrowLeft, Music, Search, User } from 'lucide-react';
import { getHymns } from '../data/hymnsLoader';
import { useAppState } from '../contexts/AppStateContext';
import type { Hymn } from '../types';

export function HymnDetailView({ hymn, onBack }: { hymn: Hymn; onBack: () => void }) {
  const { isDarkMode } = useAppState();
  const lyrics = hymn.lyrics || hymn.note || hymn.story || 'No lyrics are available for this hymn yet.';

  return (
    <div className="space-y-4 pb-8">
      <button
        type="button"
        onClick={onBack}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold ${
          isDarkMode ? 'text-[#A7B9FF] hover:bg-slate-800' : 'text-[#0B1F4D] hover:bg-slate-100'
        }`}
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Hymns
      </button>

      <article
        className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
          isDarkMode ? 'bg-[#111827] border-[#243041]' : 'bg-white border-[#E5E7EB]'
        }`}
      >
        <div>
          <h1 className={`text-2xl font-extrabold ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
            {hymn.title}
          </h1>
          <div className={`flex items-center gap-2 text-sm mt-2 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            <User className="w-4 h-4" />
            <span>
              {hymn.author}
              {hymn.year ? ` (${hymn.year})` : ''}
            </span>
          </div>
        </div>

        {hymn.story ? (
          <div
            className={`rounded-xl p-4 text-sm leading-relaxed border ${
              isDarkMode ? 'bg-[#172334] border-[#243041] text-slate-300' : 'bg-[#F3F7FF] border-[#DCE7FF] text-slate-700'
            }`}
          >
            <p className={`text-xs font-bold uppercase mb-1 ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
              Story Behind the Hymn
            </p>
            <p>{hymn.story}</p>
          </div>
        ) : null}

        <div className="pt-2 border-t border-slate-200 dark:border-slate-700">
          <pre
            className={`whitespace-pre-wrap font-sans text-base leading-relaxed ${
              isDarkMode ? 'text-slate-100' : 'text-slate-800'
            }`}
          >
            {lyrics}
          </pre>
        </div>
      </article>
    </div>
  );
}

export default function HymnsPage() {
  const { isDarkMode, setModalView } = useAppState();
  const [query, setQuery] = useState('');
  const allHymns = useMemo(() => getHymns(), []);

  const filteredHymns = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return allHymns;
    return allHymns.filter((h) =>
      `${h.title} ${h.author} ${h.story} ${h.lyrics}`.toLowerCase().includes(needle),
    );
  }, [allHymns, query]);

  const featuredHymn = filteredHymns[0] || null;

  return (
    <div className="space-y-4 pb-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className={`text-2xl font-extrabold ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>Hymns</h1>
          <p className={`text-xs mt-0.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            {allHymns.length} classic public-domain hymns with lyrics &amp; stories
          </p>
        </div>
        <Music className={`w-6 h-6 ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`} />
      </div>

      <div className="relative">
        <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search hymns by title, author, story, or lyrics..."
          className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 ${
            isDarkMode
              ? 'bg-[#111827] border-[#243041] text-[#F5F7FA] focus:ring-[#A7B9FF]'
              : 'bg-white border-[#E5E7EB] text-[#111827] focus:ring-[#0B1F4D]'
          }`}
        />
      </div>

      {featuredHymn ? (
        <button
          type="button"
          onClick={() => setModalView({ type: 'hymnDetail', hymn: featuredHymn })}
          className={`w-full text-left rounded-2xl border p-5 transition ${
            isDarkMode
              ? 'bg-[#1B2A45] border-[#2D436B] hover:border-[#A7B9FF]'
              : 'bg-[#F3F7FF] border-[#DCE7FF] hover:border-[#0B1F4D]'
          }`}
        >
          <span className={`text-xs font-bold uppercase tracking-wider ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
            Featured Hymn
          </span>
          <h2 className="text-lg font-extrabold mt-1">{featuredHymn.title}</h2>
          <p className={`text-xs mt-0.5 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            {featuredHymn.author}
            {featuredHymn.year ? ` · ${featuredHymn.year}` : ''}
          </p>
          {featuredHymn.story ? (
            <p className={`text-sm mt-2.5 line-clamp-3 leading-relaxed ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>
              {featuredHymn.story}
            </p>
          ) : null}
        </button>
      ) : null}

      {filteredHymns.length === 0 ? (
        <div className="py-12 text-center text-sm opacity-75">No hymns match your search.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredHymns.map((hymn) => (
            <button
              key={hymn.id}
              type="button"
              onClick={() => setModalView({ type: 'hymnDetail', hymn })}
              className={`text-left rounded-2xl border p-4 transition ${
                isDarkMode
                  ? 'bg-[#111827] border-[#243041] hover:border-[#A7B9FF]'
                  : 'bg-white border-[#E5E7EB] hover:border-[#0B1F4D]'
              }`}
            >
              <h3 className={`text-base font-bold ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
                {hymn.title}
              </h3>
              <p className={`text-xs mt-0.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                {hymn.author}
                {hymn.year ? ` · ${hymn.year}` : ''}
              </p>
              {hymn.story ? (
                <p className={`text-xs mt-2 line-clamp-2 leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  {hymn.story}
                </p>
              ) : null}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
