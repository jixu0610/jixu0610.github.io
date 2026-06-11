// ============================================================
// BOOK & CHAPTER DATA
// Single source of truth for all content and metadata
// ============================================================

export type Locale = 'zh' | 'en';

export interface AudioMeta {
  id: string;
  filename: string;
  mimeType: string;
  durationSeconds: number;
}

export interface Chapter {
  slug: string;
  order: number;
  publishedAt: string;
  updatedAt: string;
  draft: boolean;
  status: 'published' | 'current';
  audio?: AudioMeta;
  // Locale-specific fields
  zh: { title: string; summary: string };
  en: { title: string; summary: string };
  outlineState?: 'open' | 'collapsed' | 'hidden';
}

export interface BookMeta {
  id: string;
  zh: { title: string; subtitle: string; author: string; summary: string; seoDescription: string };
  en: { title: string; subtitle: string; author: string; summary: string; seoDescription: string };
  languages: Locale[];
}

// ============================================================
// BOOK METADATA
// ============================================================
export const BOOK: BookMeta = {
  id: 'renxuan-tianxuan-lun',
  zh: {
    title: '人选天选论',
    subtitle: 'ZhuanZ连载新书试读站',
    author: '姜蓝',
    summary: '围绕"人选"与"天选"的关系展开，讨论选择、观察、秩序与个体命运之间的张力。',
    seoDescription: '《人选天选论》在线阅读，同步与作者姜蓝实时更新，提供在线原生朗读。',
  },
  en: {
    title: 'Human Choice, Heavenly Choice',
    subtitle: 'Online reading site for ZhuanZ\'s new book',
    author: 'Jiang Lan',
    summary: 'An exploration of the tension between human choice and heavenly choice, covering selection, observation, order, and individual fate.',
    seoDescription: 'Read Human Choice, Heavenly Choice online, synchronized with the author\'s real-time updates, with native audio reading.',
  },
  languages: ['zh', 'en'],
};

