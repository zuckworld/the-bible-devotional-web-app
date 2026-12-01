import pursuitImg from '../../assets/pursuit.webp';
import successImg from '../../assets/success.webp';
import treasuryImg from '../../assets/treasury.webp';
import wordImg from '../../assets/word.webp';
import faithImg from '../../assets/faith.webp';
import bornAgainImg from '../../assets/born-again.webp';
import type { CrossReferenceItem, StudyTheme, TimelineEvent } from '../types';

export const AUTHOR_BOOKS = [
  { id: '1', title: 'Pursuit of Holiness', image: pursuitImg, bibleBook: '1 Peter', chapter: 1 },
  { id: '2', title: 'Walking in Success', image: successImg, bibleBook: 'Joshua', chapter: 1 },
  { id: '3', title: 'Treasury of Wisdom', image: treasuryImg, bibleBook: 'Proverbs', chapter: 3 },
  { id: '4', title: 'Living by the Word', image: wordImg, bibleBook: 'Psalms', chapter: 119 },
  { id: '5', title: 'The Power of Faith', image: faithImg, bibleBook: 'Hebrews', chapter: 11 },
  { id: '6', title: 'Born Again Daily', image: bornAgainImg, bibleBook: 'John', chapter: 3 },
];

export const STUDY_THEMES: StudyTheme[] = [
  {
    slug: 'faith-and-trust',
    name: 'Faith and Trust',
    description: 'Themes of reliance, confidence, and obedience to God.',
    verses: ['Hebrews 11:1', 'Proverbs 3:5-6', '2 Corinthians 5:7'],
  },
  {
    slug: 'grace-and-redemption',
    name: 'Grace and Redemption',
    description: "God's mercy, forgiveness, and restoration for sinners.",
    verses: ['Ephesians 2:8-9', 'Romans 8:1', 'Titus 2:11'],
  },
  {
    slug: 'prayer-and-worship',
    name: 'Prayer and Worship',
    description: 'Words of praise, petition, and worshipful dependence on God.',
    verses: ['Philippians 4:6-7', 'Psalm 23:1', '1 Thessalonians 5:17'],
  },
  {
    slug: 'hope-and-courage',
    name: 'Hope and Courage',
    description: 'Steadfast faith in the midst of hardship and uncertainty.',
    verses: ['Isaiah 40:31', 'Romans 15:13', 'Joshua 1:9'],
  },
  {
    slug: 'love-and-community',
    name: 'Love and Community',
    description: "God's love and the call to love one another in the body of Christ.",
    verses: ['1 Corinthians 13:4-7', 'John 13:34-35', 'Romans 5:8'],
  },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    title: 'Creation',
    period: 'c. 4004 BC',
    category: 'Genesis',
    description: 'God creates the heavens, the earth, and all living things in six days.',
    reference: 'Genesis 1:1',
  },
  {
    title: 'The Flood',
    period: 'c. 2348 BC',
    category: 'Genesis',
    description: 'The world is judged by water, but Noah and his family are spared by grace.',
    reference: 'Genesis 6:9',
  },
  {
    title: "Abraham's Call",
    period: 'c. 2091 BC',
    category: 'Patriarchs',
    description: 'God calls Abram to leave his homeland and trust His promises.',
    reference: 'Genesis 12:1',
  },
  {
    title: 'Joseph in Egypt',
    period: 'c. 1900 BC',
    category: 'Patriarchs',
    description: "Joseph's journey through betrayal, prison, and divine favor prepares the story of Israel.",
    reference: 'Genesis 37:5',
  },
  {
    title: 'Exodus from Egypt',
    period: 'c. 1446 BC',
    category: 'Exodus',
    description: 'God rescues His people from slavery through Moses and the Passover.',
    reference: 'Exodus 14:13',
  },
  {
    title: 'Wilderness Journey',
    period: 'c. 1446-1406 BC',
    category: 'Wilderness',
    description: 'Israel learns obedience, dependence, and trust through testing and provision.',
    reference: 'Deuteronomy 8:2',
  },
  {
    title: "David's Kingdom",
    period: 'c. 1010-970 BC',
    category: 'Kings',
    description: 'David rules in Jerusalem, establishing a kingdom that points toward Christ.',
    reference: '2 Samuel 7:16',
  },
  {
    title: 'Babylonian Exile',
    period: 'c. 586 BC',
    category: 'Prophets',
    description: 'Judah is carried into exile, and the people learn the cost of disobedience.',
    reference: 'Jeremiah 29:11',
  },
  {
    title: 'Life of Jesus',
    period: 'c. 4 BC-AD 30',
    category: 'Gospels',
    description: 'Jesus teaches, heals, suffers, dies, and rises to redeem humanity.',
    reference: 'John 3:16',
  },
  {
    title: 'Pentecost',
    period: 'AD 30',
    category: 'Church',
    description: 'The Holy Spirit descends, and the church begins to proclaim the Gospel.',
    reference: 'Acts 2:1',
  },
  {
    title: "Paul's Missionary Journeys",
    period: 'AD 46-57',
    category: 'Church',
    description: 'Paul travels across the Roman world establishing churches and teaching doctrine.',
    reference: 'Acts 13:2',
  },
  {
    title: 'New Creation',
    period: 'Future hope',
    category: 'Eschatology',
    description: 'God will renew all things and establish His kingdom in fullness.',
    reference: 'Revelation 21:1',
  },
];

