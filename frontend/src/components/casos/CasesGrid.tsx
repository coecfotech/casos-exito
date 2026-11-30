'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { CaseStudy, IndustryKey } from '@/types/strapi';
import { INDUSTRIES, industryLabel } from '@/lib/cases';
import { dict } from '@/lib/dictionary';
import { cn } from '@/lib/utils';
import CaseCard from './CaseCard';

const PAGE_SIZE = 6;

interface CasesGridProps {
  cases: CaseStudy[];
  lang: string;
}

export default function CasesGrid({ cases, lang }: CasesGridProps) {
  const t = dict(lang);
  const [industry, setIndustry] = useState<IndustryKey | 'all'>('all');
  const [visible, setVisible] = useState(PAGE_SIZE);

  const scrollRef = useRef<HTMLDivElement>(null);
  const [thumb, setThumb] = useState({ width: 100, left: 0 });

  const filtered = industry === 'all' ? cases : cases.filter((c) => c.industry === industry);
  const shown = filtered.slice(0, visible);

  const updateThumb = useCallback(() => {
    const el = scrollRef.current;
    if (!el || el.scrollWidth <= el.clientWidth) {
      setThumb({ width: 100, left: 0 });
      return;
    }
    const width = (el.clientWidth / el.scrollWidth) * 100;
    const left = (el.scrollLeft / el.scrollWidth) * 100;
    setThumb({ width, left });
  }, []);

  useEffect(() => {
    updateThumb();
    window.addEventListener('resize', updateThumb);
    return () => window.removeEventListener('resize', updateThumb);
  }, [updateThumb]);

  const select = (key: IndustryKey | 'all') => {
    setIndustry(key);
    setVisible(PAGE_SIZE);
  };

  return (
    <section id="proyectos" className="scroll-mt-24 pb-4 pt-14 lg:pt-10">
      <div className="mx-auto flex max-w-[578px] flex-col gap-4 px-[17px] text-gray-dark lg:gap-2 lg:px-6">
        <h2 className="text-center text-2xl font-bold tracking-[-1px] text-[#121212] lg:text-[32px] lg:tracking-normal lg:text-gray-dark">
          {t.sectionTitleA}
          <br />
          {t.sectionTitleB}
          <span className="text-green-cfo">{t.sectionTitleC}</span>
        </h2>
        <p className="text-base leading-8 tracking-[-0.48px] lg:text-center lg:leading-[25.143px] lg:tracking-normal">
          {t.sectionDesc}
        </p>
      </div>

      {/* Filtros */}
      <div className="mt-4 flex flex-col items-center gap-[14px] lg:mt-[30px]">
        <div
          ref={scrollRef}
          onScroll={updateThumb}
          role="group"
          aria-label={t.filters}
          className="no-scrollbar flex w-full gap-5 overflow-x-auto px-[17px] lg:px-[max(24px,calc((100%-1192px)/2))]"
        >
          {(['all', ...INDUSTRIES] as const).map((key) => {
            const active = industry === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => select(key)}
                className={cn(
                  'shrink-0 rounded-[20px] border px-6 py-[7px] text-xs font-bold uppercase leading-[1.219] transition-colors lg:text-sm',
                  active
                    ? 'border-blue-primary bg-blue-primary text-white'
                    : 'border-chip-blue bg-transparent text-chip-blue hover:bg-blue-soft'
                )}
              >
                {key === 'all' ? t.all : industryLabel(key, lang)}
              </button>
            );
          })}
        </div>
        <div className="w-full max-w-[855px] px-[17px] lg:px-0" aria-hidden="true">
          <div className="relative h-2 w-full overflow-hidden rounded-[26px] bg-grey-10">
            <div
              className="absolute top-0 h-2 rounded-[26px] bg-grey-20"
              style={{ width: `${thumb.width}%`, left: `${thumb.left}%` }}
            />
          </div>
        </div>
      </div>

      {/* Grilla */}
      {shown.length > 0 ? (
        <ul className="mx-auto mt-8 grid max-w-[1192px] grid-cols-1 gap-8 px-[17px] md:grid-cols-2 md:px-6 lg:mt-[30px] lg:grid-cols-3 lg:px-0">
          {shown.map((caso) => (
            <li key={caso.documentId || caso.id} className="flex">
              <CaseCard caso={caso} lang={lang} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mx-auto mt-12 max-w-[578px] px-6 text-center text-gray-dark">
          <p className="text-xl font-bold">{t.emptyTitle}</p>
          <p className="mt-2">{t.emptyDesc}</p>
        </div>
      )}

      {filtered.length > visible && (
        <div className="mt-8 flex justify-center pb-4 lg:pb-0">
          <button
            type="button"
            onClick={() => setVisible((v) => v + PAGE_SIZE)}
            className="inline-flex items-center justify-center rounded-lg border border-black bg-gray-dark px-6 py-4 text-base font-bold leading-5 text-white transition-opacity hover:opacity-90"
          >
            {t.seeMore}
          </button>
        </div>
      )}
    </section>
  );
}
