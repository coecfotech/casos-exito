'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { CaseStudy } from '@/types/strapi';
import { dict } from '@/lib/dictionary';
import Deco from '@/components/ui/Deco';
import CaseCard from './CaseCard';

/** "Otros casos": carrusel horizontal de tarjetas con fundido y flecha a la derecha. */
export default function OtherCases({ cases, lang }: { cases: CaseStudy[]; lang: string }) {
  const t = dict(lang);
  const ref = useRef<HTMLUListElement>(null);
  const [canScroll, setCanScroll] = useState(false);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setCanScroll(el.scrollWidth > el.clientWidth + 1);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 1);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [update]);

  if (cases.length === 0) return null;

  return (
    <section className="relative mx-auto flex max-w-[1512px] flex-col gap-8 overflow-hidden px-[17px] py-8 lg:px-[46px]">
      <div className="flex items-start justify-between gap-4">
        <h2 className="w-[136px] text-2xl font-bold leading-[29px] text-gray-dark underline decoration-solid underline-offset-4 lg:w-auto lg:text-[32px] lg:leading-7">
          {t.otherCases}
        </h2>
        {/* Flechas (mobile) */}
        <div className="flex gap-2 lg:hidden">
          {(['prev', 'next'] as const).map((dir) => (
            <button
              key={dir}
              type="button"
              aria-label={dir === 'prev' ? t.previous : t.next}
              onClick={() => ref.current?.scrollBy({ left: dir === 'prev' ? -318 : 318, behavior: 'smooth' })}
              className="flex size-10 items-center justify-center rounded-lg border border-black bg-gray-dark text-white"
            >
              <svg aria-hidden="true" className={`size-5 ${dir === 'prev' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          ))}
        </div>
      </div>
      <ul
        ref={ref}
        onScroll={update}
        className="no-scrollbar flex snap-x gap-8 overflow-x-auto scroll-smooth"
      >
        {cases.map((caso) => (
          <li key={caso.documentId || caso.id} className="flex w-[286px] shrink-0 snap-start lg:w-[376px]">
            <CaseCard caso={caso} lang={lang} />
          </li>
        ))}
      </ul>

      {canScroll && !atEnd && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-8 right-0 top-[92px] hidden w-[125px] bg-gradient-to-r from-transparent to-white lg:block"
          />
          <button
            type="button"
            aria-label={t.next}
            onClick={() => ref.current?.scrollBy({ left: 408, behavior: 'smooth' })}
            className="absolute right-6 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-3xl border border-grey-20 bg-white shadow-[0_2.4px_2.4px_rgba(0,0,0,0.2),0_-1.2px_0.6px_rgba(0,0,0,0.02)] lg:flex"
          >
            <Deco src="/casos/icon-chevron-left.svg" className="size-6 rotate-180" />
          </button>
        </>
      )}
    </section>
  );
}
