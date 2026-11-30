import type {
  CaseStudyListResponse,
  ClientLogoListResponse,
  ClientLogo,
  FooterNavigation,
  FooterNavigationResponse,
} from '@/types/strapi';

// Inside Docker: use internal service name. Outside: use public URL.
const STRAPI_URL =
  process.env.STRAPI_INTERNAL_URL ||
  process.env.NEXT_PUBLIC_STRAPI_URL ||
  'http://localhost:1337';

const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;

interface FetchOptions extends RequestInit {
  next?: { revalidate?: number | false; tags?: string[] };
}

async function fetchAPI<T>(path: string, options: FetchOptions = {}): Promise<T> {
  const url = `${STRAPI_URL}/api${path}`;

  const headers: HeadersInit = { 'Content-Type': 'application/json' };
  if (STRAPI_API_TOKEN) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${STRAPI_API_TOKEN}`;
  }

  const res = await fetch(url, {
    ...options,
    headers: { ...headers, ...(options.headers ?? {}) },
    next: { revalidate: 60, ...options.next },
  });

  if (!res.ok) {
    throw new Error(`Strapi fetch failed [${res.status}]: ${url}`);
  }

  return res.json() as Promise<T>;
}

const CASE_POPULATE =
  'populate[clientLogo]=true&populate[cover]=true&populate[heroImage]=true&populate[quoteAvatar]=true&populate[challengeImage]=true&populate[approachImage]=true';

export async function getCaseStudies(locale = 'es'): Promise<CaseStudyListResponse> {
  return fetchAPI<CaseStudyListResponse>(
    `/case-studies?populate[clientLogo]=true&populate[cover]=true&sort=publishedAt:desc&pagination[pageSize]=100&locale=${locale}`,
    { next: { tags: ['case-studies'] } }
  );
}

export async function getCaseStudyBySlug(slug: string, locale = 'es'): Promise<CaseStudyListResponse> {
  const base = `/case-studies?filters[slug][$eq]=${encodeURIComponent(slug)}&${CASE_POPULATE}&locale=${locale}`;
  try {
    // With i18n localizations (production); locale is a system field, not listed in fields[]
    return await fetchAPI<CaseStudyListResponse>(
      `${base}&populate[localizations][fields][0]=slug`,
      { next: { tags: ['case-studies'] } }
    );
  } catch {
    // Fallback for Strapi instances without i18n enabled (e.g. local dev)
    return fetchAPI<CaseStudyListResponse>(base, { next: { tags: ['case-studies'] } });
  }
}

export async function getClientLogos(): Promise<ClientLogo[]> {
  try {
    const res = await fetchAPI<ClientLogoListResponse>(
      '/client-logos?populate=logo&sort=order:asc&pagination[pageSize]=50',
      { next: { revalidate: 3600 } }
    );
    return res.data;
  } catch {
    return [];
  }
}

export async function getFooterNavigation(): Promise<FooterNavigation | null> {
  try {
    const res = await fetchAPI<FooterNavigationResponse>(
      '/footer-navigation?populate[sections][populate]=links&populate[contact]=true',
      { next: { revalidate: 300, tags: ['footer-navigation'] } }
    );
    return res.data;
  } catch {
    return null;
  }
}

export function getStrapiMediaURL(url: string | null | undefined): string | null {
  if (!url) return null;
  // Absolute URLs and local /public assets (mock data) are used as-is
  if (url.startsWith('http') || url.startsWith('/casos/')) return url;
  // Always use the public URL so SSR and client hydration produce the same output.
  // Using STRAPI_INTERNAL_URL here causes a hydration mismatch in Client Components
  // (it's defined on the server but undefined on the client), which causes a blank flash.
  const base = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
  return `${base}${url}`;
}
