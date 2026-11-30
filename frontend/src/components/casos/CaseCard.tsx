import Image from 'next/image';
import Link from 'next/link';
import type { CaseStudy } from '@/types/strapi';
import { getStrapiMediaURL } from '@/lib/strapi';
import { industryLabel } from '@/lib/cases';
import { dict } from '@/lib/dictionary';
import Tag from '@/components/ui/Tag';

// Borde inferior en "V" de la portada (medido sobre la imagen del diseño: costados al 87,6 % de la altura, centro al 100 %).
// Se aplica por CSS porque las portadas se suben desde Strapi sin la curva incorporada.
const COVER_CLIP =
  'polygon(0 0, 100% 0, 100% 87.6%, 80.1% 93.4%, 66.8% 96.8%, 50% 99.8%, 33.2% 96.8%, 19.9% 93.4%, 0 87.6%)';

interface CaseCardProps {
  caso: CaseStudy;
  lang: string;
}

export default function CaseCard({ caso, lang }: CaseCardProps) {
  const t = dict(lang);
  const cover = getStrapiMediaURL(caso.cover?.url);
  const logo = getStrapiMediaURL(caso.clientLogo?.url);
  const href = `/${lang}/${caso.slug}`;

  return (
    <article className="flex min-h-[408.8px] w-full flex-col overflow-hidden rounded-xl border border-grey-20 bg-white lg:min-h-[537.5px] lg:rounded-2xl">
      <div
        className="relative aspect-[376/250.5] w-full shrink-0 bg-grey-10"
        style={{ clipPath: COVER_CLIP }}
      >
        {cover && (
          <Image
            src={cover}
            alt={caso.clientName}
            fill
            sizes="(min-width: 1024px) 376px, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-[19px] p-[18px] lg:gap-[25px] lg:p-6">
        <div className="flex flex-col gap-3 lg:gap-4">
          <div className="flex max-h-[32.6px] items-start justify-between">
            {logo ? (
              <Image
                src={logo}
                alt={caso.clientName}
                width={caso.clientLogo?.width ?? 143}
                height={caso.clientLogo?.height ?? 33}
                className="h-[24.4px] w-auto max-w-[143px] object-contain object-left lg:h-[32.6px]"
              />
            ) : (
              <span className="text-base font-bold text-gray-dark">{caso.clientName}</span>
            )}
            <Tag variant="industry" compact>{industryLabel(caso.industry, lang)}</Tag>
          </div>

          <p className="line-clamp-3 h-[38px] overflow-hidden text-xs leading-[1.219] text-gray-dark lg:h-[50px] lg:text-sm">{caso.summary}</p>

          {caso.technologies && caso.technologies.length > 0 && (
            <ul className="flex min-h-[55px] max-h-[55px] flex-wrap content-start gap-1.5 overflow-hidden lg:min-h-[72px] lg:max-h-[72px] lg:gap-2">
              {caso.technologies.slice(0, 3).map((tech) => (
                <li key={tech}>
                  <Tag compact>{tech}</Tag>
                </li>
              ))}
            </ul>
          )}
        </div>

        <Link
          href={href}
          className="mt-auto inline-flex h-[21px] items-center gap-1.5 py-3 text-xs font-bold leading-[15.2px] lg:h-7 lg:gap-2 lg:py-4 lg:text-base lg:leading-5 text-gray-dark underline decoration-solid underline-offset-2 hover:text-blue-primary"
        >
          {t.seeCase}
          <Image src="/casos/icon-chevron-right.svg" alt="" width={24} height={24} aria-hidden="true" className="size-[18px] lg:size-6" />
        </Link>
      </div>
    </article>
  );
}