// ============================================================
// CHAPTERS
// ============================================================
export const CHAPTERS: Chapter[] = [
  {
    slug: 'xu',
    order: 0,
    publishedAt: '2026-03-06',
    updatedAt: '2026-03-25',
    draft: false,
    status: 'published',
    audio: { id: 'xu', filename: '00_序_人选天选论.m4a', mimeType: 'audio/mp4', durationSeconds: 1001 },
    outlineState: 'collapsed',
    zh: { title: '人选天选论-序', summary: '从唯物与唯心两面切入，提出"人选、祸、天选"的结构观，讨论代价、痛苦与选择。' },
    en: { title: 'Preface', summary: 'From material law and inward meaning to human choice, cost, and result, the preface lays out the book\'s basic structure.' },
  },
  {
    slug: 'heliu-shijie',
    order: 1,
    publishedAt: '2026-03-08',
    updatedAt: '2026-03-25',
    draft: false,
    status: 'published',
    audio: { id: 'heliu-shijie', filename: '01_第一章_河流世界.m4a', mimeType: 'audio/mp4', durationSeconds: 1065 },
    outlineState: 'hidden',
    zh: { title: '第一章·河流世界', summary: '以"思想像河"为核心比喻，解释信息、经历、欲望与知识如何塑造一个人的内在世界。' },
    en: { title: 'Chapter 1: River World', summary: 'Using "thought as a river" as the core metaphor, this chapter explains how information, experience, desire, and knowledge shape a person\'s inner world.' },
  },
  {
    slug: 'ren-zhi-lu',
    order: 2,
    publishedAt: '2026-03-09',
    updatedAt: '2026-03-25',
    draft: false,
    status: 'published',
    audio: { id: 'ren-zhi-lu', filename: '02_第二章_走向觉醒的人之路.m4a', mimeType: 'audio/mp4', durationSeconds: 1426 },
    outlineState: 'hidden',
    zh: { title: '第二章·走向觉醒的"人之路"', summary: '从神农架石头的误认出发，提出通过"捞石头"记录道痕、识别贪梦与恐惧的自我观察方法。' },
    en: { title: 'Chapter 2: The Road of Man', summary: 'Starting from a misidentification of stones in Shenlongjia, this chapter proposes a self-observation method of "fishing for stones" to record traces and identify craving and fear.' },
  },
  {
    slug: 'yingbi-shijie',
    order: 3,
    publishedAt: '2026-03-14',
    updatedAt: '2026-03-25',
    draft: false,
    status: 'published',
    audio: { id: 'yingbi-shijie', filename: '03_第三章_硬币世界.m4a', mimeType: 'audio/mp4', durationSeconds: 1120 },
    outlineState: 'hidden',
    zh: { title: '第三章·硬币世界', summary: '以硬币两面比喻贪梦与恐惧，讨论迷茫、抑郁、拖延与思想之河堵塞的形成。' },
    en: { title: 'Chapter 3: Coin World', summary: 'Using the two faces of a coin to represent craving and fear, this chapter discusses how confusion, depression, procrastination, and blockage of the river of thought are formed.' },
  },
  {
    slug: 'pozhi-jian-shi-dingxin',
    order: 4,
    publishedAt: '2026-03-25',
    updatedAt: '2026-03-25',
    draft: false,
    status: 'published',
    audio: { id: 'pozhi-jian-shi-dingxin', filename: '04_第四章_破执_见势_定心.m4a', mimeType: 'audio/mp4', durationSeconds: 1054 },
    outlineState: 'collapsed',
    zh: { title: '第四章·破执 见势 定心', summary: '将迷茫重新放回"阶段"之中，提出天选六段与人选三剑，讨论如何少制造额外的问题。' },
    en: { title: 'Chapter 4: Break Obsession, See the Moment, Settle the Heart', summary: 'Placing confusion back within a "stage" framework, this chapter proposes the six stages of heavenly choice and three swords of human choice.' },
  },
  {
    slug: 'tianquan-shi-ruhe-bei-faxian',
    order: 5,
    publishedAt: '2026-03-31',
    updatedAt: '2026-03-31',
    draft: false,
    status: 'published',
    audio: { id: 'tianquan-shi-ruhe-bei-faxian', filename: '05_第五章_天权是如何被发现的.m4a', mimeType: 'audio/mp4', durationSeconds: 936 },
    outlineState: 'collapsed',
    zh: { title: '第五章·天权是如何被发现的', summary: '从人生加速、商业失衡与欲望结构的观察中，逐步看见"天权"其实是贪婪与恐惧之间那座尚未断掉的桥。' },
    en: { title: 'Chapter 5: How Heavenly Balance Was Discovered', summary: 'Through observations of life acceleration, commercial imbalance, and desire structure, gradually seeing that "heavenly balance" is the bridge between greed and fear.' },
  },
  {
    slug: 'tianquan-de-liehen',
    order: 6,
    publishedAt: '2026-05-12',
    updatedAt: '2026-05-12',
    draft: false,
    status: 'published',
    audio: { id: 'tianquan-de-liehen', filename: '06_第六章_天权的裂痕.m4a', mimeType: 'audio/mp4', durationSeconds: 1428 },
    outlineState: 'hidden',
    zh: { title: '第六章·天权的裂痕', summary: '从阿湘与自己的经历里，逐步看见天权之桥如何在恐惧与贪婪的单边停留中慢慢开裂，并理解"解释世界"何时会变成自我安慰的牢笼。' },
    en: { title: 'Chapter 6: The Crack in Heavenly Balance', summary: 'Through A-Xiang\'s and the author\'s own experiences, gradually seeing how the bridge of heavenly balance slowly cracks under one-sided dwelling in fear or greed.' },
  },
  {
    slug: 'zicheng-renjian',
    order: 7,
    publishedAt: '2026-06-03',
    updatedAt: '2026-06-03',
    draft: false,
    status: 'current',
    audio: undefined,
    outlineState: 'collapsed',
    zh: { title: '第七章·自成人间', summary: '从午睡时误把马蜂当作苍蝇的一瞬间出发，重新理解经验、心中世界、福祸执着与"自成人间收日月"的真正含义。' },
    en: { title: 'Chapter 7: A Human World Formed Within', summary: 'Starting from the moment of mistaking a hornet for a fly during a nap, re-examining experience, the inner world, attachment to fortune and misfortune, and the true meaning of "forming your own human world that gathers sun and moon."' },
  },
];

// ============================================================
// HELPERS
// ============================================================

export function getChapters(locale: Locale): Array<Chapter & { title: string; summary: string }> {
  return CHAPTERS.map(ch => ({
    ...ch,
    title: ch[locale].title,
    summary: ch[locale].summary,
  }));
}

export function getChapterBySlug(slug: string): Chapter | undefined {
  return CHAPTERS.find(ch => ch.slug === slug);
}

export function getAdjacentChapters(slug: string): { prev?: Chapter; next?: Chapter } {
  const index = CHAPTERS.findIndex(ch => ch.slug === slug);
  return {
    prev: index > 0 ? CHAPTERS[index - 1] : undefined,
    next: index < CHAPTERS.length - 1 ? CHAPTERS[index + 1] : undefined,
  };
}

export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

export const NAV_ITEMS = {
  zh: [
    { href: '/zh', label: '首页' },
    { href: '/zh/chapters', label: '章节' },
    { href: '/zh/downloads', label: '下载' },
    { href: '/zh/about', label: '关于' },
  ],
  en: [
    { href: '/en', label: 'Home' },
    { href: '/en/chapters', label: 'Chapters' },
    { href: '/en/downloads', label: 'Downloads' },
    { href: '/en/about', label: 'About' },
  ],
};
