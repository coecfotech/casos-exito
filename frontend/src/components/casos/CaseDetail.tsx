import Image from 'next/image';
import Link from 'next/link';
import type { CaseStudy, StrapiMedia } from '@/types/strapi';
import { getStrapiMediaURL } from '@/lib/strapi';
import { industryLabel } from '@/lib/cases';
import { dict } from '@/lib/dictionary';
import Deco from '@/components/ui/Deco';
import Tag from '@/components/ui/Tag';
import RichText from './RichText';

function SideTitle({ icon, children }: { icon: string; children: React.ReactNode }) {
  return (
    <h2 className="flex h-[50px] items-center gap-[10px] border-b border-grey-10 text-xl font-bold leading-[1.219] text-gray-dark lg:text-2xl">
      <Deco src={icon} className="size-6 shrink-0" />
      <span className="flex-1">{children}</span>
    </h2>
  );
}

function PhotoBlock({ media, alt }: { media: StrapiMedia | null; alt: string }) {
  const src = getStrapiMediaURL(media?.url);
  if (!src) return null;
  return (
    <div className="relative h-[219px] w-full shrink-0 overflow-hidden rounded-xl bg-[#d9d9d9] lg:h-[301px] lg:rounded-[21px]">
      <Image src={src} alt={alt} fill sizes="(min-width: 1280px) 937px, 100vw" className="object-cover" />
    </div>
  );
}

