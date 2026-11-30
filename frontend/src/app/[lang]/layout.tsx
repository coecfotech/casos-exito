import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { LocaleProvider } from '@/lib/locale-context';

const LOCALES = ['es', 'en'];

interface Props {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return {
    openGraph: { locale: lang === 'en' ? 'en_US' : 'es_AR' },
  };
}

export default async function LangLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!LOCALES.includes(lang)) notFound();
  return (
    <LocaleProvider>
      <Header />
      <main>{children}</main>
      <Footer />
    </LocaleProvider>
  );
}
