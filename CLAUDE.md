# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

A Next.js 16 static-export clone of `guohen.com` — an online reading platform for the serialized book **《人选天选论》** (Human Choice, Heavenly Choice). Supports Chinese/English, light/dark theme, chapter outline navigation, adjustable font size, and embedded audio player. Built to deploy on GitHub Pages.

## Commands

```bash
npm run dev      # Development server (http://localhost:3000)
npm run build    # Static export to out/
npm run lint     # ESLint
```

There are no tests yet. `npm run build` generates static HTML/CSS/JS in `out/`; `trailingSlash: true` is set so routes export as `chapter-slug/index.html`.

## Architecture

### Routing (App Router)

```
app/
├── page.tsx                          # Redirects / → /zh
├── layout.tsx                        # Root <html> + inline theme-flash script
└── [locale]/
    ├── layout.tsx                    # <Header> + <Footer> wrapper, generateStaticParams for zh/en
    ├── page.tsx                      # Home — timeline of all chapters
    ├── chapters/
    │   ├── page.tsx                  # Chapter catalog
    │   └── [chapterSlug]/page.tsx    # Chapter reader (content + audio + outline)
    ├── downloads/page.tsx
    ├── about/page.tsx
    ├── terms/page.tsx
    └── privacy/page.tsx
```

Every `[locale]` page validates the locale and calls `notFound()` for invalid values. Static params are generated from `CHAPTERS` (in `lib/data.ts`) and the `['zh', 'en']` locale list.

### Data layer

**`lib/data.ts`** — Single source of truth for all book metadata. Exports:
- `BOOK` — book-level metadata keyed by locale (title, author, SEO description)
- `CHAPTERS: Chapter[]` — array of every chapter with slug, order, dates, audio info, and locale-specific title/summary
- `getChapterBySlug()`, `getAdjacentChapters()`, `getChapters()` — lookup helpers
- `NAV_ITEMS` — header navigation links keyed by locale

**`lib/content.ts`** — Reads chapter Markdown bodies at build time via `fs.readFileSync`. Contains manual `slug → filename` maps for both zh and en. Files live in `content/{locale}/` (not `public/` — they're read server-side at build time).

### Key components

| Component | Role |
|-----------|------|
| `Header` | Sticky nav, locale switcher, theme toggle (reads/writes `localStorage` + `data-theme`), mobile drawer |
| `Footer` | Copyright + links |
| `Reader` | `ReactMarkdown` renderer with extracted headings → outline sidebar with IntersectionObserver scroll-spy, font-size controls |
| `AudioPlayer` | HTML5 `<audio>` with play/pause, ±15s skip, progress bar. Sources from `public/media/audio/` |
| `ThemeScript` | Currently unused — the inline script in root `layout.tsx` handles theme flash prevention |

### Theming

CSS custom properties on `:root[data-theme='light']` and `:root[data-theme='dark']` define all colors (`--foreground`, `--accent-strong`, `--surface-soft`, `--line`, etc.). A blocking inline `<script>` in the root layout reads `localStorage` and sets `data-theme` before first paint. The `Header` component toggles the attribute + persists to `localStorage`.

### Static assets

- Audio: `public/media/audio/*.m4a` (served as `/media/audio/...`)
- Downloads: `public/media/downloads/*.{epub,pdf,txt}`

## Adding a new chapter

When a new chapter is published on guohen.com, these files need updating:

1. **Content files** — scrape the Markdown body and save to `content/zh/` and `content/en/` (use `scratch/crawl_chapter7.js` in the parent project as a template)
2. **`lib/data.ts`** — add a new entry to the `CHAPTERS` array with slug, order, dates, audio metadata, and locale titles/summaries
3. **`lib/content.ts`** — add the slug→filename mapping to both `slugToFilename` (zh) and `enSlugToFilename` maps
4. **Audio** (if available) — place the `.m4a` file in `public/media/audio/` and set `audio` in the chapter entry
5. **`app/[locale]/chapters/[chapterSlug]/page.tsx`** — the chapter reader picks up new chapters automatically from `CHAPTERS`, no changes needed
6. Update the `status` field of the previous "current" chapter to `"published"` and set the new chapter to `"current"`

The parent project at `../guohen_content/` contains the scraped source content used to populate this project.
