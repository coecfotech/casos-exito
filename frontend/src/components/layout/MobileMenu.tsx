'use client';

import Link from 'next/link';
import { useEffect, useId, useState } from 'react';

interface MobileMenuProps {
  links: Array<{
    label: string;
    href: string;
    external?: boolean;
    active?: boolean;
    dropdown?: Array<{ label: string; href: string }>;
  }>;
  ctaLabel: string;
  ctaHref: string;
}

/** Menú hamburguesa para < md (Figma: Mobile/MobileNavContainer). */
export default function MobileMenu({ links, ctaLabel, ctaHref }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="flex size-11 flex-col items-center justify-center gap-[5px]"
      >
        <span className={`h-[2.5px] w-7 bg-gray-dark transition-transform ${open ? 'translate-y-[7.5px] rotate-45' : ''}`} />
        <span className={`h-[2.5px] w-7 bg-gray-dark transition-opacity ${open ? 'opacity-0' : ''}`} />
        <span className={`h-[2.5px] w-7 bg-gray-dark transition-transform ${open ? '-translate-y-[7.5px] -rotate-45' : ''}`} />
      </button>

      {open && (
        <nav
          id={panelId}
          aria-label="Navegación principal"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-64px)] overflow-y-auto border-t border-grey-10 bg-white px-4 pb-6 pt-2 shadow-lg"
        >
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.label} className="border-b border-grey-10 py-3">
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`text-base ${link.active ? 'font-bold text-green-cfo' : 'font-medium text-text-primary'}`}
                  {...(link.external ? { rel: 'noopener' } : {})}
                >
                  {link.label}
                </Link>
                {link.dropdown && (
                  <ul className="mt-2 flex flex-col gap-2 pl-4">
                    {link.dropdown.map((item) => (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          onClick={() => setOpen(false)}
                          rel="noopener"
                          className="text-sm text-text-primary hover:text-green-cfo"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <Link
            href={ctaHref}
            rel="noopener"
            className="mt-5 flex w-full items-center justify-center rounded-lg bg-green-cfo px-5 py-3 text-base font-semibold text-white"
          >
            {ctaLabel}
          </Link>
        </nav>
      )}
    </div>
  );
}
