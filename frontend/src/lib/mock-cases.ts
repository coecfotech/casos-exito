import type { CaseStudy, StrapiBlock, StrapiBlockChild, StrapiMedia } from '@/types/strapi';

// Mock data used while Strapi is not connected (or has no published cases).
// Content and imagery come from the Figma design (file "[WEB] Casos de éxitos").

function media(url: string, width: number, height: number, name = url): StrapiMedia {
  return {
    id: 0,
    documentId: name,
    name,
    alternativeText: null,
    url,
    width,
    height,
    formats: null,
  };
}

const t = (text: string, bold = false): StrapiBlockChild => ({ type: 'text', text, ...(bold ? { bold: true } : {}) });
const p = (...children: StrapiBlockChild[]): StrapiBlock => ({ type: 'paragraph', children });

const NOW = '2026-11-01T12:00:00.000Z';

const base = {
  documentId: '',
  locale: 'es',
  localizations: [],
  publishedAt: NOW,
  createdAt: NOW,
  updatedAt: NOW,
};

const INFOBAE_SUMMARY =
  'Infobae automatiza el paso de sus oportunidades comerciales de Salesforce a Worknet, agilizando su circuito de facturación.';

export const MOCK_CASES: CaseStudy[] = [
  {
    ...base,
    id: 1,
    documentId: 'mock-infobae',
    title: 'Infobae',
    slug: 'infobae-salesforce-worknet',
    headline: 'Menos tiempo de carga, más eficiencia en facturación',
    summary: INFOBAE_SUMMARY,
    clientName: 'Infobae',
    clientLogo: media('/casos/logo-infobae.png', 143, 32, 'logo-infobae'),
    cover: media('/casos/card-infobae.png', 752, 501, 'card-infobae'),
    heroImage: media('/casos/detail-hero.jpg', 1200, 1800, 'detail-hero'),
    industry: 'medios',
    technologies: ['Salesforce', 'Integración', 'Automatización', 'C#', 'React', 'Front end', '.NET', 'UX/UI'],
    about:
      'Infobae es uno de los sitios de noticias en español más leídos de Latinoamérica. Fundado en Argentina en 2002, hoy tiene también presencia en México, Colombia, Perú y Estados Unidos.',
    headquarters: 'Argentina',
    intro: INFOBAE_SUMMARY,
    quoteText:
      'La integración nos permitió simplificar un proceso que antes requería mucha intervención manual y conectar mejor el circuito comercial con la facturación.',
    quoteAuthor: 'Nombre Apellido',
    quoteRole: 'Cargo',
    quoteAvatar: media('/casos/quote-avatar.png', 116, 116, 'quote-avatar'),
    challenge: [
      p(
        t('Infobae gestionaba sus oportunidades comerciales en '),
        t('Salesforce', true),
        t(' y facturaba desde '),
        t('Worknet', true),
        t(', '),
        t('sin integración', true),
        t(
          ' entre ambos sistemas. Cada operación requería cargar manualmente cerca de 30 campos, lo que consumía tiempo y aumentaba el riesgo de errores y duplicaciones.'
        )
      ),
    ],
    challengeImage: media('/casos/detail-img-1.jpg', 1800, 1200, 'detail-img-1'),
    approach: [
      p(
        t('CFOTech ', true),
        t('construyó una plataforma ('),
        t('API', true),
        t(' en '),
        t('C#', true),
        t(' y '),
        t('.NET', true),
        t(
          ', interfaz en React) que integra Salesforce con Worknet. Cuando una oportunidad queda lista para facturar, la solución la detecta, incorpora la información y la deja preparada para enviarse en dos clics.'
        )
      ),
    ],
    approachImage: media('/casos/detail-img-2.jpg', 1800, 1201, 'detail-img-2'),
    impact: [
      'Automatización del traspaso de oportunidades entre Salesforce y Worknet.',
      'Eliminación de la doble carga manual de información.',
      'Menor riesgo de facturas duplicadas y errores de carga.',
      'Envío a facturación simplificado a un proceso de dos clics.',
    ],
    ctaTitle: 'Así conectamos dos sistemas que operaban de forma completamente manual.',
  },
  {
    ...base,
    id: 2,
    documentId: 'mock-claro',
    title: 'Claro',
    slug: 'claro-integracion',
    headline: 'Un circuito comercial conectado de punta a punta',
    summary: INFOBAE_SUMMARY,
    clientName: 'Claro',
    clientLogo: media('/casos/logo-claro.png', 90, 33, 'logo-claro'),
    cover: media('/casos/card-1.png', 752, 501, 'card-1'),
    heroImage: media('/casos/detail-hero.jpg', 1200, 1800, 'detail-hero'),
    industry: 'telecomunicaciones',
    technologies: ['Salesforce', 'Integración', 'Automatización'],
    about: null,
    headquarters: 'Argentina',
    intro: INFOBAE_SUMMARY,
    quoteText: null,
    quoteAuthor: null,
    quoteRole: null,
    quoteAvatar: null,
    challenge: null,
    challengeImage: null,
    approach: null,
    approachImage: null,
    impact: null,
    ctaTitle: null,
  },
  {
    ...base,
    id: 3,
    documentId: 'mock-irsa',
    title: 'IRSA',
    slug: 'irsa-real-estate',
    headline: 'Procesos inmobiliarios sin fricción',
    summary: INFOBAE_SUMMARY,
    clientName: 'IRSA',
    clientLogo: media('/casos/logo-irsa.png', 26, 33, 'logo-irsa'),
    cover: media('/casos/card-3.png', 752, 501, 'card-3'),
    heroImage: media('/casos/detail-hero.jpg', 1200, 1800, 'detail-hero'),
    industry: 'real-estate',
    technologies: ['Salesforce', 'Integración', 'Automatización'],
    about: null,
    headquarters: 'Argentina',
    intro: INFOBAE_SUMMARY,
    quoteText: null,
    quoteAuthor: null,
    quoteRole: null,
    quoteAvatar: null,
    challenge: null,
    challengeImage: null,
    approach: null,
    approachImage: null,
    impact: null,
    ctaTitle: null,
  },
  {
    ...base,
    id: 4,
    documentId: 'mock-union',
    title: 'Cooperativa Unión',
    slug: 'cooperativa-union-app',
    headline: 'Una app que acerca los servicios al productor',
    summary:
      'Cooperativa Unión lanza una app mobile que centraliza servicios financieros, granarios e insumos, reduciendo la presencialidad en sucursales.',
    clientName: 'Cooperativa Unión',
    clientLogo: media('/casos/logo-union.svg', 143, 33, 'logo-union'),
    cover: media('/casos/card-4.png', 752, 501, 'card-4'),
    heroImage: media('/casos/detail-hero.jpg', 1200, 1800, 'detail-hero'),
    industry: 'agro',
    technologies: ['Mobile', 'UX/UI', 'Integración'],
    about: null,
    headquarters: 'Argentina',
    intro:
      'Cooperativa Unión lanza una app mobile que centraliza servicios financieros, granarios e insumos, reduciendo la presencialidad en sucursales.',
    quoteText: null,
    quoteAuthor: null,
    quoteRole: null,
    quoteAvatar: null,
    challenge: null,
    challengeImage: null,
    approach: null,
    approachImage: null,
    impact: null,
    ctaTitle: null,
  },
];