export const CROSS_REFERENCES: CrossReferenceItem[] = [
  {
    topic: 'Faith',
    category: 'Trust',
    summary: 'Faith is anchored in the character of God and His promises.',
    references: ['Hebrews 11:1', 'Romans 4:20', '2 Corinthians 5:7'],
  },
  {
    topic: 'Grace',
    category: 'Mercy',
    summary: "Grace is God's unearned favor that transforms and sustains us.",
    references: ['Ephesians 2:8', 'Titus 2:11', 'John 1:16'],
  },
  {
    topic: 'Prayer',
    category: 'Worship',
    summary: 'Prayer strengthens communion with God and invites His guidance.',
    references: ['Philippians 4:6', '1 Thessalonians 5:17', 'Matthew 6:9'],
  },
  {
    topic: 'Love',
    category: 'Community',
    summary: "Love is the clearest visible sign of God's work in His people.",
    references: ['1 Corinthians 13:4', 'John 13:34', 'Romans 5:8'],
  },
  {
    topic: 'Hope',
    category: 'Courage',
    summary: "Hope is a confident expectation rooted in God's faithfulness.",
    references: ['Romans 15:13', 'Psalms 42:11', 'Lamentations 3:22'],
  },
];

export interface LocalDictionaryEntry {
  word: string;
  partOfSpeech: string;
  strongs?: string;
  definition: string;
  summary: string;
}

