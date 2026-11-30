import type { Metadata } from 'next';
import { getCaseStudies } from '@/lib/strapi';
import { MOCK_CASES } from '@/lib/mock-cases';
import { dict } from '@/lib/dictionary';
import type { CaseStudy } from '@/types/strapi';
import CasesHero from '@/components/casos/CasesHero';
import CasesGrid from '@/components/casos/CasesGrid';
import ContactBanner from '@/components/casos/ContactBanner';

export const revalidate = 60;

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const t = dict(lang);
  return {
    title: t.metaTitle,
    description: t.metaDesc,
    openGraph: {
      type: 'website',
      locale: lang === 'en' ? 'en_US' : 'es_AR',
    },
    alternates: {
      canonical: `/${lang}`,
      languages: { es: '/es', en: '/en' },
    },
  };
}

export default async function HomePage({ params }: Props) {
  const { lang } = await params;
  let cases: CaseStudy[] = MOCK_CASES;

  try {
    const result = await getCaseStudies(lang);
    if (result.data.length > 0) {
      cases = result.data;
    }
  } catch {
    // Strapi unavailable — render with mock data
  }

  return (
    <>
      <CasesHero lang={lang} />
      <CasesGrid cases={cases} lang={lang} />
      <ContactBanner lang={lang} />
    </>
  );
}
