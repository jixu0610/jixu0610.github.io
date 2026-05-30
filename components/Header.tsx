'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { BookOpenText, Moon, Sun, Menu, X } from 'lucide-react';
import { Locale, NAV_ITEMS, BOOK } from '@/lib/data';

interface HeaderProps {
  locale: Locale;
}

export default function Header({ locale }: HeaderProps) {
  const pathname = usePathname();
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    // Read the current theme from html element
    const current = document.documentElement.dataset.theme as 'light' | 'dark' || 'light';
    setTheme(current);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    try { localStorage.setItem('theme', next); } catch {}
  };

  const otherLocale: Locale = locale === 'zh' ? 'en' : 'zh';
  const otherLocaleLabel = locale === 'zh' ? 'English' : '中文';
  const otherLocaleFlag = locale === 'zh' ? '🇺🇸' : '🇨🇳';

  // Compute the equivalent path in the other locale
  const otherLocalePath = pathname.replace(`/${locale}`, `/${otherLocale}`);

  const navItems = NAV_ITEMS[locale];
  const bookTitle = BOOK[locale].title;

  return (
    <header
      className="site-header sticky top-0 z-50"
      style={{ paddingLeft: '1rem', paddingRight: '1rem' }}
    >
      <nav
        className="page-wrap flex items-center gap-3 py-3"
      >
        {/* Logo / Brand chip */}
        <div className="flex-1 min-w-0">
          <Link href={`/${locale}`} className="brand-chip inline-flex max-w-full">
            <BookOpenText
              size={16}
              className="shrink-0"
              style={{ color: 'var(--accent-strong)' }}
            />
            <span
              className="truncate font-semibold"
              style={{ fontSize: '1rem', lineHeight: 1 }}
            >
              {bookTitle}
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map(item => {
            const isActive = pathname === item.href || (item.href !== `/${locale}` && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`header-nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions: lang switch + theme toggle + mobile menu */}
        <div className="flex items-center gap-1 shrink-0">
          {/* Language Switch */}
          <Link href={otherLocalePath} className="control-chip" title={otherLocaleLabel}>
            <span style={{ fontSize: '0.875rem' }}>{otherLocaleFlag}</span>
            <span className="hidden sm:inline">{otherLocaleLabel}</span>
          </Link>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="control-chip"
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            <span className="hidden sm:inline">
              {theme === 'light' ? (locale === 'zh' ? '浅色' : 'Light') : (locale === 'zh' ? '深色' : 'Dark')}
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            className="control-chip md:hidden"
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Menu"
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
            <span className="hidden sm:inline">{locale === 'zh' ? '菜单' : 'Menu'}</span>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          className="md:hidden border-t animate-slide-down"
          style={{
            borderColor: 'var(--line)',
            backgroundColor: 'var(--background)',
            padding: '0.75rem 1rem 1rem',
          }}
        >
          <div className="page-wrap flex flex-col gap-1">
            {navItems.map(item => {
              const isActive = pathname === item.href || (item.href !== `/${locale}` && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`header-nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                  style={{ justifyContent: 'flex-start' }}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
