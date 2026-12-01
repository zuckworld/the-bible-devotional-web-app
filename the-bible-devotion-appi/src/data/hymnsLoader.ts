import hymnsData from '../../assets/hymns.json';
import type { Hymn } from '../types';

interface RawHymn {
  title?: string;
  author_composer?: string;
  year?: number | null;
  lyrics?: string;
  story?: string;
  note?: string | null;
}

const rawHymns = Array.isArray((hymnsData as { hymns?: RawHymn[] })?.hymns)
  ? (hymnsData as { hymns: RawHymn[] }).hymns
  : [];

const normalizedHymns: Hymn[] = rawHymns
  .map((item, idx) => ({
    id: `hymn-${idx + 1}`,
    title: String(item.title || 'Untitled Hymn'),
    author: String(item.author_composer || 'Unknown author'),
    year: typeof item.year === 'number' && item.year > 0 ? item.year : null,
    lyrics: String(item.lyrics || item.note || item.story || ''),
    story: String(item.story || ''),
    note: item.note ? String(item.note) : null,
  }))
  .sort((a, b) => a.title.localeCompare(b.title));

export function getHymns(): Hymn[] {
  return normalizedHymns;
}

export function searchHymns(query: string, limit = 30): Hymn[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return normalizedHymns;
  return normalizedHymns
    .filter((hymn) =>
      `${hymn.title} ${hymn.author} ${hymn.story} ${hymn.lyrics}`.toLowerCase().includes(needle),
    )
    .slice(0, limit);
}
