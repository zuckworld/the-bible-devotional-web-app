import type { BibleBook, BibleVerse } from '../types';

export const BIBLE_BOOKS: BibleBook[] = [
  { book_num: 1, name: 'Genesis', testament: 'OT', chapterCount: 50 },
  { book_num: 2, name: 'Exodus', testament: 'OT', chapterCount: 40 },
  { book_num: 3, name: 'Leviticus', testament: 'OT', chapterCount: 27 },
  { book_num: 4, name: 'Numbers', testament: 'OT', chapterCount: 36 },
  { book_num: 5, name: 'Deuteronomy', testament: 'OT', chapterCount: 34 },
  { book_num: 6, name: 'Joshua', testament: 'OT', chapterCount: 24 },
  { book_num: 7, name: 'Judges', testament: 'OT', chapterCount: 21 },
  { book_num: 8, name: 'Ruth', testament: 'OT', chapterCount: 4 },
  { book_num: 9, name: '1 Samuel', testament: 'OT', chapterCount: 31 },
  { book_num: 10, name: '2 Samuel', testament: 'OT', chapterCount: 24 },
  { book_num: 11, name: '1 Kings', testament: 'OT', chapterCount: 22 },
  { book_num: 12, name: '2 Kings', testament: 'OT', chapterCount: 25 },
  { book_num: 13, name: '1 Chronicles', testament: 'OT', chapterCount: 29 },
  { book_num: 14, name: '2 Chronicles', testament: 'OT', chapterCount: 36 },
  { book_num: 15, name: 'Ezra', testament: 'OT', chapterCount: 10 },
  { book_num: 16, name: 'Nehemiah', testament: 'OT', chapterCount: 13 },
  { book_num: 17, name: 'Esther', testament: 'OT', chapterCount: 10 },
  { book_num: 18, name: 'Job', testament: 'OT', chapterCount: 42 },
  { book_num: 19, name: 'Psalms', testament: 'OT', chapterCount: 150 },
  { book_num: 20, name: 'Proverbs', testament: 'OT', chapterCount: 31 },
  { book_num: 21, name: 'Ecclesiastes', testament: 'OT', chapterCount: 12 },
  { book_num: 22, name: 'Song of Solomon', testament: 'OT', chapterCount: 8 },
  { book_num: 23, name: 'Isaiah', testament: 'OT', chapterCount: 66 },
  { book_num: 24, name: 'Jeremiah', testament: 'OT', chapterCount: 52 },
  { book_num: 25, name: 'Lamentations', testament: 'OT', chapterCount: 5 },
  { book_num: 26, name: 'Ezekiel', testament: 'OT', chapterCount: 48 },
  { book_num: 27, name: 'Daniel', testament: 'OT', chapterCount: 12 },
  { book_num: 28, name: 'Hosea', testament: 'OT', chapterCount: 14 },
  { book_num: 29, name: 'Joel', testament: 'OT', chapterCount: 3 },
  { book_num: 30, name: 'Amos', testament: 'OT', chapterCount: 9 },
  { book_num: 31, name: 'Obadiah', testament: 'OT', chapterCount: 1 },
  { book_num: 32, name: 'Jonah', testament: 'OT', chapterCount: 4 },
  { book_num: 33, name: 'Micah', testament: 'OT', chapterCount: 7 },
  { book_num: 34, name: 'Nahum', testament: 'OT', chapterCount: 3 },
  { book_num: 35, name: 'Habakkuk', testament: 'OT', chapterCount: 3 },
  { book_num: 36, name: 'Zephaniah', testament: 'OT', chapterCount: 3 },
  { book_num: 37, name: 'Haggai', testament: 'OT', chapterCount: 2 },
  { book_num: 38, name: 'Zechariah', testament: 'OT', chapterCount: 14 },
  { book_num: 39, name: 'Malachi', testament: 'OT', chapterCount: 4 },
  { book_num: 40, name: 'Matthew', testament: 'NT', chapterCount: 28 },
  { book_num: 41, name: 'Mark', testament: 'NT', chapterCount: 16 },
  { book_num: 42, name: 'Luke', testament: 'NT', chapterCount: 24 },
  { book_num: 43, name: 'John', testament: 'NT', chapterCount: 21 },
  { book_num: 44, name: 'Acts', testament: 'NT', chapterCount: 28 },
  { book_num: 45, name: 'Romans', testament: 'NT', chapterCount: 16 },
  { book_num: 46, name: '1 Corinthians', testament: 'NT', chapterCount: 16 },
  { book_num: 47, name: '2 Corinthians', testament: 'NT', chapterCount: 13 },
  { book_num: 48, name: 'Galatians', testament: 'NT', chapterCount: 6 },
  { book_num: 49, name: 'Ephesians', testament: 'NT', chapterCount: 6 },
  { book_num: 50, name: 'Philippians', testament: 'NT', chapterCount: 4 },
  { book_num: 51, name: 'Colossians', testament: 'NT', chapterCount: 4 },
  { book_num: 52, name: '1 Thessalonians', testament: 'NT', chapterCount: 5 },
  { book_num: 53, name: '2 Thessalonians', testament: 'NT', chapterCount: 3 },
  { book_num: 54, name: '1 Timothy', testament: 'NT', chapterCount: 6 },
  { book_num: 55, name: '2 Timothy', testament: 'NT', chapterCount: 4 },
  { book_num: 56, name: 'Titus', testament: 'NT', chapterCount: 3 },
  { book_num: 57, name: 'Philemon', testament: 'NT', chapterCount: 1 },
  { book_num: 58, name: 'Hebrews', testament: 'NT', chapterCount: 13 },
  { book_num: 59, name: 'James', testament: 'NT', chapterCount: 5 },
  { book_num: 60, name: '1 Peter', testament: 'NT', chapterCount: 5 },
  { book_num: 61, name: '2 Peter', testament: 'NT', chapterCount: 3 },
  { book_num: 62, name: '1 John', testament: 'NT', chapterCount: 5 },
  { book_num: 63, name: '2 John', testament: 'NT', chapterCount: 1 },
  { book_num: 64, name: '3 John', testament: 'NT', chapterCount: 1 },
  { book_num: 65, name: 'Jude', testament: 'NT', chapterCount: 1 },
  { book_num: 66, name: 'Revelation', testament: 'NT', chapterCount: 22 },
];

