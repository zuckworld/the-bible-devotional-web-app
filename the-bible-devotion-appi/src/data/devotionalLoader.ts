import jan from '../../data/devotional/jan.json';
import feb from '../../data/devotional/feb.json';
import mar from '../../data/devotional/mar.json';
import april from '../../data/devotional/april.json';
import may from '../../data/devotional/may.json';
import june from '../../data/devotional/june.json';
import july from '../../data/devotional/july.json';
import aug from '../../data/devotional/aug.json';
import sep from '../../data/devotional/sep.json';
import oct from '../../data/devotional/oct.json';
import nov from '../../data/devotional/nov.json';
import dec from '../../data/devotional/dec.json';
import type { Devotional } from '../types';
import { cleanDevotional, cleanText } from '../utils/textCleanup';

export const MONTH_KEYS = [
  'JAN',
  'FEB',
  'MAR',
  'APRIL',
  'MAY',
  'JUNE',
  'JULY',
  'AUG',
  'SEP',
  'OCT',
  'NOV',
  'DEC',
] as const;

export type MonthKey = (typeof MONTH_KEYS)[number];

interface RawDevotional {
  date?: string;
  title?: string;
  verse?: string;
  body?: string;
  fullBody?: string;
  confession?: string | null;
  prayer?: string | null;
}

const rawMonths: Record<MonthKey, RawDevotional[]> = {
  JAN: jan as RawDevotional[],
  FEB: feb as RawDevotional[],
  MAR: mar as RawDevotional[],
  APRIL: april as RawDevotional[],
  MAY: may as RawDevotional[],
  JUNE: june as RawDevotional[],
  JULY: july as RawDevotional[],
  AUG: aug as RawDevotional[],
  SEP: sep as RawDevotional[],
  OCT: oct as RawDevotional[],
  NOV: nov as RawDevotional[],
  DEC: dec as RawDevotional[],
};

function normalizeItem(raw: RawDevotional, index: number, month: MonthKey): Devotional {
  const body = cleanText(raw.fullBody || raw.body || '');
  const words = body.split(/\s+/).filter(Boolean).length;
  return cleanDevotional({
    id: `${month}-${index + 1}`,
    month,
    day: index + 1,
    date: raw.date || `${month} ${index + 1}`,
    title: raw.title || 'Daily Devotional',
    verse: raw.verse || '',
    body,
    fullBody: body,
    confession: raw.confession || null,
    prayer: raw.prayer || null,
    readTime: Math.max(2, Math.ceil(words / 180)),
  });
}

const normalizedMonths: Record<MonthKey, Devotional[]> = MONTH_KEYS.reduce(
  (acc, key) => {
    const items = Array.isArray(rawMonths[key]) ? rawMonths[key] : [];
    acc[key] = items.map((item, index) => normalizeItem(item, index, key));
    return acc;
  },
  {} as Record<MonthKey, Devotional[]>,
);

const allDevotionals: Devotional[] = MONTH_KEYS.flatMap((key) => normalizedMonths[key]);

export function getCurrentMonthKey(): MonthKey {
  const monthIdx = new Date().getMonth();
  return MONTH_KEYS[monthIdx] || 'MAY';
}

export function getTodayDevotional(): Devotional {
  const today = new Date();
  const monthKey = getCurrentMonthKey();
  const monthItems = normalizedMonths[monthKey] || [];
  const day = today.getDate();
  return monthItems[day - 1] || monthItems[0] || allDevotionals[0];
}

export function getWeeklyDevotionals(): Devotional[] {
  const today = new Date();
  const monthKey = getCurrentMonthKey();
  const monthItems = normalizedMonths[monthKey] || [];
  const startIdx = Math.max(0, today.getDate() - 1);
  const slice = monthItems.slice(startIdx, startIdx + 7);
  if (slice.length >= 3) return slice;
  return monthItems.slice(0, 7);
}

export function getDevotionalsByMonth(monthKey: string): Devotional[] {
  const key = String(monthKey || 'MAY').toUpperCase() as MonthKey;
  return normalizedMonths[key] || normalizedMonths.MAY;
}

export function getAllDevotionals(): Devotional[] {
  return allDevotionals;
}

export function searchDevotionals(query: string, limit = 25): Devotional[] {
  const needle = query.trim().toLowerCase();
  if (needle.length < 2) return [];
  return allDevotionals
    .filter((d) =>
      `${d.title} ${d.verse} ${d.body} ${d.confession || ''} ${d.prayer || ''}`
        .toLowerCase()
        .includes(needle),
    )
    .slice(0, limit);
}
