import fs from 'fs';
import path from 'path';

// ============================================================
// CONTENT LOADING — reads pre-scraped Markdown files
// ============================================================

const CONTENT_DIR = path.join(process.cwd(), 'content');

/**
 * Load the Markdown body of a chapter.
 * Files are stored as: content/zh/<slug>.md  or  content/en/<slug>.md
 */
export function getChapterContent(locale: string, slug: string): string {
  const slugToFilename: Record<string, string> = {
    xu: '00_序_人选天选论',
    'heliu-shijie': '01_第一章_河流世界',
    'ren-zhi-lu': '02_第二章_走向觉醒的人之路',
    'yingbi-shijie': '03_第三章_硬币世界',
    'pozhi-jian-shi-dingxin': '04_第四章_破执_见势_定心',
    'tianquan-shi-ruhe-bei-faxian': '05_第五章_天权是如何被发现的',
    'tianquan-de-liehen': '06_第六章_天权的裂痕',
    'zicheng-renjian': '07_第七章_自成人间',
  };

  const enSlugToFilename: Record<string, string> = {
    xu: '00_Preface_Human_Choice_Heavenly_Choice',
    'heliu-shijie': '01_Chapter_1_River_World',
    'ren-zhi-lu': '02_Chapter_2_The_Road_of_Man',
    'yingbi-shijie': '03_Chapter_3_Coin_World',
    'pozhi-jian-shi-dingxin': '04_Chapter_4_Breaking_Obsession',
    'tianquan-shi-ruhe-bei-faxian': '05_Chapter_5_How_Tianquan_Was_Found',
    'tianquan-de-liehen': '06_Chapter_6_The_Crack_of_Tianquan',
    'zicheng-renjian': '07_Chapter_7_Self_Made_World',
  };

  const filenameMap = locale === 'zh' ? slugToFilename : enSlugToFilename;
  const filename = filenameMap[slug];
  if (!filename) return '# Content Not Found\n\nChapter content is not available.';

  const filePath = path.join(CONTENT_DIR, locale, `${filename}.md`);
  try {
    return fs.readFileSync(filePath, 'utf8');
  } catch {
    return '# Content Not Found\n\nChapter content is not available.';
  }
}
