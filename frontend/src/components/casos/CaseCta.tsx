import Link from 'next/link';
import { CONTACT_URL } from '@/lib/cases';
import { dict } from '@/lib/dictionary';
import Deco from '@/components/ui/Deco';

/** Franja violeta con tarjeta azul oscuro al pie del detalle del caso. */
export default function CaseCta({ title, lang }: { title: string; lang: string }) {
  const t = dict(lang);
  return (
    <section className="bg-lilac-bg lg:px-6 lg:py-[34px]">
      <div className="relative isolate mx-auto flex min-h-[195px] w-full max-w-[1180px] items-center justify-center overflow-hidden bg-navy-brand lg:min-h-[335px] lg:rounded-3xl lg:border-4 lg:border-[#68b8fe]">
        <Deco
          src="/casos/cta-corner.svg"
          className="absolute -left-1 top-[-4px] z-[3] size-[121px] -rotate-90 -scale-y-100 lg:-top-1"
        />
        <Deco
          src="/casos/cta-square.svg"
          className="absolute -bottom-[10px] right-[-90px] z-[2] size-[173px] lg:bottom-[-37px] lg:right-1"
        />
        <div className="relative z-[1] flex flex-col items-center gap-[18px] px-[14px] py-8 lg:gap-8 lg:px-[117px] lg:py-12">
          <h2 className="max-w-[292px] text-center text-xl font-bold leading-6 text-white lg:max-w-[730px] lg:text-[48px] lg:leading-[52px] lg:tracking-[-0.03em]">
            {title}
          </h2>
          <Link
            href={CONTACT_URL}
            rel="noopener"
            className="flex h-10 w-[220px] items-center justify-center rounded-lg bg-green-cfo text-sm font-bold leading-5 text-white transition-opacity hover:opacity-90 lg:h-[52px] lg:w-[318px] lg:text-base"
          >
            {t.seeFullCase}
          </Link>
        </div>
      </div>
    </section>
  );
}