export default function CaseDetail({ caso, lang }: { caso: CaseStudy; lang: string }) {
  const t = dict(lang);
  const logo = getStrapiMediaURL(caso.clientLogo?.url);
  const hero = getStrapiMediaURL(caso.heroImage?.url ?? caso.cover?.url);
  const avatar = getStrapiMediaURL(caso.quoteAvatar?.url);
  const headline = caso.headline ?? caso.title;

  return (
    <article>
      {/* ───────── Hero ───────── */}
      <header className="relative isolate overflow-hidden border-b border-grey-30 bg-grey-10 px-[17px] pb-8 pt-[70px] lg:bg-[#f7f7f7] lg:px-0 lg:py-[60px]">
        <div
          className="absolute -right-[369px] -top-[328px] z-0 hidden h-[773px] w-[1071px] items-center justify-center lg:flex"
          aria-hidden="true"
        >
          <div className="h-[310px] w-[1050px] flex-none rotate-[28.46deg] rounded-2xl bg-blue-light" />
        </div>
        <Deco
          src="/casos/detail-building-lg.png"
          className="absolute right-[10px] top-[-33px] z-0 hidden h-[694px] w-[322px] object-cover opacity-80 xl:block"
        />
        <Deco
          src="/casos/detail-building.png"
          className="absolute right-0 top-[314px] z-0 hidden h-[440px] w-[204px] object-cover xl:block"
        />
        <Deco
          src="/casos/detail-shape-a.svg"
          className="absolute left-[-129px] top-[-8px] z-0 hidden h-[382px] w-[259px] rotate-180 lg:block"
        />

        {/* Decoración mobile (Figma: Mobile/Hero de la interna) */}
        <div aria-hidden="true" className="lg:hidden">
          <Deco
            src="/casos/detail-building-lg.png"
            className="absolute left-[119px] top-[464px] z-0 h-[694px] w-[322px] max-w-none object-cover opacity-80"
          />
          <Deco
            src="/casos/detail-building.png"
            className="absolute left-[-103px] top-[321px] z-0 h-[440px] w-[204px] max-w-none object-cover"
          />
          <div className="absolute left-[-80px] top-[398px] z-0 flex h-[234.617px] w-[159px] items-center justify-center">
            <div className="relative h-[234.617px] w-[159px] flex-none rotate-180">
              <Deco src="/casos/detail-m-shape-b.svg" className="absolute inset-0 block size-full max-w-none" />
            </div>
          </div>
          <div className="absolute left-[141px] top-[-114px] z-0 flex h-[184px] w-[271.507px] items-center justify-center">
            <div className="relative h-[271.507px] w-[184px] flex-none rotate-90">
              <Deco
                src="/casos/detail-m-shape-a.svg"
                className="absolute block max-w-none"
                style={{ left: '-26.28%', right: '-11.06%', top: 0, bottom: '-64.82%', width: '137.34%', height: '164.82%' }}
              />
            </div>
          </div>
          <div className="absolute left-[-430px] top-[597px] z-[8] h-[500px] w-[580px]">
            <Deco
              src="/casos/detail-m-ellipse.svg"
              className="absolute block max-w-none"
              style={{ left: '-22.76%', right: '-22.76%', top: '-26.4%', bottom: '-26.4%', width: '145.52%', height: '152.8%' }}
            />
          </div>
        </div>

        <div className="relative z-[1] mx-auto flex max-w-[1512px] flex-col items-start gap-2 lg:flex-row lg:gap-10 lg:px-[166px]">
          <div className="flex min-w-0 flex-1 flex-col items-start justify-center gap-3">
            <Link
              href={`/${lang}`}
              className="inline-flex items-center gap-2 py-4 text-base font-bold leading-5 text-gray-dark underline decoration-solid underline-offset-2"
            >
              <Deco src="/casos/icon-arrow-left.svg" className="size-6" />
              {t.backHome}
            </Link>
            {logo && (
              <Image
                src={logo}
                alt={caso.clientName}
                width={caso.clientLogo?.width ?? 143}
                height={caso.clientLogo?.height ?? 32}
                className="h-8 w-auto max-w-[143px] object-contain object-left"
              />
            )}
            <h1 className="pb-4 text-[38px] font-extrabold leading-none tracking-[-0.38px] text-[#262522] md:text-[56px] lg:pb-0 lg:text-[69px] lg:tracking-[-0.01em]">
              {headline}
            </h1>
          </div>
          {hero && (
            <div className="relative h-[257px] w-full overflow-hidden rounded-2xl bg-grey-10 lg:h-[461px] lg:w-[576px] lg:shrink-0 lg:rounded-3xl">
              <Image
                src={hero}
                alt={caso.clientName}
                fill
                priority
                sizes="(min-width: 1024px) 576px, 100vw"
                className="object-cover"
                style={{ objectPosition: '50% 88%' }}
              />
            </div>
          )}
        </div>
      </header>

      {/* ───────── Cuerpo ───────── */}
      <div className="mx-auto flex max-w-[1432px] flex-col gap-8 px-[17px] lg:flex-row lg:px-10">
        <aside className="flex shrink-0 flex-col gap-4 pt-4 lg:h-fit lg:w-[342px] lg:self-start lg:border-r lg:border-grey-10 lg:sticky lg:top-24">
          {caso.technologies && caso.technologies.length > 0 && (
            <>
              <SideTitle icon="/casos/icon-cog.svg">{t.technologies}</SideTitle>
              <ul className="flex flex-wrap content-start gap-4">
                {caso.technologies.map((tech) => (
                  <li key={tech}>
                    <Tag>{tech}</Tag>
                  </li>
                ))}
              </ul>
            </>
          )}
          {caso.about && (
            <>
              <SideTitle icon="/casos/icon-book.svg">{t.about}</SideTitle>
              <p className="text-base leading-8 text-gray-dark lg:text-xl">{caso.about}</p>
            </>
          )}
          <SideTitle icon="/casos/icon-tag.svg">{t.industry}</SideTitle>
          <p className="text-base leading-8 text-gray-dark lg:text-xl">{industryLabel(caso.industry, lang)}</p>
          {caso.headquarters && (
            <>
              <SideTitle icon="/casos/icon-building.svg">{t.hq}</SideTitle>
              <p className="text-base leading-8 text-gray-dark lg:text-xl">{caso.headquarters}</p>
            </>
          )}
        </aside>

        <div className="flex w-full min-w-0 flex-col items-start gap-8 py-8 lg:w-[937px] lg:max-w-[937px]">
          {caso.intro && <p className="text-base leading-8 text-gray-dark lg:text-xl">{caso.intro}</p>}

          {caso.quoteText && (
            <figure className="relative w-full overflow-hidden rounded-xl px-6 py-4 md:px-[51px]">
              <Deco src="/casos/quote-bg.svg" className="absolute inset-0 size-full max-w-none" />
              <Deco
                src="/casos/quote-icon.svg"
                className="absolute left-[55px] top-4 hidden size-[98px] md:block"
              />
              <div className="relative flex flex-col md:pl-[88px]">
                <blockquote className="p-[10px] text-base font-semibold leading-[1.219] text-gray-dark lg:text-[25px] lg:leading-[30px]">
                  {caso.quoteText}”
                </blockquote>
                <figcaption className="flex items-center gap-[10px] pb-2">
                  {avatar && (
                    <Image
                      src={avatar}
                      alt={caso.quoteAuthor ?? ''}
                      width={58}
                      height={58}
                      className="size-[58px] rounded-md border border-blue-primary object-cover"
                    />
                  )}
                  <div className="flex w-[138px] flex-col gap-0.5 font-bold text-gray-dark">
                    <span className="text-sm leading-5">{caso.quoteAuthor}</span>
                    <span className="text-xs leading-[15px]">{caso.quoteRole}</span>
                  </div>
                </figcaption>
              </div>
            </figure>
          )}

          {caso.challenge && (
            <>
              <Tag variant="industry">{t.challenge}</Tag>
              <RichText blocks={caso.challenge} />
            </>
          )}
          <PhotoBlock media={caso.challengeImage} alt={t.challenge} />

          {caso.approach && (
            <>
              <Tag variant="industry">{t.approach}</Tag>
              <RichText blocks={caso.approach} />
            </>
          )}
          <PhotoBlock media={caso.approachImage} alt={t.approach} />

          {caso.impact && caso.impact.length > 0 && (
            <>
              <Tag variant="industry">{t.impact}</Tag>
              <ul className="flex w-full list-disc flex-col gap-8 ps-[27px] pt-0 text-lg font-bold leading-8 text-gray-dark lg:p-8 lg:ps-16 lg:text-xl lg:max-w-[705px]">
                {caso.impact.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
