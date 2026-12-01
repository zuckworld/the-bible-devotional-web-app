export type TabId = 'home' | 'bible' | 'hymns' | 'study' | 'devotionals' | 'profile';

export type BibleTheme = 'paper' | 'sepia' | 'night';

export interface Devotional {
  id: string;
  month: string;
  day: number;
  date: string;
  title: string;
  verse: string;
  body: string;
  fullBody: string;
  confession: string | null;
  prayer: string | null;
  readTime: number;
}

export interface Hymn {
  id: string;
  title: string;
  author: string;
  year: number | null;
  lyrics: string;
  story: string;
  note: string | null;
}

export interface BibleBook {
  book_num: number;
  name: string;
  testament: 'OT' | 'NT';
  chapterCount: number;
}

export interface BibleVerse {
  verse: number;
  text: string;
}

export interface BibleReadingLocation {
  bookTitle: string;
  chapter: number;
  verse?: number;
}

export interface VerseBookmark {
  key: string;
  book: string;
  chapter: number;
  verse: number;
  text: string;
}

export interface VerseNote {
  key: string;
  book: string;
  chapter: number;
  verse: number;
  text?: string;
  note: string;
  updatedAt: string;
}

export interface ReadingHistoryEntry {
  key: string;
  book: string;
  chapter: number;
  readAt: string;
}

export interface AudioTrack {
  id: string;
  title: string;
  host: string;
  duration: string;
  durationSeconds: number;
  type: 'Devotional' | 'Hymn' | 'Bible';
  description: string;
  text: string;
}

export interface PrayerEntry {
  id: string;
  body: string;
  createdAt: string;
  answered: boolean;
}

export interface StudyTheme {
  slug: string;
  name: string;
  description: string;
  verses: string[];
}

export interface TimelineEvent {
  title: string;
  period: string;
  category: string;
  description: string;
  reference: string;
}

export interface CrossReferenceItem {
  topic: string;
  category: string;
  summary: string;
  references: string[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
}

export interface SessionState {
  mode: 'guest' | 'authenticated';
  user: UserProfile | null;
}

export type ActiveModalView =
  | null
  | { type: 'devotionalDetail'; devotional: Devotional }
  | { type: 'monthDevotionals'; month: string }
  | { type: 'hymnDetail'; hymn: Hymn }
  | { type: 'bibleReader'; bookTitle: string; chapter: number; highlightVerse?: number }
  | { type: 'audioPlayer'; initialTrack?: AudioTrack }
  | { type: 'wordStudy'; initialWord?: string }
  | { type: 'studyThemes' }
  | { type: 'timeline' }
  | { type: 'crossReferences' }
  | { type: 'savedNotes' }
  | { type: 'faq' }
  | { type: 'connect' }
  | { type: 'auth' }
  | { type: 'allPages' };
