'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useLocale } from '@/lib/locale-context';

const LABELS: Record<string, string> = { es: 'Español', en: 'English' };

export default function LanguageSwitcher() {
  const pathname = usePathname();
  const router = useRouter();
  const { alternateHref } = useLocale();

  const currentLocale = pathname.startsWith('/en') ? 'en' : 'es';
  const alternateLocale = currentLocale === 'es' ? 'en' : 'es';

  function switchLocale() {
    if (alternateHref) {
      // Post page: navigate to the exact slug in the other locale
      router.push(alternateHref);
    } else {
      // Home or any non-post page: swap locale prefix
      router.push(pathname.replace(`/${currentLocale}`, `/${alternateLocale}`));
    }
  }

  return (
    <button
      onClick={switchLocale}
      className="flex cursor-pointer items-center gap-2 text-base text-white transition-opacity hover:opacity-80 lg:text-sm"
      aria-label={`Cambiar a ${LABELS[alternateLocale]}`}
    >
      <svg aria-hidden="true" className="size-7 lg:size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
      <span>{LABELS[currentLocale]}</span>
      <svg aria-hidden="true" className="size-7 lg:size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </button>
  );
}
