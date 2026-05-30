import type { Metadata } from 'next';
import { Download, FileText, BookOpen, File } from 'lucide-react';
import { Locale, BOOK } from '@/lib/data';
import { notFound } from 'next/navigation';

const locales: Locale[] = ['zh', 'en'];

interface DownloadsPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateStaticParams() {
  return locales.map(locale => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const titles = { zh: '下载 | 人选天选论', en: 'Downloads | Human Choice, Heavenly Choice' };
  return { title: titles[locale as Locale] };
}

const DOWNLOAD_FORMATS = [
  {
    format: 'epub',
    icon: BookOpen,
    fileZh: '人选天选论.epub',
    labelZh: 'EPUB 电子书',
    descZh: '适用于 Apple Books、Kindle、Kobo 等电子书阅读器',
    labelEn: 'EPUB E-book',
    descEn: 'For Apple Books, Kindle, Kobo and other e-readers',
    color: 'var(--accent-strong)',
  },
  {
    format: 'pdf',
    icon: File,
    fileZh: '人选天选论.pdf',
    labelZh: 'PDF 文档',
    descZh: '排版精美，适合打印或在电脑上阅读',
    labelEn: 'PDF Document',
    descEn: 'Beautifully formatted, suitable for printing or reading on computer',
    color: '#e05c4b',
  },
  {
    format: 'txt',
    icon: FileText,
    fileZh: '人选天选论.txt',
    labelZh: '纯文本 TXT',
    descZh: '最小格式，适合任何文本编辑器或阅读工具',
    labelEn: 'Plain Text TXT',
    descEn: 'Minimal format, works with any text editor or reading tool',
    color: 'var(--foreground-muted)',
  },
];

export default async function DownloadsPage({ params }: DownloadsPageProps) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const loc = locale as Locale;
  const book = BOOK[loc];

  const labels = {
    title: loc === 'zh' ? '电子书下载' : 'E-book Downloads',
    subtitle: loc === 'zh'
      ? '下载《人选天选论》的各种格式，在你喜爱的设备上离线阅读。'
      : 'Download Human Choice, Heavenly Choice in various formats for offline reading on your favorite device.',
    download: loc === 'zh' ? '下载' : 'Download',
    note: loc === 'zh'
      ? '* 电子书内容与在线版保持同步。如文件暂未提供，请稍后再试。'
      : '* E-book contents are kept in sync with the online version. If a file is temporarily unavailable, please try again later.',
  };

  return (
    <main style={{ padding: '1.5rem 1rem 4rem', minHeight: '80vh' }}>
      <div className="page-wrap">
        {/* Hero */}
        <section
          className="surface-panel rounded-[1.4rem] animate-fade-in"
          style={{ padding: '1.75rem 2rem', marginBottom: '1.5rem' }}
        >
          <span className="badge">{book.title}</span>
          <h1 style={{ margin: '1rem 0 0', fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 600, color: 'var(--foreground)' }}>
            {labels.title}
          </h1>
          <p style={{ margin: '0.75rem 0 0', maxWidth: '40rem', fontSize: '1rem', lineHeight: 1.8, color: 'var(--foreground-muted)' }}>
            {labels.subtitle}
          </p>
        </section>

        {/* Download cards */}
        <div style={{ display: 'grid', gap: '1rem' }}>
          {DOWNLOAD_FORMATS.map(fmt => {
            const Icon = fmt.icon;
            const label = loc === 'zh' ? fmt.labelZh : fmt.labelEn;
            const desc = loc === 'zh' ? fmt.descZh : fmt.descEn;
            const href = `/media/downloads/${fmt.fileZh}`;
            return (
              <div
                key={fmt.format}
                className="chapter-card animate-fade-in flex flex-wrap items-center gap-4 sm:gap-6"
                style={{ flexDirection: 'row' }}
              >
                <div
                  style={{
                    width: '3rem', height: '3rem', borderRadius: '0.75rem',
                    backgroundColor: 'var(--surface-raised)', border: '1px solid var(--line)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon size={20} style={{ color: fmt.color }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: 0, fontWeight: 600, fontSize: '1rem', color: 'var(--foreground)' }}>{label}</p>
                  <p style={{ margin: '0.25rem 0 0', fontSize: '0.875rem', color: 'var(--foreground-muted)' }}>{desc}</p>
                </div>
                <a
                  href={href}
                  download
                  className="btn"
                  style={{ flexShrink: 0 }}
                >
                  <Download size={14} />
                  {labels.download}
                </a>
              </div>
            );
          })}
        </div>

        <p style={{ margin: '2rem 0 0', fontSize: '0.8125rem', color: 'var(--foreground-muted)', lineHeight: 1.6 }}>
          {labels.note}
        </p>
      </div>
    </main>
  );
}
