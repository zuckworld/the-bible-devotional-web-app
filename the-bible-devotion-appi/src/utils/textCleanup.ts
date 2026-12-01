import type { Devotional } from '../types';

const mojibakePairs: Array<[string, string]> = [
  ['â€œ', '“'],
  ['â€ ', '”'],
  ['â€\u009d', '”'],
  ['â€˜', '‘'],
  ['â€™', '’'],
  ['â€\u0099', '’'],
  ['â€“', '–'],
  ['â€”', '—'],
  ['â€¦', '…'],
  ['â€¢', '•'],
  ['Â ', ' '],
  ['Â', ''],
  ['Ã©', 'é'],
  ['Ã¨', 'è'],
  ['Ã¡', 'á'],
  ['Ã­', 'í'],
  ['Ã³', 'ó'],
  ['Ãº', 'ú'],
  ['Ã±', 'ñ'],
  ['', ''],
];

const ocrWordFixes: Array<[string, string]> = [
  ['PREP ARING', 'PREPARING'],
  ['GREA TNESS', 'GREATNESS'],
  ['GREA T', 'GREAT'],
  ['F AITH', 'FAITH'],
  ['P ASSION', 'PASSION'],
  ['MA TCH', 'MATCH'],
  ['W AY', 'WAY'],
  ['GLOR Y', 'GLORY'],
  ['HONOR Y', 'HONORY'],
  ['HONOUR Y', 'HONOURY'],
  ['HEA VENL Y', 'HEAVENLY'],
  ['HEA VEN', 'HEAVEN'],
  ['ST OP', 'STOP'],
  ['CREA TED', 'CREATED'],
  ['RECREA TE', 'RECREATE'],
  ['CREA TION', 'CREATION'],
  ['MANDA TE', 'MANDATE'],
  ['DOMINA TING', 'DOMINATING'],
  ['HA VING', 'HAVING'],
  ['LA Y', 'LAY'],
  ['MASTER Y', 'MASTERY'],
  ['HOL Y', 'HOLY'],
  ['PRA YING', 'PRAYING'],
  ['PRA YER', 'PRAYER'],
  ['D AIL Y', 'DAILY'],
  ['DAIL Y', 'DAILY'],
  ['W ANTS', 'WANTS'],
  ['VENL Y', 'VENLY'],
  ['UNDERST ANDING', 'UNDERSTANDING'],
  ['UNDERST AND', 'UNDERSTAND'],
  ['UL TIMA TE', 'ULTIMATE'],
  ['BEW ARE', 'BEWARE'],
  ['IMAGINA TIONS', 'IMAGINATIONS'],
  ['REACH FOR TH', 'REACH FORTH'],
  ['COVET OUSNESS', 'COVETOUSNESS'],
  ['MARIT AL', 'MARITAL'],
  ['MA TTERS', 'MATTERS'],
  ['W ALKING', 'WALKING'],
  ['MANIFEST ATION', 'MANIFESTATION'],
];

export function cleanText(value: unknown, options: { stripBibleNotes?: boolean; compact?: boolean } = {}): string {
  if (value == null) return '';

  const { stripBibleNotes = false, compact = false } = options;
  let text = String(value);

  for (const [bad, good] of mojibakePairs) {
    text = text.split(bad).join(good);
  }

  for (const [bad, good] of ocrWordFixes) {
    text = text.replace(new RegExp(`\\b${bad}\\b`, 'g'), good);
  }

  text = text
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/g, "'")
    .replace(/\uFFFD/g, '')
    .replace(/\\n/g, ' ')
    .replace(/\s+\/\s+/g, ' / ')
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/([“‘])\s+/g, '$1')
    .replace(/\s+([”’])/g, '$1')
    .replace(/\s+-\s+/g, ' - ')
    .replace(/\s{2,}/g, ' ')
    .trim();

  if (stripBibleNotes) {
    text = text.replace(/\s*\{[^}]+\}/g, '').replace(/\s{2,}/g, ' ').trim();
  }

  if (compact) {
    text = text.replace(/^:\s*/, '');
  }

  return text;
}

function stripLeadingTitle(text: string, title: string): string {
  const cleaned = cleanText(text, { compact: true });
  if (!title || !cleaned) return cleaned;

  const lowerCleaned = cleaned.toLowerCase();
  const lowerTitle = title.toLowerCase();
  if (lowerCleaned.startsWith(lowerTitle)) {
    return cleaned.slice(title.length).replace(/^[\s:—–-]+/, '').trim();
  }
  return cleaned;
}

function normalizeVerseFormatting(verse: string): string {
  return verse
    .replace(/\)\)/g, ')')
    .replace(/(\d+)\s*;\s*(\d+)/g, '$1:$2')
    .replace(/(\d+:\s+)(\d+)/g, (_, p1, p2) => `${p1.trim()}${p2}`)
    .replace(/\.$/, '')
    .trim();
}

