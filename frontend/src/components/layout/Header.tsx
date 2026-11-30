import Link from 'next/link';
import Image from 'next/image';
import MobileMenu from './MobileMenu';

interface DropdownItem {
  label: string;
  href: string;
}

interface NavLink {
  label: string;
  href: string;
  external?: boolean;
  active?: boolean;
  dropdown?: DropdownItem[];
}

const NAV_LINKS: NavLink[] = [
  {
    label: 'Servicios',
    href: 'https://cfotechlatam.com/delivery_center.html',
    external: true,
    dropdown: [
      { label: 'Delivery Center', href: 'https://cfotechlatam.com/delivery_center.html' },
      { label: 'Outsourcing',     href: 'https://cfotechlatam.com/outsourcing.html' },
      { label: 'Staffing IT',     href: 'https://cfotechlatam.com/busqueda_y_seleccion.html' },
    ],
  },
  {
    label: 'Quiénes somos',
    href: 'https://cfotechlatam.com/historia.html',
    external: true,
    dropdown: [
      { label: 'Nuestra historia',    href: 'https://cfotechlatam.com/historia.html' },
      { label: 'Programas de acción', href: 'https://cfotechlatam.com/programas_accion.html' },
    ],
  },
  { label: 'Blog',                 href: 'https://blog.cfotechlatam.com',             external: true },
  { label: 'Casos de éxito',       href: '/',                                          external: false, active: true },
  { label: 'Trabajá con nosotros', href: 'https://cfotechlatam.com/deja_tu_cv.html',  external: true },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 h-16 bg-white shadow-[0_2px_4px_rgba(0,0,0,0.2),0_-1px_1px_rgba(0,0,0,0.02)] md:h-[81px] md:border-b md:border-[#e2e8f0] md:shadow-none">
      <div className="h-full px-4 md:px-10 flex items-center justify-between gap-8">

        {/* Logo */}
        <Link href="/" aria-label="CFO Tech — Ir al inicio de casos de éxito" className="shrink-0">
          <Image
            src="/logo_cfo.png"
            alt="CFO Tech — IT Global Services"
            width={167}
            height={36}
            priority
            className="h-[27.6px] w-auto object-contain md:h-9"
          />
        </Link>

        {/* Nav */}
        <nav aria-label="Navegación principal" className="hidden md:flex flex-1 justify-center self-stretch">
          <ul className="flex items-stretch gap-10">
            {NAV_LINKS.map((link) => (
              <li key={link.label} className="group relative flex items-stretch">
                <Link
                  href={link.href}
                  {...(link.external ? { target: '_self', rel: 'noopener' } : {})}
                  className={[
                    'flex items-center gap-1 text-base font-bold leading-5 transition-colors border-b-[6px]',
                    link.active
                      ? 'text-green-cfo border-green-cfo'
                      : 'text-gray-dark border-transparent hover:text-green-cfo',
                  ].join(' ')}
                >
                  {link.label}
                  {link.dropdown && (
                    <svg
                      aria-hidden="true"
                      className="size-4 shrink-0 transition-transform duration-200 group-hover:rotate-180"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                </Link>

                {/* Dropdown panel */}
                {link.dropdown && (
                  <div className="absolute top-full left-0 pt-1 z-50 invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-150">
                    <div className="bg-white shadow-lg border border-gray-100 py-1 min-w-[200px]">
                      {link.dropdown.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          target="_self"
                          rel="noopener"
                          className="block px-5 py-2.5 text-sm font-medium text-gray-dark hover:text-green-cfo hover:bg-gray-50 transition-colors whitespace-nowrap"
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA */}
        <Link
          href="https://cfotechlatam.com/contacto.html"
          target="_self"
          rel="noopener"
          className="hidden md:inline-flex items-center justify-center shrink-0 bg-green-cfo text-white text-base font-bold leading-5 px-6 py-4 rounded-lg hover:opacity-90 transition-opacity"
        >
          Hablemos de tu proyecto
        </Link>

        <MobileMenu links={NAV_LINKS} ctaLabel="Hablemos de tu proyecto" ctaHref="https://cfotechlatam.com/contacto.html" />
      </div>
    </header>
  );
}
