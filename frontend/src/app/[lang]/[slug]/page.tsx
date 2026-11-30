import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCaseStudies, getCaseStudyBySlug, getStrapiMediaURL } from '@/lib/strapi';
import { MOCK_CASES } from '@/lib/mock-cases';
import { dict } from '@/lib/dictionary';
import type { CaseStudy } from '@/types/strapi';
import CaseDetail from '@/components/casos/CaseDetail';
import CaseCta from '@/components/casos/CaseCta';
import ContactBanner from '@/components/casos/ContactBanner';
import OtherCases from '@/components/casos/OtherCases';
import SetAlternateHref from '@/components/casos/SetAlternateHref';

export const revalidate = 60;
export const dynamicParams = true;

type Props = { params: Promise<{ lang: string; slug: string }> };

async function loadCase(slug: string, lang: string): Promise<CaseStudy | undefined> {
  try {
    const { data } = await getCaseStudyBySlug(slug, lang);
    if (data[0]) return data[0];
  } catch {
    // Strapi unavailable — fall back to mock
  }
  return MOCK_CASES.find((c) => c.slug === slug);
}

export async function generateStaticParams() {
  const locales = ['es', 'en'];
  const results = await Promise.allSettled(
    locales.map(async (lang) => {
      const { data } = await getCaseStudies(lang);
      return data.map((c) => ({ lang, slug: c.slug }));
    })
  );
  return results.flatMap((r) => (r.status === 'fulfilled' ? r.value : []));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const caso = await loadCase(slug, lang);
  if (!caso) return {};

  const cover = getStrapiMediaURL(caso.heroImage?.url ?? caso.cover?.url);
  const alternateLocale = lang === 'es' ? 'en' : 'es';
  const alternateSlug = caso.localizations?.find((l) => l.locale === alternateLocale)?.slug ?? slug;
  const title = `${caso.clientName} — ${caso.headline ?? caso.title}`;

  return {
    title,
    description: caso.summary,
    alternates: {
      canonical: `/${lang}/${slug}`,
      languages: {
        es: `/es/${lang === 'es' ? slug : alternateSlug}`,
        en: `/en/${lang === 'en' ? slug : alternateSlug}`,
      },
    },
    openGraph: {
      title,
      description: caso.summary,
      type: 'article',
      publishedTime: caso.publishedAt ?? undefined,
      locale: lang === 'en' ? 'en_US' : 'es_AR',
      url: `/${lang}/${slug}`,
      ...(cover ? { images: [{ url: cover, alt: caso.clientName }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: caso.summary,
      ...(cover ? { images: [cover] } : {}),
    },
  };
}

export default async function CasePage({ params }: Props) {
  const { lang, slug } = await params;
  const caso = await loadCase(slug, lang);
  if (!caso || !caso.publishedAt) notFound();

  let all: CaseStudy[] = MOCK_CASES;
  try {
    const { data } = await getCaseStudies(lang);
    if (data.length > 0) all = data;
  } catch {
    // keep mock
  }
  const others = all.filter((c) => c.slug !== caso.slug).slice(0, 8);

  const t = dict(lang);
  const alternateLocale = lang === 'es' ? 'en' : 'es';
  const alternateSlug = caso.localizations?.find((l) => l.locale === alternateLocale)?.slug;
  const alternateHref = alternateSlug ? `/${alternateLocale}/${alternateSlug}` : `/${alternateLocale}`;

  return (
    <>
      <SetAlternateHref href={alternateHref} />
      <CaseDetail caso={caso} lang={lang} />
      <CaseCta title={caso.ctaTitle ?? t.contactTitle} lang={lang} />
      <OtherCases cases={others} lang={lang} />
      <ContactBanner lang={lang} />
    </>
  );
}