function extractOpeningVerse(
  bodyAfterTitle: string,
  existingVerse: string,
): { verse: string; body: string } {
  const trimmedBody = bodyAfterTitle.replace(/^PRAYER(?=[“"])/, '').trim();
  const cleanedExisting = cleanText(existingVerse);

  if (!trimmedBody) {
    return { verse: normalizeVerseFormatting(cleanedExisting), body: '' };
  }

  // Matches opening quoted scripture + translation tag + Bible reference (non-greedy so mismatched quotes stop at first reference)
  const reCurlyWithRef =
    /^(“[\s\S]{5,340}?[”"]\s*(?:[([][A-Za-z0-9\s.-]+[)\]]\)?)?\s*(?:[1-3]\s*)?[A-Za-z]{2,12}\.?\s*\d+(?:\s*[:;]\s*\d+(?:\s*[-–,]\s*\d+)*)?\.?)\s+([\s\S]*)$/;
  const reStraightWithRef =
    /^("[\s\S]{5,340}?[”"]\s*(?:[([][A-Za-z0-9\s.-]+[)\]]\)?)?\s*(?:[1-3]\s*)?[A-Za-z]{2,12}\.?\s*\d+(?:\s*[:;]\s*\d+(?:\s*[-–,]\s*\d+)*)?\.?)\s+([\s\S]*)$/;
  // Fallback when opening quote mark is missing before closing ” (VERSION) Book Ch:Vs
  const reUnopenedQuoteWithRef =
    /^([^”]{8,280}”\s*[([][A-Za-z0-9\s.-]+[)\]]\)?\s*(?:[1-3]\s*)?[A-Za-z]{2,12}\.?\s*\d+(?:\s*[:;]\s*\d+(?:\s*[-–,]\s*\d+)*)?\.?)\s+([\s\S]*)$/;
  // Fallback when verse has (VERSION) without trailing reference
  const reQuotedWithVersionOnly =
    /^(“[^”]+”\s*[([][A-Za-z0-9\s.-]+[)\]]\)?\.?)\s+([\s\S]*)$/;

  const match =
    trimmedBody.match(reCurlyWithRef) ||
    trimmedBody.match(reStraightWithRef) ||
    trimmedBody.match(reUnopenedQuoteWithRef) ||
    trimmedBody.match(reQuotedWithVersionOnly);

  if (match) {
    let extractedVerse = normalizeVerseFormatting(match[1]);
    if (!/^[“"]/.test(extractedVerse) && extractedVerse.includes('”')) {
      extractedVerse = `“${extractedVerse}`;
    }
    return {
      verse: extractedVerse,
      body: match[2].replace(/^[\s.,;—–-]+/, '').trim(),
    };
  }

  // Fallback: body starts directly with existingVerse followed by (VERSION) and/or reference
  if (cleanedExisting && trimmedBody.toLowerCase().startsWith(cleanedExisting.toLowerCase())) {
    const rest = trimmedBody.slice(cleanedExisting.length).trim();
    const refMatch = rest.match(
      /^((?:[([][A-Za-z0-9\s.-]+[)\]]\)?\s*)?(?:(?:[1-3]\s*)?[A-Za-z]{2,12}\.?\s*\d+(?:\s*[:;]\s*\d+(?:\s*[-–,]\s*\d+)*)?\.?)?)\s*([\s\S]*)$/,
    );
    if (refMatch && refMatch[1].trim()) {
      return {
        verse: normalizeVerseFormatting(`${cleanedExisting} ${refMatch[1].trim()}`),
        body: refMatch[2].replace(/^[\s.,;—–-]+/, '').trim(),
      };
    }
    return {
      verse: normalizeVerseFormatting(cleanedExisting),
      body: rest.replace(/^[\s.,;—–-]+/, '').trim(),
    };
  }

  return {
    verse: normalizeVerseFormatting(cleanedExisting),
    body: trimmedBody,
  };
}

export function cleanDevotional(item: Devotional): Devotional {
  const title = cleanText(item.title, { compact: true });
  const bodyWithoutTitle = stripLeadingTitle(item.body, title);
  const fullBodyWithoutTitle = stripLeadingTitle(item.fullBody || item.body, title);

  const primary = extractOpeningVerse(fullBodyWithoutTitle, item.verse);
  const secondary =
    bodyWithoutTitle === fullBodyWithoutTitle
      ? primary
      : extractOpeningVerse(bodyWithoutTitle, item.verse);

  return {
    ...item,
    title,
    verse: primary.verse,
    body: secondary.body,
    fullBody: primary.body,
    confession: item.confession ? cleanText(item.confession) : null,
    prayer: item.prayer ? cleanText(item.prayer) : null,
  };
}
