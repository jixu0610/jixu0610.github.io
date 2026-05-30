import { Locale } from '@/lib/data';
import { notFound } from 'next/navigation';

const locales: Locale[] = ['zh', 'en'];

export async function generateStaticParams() {
  return locales.map(locale => ({ locale }));
}

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const loc = locale as Locale;

  return (
    <main style={{ padding: '1.5rem 1rem 4rem', minHeight: '80vh' }}>
      <div className="page-wrap">
        <article className="surface-panel rounded-[1.4rem] animate-fade-in" style={{ padding: '2rem 2.25rem' }}>
          <h1 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 600, color: 'var(--foreground)' }}>
            {loc === 'zh' ? '用户协议' : 'Terms of Use'}
          </h1>
          <div style={{ marginTop: '1.5rem', fontSize: '0.975rem', lineHeight: 1.85, color: 'var(--foreground-muted)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {loc === 'zh' ? (
              <>
                <p>本站内容（包括文字与音频）版权归原作者姜蓝所有。</p>
                <p>本站为非商业性质的在线阅读平台，仅供个人学习与阅读使用。禁止将本站内容用于任何商业目的。</p>
                <h2 style={{ marginTop: '1rem', marginBottom: '0.25rem', fontSize: '1.2rem', fontWeight: 600, color: 'var(--foreground)' }}>内容来源与说明</h2>
                <p>正文内容，系基于作者路飞 / 姜蓝在抖音公开发表内容整理、校对后呈现。</p>
                <p>有声读物，系基于作者路飞 / 姜蓝在抖音公开发表的视频版转换而来。</p>
              </>
            ) : (
              <>
                <p>All content on this site (including text and audio) is owned by the original author Jiang Lan.</p>
                <p>This site is a non-commercial online reading platform for personal learning and reading only. Use of content for any commercial purpose is prohibited.</p>
                <h2 style={{ marginTop: '1rem', marginBottom: '0.25rem', fontSize: '1.2rem', fontWeight: 600, color: 'var(--foreground)' }}>Content Source and Clarification</h2>
                <p>The text content is compiled and proofread based on the content publicly published by the author Lu Fei / Jiang Lan on Douyin.</p>
                <p>The audiobooks are converted from the video versions publicly published by the author Lu Fei / Jiang Lan on Douyin.</p>
              </>
            )}
          </div>
        </article>
      </div>
    </main>
  );
}
