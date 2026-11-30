'use client';

import { useEffect } from 'react';
import { useLocale } from '@/lib/locale-context';

// Renders nothing — only syncs the alternate-locale URL into LocaleContext
// so LanguageSwitcher can navigate to the correct slug in the other language.
export default function SetAlternateHref({ href }: { href: string | null }) {
  const { setAlternateHref } = useLocale();

  useEffect(() => {
    setAlternateHref(href);
    return () => setAlternateHref(null);
  }, [href, setAlternateHref]);

  return null;
}
