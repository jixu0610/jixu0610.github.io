import type { Metadata } from 'next';
import Link from 'next/link';
import { BookOpenText } from 'lucide-react';
import { Locale, BOOK, CHAPTERS, getChapters } from '@/lib/data';
import { notFound } from 'next/navigation';

const locales: Locale[] = ['zh', 'en'];

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateStaticParams() {
  return locales.map(locale => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const book = BOOK[locale as Locale];
  return {
    title: book.title,
    description: book.seoDescription,
    openGraph: { title: book.title, description: book.seoDescription, url: `https://example.com/${locale}` },
  };
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const loc = locale as Locale;

  const book = BOOK[loc];
  const chapters = getChapters(loc);
  const currentChapter = chapters.find(c => c.status === 'current') || chapters[chapters.length - 1];

  const labels = {
    latestRead: loc === 'zh' ? '最新试读' : 'LATEST',
    progress: loc === 'zh' ? '连载进度' : 'Serialization Progress',
    updatedChapters: loc === 'zh' ? `已更新 ${chapters.length} 章` : `${chapters.length} chapters`,
    currentTo: loc === 'zh' ? `当前到${currentChapter.title}` : `Current: ${currentChapter.title}`,
    enterCatalog: loc === 'zh' ? '进入连载目录' : 'View All Chapters',
    published: loc === 'zh' ? '已发布' : 'Published',
    currentUpdate: loc === 'zh' ? '当前更新' : 'Latest',
    node: loc === 'zh' ? '节点' : 'Node',
    enterChapter: loc === 'zh' ? '进入' : 'Read',
  };

  return (
    <main style={{ padding: '1.5rem 1rem 4rem', minHeight: '80vh' }}>
      <h1 className="sr-only">{book.title}</h1>

      <div className="page-wrap">
        {/* Timeline Panel */}
        <section
          className="surface-panel rounded-[1.4rem] animate-fade-in"
          style={{ padding: '1.5rem 1.75rem' }}
        >
          {/* Header */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div style={{ maxWidth: '42rem' }}>
              <p style={{
                fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.18em',
                textTransform: 'uppercase', color: 'var(--foreground-muted)', margin: 0,
              }}>
                {labels.latestRead}
              </p>
              <h2 style={{ margin: '0.5rem 0 0', fontSize: '1.5rem', fontWeight: 600, color: 'var(--foreground)' }}>
                {labels.progress}
              </h2>
              <p style={{ margin: '0.75rem 0 0', fontSize: '0.875rem', lineHeight: 1.8, color: 'var(--foreground-muted)' }}>
                {labels.updatedChapters}
                <span style={{ margin: '0 0.5rem', color: 'var(--line-strong)' }}>/</span>
                <span style={{ fontWeight: 600, color: 'var(--accent-ink)' }}>{labels.currentTo}</span>
              </p>
            </div>
            <Link href={`/${loc}/chapters`} className="btn btn-ghost" style={{ fontSize: '0.8125rem' }}>
              {labels.enterCatalog}
            </Link>
          </div>

          {/* Timeline List */}
          <div className="timeline-shell" style={{ marginTop: '1.5rem' }}>
            <div className="timeline-rail" aria-hidden="true" />
            <div className="timeline-list">
              {chapters.map((chapter, i) => {
                const isCurrent = chapter.status === 'current';
                return (
                  <Link
                    key={chapter.slug}
                    href={`/${loc}/chapters/${chapter.slug}`}
                    className={`timeline-entry ${isCurrent ? 'timeline-entry-current' : ''}`}
                    aria-label={`${labels.enterChapter}${chapter.title}`}
                  >
                    <div className="timeline-pin-wrap" aria-hidden="true">
                      <span className="timeline-pin" />
                    </div>
                    <article className="timeline-card">
                      <div className="flex items-center justify-between gap-3 flex-wrap">
                        <div className="timeline-meta">
                          <span className="timeline-order">{labels.node} {String(i + 1).padStart(2, '0')}</span>
                          <span className="timeline-date">{chapter.publishedAt}</span>
                        </div>
                        <span className="timeline-state">
                          {isCurrent ? labels.currentUpdate : labels.published}
                        </span>
                      </div>
                      <h3 className="timeline-title">{chapter.title}</h3>
                      <p className="timeline-summary">{chapter.summary}</p>
                    </article>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
