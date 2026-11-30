import { dict } from '@/lib/dictionary';
import Button from '@/components/ui/Button';
import Deco from '@/components/ui/Deco';
import DashboardMock from './DashboardMock';

// Degradé cónico del hero (Figma: casos--Hero). Mismas paradas en desktop y mobile;
// cambia el centro y el ángulo porque en cada breakpoint el frame de Figma lo transforma distinto.
const STOPS = `rgb(234,235,236) -6.92%, rgb(180,220,255) 1.96%, rgb(130,197,255) 7.27%, rgb(79,173,255) 12.59%,
  rgb(108,191,245) 14.36%, rgb(137,210,235) 16.13%, rgb(194,246,215) 19.67%, rgb(149,239,185) 22.76%,
  rgb(103,232,155) 25.85%, rgb(136,233,175) 26.65%, rgb(169,234,196) 27.46%, rgb(234,235,236) 29.06%,
  rgb(234,235,236) 93.08%, rgb(180,220,255) 101.96%`;
const HERO_BG_DESKTOP = `conic-gradient(from 334.8deg at 63.5% 74.2%, ${STOPS})`;
const HERO_BG_MOBILE = `conic-gradient(from 270deg at 141.9% 5.6%, ${STOPS})`;

export default function CasesHero({ lang }: { lang: string }) {
  const t = dict(lang);
  return (
    <section
      className="relative isolate flex items-center justify-center overflow-hidden bg-grey-10 bg-[image:var(--hero-bg-m)] lg:bg-[image:var(--hero-bg-d)] px-[17px] pb-8 pt-[70px] lg:min-h-[635px] lg:px-0 lg:py-20"
      style={{ ['--hero-bg-m' as string]: HERO_BG_MOBILE, ['--hero-bg-d' as string]: HERO_BG_DESKTOP }}
    >
      {/* Decoración */}
      <div
        className="absolute z-[3] hidden h-[310px] w-[683px] rounded-2xl bg-blue-light lg:block"
        style={{ left: -280 + 0, top: 362 + 0, transform: 'rotate(28.46deg)', transformOrigin: 'center' }}
        aria-hidden="true"
      />
      <Deco src="/casos/hero-shape-a.svg" className="absolute right-[-130px] top-[-152px] z-[2] hidden h-[382px] w-[259px] lg:block" />
      <Deco
        src="/casos/hero-shape-b.svg"
        className="absolute left-[-91px] top-[-146px] z-[1] hidden h-[382px] w-[259px] -scale-y-100 lg:block"
      />
      <Deco src="/casos/hero-dots.svg" className="absolute right-[75px] top-[437px] z-[5] hidden h-[96.5px] w-[108px] xl:block" />

      {/* Decoración mobile (Figma: Mobile/Hero, coordenadas sobre 320 px) */}
      <div aria-hidden="true" className="lg:hidden">
        <div className="absolute left-[-524.48px] top-[363.86px] z-[3] flex h-[875.286px] w-[964.964px] items-center justify-center">
          <div className="h-[395px] w-[916px] flex-none rotate-[38.01deg] rounded-2xl bg-[#e6f4ff]" />
        </div>
        <div className="absolute left-[141px] top-[-114px] z-[2] flex h-[184px] w-[271.507px] items-center justify-center">
          <div className="relative h-[271.507px] w-[184px] flex-none rotate-90">
            <Deco src="/casos/hero-m-shape-a.svg" className="absolute inset-x-0 top-0 block max-w-none" style={{ bottom: '-63.43%', width: '100%', height: '163.43%' }} />
          </div>
        </div>
        <div className="absolute left-[-80px] top-[398px] z-[1] flex h-[234.617px] w-[159px] items-center justify-center">
          <div className="relative h-[234.617px] w-[159px] flex-none rotate-180">
            <Deco src="/casos/hero-m-shape-b.svg" className="absolute inset-0 block size-full max-w-none" />
          </div>
        </div>
        <Deco src="/casos/hero-m-dots.svg" className="absolute left-[251px] top-[218px] z-[5] h-[50.954px] w-[57px] max-w-none" />
      </div>

      <div className="relative z-[4] mx-auto flex w-full max-w-[1192px] flex-col items-start gap-2 lg:flex-row lg:items-center lg:justify-between lg:gap-[120px]">
        {/* Ilustración (mobile: arriba del título, escalada) */}
        <div className="h-[193px] w-[282px] shrink-0 lg:hidden">
          <div className="origin-top-left scale-[0.5224]">
            <DashboardMock />
          </div>
        </div>
        <div className="flex w-full max-w-[541px] shrink-0 flex-col items-start gap-4">
          <h1 className="w-full text-[31px] font-extrabold leading-[1.219] text-gray-dark md:text-[56px] md:leading-[1.13] lg:w-[643px] lg:max-w-none lg:text-[69px] lg:leading-[78px]">
            {t.heroTitleA}
            <span className="text-green-cfo">{t.heroTitleB}</span>
          </h1>
          <div className="text-base leading-8 text-gray-dark lg:leading-[25.143px]">
            <p>{t.heroDesc1}</p>
            <p className="mt-8 lg:mt-[25px]">{t.heroDesc2}</p>
          </div>
          <Button href="#proyectos" className="w-full lg:w-auto">
            {t.heroCta}
          </Button>
        </div>
        <div className="hidden lg:block">
          <DashboardMock />
        </div>
      </div>
    </section>
  );
}
