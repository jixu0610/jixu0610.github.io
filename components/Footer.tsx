import Link from 'next/link';
import { Locale, BOOK } from '@/lib/data';

interface FooterProps {
  locale: Locale;
}

export default function Footer({ locale }: FooterProps) {
  const year = 2026;
  const title = BOOK[locale].title;

  const links =
    locale === 'zh'
      ? [
          { href: `/${locale}/terms`, label: '用户协议' },
          { href: `/${locale}/privacy`, label: '隐私声明' },
        ]
      : [
          { href: `/${locale}/terms`, label: 'Terms' },
          { href: `/${locale}/privacy`, label: 'Privacy' },
        ];

  const madeBy = locale === 'zh' ? '由' : 'Made with 💗 by';
  const madeByEnd = locale === 'zh' ? ' 用心制作' : '';

  return (
    <footer className="site-footer" style={{ paddingLeft: '1rem', paddingRight: '1rem' }}>
      <div
        className="page-wrap flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
        style={{ fontSize: '0.875rem', color: 'var(--foreground-muted)' }}
      >
        <div>
          <p style={{ margin: 0, color: 'var(--foreground)', fontWeight: 500 }}>
            © {year} {title}
          </p>
          <div className="flex flex-wrap items-center gap-4 mt-3">
            {links.map(link => (
              <Link key={link.href} href={link.href} className="footer-link">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <p style={{ margin: 0, fontWeight: 600 }}>
          {madeBy}{' '}
          <a
            href="#"
            className="footer-link"
          >
            ZhuanZ
          </a>
          {madeByEnd}
        </p>
      </div>
    </footer>
  );
}
