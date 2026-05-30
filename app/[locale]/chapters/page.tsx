import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpenText } from 'lucide-react';
import { Locale, BOOK, getChapters } from '@/lib/data';
import { notFound } from 'next/navigation';

const locales: Locale[] = ['zh', 'en'];

interface ChaptersPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateStaticParams() {
  return locales.map(locale => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  const titles = { zh: '连载目录 | 人选天选论', en: 'Chapters | Human Choice, Heavenly Choice' };
  const descs = {
    zh: '按章节进入《人选天选论》正文，依次阅读已发布内容。',
    en: 'Browse all chapters of Human Choice, Heavenly Choice.',
  };
  return { title: titles[loc], description: descs[loc] };
}

export default async function ChaptersPage({ params }: ChaptersPageProps) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const loc = locale as Locale;

  const book = BOOK[loc];
  const chapters = getChapters(loc);

  const labels = {
    catalogTitle: loc === 'zh' ? '连载目录' : 'Chapters',
    catalogSummary: loc === 'zh'
      ? '按章节进入《人选天选论》正文，依次阅读已发布内容，并从每一章的核心问题切入整本书的结构。'
      : 'Browse all chapters of Human Choice, Heavenly Choice, and read published content one chapter at a time.',
    readable: loc === 'zh' ? '可读' : 'Available',
    current: loc === 'zh' ? '当前更新' : 'Latest',
    startReading: loc === 'zh' ? '开始阅读' : 'Start Reading',
    chapters: loc === 'zh' ? '章' : 'chapters',
  };

  return (
    <main style={{ padding: '1.5rem 1rem 4rem', minHeight: '80vh' }}>
      <div className="page-wrap">
        {/* Hero panel */}
        <section
          className="surface-panel rounded-[1.45rem] animate-fade-in"
          style={{ padding: '1.75rem 2rem' }}
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="badge">{book.title}</span>
            <div
              className="flex items-center gap-3 rounded-[1rem] px-4 py-2"
              style={{ border: '1px solid var(--line)', backgroundColor: 'var(--surface-soft)', fontSize: '0.875rem', color: 'var(--foreground-muted)' }}
            >
              <BookOpenText size={16} style={{ color: 'var(--accent-strong)' }} />
              <span>{chapters.length} {labels.chapters}</span>
            </div>
          </div>
          <h1
            style={{
              margin: '1rem 0 0',
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              fontWeight: 600,
              color: 'var(--foreground)',
              lineHeight: 1.15,
            }}
          >
            {labels.catalogTitle}
          </h1>
          <p style={{ margin: '1rem 0 0', maxWidth: '48rem', fontSize: '1rem', lineHeight: 1.8, color: 'var(--foreground-muted)' }}>
            {labels.catalogSummary}
          </p>
        </section>

        {/* Chapter cards */}
        <section style={{ marginTop: '1.5rem', display: 'grid', gap: '0.875rem' }}>
          {chapters.map((chapter, i) => {
            const isCurrent = chapter.status === 'current';
            return (
              <article key={chapter.slug} className="chapter-card animate-fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
                <div className="flex flex-wrap items-center gap-3">
                  <span className={`badge ${isCurrent ? '' : ''}`} style={isCurrent ? { color: 'var(--accent-strong)', borderColor: 'var(--accent-soft)', backgroundColor: 'var(--accent-soft)' } : {}}>
                    {isCurrent ? labels.current : labels.readable}
                  </span>
                  <span style={{ fontSize: '0.875rem', color: 'var(--foreground-muted)' }}>{chapter.publishedAt}</span>
                </div>
                <h2 style={{ margin: '1rem 0 0', fontSize: '1.5rem', fontWeight: 600, color: 'var(--foreground)' }}>
                  {chapter.title}
                </h2>
                <div
                  className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between"
                  style={{ marginTop: '0.75rem' }}
                >
                  <p style={{ margin: 0, maxWidth: '48rem', fontSize: '0.875rem', lineHeight: 1.8, color: 'var(--foreground-muted)' }}>
                    {chapter.summary}
                  </p>
                  <Link
                    href={`/${loc}/chapters/${chapter.slug}`}
                    className="btn"
                    style={{ alignSelf: 'flex-start', flexShrink: 0 }}
                  >
                    {labels.startReading}
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </main>
  );
}
