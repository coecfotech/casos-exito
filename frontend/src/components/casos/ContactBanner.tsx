import { CONTACT_URL } from '@/lib/cases';
import { dict } from '@/lib/dictionary';
import Button from '@/components/ui/Button';
import Deco from '@/components/ui/Deco';

/** Banner celeste con robot — "¿Qué desafío necesita resolver hoy tu negocio?" */
export default function ContactBanner({ lang }: { lang: string }) {
  const t = dict(lang);
  return (
    <section className="lg:px-6 lg:py-[34px]">
      <div className="relative isolate mx-auto flex w-full max-w-[1184px] flex-col overflow-hidden bg-gradient-to-b from-white to-[#cde7ff] lg:min-h-[408px] lg:flex-row lg:items-center lg:justify-between lg:rounded-3xl lg:border-4 lg:border-[#68b8fe]">
        <Deco
          src="/casos/contact-corner.svg"
          className="absolute -left-[22px] -top-[22.5px] z-[3] hidden size-[100px] -rotate-90 -scale-y-100 lg:block"
        />
        {/* Forma decorativa (mobile) */}
        <div
          aria-hidden="true"
          className="absolute -top-[70px] left-[269px] z-[1] h-[287px] w-[186px] rounded-bl-[53px] bg-[#c4e3ff] lg:hidden"
        />

        <div className="relative z-[2] flex min-w-0 flex-1 flex-col items-start justify-center gap-5 px-[13px] pt-[53px] lg:gap-4 lg:p-0 lg:py-16 lg:pl-16">
          <div className="flex w-full max-w-[606px] flex-col gap-4 text-gray-dark lg:gap-6">
            <h2 className="text-[28px] font-bold leading-[1.13] lg:text-[48px] lg:leading-[52px] lg:tracking-[-0.03em]">
              {t.contactTitle}
            </h2>
            <p className="max-w-[294px] text-base font-medium leading-[1.6] lg:max-w-none lg:text-lg lg:font-normal lg:leading-7">
              {t.contactDesc}
            </p>
          </div>
          <Button href={CONTACT_URL} variant="secondary" external className="w-full max-w-[288px] lg:w-auto lg:max-w-none">
            {t.contactCta}
          </Button>
        </div>

        {/* Robot — mobile (debajo del texto) */}
        <div className="relative z-[1] h-[293px] w-full shrink-0 overflow-hidden lg:hidden">
          <Deco
            src="/casos/contact-ellipse.svg"
            className="absolute left-[91px] top-[80px] h-[289px] w-[272px]"
          />
          <div className="pointer-events-none absolute left-[25px] top-0 h-[390px] w-[368px] overflow-hidden">
            <Deco
              src="/casos/robot.png"
              className="absolute top-0 h-full max-w-none"
              style={{ left: '-43.31%', width: '188.24%' }}
            />
          </div>
        </div>

        {/* Robot — desktop */}
        <div className="relative z-[1] hidden h-[490px] w-[528px] shrink-0 overflow-hidden lg:block">
          <Deco
            src="/casos/contact-ellipse.svg"
            className="absolute left-[101px] top-[139px] h-[570px] w-[536px]"
          />
          <div
            className="absolute top-[36px]"
            style={{ left: '13.07%', right: '-1.33%', aspectRatio: '1360 / 1440' }}
          >
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <Deco
                src="/casos/robot.png"
                className="absolute top-0 h-full max-w-none"
                style={{ left: '-43.31%', width: '188.24%' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
