'use client';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronDown } from 'lucide-react';

interface Heading {
  id: string;
  level: number;
  text: string;
}

interface ReaderProps {
  content: string;
  locale: string;
  outlineState?: 'open' | 'collapsed' | 'hidden';
}

// Extract headings from markdown for outline generation
function extractHeadings(markdown: string): Heading[] {
  const headings: Heading[] = [];
  const lines = markdown.split('\n');
  const seen: Record<string, number> = {};

  lines.forEach(line => {
    const match = line.match(/^(#{1,3})\s+(.+)$/);
    if (match) {
      const level = match[1].length;
      const text = match[2].trim();
      const baseId = 'section-' + text
        .toLowerCase()
        .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-')
        .replace(/^-|-$/g, '');
      seen[baseId] = (seen[baseId] || 0) + 1;
      const id = seen[baseId] > 1 ? `${baseId}-${seen[baseId]}` : baseId;
      if (level <= 2) headings.push({ id, level, text });
    }
  });
  return headings;
}

// Custom heading renderers that add IDs for scroll linking
function makeHeadingComponents(headings: Heading[]) {
  const usedIds: Record<string, number> = {};
  const getHeadingId = (text: string, level: number) => {
    const baseId = 'section-' + String(text)
      .toLowerCase()
      .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-')
      .replace(/^-|-$/g, '');
    usedIds[baseId] = (usedIds[baseId] || 0) + 1;
    return usedIds[baseId] > 1 ? `${baseId}-${usedIds[baseId]}` : baseId;
  };

  return {
    h1: ({ children, ...props }: any) => {
      const text = String(children);
      const id = getHeadingId(text, 1);
      return <h1 id={id} className="reader-prose-h1" {...props}>{children}</h1>;
    },
    h2: ({ children, ...props }: any) => {
      const text = String(children);
      const id = getHeadingId(text, 2);
      return <h2 id={id} className="reader-prose-h2" {...props}>{children}</h2>;
    },
    h3: ({ children, ...props }: any) => {
      const text = String(children);
      const id = getHeadingId(text, 3);
      return <h3 id={id} className="reader-prose-h3" {...props}>{children}</h3>;
    },
  };
}

export default function Reader({ content, locale, outlineState = 'open' }: ReaderProps) {
  const [fontSize, setFontSize] = useState(0); // -2 to +4
  const [activeId, setActiveId] = useState('');
  const [outlineOpen, setOutlineOpen] = useState(outlineState !== 'collapsed');
  const headings = extractHeadings(content);

  // Intersection observer for outline highlighting
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        const visible = entries.filter(e => e.isIntersecting);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-80px 0px -60% 0px', threshold: 0 }
    );

    headings.forEach(h => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  // Font size CSS variable
  const fontScale = fontSize * 0.0625; // each step = 1rem unit
  const bodySize = `${1.0625 + fontScale}rem`;
  const h1Size = `${2.25 + fontScale * 0.6}rem`;
  const h2Size = `${1.5 + fontScale * 0.5}rem`;
  const h3Size = `${1.2 + fontScale * 0.5}rem`;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* Toolbar */}
      <div
        className="flex flex-wrap items-center gap-3 mb-4"
        style={{ justifyContent: 'flex-end' }}
      >
        {/* Font size controls */}
        <div
          className="flex items-center gap-1.5"
          role="group"
          aria-label={locale === 'zh' ? '字号' : 'Text size'}
          style={{ padding: '0.375rem 0.75rem', border: '1px solid var(--line)', borderRadius: '0.75rem', backgroundColor: 'var(--surface-soft)' }}
        >
          <button
            className="reader-font-button"
            onClick={() => setFontSize(v => Math.max(v - 1, -2))}
            aria-label={locale === 'zh' ? '缩小正文文字' : 'Decrease text size'}
          >
            A-
          </button>
          <span style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em', color: 'var(--foreground-muted)', textTransform: 'uppercase', padding: '0 0.25rem' }}>
            {locale === 'zh' ? '字号' : 'Size'}
          </span>
          <button
            className="reader-font-button"
            onClick={() => setFontSize(v => Math.min(v + 1, 4))}
            aria-label={locale === 'zh' ? '放大正文文字' : 'Increase text size'}
          >
            A+
          </button>
        </div>
      </div>

      {/* Content grid: outline + prose */}
      <div
        className={headings.length > 0 && outlineState !== 'hidden' ? "grid gap-4 lg:grid-cols-[180px_minmax(0,1fr)]" : ""}
      >
        {/* Outline sidebar (collapsible on mobile, sticky on desktop) */}
        {headings.length > 0 && outlineState !== 'hidden' && (
          <div
            className="reader-outline lg:sticky animate-fade-in"
            style={{ alignSelf: 'start', top: '6rem', marginBottom: '1rem' }}
          >
            <button
              className="flex items-center justify-between w-full"
              onClick={() => setOutlineOpen(v => !v)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
            >
              <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--foreground)' }}>
                {locale === 'zh' ? '本章提纲' : 'Outline'}
              </span>
              <ChevronDown
                size={16}
                style={{
                  color: 'var(--foreground-muted)',
                  transform: outlineOpen ? 'rotate(0deg)' : 'rotate(-90deg)',
                  transition: 'transform 0.2s ease',
                }}
              />
            </button>
            {outlineOpen && (
              <nav style={{ marginTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                {headings.map(h => (
                  <button
                    key={h.id}
                    onClick={() => scrollTo(h.id)}
                    className={`reader-outline-link ${activeId === h.id ? 'active' : ''}`}
                    style={{
                      paddingLeft: h.level >= 2 ? '1.5rem' : undefined,
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                      fontSize: h.level >= 2 ? '0.8125rem' : undefined,
                      color: h.level >= 2 ? 'var(--foreground-muted)' : undefined,
                    }}
                  >
                    {h.text}
                  </button>
                ))}
              </nav>
            )}
          </div>
        )}

        {/* Prose content */}
        <div
          className="reader-prose animate-fade-in"
          style={{
            '--reader-body-size': bodySize,
            '--reader-title-size': h1Size,
            '--reader-heading-one-size': h2Size,
            '--reader-heading-two-size': h3Size,
          } as React.CSSProperties}
        >
          <div style={{ maxWidth: '44rem', margin: '0 auto', width: '100%' }}>
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={makeHeadingComponents(headings)}
            >
              {content}
            </ReactMarkdown>
          </div>
        </div>
      </div>
    </div>
  );
}
