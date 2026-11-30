import type { IndustryKey } from '@/types/strapi';

export type Lang = 'es' | 'en';

export const INDUSTRIES: IndustryKey[] = [
  'salud',
  'seguros',
  'banca',
  'agro',
  'medios',
  'real-estate',
  'telecomunicaciones',
  'logistica',
  'tecnologia',
];

const INDUSTRY_LABELS: Record<IndustryKey, Record<Lang, string>> = {
  salud: { es: 'Salud', en: 'Health' },
  seguros: { es: 'Seguros', en: 'Insurance' },
  banca: { es: 'Banca', en: 'Banking' },
  agro: { es: 'Agro', en: 'Agro' },
  medios: { es: 'Medios', en: 'Media' },
  'real-estate': { es: 'Real estate', en: 'Real estate' },
  telecomunicaciones: { es: 'Telecomunicaciones', en: 'Telecommunications' },
  logistica: { es: 'Logística', en: 'Logistics' },
  tecnologia: { es: 'Tecnología', en: 'Technology' },
};

export function industryLabel(key: IndustryKey, lang: string): string {
  return INDUSTRY_LABELS[key]?.[lang === 'en' ? 'en' : 'es'] ?? key;
}

export function toLang(lang: string): Lang {
  return lang === 'en' ? 'en' : 'es';
}

export const CONTACT_URL = 'https://cfotechlatam.com/contacto.html';
