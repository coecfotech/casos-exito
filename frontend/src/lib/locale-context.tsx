'use client';

import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

interface LocaleContextValue {
  alternateHref: string | null;
  setAlternateHref: (href: string | null) => void;
}

const LocaleContext = createContext<LocaleContextValue>({
  alternateHref: null,
  setAlternateHref: () => {},
});

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [alternateHref, setAlternateHref] = useState<string | null>(null);
  return (
    <LocaleContext.Provider value={{ alternateHref, setAlternateHref }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}
