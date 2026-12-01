import React, { useMemo } from 'react';
import {
  ArrowLeft,
  Download,
  Headphones,
  Pause,
  Play,
  PlayCircle,
  RotateCcw,
  RotateCw,
  Square,
} from 'lucide-react';
import { getTodayDevotional, getWeeklyDevotionals } from '../data/devotionalLoader';
import { getHymns } from '../data/hymnsLoader';
import { useAppState } from '../contexts/AppStateContext';
import type { AudioTrack } from '../types';

function formatTime(secs: number): string {
  const safe = Math.max(0, Math.floor(secs));
  const mins = Math.floor(safe / 60);
  const rem = safe % 60;
  return `${mins}:${String(rem).padStart(2, '0')}`;
}

export default function AudioPage({ onBack }: { onBack: () => void }) {
  const {
    isDarkMode,
    audioState,
    playTrack,
    togglePlayback,
    seekAudio,
    setAudioSpeed,
    toggleAudioDownload,
    clearTrack,
  } = useAppState();

  const tracks = useMemo<AudioTrack[]>(() => {
    const today = getTodayDevotional();
    const weekly = getWeeklyDevotionals();
    const hymns = getHymns().slice(0, 6);

    const devotionalTracks: AudioTrack[] = [today, ...weekly.filter((w) => w.id !== today.id)].map((dev) => {
      const text = [dev.title, dev.verse, dev.fullBody, dev.confession, dev.prayer].filter(Boolean).join('\n\n');
      return {
        id: `devotional-${dev.id}`,
        title: dev.title,
        host: `The Bible Devotional · ${dev.date}`,
        duration: `${dev.readTime} min`,
        durationSeconds: Math.max(60, Math.ceil(text.split(/\s+/).length / 2.4)),
        type: 'Devotional',
        description: dev.verse || dev.date,
        text,
      };
    });

    const hymnTracks: AudioTrack[] = hymns.map((h) => {
      const text = `${h.title}. By ${h.author}.\n\n${h.lyrics || h.story}`;
      return {
        id: h.id,
        title: h.title,
        host: h.author,
        duration: '2 min',
        durationSeconds: Math.max(45, Math.ceil(text.split(/\s+/).length / 2.4)),
        type: 'Hymn',
        description: h.story || h.author,
        text,
      };
    });

    return [...devotionalTracks, ...hymnTracks];
  }, []);

  const currentTrack = audioState.currentTrack;
  const isDownloaded = currentTrack
    ? audioState.downloaded.some((item) => item.id === currentTrack.id)
    : false;
  const progressPct =
    audioState.duration > 0 ? Math.min(100, (audioState.position / audioState.duration) * 100) : 0;

  return (
    <div className="space-y-5 pb-8">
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
        <div className="flex items-center gap-2">
          <Headphones className={`w-5 h-5 ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`} />
          <h1 className="text-lg font-extrabold">Audio &amp; Speech</h1>
        </div>
      </div>

      {/* Active Player Card */}
      {currentTrack ? (
        <section
          className={`rounded-2xl border p-5 space-y-4 ${
            isDarkMode ? 'bg-[#1B2A45] border-[#2D436B]' : 'bg-[#F3F7FF] border-[#DCE7FF]'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className={`text-xs font-bold uppercase tracking-wider ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
                Now Playing · {currentTrack.type}
              </span>
              <h2 className="text-xl font-extrabold mt-0.5">{currentTrack.title}</h2>
              <p className={`text-xs mt-0.5 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                {currentTrack.host}
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => toggleAudioDownload(currentTrack)}
                aria-label="Save track offline"
                className={`p-2 rounded-xl border ${
                  isDownloaded
                    ? isDarkMode
                      ? 'bg-[#0B1220] border-[#A7B9FF] text-[#A7B9FF]'
                      : 'bg-white border-[#0B1F4D] text-[#0B1F4D]'
                    : 'border-current/20 opacity-75'
                }`}
              >
                <Download className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={clearTrack}
                aria-label="Stop and clear track"
                className="p-2 rounded-xl border border-current/20 opacity-75 hover:opacity-100"
              >
                <Square className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Progress Scrubber */}
          <div className="space-y-1.5">
            <input
              type="range"
              min={0}
              max={audioState.duration || 100}
              value={Math.min(audioState.position, audioState.duration || 100)}
              onChange={(e) => seekAudio(Number(e.target.value))}
              className="w-full accent-[#0B1F4D] dark:accent-[#A7B9FF] cursor-pointer"
              aria-label="Audio progress"
            />
            <div className="flex justify-between text-xs font-medium opacity-75">
              <span>{formatTime(audioState.position)}</span>
              <span>{Math.round(progressPct)}%</span>
              <span>{formatTime(audioState.duration)}</span>
            </div>
          </div>

          {/* Playback Controls */}
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => seekAudio(audioState.position - 15)}
              aria-label="Rewind 15 seconds"
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-current/20 text-xs font-bold"
            >
              <RotateCcw className="w-4 h-4" />
              15s
            </button>

            <button
              type="button"
              onClick={togglePlayback}
              aria-label={audioState.isPlaying ? 'Pause' : 'Play'}
              className={`w-12 h-12 rounded-full flex items-center justify-center shadow ${
                isDarkMode ? 'bg-[#A7B9FF] text-[#09111F]' : 'bg-[#0B1F4D] text-white'
              }`}
            >
              {audioState.isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
            </button>

            <button
              type="button"
              onClick={() => seekAudio(audioState.position + 30)}
              aria-label="Forward 30 seconds"
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-current/20 text-xs font-bold"
            >
              30s
              <RotateCw className="w-4 h-4" />
            </button>
          </div>

          {/* Speed Selector */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
            {[0.75, 1, 1.25, 1.5, 2].map((speed) => (
              <button
                key={speed}
                type="button"
                onClick={() => setAudioSpeed(speed)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
                  audioState.speed === speed
                    ? isDarkMode
                      ? 'bg-[#A7B9FF] text-[#09111F] border-[#A7B9FF]'
                      : 'bg-[#0B1F4D] text-white border-[#0B1F4D]'
                    : 'border-current/20 opacity-80'
                }`}
              >
                {speed}x
              </button>
            ))}
          </div>
        </section>
      ) : (
        <div
          className={`rounded-2xl border p-5 ${
            isDarkMode ? 'bg-[#111827] border-[#243041]' : 'bg-white border-[#E5E7EB]'
          }`}
        >
          <p className={`text-xs font-bold uppercase ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`}>
            Guided Listening
          </p>
          <p className={`text-sm mt-1 leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            Select any devotional or hymn below to listen aloud via your browser’s speech engine. Playback continues as
            you browse the rest of the app.
          </p>
        </div>
      )}

      {/* Track List */}
      <section className="space-y-2.5">
        <h2 className="text-base font-bold">Audio Library</h2>
        {tracks.map((track) => {
          const isCurrent = currentTrack?.id === track.id;
          return (
            <div
              key={track.id}
              className={`rounded-2xl border p-4 flex items-center justify-between gap-3 ${
                isCurrent
                  ? isDarkMode
                    ? 'bg-[#1B2A45] border-[#A7B9FF]'
                    : 'bg-[#F3F7FF] border-[#0B1F4D]'
                  : isDarkMode
                    ? 'bg-[#111827] border-[#243041]'
                    : 'bg-white border-[#E5E7EB]'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <PlayCircle className={`w-7 h-7 shrink-0 ${isDarkMode ? 'text-[#A7B9FF]' : 'text-[#0B1F4D]'}`} />
                <div className="min-w-0">
                  <p className="text-sm font-bold truncate">{track.title}</p>
                  <p className={`text-xs truncate ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    {track.type} · {track.host} · {track.duration}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => playTrack(track)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold shrink-0 ${
                  isDarkMode ? 'bg-[#A7B9FF] text-[#09111F]' : 'bg-[#0B1F4D] text-white'
                }`}
              >
                {isCurrent && audioState.isPlaying ? 'Restart' : 'Play'}
              </button>
            </div>
          );
        })}
      </section>
    </div>
  );
}