export const LOCAL_BIBLE_DICTIONARY: Record<string, LocalDictionaryEntry> = {
  faith: {
    word: 'Faith',
    partOfSpeech: "Easton's Dictionary · Pistis (G4102)",
    strongs: 'G4102 (πίστις)',
    definition:
      'Faith is in general the persuasion of the mind that a certain statement is true. Saving faith is a moral act, wrought by the Holy Spirit, whereby the sinner rests wholly on Christ for salvation and eternal life.',
    summary: 'Confidence in God’s character, promises, and redemptive work in Christ.',
  },
  grace: {
    word: 'Grace',
    partOfSpeech: "Easton's Dictionary · Charis (G5485)",
    strongs: 'G5485 (χάρις)',
    definition:
      'Favor; kindness; unearned mercy bestowed by God upon the undeserving. In the New Testament, grace denotes the free, sovereign gift of salvation and daily spiritual empowerment through Jesus Christ.',
    summary: 'Unmerited divine favor and sustaining strength for believers.',
  },
  love: {
    word: 'Love',
    partOfSpeech: "Easton's Dictionary · Agape (G26)",
    strongs: 'G26 (ἀγάπη)',
    definition:
      'Self-giving, steadfast goodwill and devotion rooted in God’s own nature. Scripture teaches that God is love, and His love is supremely manifested in sending His Son to redeem humanity.',
    summary: 'The supreme Christian virtue uniting devotion to God and neighbor.',
  },
  holiness: {
    word: 'Holiness',
    partOfSpeech: "Easton's Dictionary · Hagiasmos (G38)",
    strongs: 'G38 (ἁγιασμός)',
    definition:
      'Sacredness, purity, and consecration unto God. To be holy is to be separated from sin and set apart for God’s service, reflecting His moral perfection in daily conduct.',
    summary: 'Moral purity and wholehearted devotion to God.',
  },
  prayer: {
    word: 'Prayer',
    partOfSpeech: "Easton's Dictionary · Proseuche (G4335)",
    strongs: 'G4335 (προσευχή)',
    definition:
      'Converse with God; the offering up of our desires unto God for things agreeable to His will, in the name of Christ, with confession of our sins and thankful acknowledgment of His mercies.',
    summary: 'Intimate communion, petition, thanksgiving, and worship before God.',
  },
  hope: {
    word: 'Hope',
    partOfSpeech: "Easton's Dictionary · Elpis (G1680)",
    strongs: 'G1680 (ἐλπίς)',
    definition:
      'Joyful and confident expectation of eternal salvation and future blessing anchored in God’s unbreakable promises and Christ’s resurrection.',
    summary: 'Steadfast confidence in God’s promised future.',
  },
  mercy: {
    word: 'Mercy',
    partOfSpeech: "Easton's Dictionary · Eleos (G1656)",
    strongs: 'G1656 (ἔλεος)',
    definition:
      'Compassion toward the afflicted or helpless, and God’s withholding of deserved judgment while offering forgiveness and tender care.',
    summary: 'Active compassion and forgiving kindness.',
  },
  peace: {
    word: 'Peace',
    partOfSpeech: "Easton's Dictionary · Shalom / Eirene (G1515)",
    strongs: 'G1515 (εἰρήνη)',
    definition:
      'Wholeness, harmony, and quiet assurance of soul reconciled to God through Jesus Christ, guarding the heart and mind beyond human understanding.',
    summary: 'Reconciliation with God and inner calm amid life’s storms.',
  },
  salvation: {
    word: 'Salvation',
    partOfSpeech: "Easton's Dictionary · Soteria (G4991)",
    strongs: 'G4991 (σωτηρία)',
    definition:
      'Deliverance from the guilt, power, and penalty of sin into eternal life and fellowship with God through faith in Jesus Christ.',
    summary: 'God’s rescue and restoration of sinners through Christ.',
  },
  wisdom: {
    word: 'Wisdom',
    partOfSpeech: "Easton's Dictionary · Chokmah / Sophia (G4678)",
    strongs: 'G4678 (σοφία)',
    definition:
      'Right application of knowledge in reverence toward God. In Proverbs, the fear of the Lord is the beginning of wisdom.',
    summary: 'Godly discernment for living faithfully.',
  },
};

export const FAQ_ITEMS = [
  {
    q: 'Are the daily devotionals and Bible available offline?',
    a: 'All 365 daily devotionals and the complete classic hymn library are bundled right inside the app. Recently opened Bible chapters and your notes, bookmarks, and prayer journal are cached locally in your browser.',
  },
  {
    q: 'How does the Audio listening feature work?',
    a: 'The Bible Devotional uses your browser’s built-in Speech Synthesis engine to read devotionals, hymns, and Bible chapters aloud with adjustable playback speed (0.75x to 2x) and persistent mini-player controls.',
  },
  {
    q: 'How do I save a verse note or highlight?',
    a: 'Open any Bible chapter, click a verse to bookmark, highlight, or attach a personal reflection note, or tap any word inside a verse to open the Word Study dictionary.',
  },
  {
    q: 'Is The Bible Devotional free to use?',
    a: 'Yes! Daily devotionals, Bible reading, classic hymns, study tools, prayer journaling, and text-to-speech listening are completely free.',
  },
];
