import { Locale } from '@/lib/data';
import { notFound } from 'next/navigation';

const locales: Locale[] = ['zh', 'en'];

export async function generateStaticParams() {
  return locales.map(locale => ({ locale }));
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const loc = locale as Locale;

  return (
    <main style={{ padding: '1.5rem 1rem 4rem', minHeight: '80vh' }}>
      <div className="page-wrap">
        <article className="surface-panel rounded-[1.4rem] animate-fade-in" style={{ padding: '2rem 2.25rem' }}>
          <h1 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 600, color: 'var(--foreground)' }}>
            {loc === 'zh' ? '隐私声明' : 'Privacy Policy'}
          </h1>
          <div style={{ marginTop: '1.5rem', fontSize: '0.975rem', lineHeight: 1.85, color: 'var(--foreground-muted)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {loc === 'zh' ? (
              <>
                <p>本站不收集任何个人身份信息。</p>
                <p>本站使用 localStorage 在你的设备上保存主题偏好（浅色/深色）和阅读进度，该数据不会被上传到任何服务器。</p>
                <p>本站不使用任何第三方跟踪 Cookie 或广告脚本。</p>
              </>
            ) : (
              <>
                <p>This site does not collect any personally identifiable information.</p>
                <p>This site uses localStorage to save your theme preference (light/dark) and reading progress on your device. This data is never uploaded to any server.</p>
                <p>This site does not use any third-party tracking cookies or advertising scripts.</p>
              </>
            )}
          </div>
        </article>
      </div>
    </main>
  );
}
