import React from 'react';
import { Headphones, Pause, Play, X } from 'lucide-react';
import { useAppState } from '../contexts/AppStateContext';

function formatTime(secs: number): string {
  const safe = Math.max(0, Math.floor(secs));
  const mins = Math.floor(safe / 60);
  const rem = safe % 60;
  return `${mins}:${String(rem).padStart(2, '0')}`;
}

export default function MiniAudioPlayer() {
  const { audioState, togglePlayback, clearTrack, setModalView, isDarkMode } = useAppState();
  const track = audioState.currentTrack;

  if (!track) return null;

  const progress = audioState.duration > 0 ? Math.min(100, (audioState.position / audioState.duration) * 100) : 0;

  return (
    <div
      className={`fixed left-3 right-3 bottom-20 md:left-auto md:right-6 md:bottom-6 md:w-96 z-40 rounded-2xl border shadow-lg transition-colors ${
        isDarkMode
          ? 'bg-[#111827] border-[#243041] text-[#F5F7FA]'
          : 'bg-white border-[#E5E7EB] text-[#111827]'
      }`}
    >
      <div className="h-1 w-full rounded-t-2xl overflow-hidden bg-slate-200 dark:bg-slate-800">
        <div
          className="h-full bg-[#0B1F4D] dark:bg-[#A7B9FF] transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex items-center gap-3 px-3.5 py-2.5">
        <button
          type="button"
          onClick={() => setModalView({ type: 'audioPlayer', initialTrack: track })}
          className={`flex items-center gap-3 flex-1 min-w-0 text-left ${
            isDarkMode ? 'hover:opacity-90' : 'hover:opacity-90'
          }`}
          aria-label="Open full audio player"
        >
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
              isDarkMode ? 'bg-[#1B2A45] text-[#A7B9FF]' : 'bg-[#EAF0FF] text-[#0B1F4D]'
            }`}
          >
            <Headphones className="w-4 h-4" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold truncate">{track.title}</p>
            <p className={`text-xs truncate ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              {track.type} · {formatTime(audioState.position)} / {formatTime(audioState.duration)}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={togglePlayback}
          aria-label={audioState.isPlaying ? 'Pause audio' : 'Play audio'}
          className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
            isDarkMode ? 'bg-[#A7B9FF] text-[#09111F]' : 'bg-[#0B1F4D] text-white'
          }`}
        >
          {audioState.isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
        </button>

        <button
          type="button"
          onClick={clearTrack}
          aria-label="Close audio player"
          className={`p-1.5 rounded-full ${
            isDarkMode ? 'text-slate-400 hover:bg-slate-800' : 'text-slate-500 hover:bg-slate-100'
          }`}
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
