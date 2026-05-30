import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Locale, BOOK } from '@/lib/data';
import { notFound } from 'next/navigation';

const locales: Locale[] = ['zh', 'en'];

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateStaticParams() {
  return locales.map(locale => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) return {};
  const book = BOOK[locale as Locale];
  return {
    title: { default: book.title, template: `%s | ${book.title}` },
    description: book.seoDescription,
    openGraph: {
      type: 'website',
      siteName: book.title,
      description: book.seoDescription,
    },
    alternates: {
      languages: { 'zh-CN': '/zh', 'en': '/en' },
    },
  };
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();

  return (
    <>
      <Header locale={locale as Locale} />
      {children}
      <Footer locale={locale as Locale} />
    </>
  );
}
