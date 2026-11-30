import type { Lang } from './cases';

export const DICT = {
  es: {
    heroTitleA: 'Cada desafío tiene su ',
    heroTitleB: 'solución',
    heroDesc1: 'Detrás de cada proyecto hay una necesidad concreta y una forma distinta de resolverla.',
    heroDesc2:
      'Conocé cómo trabajamos junto a nuestros clientes para convertir desafíos de negocio en soluciones tecnológicas.',
    heroCta: 'Ver más',
    sectionTitleA: 'Proyectos que hablan',
    sectionTitleB: 'de lo que ',
    sectionTitleC: 'hacemos',
    sectionDesc:
      'Descubrí cómo aplicamos tecnología, conocimiento y trabajo en equipo para acompañar necesidades concretas de distintas industrias.',
    all: 'Todos',
    filters: 'Filtrar por industria',
    seeMore: 'Ver más proyectos',
    contactTitle: '¿Qué desafío necesita resolver hoy tu negocio?',
    contactDesc:
      'Contanos qué proceso querés mejorar, qué sistemas necesitás conectar o qué solución buscás escalar.',
    contactCta: 'Hablemos de tu proyecto',
    seeCase: 'Ver cómo lo resolvimos',
    backHome: 'Volver al inicio',
    technologies: 'Tecnologías',
    about: 'Sobre la empresa',
    industry: 'Industria',
    hq: 'Sede Central',
    challenge: 'Desafío',
    approach: 'Enfoque',
    impact: 'Impacto',
    otherCases: 'Otros casos',
    seeFullCase: 'Ver caso completo',
    previous: 'Anterior',
    next: 'Siguiente',
    emptyTitle: 'Todavía no hay casos en esta industria',
    emptyDesc: 'Probá con otro filtro o volvé a ver todos los casos.',
    metaTitle: 'Casos de éxito',
    metaDesc:
      'Proyectos que hablan de lo que hacemos: conocé cómo CFO Tech resuelve desafíos de negocio con soluciones tecnológicas.',
  },
  en: {
    heroTitleA: 'Every challenge has its ',
    heroTitleB: 'solution',
    heroDesc1: 'Behind every project there is a concrete need and a different way to solve it.',
    heroDesc2:
      'Learn how we work with our clients to turn business challenges into technology solutions.',
    heroCta: 'See more',
    sectionTitleA: 'Projects that speak',
    sectionTitleB: 'for what we ',
    sectionTitleC: 'do',
    sectionDesc:
      'Discover how we apply technology, knowledge and teamwork to support the specific needs of different industries.',
    all: 'All',
    filters: 'Filter by industry',
    seeMore: 'See more projects',
    contactTitle: 'What challenge does your business need to solve today?',
    contactDesc:
      'Tell us which process you want to improve, which systems you need to connect or which solution you want to scale.',
    contactCta: "Let's talk about your project",
    seeCase: 'See how we solved it',
    backHome: 'Back to home',
    technologies: 'Technologies',
    about: 'About the company',
    industry: 'Industry',
    hq: 'Headquarters',
    challenge: 'Challenge',
    approach: 'Approach',
    impact: 'Impact',
    otherCases: 'Other cases',
    seeFullCase: 'See full case',
    previous: 'Previous',
    next: 'Next',
    emptyTitle: 'No cases in this industry yet',
    emptyDesc: 'Try another filter or go back to all cases.',
    metaTitle: 'Success stories',
    metaDesc:
      'Projects that speak for what we do: see how CFO Tech solves business challenges with technology solutions.',
  },
} as const;

export function dict(lang: string) {
  return DICT[(lang === 'en' ? 'en' : 'es') as Lang];
}