export const BUNDLED_KJV_CHAPTERS: Record<string, BibleVerse[]> = {
  'Genesis:1': [
    { verse: 1, text: 'In the beginning God created the heaven and the earth.' },
    { verse: 2, text: 'And the earth was without form, and void; and darkness was upon the face of the deep. And the Spirit of God moved upon the face of the waters.' },
    { verse: 3, text: 'And God said, Let there be light: and there was light.' },
    { verse: 4, text: 'And God saw the light, that it was good: and God divided the light from the darkness.' },
    { verse: 5, text: 'And God called the light Day, and the darkness he called Night. And the evening and the morning were the first day.' },
    { verse: 26, text: 'And God said, Let us make man in our image, after our likeness: and let them have dominion over the fish of the sea, and over the fowl of the air, and over the cattle, and over all the earth.' },
    { verse: 27, text: 'So God created man in his own image, in the image of God created he him; male and female created he them.' },
    { verse: 31, text: 'And God saw every thing that he had made, and, behold, it was very good. And the evening and the morning were the sixth day.' },
  ],
  'Psalms:23': [
    { verse: 1, text: 'The LORD is my shepherd; I shall not want.' },
    { verse: 2, text: 'He maketh me to lie down in green pastures: he leadeth me beside the still waters.' },
    { verse: 3, text: 'He restoreth my soul: he leadeth me in the paths of righteousness for his name’s sake.' },
    { verse: 4, text: 'Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me.' },
    { verse: 5, text: 'Thou preparest a table before me in the presence of mine enemies: thou anointest my head with oil; my cup runneth over.' },
    { verse: 6, text: 'Surely goodness and mercy shall follow me all the days of my life: and I will dwell in the house of the LORD for ever.' },
  ],
  'Proverbs:3': [
    { verse: 5, text: 'Trust in the LORD with all thine heart; and lean not unto thine own understanding.' },
    { verse: 6, text: 'In all thy ways acknowledge him, and he shall direct thy paths.' },
    { verse: 7, text: 'Be not wise in thine own eyes: fear the LORD, and depart from evil.' },
    { verse: 9, text: 'Honour the LORD with thy substance, and with the firstfruits of all thine increase:' },
    { verse: 10, text: 'So shall thy barns be filled with plenty, and thy presses shall burst out with new wine.' },
  ],
  'John:3': [
    { verse: 16, text: 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.' },
    { verse: 17, text: 'For God sent not his Son into the world to condemn the world; but that the world through him might be saved.' },
  ],
  'Romans:8': [
    { verse: 1, text: 'There is therefore now no condemnation to them which are in Christ Jesus, who walk not after the flesh, but after the Spirit.' },
    { verse: 28, text: 'And we know that all things work together for good to them that love God, to them who are the called according to his purpose.' },
    { verse: 37, text: 'Nay, in all these things we are more than conquerors through him that loved us.' },
    { verse: 38, text: 'For I am persuaded, that neither death, nor life, nor angels, nor principalities, nor powers, nor things present, nor things to come,' },
    { verse: 39, text: 'Nor height, nor depth, nor any other creature, shall be able to separate us from the love of God, which is in Christ Jesus our Lord.' },
  ],
  '1 Corinthians:13': [
    { verse: 4, text: 'Charity suffereth long, and is kind; charity envieth not; charity vaunteth not itself, is not puffed up,' },
    { verse: 5, text: 'Doth not behave itself unseemly, seeketh not her own, is not easily provoked, thinketh no evil;' },
    { verse: 6, text: 'Rejoiceth not in iniquity, but rejoiceth in the truth;' },
    { verse: 7, text: 'Beareth all things, believeth all things, hopeth all things, endureth all things.' },
    { verse: 8, text: 'Charity never faileth: but whether there be prophecies, they shall fail; whether there be tongues, they shall cease; whether there be knowledge, it shall vanish away.' },
    { verse: 13, text: 'And now abideth faith, hope, charity, these three; but the greatest of these is charity.' },
  ],
  'Philippians:4': [
    { verse: 4, text: 'Rejoice in the Lord alway: and again I say, Rejoice.' },
    { verse: 6, text: 'Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God.' },
    { verse: 7, text: 'And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.' },
    { verse: 8, text: 'Finally, brethren, whatsoever things are true, whatsoever things are honest, whatsoever things are just, whatsoever things are pure, whatsoever things are lovely, whatsoever things are of good report; if there be any virtue, and if there be any praise, think on these things.' },
    { verse: 13, text: 'I can do all things through Christ which strengtheneth me.' },
  ],
  'Hebrews:11': [
    { verse: 1, text: 'Now faith is the substance of things hoped for, the evidence of things not seen.' },
    { verse: 6, text: 'But without faith it is impossible to please him: for he that cometh to God must believe that he is, and that he is a rewarder of them that diligently seek him.' },
  ],
  '1 Peter:1': [
    { verse: 15, text: 'But as he which hath called you is holy, so be ye holy in all manner of conversation;' },
    { verse: 16, text: 'Because it is written, Be ye holy; for I am holy.' },
  ],
};

const CHAPTER_CACHE_PREFIX = 'h2h.kjv.chapter.';

export function normalizeBookTitle(input: string): string {
  const clean = input.trim().toLowerCase();
  if (clean === 'psalm') return 'Psalms';
  const match = BIBLE_BOOKS.find((b) => b.name.toLowerCase() === clean);
  return match ? match.name : input.trim();
}

export function parseBibleReference(refText: string): { bookTitle: string; chapter: number; verse?: number } | null {
  const match = String(refText || '')
    .trim()
    .match(/^(.+?)\s+(\d+)(?::(\d+))?(?:-\d+)?\s*$/i);
  if (!match) return null;
  const bookTitle = normalizeBookTitle(match[1]);
  const bookExists = BIBLE_BOOKS.some((b) => b.name === bookTitle);
  if (!bookExists) return null;
  const chapter = Math.max(1, Number(match[2]) || 1);
  const verse = match[3] ? Number(match[3]) : undefined;
  return { bookTitle, chapter, verse };
}

export async function fetchChapterVerses(bookTitle: string, chapter: number): Promise<{ verses: BibleVerse[]; source: 'live' | 'cache' | 'bundled' }> {
  const normalizedBook = normalizeBookTitle(bookTitle);
  const cacheKey = `${CHAPTER_CACHE_PREFIX}${normalizedBook}:${chapter}`;

  try {
    const cachedRaw = localStorage.getItem(cacheKey);
    if (cachedRaw) {
      const parsed = JSON.parse(cachedRaw) as BibleVerse[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return { verses: parsed, source: 'cache' };
      }
    }
  } catch {
    // ignore cache errors
  }

  try {
    const query = encodeURIComponent(`${normalizedBook} ${chapter}`);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(`https://bible-api.com/${query}?translation=kjv`, {
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (res.ok) {
      const data = (await res.json()) as { verses?: Array<{ verse: number; text: string }> };
      if (Array.isArray(data.verses) && data.verses.length > 0) {
        const cleaned: BibleVerse[] = data.verses.map((v) => ({
          verse: Number(v.verse),
          text: String(v.text || '').replace(/\s+/g, ' ').trim(),
        }));
        try {
          localStorage.setItem(cacheKey, JSON.stringify(cleaned));
        } catch {
          // ignore storage quota
        }
        return { verses: cleaned, source: 'live' };
      }
    }
  } catch {
    // fallback below
  }

  const bundled = BUNDLED_KJV_CHAPTERS[`${normalizedBook}:${chapter}`];
  if (bundled) {
    return { verses: bundled, source: 'bundled' };
  }

  return {
    verses: [],
    source: 'bundled',
  };
}

export function searchLocalBibleVerses(term: string, limit = 12): Array<{ book: string; chapter: number; verse: number; text: string }> {
  const needle = term.trim().toLowerCase();
  if (needle.length < 2) return [];
  const results: Array<{ book: string; chapter: number; verse: number; text: string }> = [];
  const seen = new Set<string>();

  for (const [key, verses] of Object.entries(BUNDLED_KJV_CHAPTERS)) {
    const [book, chapterStr] = key.split(':');
    const chapter = Number(chapterStr) || 1;
    for (const v of verses) {
      if (v.text.toLowerCase().includes(needle)) {
        const refKey = `${book}:${chapter}:${v.verse}`;
        if (!seen.has(refKey)) {
          seen.add(refKey);
          results.push({ book, chapter, verse: v.verse, text: v.text });
        }
      }
    }
  }

  try {
    for (let i = 0; i < localStorage.length; i += 1) {
      const storageKey = localStorage.key(i);
      if (storageKey && storageKey.startsWith(CHAPTER_CACHE_PREFIX)) {
        const suffix = storageKey.slice(CHAPTER_CACHE_PREFIX.length);
        const [book, chapterStr] = suffix.split(':');
        const chapter = Number(chapterStr) || 1;
        const verses = JSON.parse(localStorage.getItem(storageKey) || '[]') as BibleVerse[];
        for (const v of verses) {
          if (v.text?.toLowerCase().includes(needle)) {
            const refKey = `${book}:${chapter}:${v.verse}`;
            if (!seen.has(refKey)) {
              seen.add(refKey);
              results.push({ book, chapter, verse: v.verse, text: v.text });
            }
          }
        }
      }
    }
  } catch {
    // ignore storage errors
  }

  return results.slice(0, limit);
}
