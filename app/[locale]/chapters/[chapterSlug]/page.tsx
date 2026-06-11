import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Headphones } from 'lucide-react';
import { Locale, CHAPTERS, BOOK, getChapterBySlug, getAdjacentChapters, getChapters } from '@/lib/data';
import { getChapterContent } from '@/lib/content';
import AudioPlayer from '@/components/AudioPlayer';
import Reader from '@/components/Reader';
import { notFound } from 'next/navigation';

const locales: Locale[] = ['zh', 'en'];

interface ChapterPageProps {
  params: Promise<{ locale: string; chapterSlug: string }>;
}

export async function generateStaticParams() {
  const params: { locale: string; chapterSlug: string }[] = [];
  for (const locale of locales) {
    for (const chapter of CHAPTERS) {
      params.push({ locale, chapterSlug: chapter.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; chapterSlug: string }> }): Promise<Metadata> {
  const { locale, chapterSlug } = await params;
  const loc = locale as Locale;
  const chapter = getChapterBySlug(chapterSlug);
  if (!chapter) return {};
  const book = BOOK[loc];
  const title = `${chapter[loc].title} | ${book.title}`;
  const desc = chapter[loc].summary;
  return {
    title,
    description: desc,
    openGraph: { title, description: desc, type: 'article' },
  };
}

export default async function ChapterPage({ params }: ChapterPageProps) {
  const { locale, chapterSlug } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const loc = locale as Locale;

  const chapter = getChapterBySlug(chapterSlug);
  if (!chapter) notFound();

  const { prev, next } = getAdjacentChapters(chapterSlug);
  const content = getChapterContent(loc, chapterSlug);

  const chapterTitle = chapter[loc].title;
  const chapterSummary = chapter[loc].summary;
  const prevTitle = prev ? prev[loc].title : undefined;
  const nextTitle = next ? next[loc].title : undefined;

  const labels = {
    backToCatalog: loc === 'zh' ? '返回目录' : 'Back to catalog',
    prevChapter: loc === 'zh' ? '上一章' : 'Previous',
    nextChapter: loc === 'zh' ? '下一章' : 'Next',
  };

  return (
    <main style={{ padding: '1.5rem 0 3rem', minHeight: '80vh' }}>
      <section className="page-wrap">
        <article className="reader-shell animate-fade-in">
          {/* Topbar */}
          <div className="reader-topbar">
            {/* Back link */}
            <Link
              href={`/${loc}/chapters`}
              className="btn btn-ghost"
              style={{ marginLeft: '-0.5rem', fontSize: '0.8125rem' }}
            >
              <ArrowLeft size={14} />
              {labels.backToCatalog}
            </Link>

            {/* Chapter title and summary */}
            <h1
              style={{
                margin: '0.75rem 0 0',
                fontSize: 'clamp(1.75rem, 4vw, 2.25rem)',
                fontWeight: 600,
                lineHeight: 1.2,
                color: 'var(--foreground)',
              }}
            >
              {chapterTitle}
            </h1>
            <p style={{ margin: '0.5rem 0 0', maxWidth: '48rem', fontSize: '0.975rem', lineHeight: 1.7, color: 'var(--foreground-muted)' }}>
              {chapterSummary}
            </p>

            {/* Audio Player */}
            {chapter.audio && (
              <AudioPlayer
                audio={chapter.audio}
                chapterTitle={chapterTitle}
                locale={loc}
              />
            )}
          </div>

          {/* Body */}
          <div className="reader-body">
            <Reader content={content} locale={loc} outlineState={chapter.outlineState} />
          </div>

          {/* Navigation footer */}
          <div
            style={{
              borderTop: '1px solid var(--line)',
              padding: '1rem 1.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.75rem',
            }}
          >
            <div>
              {prev && (
                <Link href={`/${loc}/chapters/${prev.slug}`} className="btn" style={{ fontSize: '0.8125rem' }}>
                  <ArrowLeft size={14} />
                  {labels.prevChapter}
                </Link>
              )}
            </div>
            <div>
              {next && (
                <Link href={`/${loc}/chapters/${next.slug}`} className="btn" style={{ fontSize: '0.8125rem' }}>
                  {labels.nextChapter}
                  <ArrowRight size={14} />
                </Link>
              )}
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}
