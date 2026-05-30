import type { Metadata } from 'next';
import { Locale, BOOK } from '@/lib/data';
import { notFound } from 'next/navigation';

const locales: Locale[] = ['zh', 'en'];

interface AboutPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateStaticParams() {
  return locales.map(locale => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const titles = { zh: '关于 | 人选天选论', en: 'About | Human Choice, Heavenly Choice' };
  return { title: titles[locale as Locale] };
}

const ABOUT_ZH = {
  title: '关于《人选天选论》',
  sections: [
    {
      heading: '这是一本什么书？',
      body: `《人选天选论》是姜蓝正在连载创作的一本思想类书籍，围绕"人选"与"天选"的关系展开，讨论选择、观察、秩序与个体命运之间的张力。

全书以"人选祸，天选福"为出发点，拆解了这句话长期以来被误解的核心。作者提出，"祸"不是灾难，而是代价；"天选"不是命运预设，而是你做出选择之后，所有不在你掌控中的变量共同作用产生的结果。`,
    },
    {
      heading: '关于作者',
      body: `姜蓝，网名路飞，中国博主，以造船相关内容起家，后因在抖音直播中分享"人选祸天选福"的思想体系受到广泛关注。

他的写作方式直白，善用比喻，习惯从生活细节出发推演出更大的世界观框架。`,
    },
    {
      heading: '关于本站',
      body: `本站是《人选天选论》的在线阅读站，同步与作者实时更新，提供在线原生朗读（音频）功能。

本站由 ZhuanZ 制作，旨在为读者提供一个干净、专注的阅读体验。`,
    },
  ],
};

const ABOUT_EN = {
  title: 'About Human Choice, Heavenly Choice',
  sections: [
    {
      heading: 'What is this book?',
      body: `Human Choice, Heavenly Choice is a philosophical book by Jiang Lan, currently being serialized. It explores the tension between "human choice" and "heavenly choice," covering themes of selection, observation, order, and individual fate.

The book starts from the phrase "Human choice brings misfortune, heavenly choice brings blessing," unpacking its widely misunderstood core. The author proposes that "misfortune" is not disaster but cost; "heavenly choice" is not predetermined fate, but the result of all variables beyond your control acting together after you make a choice.`,
    },
    {
      heading: 'About the Author',
      body: `Jiang Lan, known online as Lu Fei, is a Chinese blogger who began with shipbuilding content and gained widespread attention after sharing his "human choice, heavenly choice" philosophy during Douyin livestreams.

His writing is direct and rich in metaphor, starting from everyday details to derive a larger worldview framework.`,
    },
    {
      heading: 'About This Site',
      body: `This is the official online reading site for Human Choice, Heavenly Choice, synchronized with the author's real-time updates, with native audio reading available.

This site is made by ZhuanZ, aiming to provide readers with a clean and focused reading experience.`,
    },
  ],
};

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const loc = locale as Locale;
  const content = loc === 'zh' ? ABOUT_ZH : ABOUT_EN;

  return (
    <main style={{ padding: '1.5rem 1rem 4rem', minHeight: '80vh' }}>
      <div className="page-wrap">
        <article
          className="surface-panel rounded-[1.4rem] animate-fade-in"
          style={{ padding: '2rem 2.25rem' }}
        >
          <h1 style={{ margin: 0, fontSize: 'clamp(1.75rem, 4vw, 2.25rem)', fontWeight: 600, color: 'var(--foreground)', lineHeight: 1.2 }}>
            {content.title}
          </h1>
          <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {content.sections.map(section => (
              <section key={section.heading}>
                <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.1rem', fontWeight: 600, color: 'var(--foreground)' }}>
                  {section.heading}
                </h2>
                {section.body.split('\n\n').map((para, i) => (
                  <p key={i} style={{ margin: i === 0 ? 0 : '0.75rem 0 0', fontSize: '0.975rem', lineHeight: 1.85, color: 'var(--foreground-muted)' }}>
                    {para}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </article>
      </div>
    </main>
  );
}
