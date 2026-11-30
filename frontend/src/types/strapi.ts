// Strapi v5 — flat response format (no attributes wrapper)

export interface StrapiMeta {
  pagination?: {
    page: number;
    pageSize: number;
    pageCount: number;
    total: number;
  };
}

export interface StrapiListResponse<T> {
  data: T[];
  meta: StrapiMeta;
}

export interface StrapiSingleResponse<T> {
  data: T;
  meta: StrapiMeta;
}

export interface StrapiMedia {
  id: number;
  documentId: string;
  name: string;
  alternativeText: string | null;
  url: string;
  width: number | null;
  height: number | null;
  formats: Record<string, StrapiImageFormat> | null;
}

export interface StrapiImageFormat {
  url: string;
  width: number;
  height: number;
  name: string;
  hash: string;
  ext: string;
  mime: string;
  size: number;
}

export interface StrapiBlock {
  type: 'paragraph' | 'heading' | 'list' | 'quote' | 'code' | 'image' | 'link' | 'thematic_break';
  children: StrapiBlockChild[];
  level?: number;
  format?: 'ordered' | 'unordered';
  image?: StrapiMedia;
}

export interface StrapiBlockChild {
  type: 'text' | 'link' | 'list-item';
  text?: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  strikethrough?: boolean;
  code?: boolean;
  url?: string;
  children?: StrapiBlockChild[];
}

export type IndustryKey =
  | 'salud'
  | 'seguros'
  | 'banca'
  | 'agro'
  | 'medios'
  | 'real-estate'
  | 'telecomunicaciones'
  | 'logistica'
  | 'tecnologia';

export interface CaseStudy {
  id: number;
  documentId: string;
  locale?: string;
  localizations?: Array<{ slug: string; locale: string }>;
  title: string;
  slug: string;
  headline: string | null;
  summary: string;
  clientName: string;
  clientLogo: StrapiMedia | null;
  cover: StrapiMedia | null;
  heroImage: StrapiMedia | null;
  industry: IndustryKey;
  technologies: string[] | null;
  about: string | null;
  headquarters: string | null;
  intro: string | null;
  quoteText: string | null;
  quoteAuthor: string | null;
  quoteRole: string | null;
  quoteAvatar: StrapiMedia | null;
  challenge: StrapiBlock[] | null;
  challengeImage: StrapiMedia | null;
  approach: StrapiBlock[] | null;
  approachImage: StrapiMedia | null;
  impact: string[] | null;
  ctaTitle: string | null;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export type CaseStudyListResponse = StrapiListResponse<CaseStudy>;

export interface ClientLogo {
  id: number;
  documentId: string;
  name: string;
  logo: StrapiMedia;
  order: number;
}

export type ClientLogoListResponse = StrapiListResponse<ClientLogo>;

export interface FooterNavigationLink {
  id: number;
  label: string;
  url: string;
  isExternal: boolean;
  badge: string | null;
}

export interface FooterNavigationSection {
  id: number;
  title: string;
  links: FooterNavigationLink[];
}

export interface FooterContactInfo {
  email: string | null;
  addressLabel: string | null;
  addressDetails: string | null;
  ctaLabel: string | null;
  ctaUrl: string | null;
}

export interface FooterNavigation {
  id: number;
  documentId: string;
  sections: FooterNavigationSection[];
  contact: FooterContactInfo | null;
}

export type FooterNavigationResponse = StrapiSingleResponse<FooterNavigation>;
