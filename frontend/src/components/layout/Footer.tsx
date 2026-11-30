import Link from 'next/link';
import Image from 'next/image';
import { getClientLogos, getFooterNavigation, getStrapiMediaURL } from '@/lib/strapi';
import type { FooterNavigationSection, FooterContactInfo } from '@/types/strapi';
import LanguageSwitcher from '@/components/layout/LanguageSwitcher';

const STATIC_CLIENT_LOGOS = [
  { gray: '/clientes/andreani_logo.png',    color: '/clientes/andreani_logo_color.png',    alt: 'Andreani' },
  { gray: '/clientes/aon_logo.png',         color: '/clientes/aon_logo_color.png',         alt: 'AON' },
  { gray: '/clientes/banco_sol_logo.png',   color: '/clientes/banco_sol_logo_color.png',   alt: 'Banco Sol' },
  { gray: '/clientes/bbva_logo.png',        color: '/clientes/bbva_logo_color.png',        alt: 'BBVA' },
  { gray: '/clientes/bimbo_logo.png',       color: '/clientes/bimbo_logo_color.png',       alt: 'Grupo Bimbo' },
  { gray: '/clientes/claro_logo.png',       color: '/clientes/claro_logo_color.png',       alt: 'Claro' },
  { gray: '/clientes/coelsa_logo.png',      color: '/clientes/coelsa_logo_color.png',      alt: 'Coelsa' },
  { gray: '/clientes/dguiaf_logo.png',      color: '/clientes/dguiaf_logo_color.png',      alt: 'DGUIAF' },
  { gray: '/clientes/fravega_logo.png',     color: '/clientes/fravega_logo_color.png',     alt: 'Frávega Tech' },
  { gray: '/clientes/galicia_logo.png',     color: '/clientes/galicia_logo_color.png',     alt: 'Banco Galicia' },
  { gray: '/clientes/Infobae_logo.png',     color: '/clientes/Infobae_logo_color.png',     alt: 'Infobae' },
  { gray: '/clientes/lacaja_logo.png',      color: '/clientes/lacaja_logo_color.png',      alt: 'La Caja' },
  { gray: '/clientes/life_logo.png',        color: '/clientes/life_logo_color.png',        alt: 'Life' },
  { gray: '/clientes/macro_logo.png',       color: '/clientes/macro_logo_color.png',       alt: 'Banco Macro' },
  { gray: '/clientes/medife_logo.png',      color: '/clientes/medife_logo_color.png',      alt: 'Medife' },
  { gray: '/clientes/nacion_logo.png',      color: '/clientes/nacion_logo_color.png',      alt: 'Banco Nación' },
  { gray: '/clientes/patagonia_logo.png',   color: '/clientes/patagonia_logo_color.png',   alt: 'Banco Patagonia' },
  { gray: '/clientes/pwc_logo.png',         color: '/clientes/pwc_logo_color.png',         alt: 'PwC' },
  { gray: '/clientes/redlink_logo.png',     color: '/clientes/redlink_logo_color.png',     alt: 'Red Link' },
  { gray: '/clientes/roche_logo.png',       color: '/clientes/roche_logo_color.png',       alt: 'Roche' },
  { gray: '/clientes/supervielle_logo.png', color: '/clientes/supervielle_logo_color.png', alt: 'Supervielle' },
];

const FALLBACK_SECTIONS: FooterNavigationSection[] = [
  {
    id: 0,
    title: 'Empresa',
    links: [
      { id: 0, label: 'Nosotros',              url: 'https://cfotechlatam.com/historia.html',         isExternal: false, badge: null },
      { id: 1, label: 'Nuestra cultura',       url: 'https://cfotechlatam.com/programas_accion.html', isExternal: false, badge: null },
      { id: 2, label: 'Blog',                  url: 'https://blog.cfotechlatam.com',                  isExternal: true,  badge: null },
      { id: 3, label: 'Casos de éxito',        url: '/',                                              isExternal: false, badge: null },
      { id: 4, label: 'Trabajá con nosotros',  url: 'https://cfotechlatam.com/deja_tu_cv.html',       isExternal: false, badge: 'HIRING' },
    ],
  },
  {
    id: 1,
    title: 'Servicios',
    links: [
      { id: 0, label: 'AI Delivery Hub', url: 'https://cfotechlatam.com/delivery_center.html',     isExternal: false, badge: null },
      { id: 1, label: 'Outsourcing',     url: 'https://cfotechlatam.com/outsourcing.html',          isExternal: false, badge: null },
      { id: 2, label: 'Staffing IT',     url: 'https://cfotechlatam.com/busqueda_y_seleccion.html', isExternal: false, badge: null },
    ],
  },
];

const FALLBACK_CONTACT: FooterContactInfo = {
  email: 'info@cfotechlatam.com',
  addressLabel: 'Argentina',
  addressDetails: 'Av. Chiclana 3345.\nPiso 8 - Torre 2, CABA.',
  ctaLabel: 'Hablemos de tu proyecto',
  ctaUrl: 'https://cfotechlatam.com/contacto.html',
};

// El diseño mobile muestra además la sede de Chile (el desktop solo Argentina).
const MOBILE_EXTRA_ADDRESS = { label: 'Chile', details: 'Antonio Vatas 303, Of. 906 9P, Providencia' };

const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/cfotechlatam/',
    icon: (
      <svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/cfo-tech-latam/',
    icon: (
      <svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@cfotechitglobalservices',
    icon: (
      <svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

const LEGAL_LINKS = [
  { label: 'Privacidad',          href: 'https://cfotechlatam.com/politica_privacidad.html' },
  { label: 'Política de Cookies', href: 'https://cfotechlatam.com/politica_cookies.html' },
  { label: 'Aviso legal',         href: 'https://cfotechlatam.com/aviso-legal.html' },
];

export default async function Footer() {
  const [strapiLogos, footerNav] = await Promise.all([
    getClientLogos(),
    getFooterNavigation(),
  ]);

  const logos = strapiLogos.length > 0
    ? strapiLogos.map((l) => ({ gray: getStrapiMediaURL(l.logo.url) ?? '', color: getStrapiMediaURL(l.logo.url) ?? '', alt: l.name }))
    : STATIC_CLIENT_LOGOS;

  const sections = footerNav?.sections?.length ? footerNav.sections : FALLBACK_SECTIONS;
  const contact = footerNav?.contact ?? FALLBACK_CONTACT;

  const iconSize = 'size-[35px] rounded-full bg-[#535c61] flex items-center justify-center text-white hover:bg-white/30 transition-colors';

  return (
    <footer>

      {/* ── Carrusel logos clientes ───────────────────────────────── */}
      <section
        className="border-y border-grey-30 bg-white py-[50px] lg:border-t-0 lg:border-gray-100 lg:py-12"
        aria-label="Empresas que confían en CFO Tech"
      >
        <div className="max-w-container mx-auto px-[17px] md:px-12 lg:px-20">
          <p className="mx-auto mb-10 w-[286px] text-center text-2xl font-bold leading-7 tracking-[-1.44px] text-[#131126] lg:mb-8 lg:w-auto lg:text-section-h2 lg:tracking-normal lg:text-[#1B2A3B]">
            Algunas de las empresas que confían en nosotros
          </p>
          <div
            className="overflow-hidden"
            style={{
              maskImage: 'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
            }}
          >
            <div
              className="flex items-center gap-[10.6px] animate-marquee hover:[animation-play-state:paused] lg:gap-10"
              style={{ width: 'max-content' }}
            >
              {[...logos, ...logos].map((logo, i) => (
                <div
                  key={i}
                  className="group relative h-[29px] w-[87px] shrink-0 cursor-default lg:h-10 lg:w-[120px]"
                  title={logo.alt}
                >
                  <Image
                    src={logo.gray}
                    alt={logo.alt}
                    fill
                    sizes="120px"
                    className="object-contain grayscale opacity-50 transition-opacity duration-300 group-hover:opacity-0"
                  />
                  <Image
                    src={logo.color}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="120px"
                    className="object-contain opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer (Figma: Footer / Mobile_Footer) ────────────────── */}
      <div className="bg-footer-bg py-6 text-white lg:py-10">
        <div className="max-w-container mx-auto px-4 md:px-12 lg:px-20">

          <div className="flex flex-col gap-6 border-t border-white/20 pt-4 lg:flex-row lg:items-start lg:justify-between lg:gap-8 lg:border-t-0 lg:pt-0">

            {/* Logo + tagline + redes */}
            <div className="flex flex-col gap-[30px] lg:gap-[30px]">
              <div className="flex flex-col gap-1 lg:gap-2">
                <Image
                  src="/Logo_cfo_footer.svg"
                  alt="CFO Tech — IT Global Services"
                  width={167}
                  height={36}
                  className="mb-1 object-contain self-start lg:mb-6"
                />
                <p className="w-[276px] text-xs leading-[22.05px] text-white">
                  Más de 10 años impulsando la transformación digital con innovación, experiencia y soluciones tecnológicas de valor.
                </p>
                <div className="mt-2 flex items-center gap-7 lg:gap-[23px]">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className={iconSize}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Secciones de navegación (Strapi) — 2 columnas en mobile */}
            <div className="grid grid-cols-2 gap-6 lg:contents">
              {sections.map((section) => (
                <div key={section.id} className="flex flex-col gap-6 lg:gap-10">
                  <h3 className="text-lg font-bold leading-6 underline lg:text-2xl lg:leading-[22px]">
                    {section.title}
                  </h3>
                  <ul className="flex flex-col gap-1 text-base leading-6 lg:gap-2 lg:text-sm lg:leading-[22px]">
                    {section.links.map((link) => (
                      <li key={link.id}>
                        <Link
                          href={link.url}
                          target={link.isExternal ? '_blank' : undefined}
                          rel={link.isExternal ? 'noopener noreferrer' : undefined}
                          className="inline-flex items-center gap-2 hover:underline"
                        >
                          {link.label}
                          {link.badge && (
                            <span
                              className="hidden items-center rounded-full border px-3 text-[10px] font-bold leading-[17px] lg:inline-flex"
                              style={{ backgroundColor: '#E6F4FD', color: '#3481F3', borderColor: '#E6F4FD' }}
                            >
                              {link.badge}
                            </span>
                          )}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Contacto */}
            <div className="flex flex-col gap-6 lg:gap-10">
              <h3 className="text-lg font-bold leading-6 underline lg:text-2xl lg:leading-[22px]">Contacto</h3>
              <div className="flex flex-col gap-6 lg:gap-2">
                {contact.email && (
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-base leading-6 underline lg:text-sm lg:leading-[22px]"
                  >
                    {contact.email}
                  </a>
                )}
                {(contact.addressLabel || contact.addressDetails) && (
                  <p className="whitespace-pre-line text-base leading-6 lg:text-sm lg:leading-[22px]">
                    {contact.addressLabel && <strong>{contact.addressLabel}: </strong>}
                    {contact.addressDetails}
                  </p>
                )}
                {contact.ctaLabel && (
                  <Link
                    href={contact.ctaUrl ?? '#'}
                    className="flex items-center justify-center rounded-lg border border-white px-6 py-4 text-base font-bold leading-5 text-white transition-colors hover:bg-white hover:text-footer-bg"
                  >
                    {contact.ctaLabel}
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Divisor */}
          <div className="my-4 border-t border-white/20 lg:my-4" />

          {/* Sede de Chile (solo diseño mobile) */}
          <p className="px-0 py-1 text-center text-[13px] leading-6 lg:hidden">
            <span className="font-semibold">{MOBILE_EXTRA_ADDRESS.label}: </span>
            {MOBILE_EXTRA_ADDRESS.details}
          </p>

          {/* Legales + idioma + ISO */}
          <div className="flex flex-col items-center gap-6 lg:gap-0">
            <ul className="mt-4 flex items-center justify-center gap-[37px] text-[10px] leading-5 lg:hidden">
              {LEGAL_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex w-full flex-col items-center gap-6 lg:flex-row-reverse lg:items-center lg:justify-between lg:py-4">
              <LanguageSwitcher />
              <Image
                src="/iso_logo.svg"
                alt="Certificación ISO 9001"
                width={142}
                height={53}
                className="h-[46px] w-auto object-contain lg:h-[53px]"
              />
            </div>

            {/* Copyright + legales (desktop) */}
            <div className="hidden w-full items-center justify-between text-[11px] leading-[22px] lg:flex">
              <p className="font-semibold">
                © 2015 - {new Date().getFullYear()} CFOTech IT Global Services | Todos los derechos reservados
              </p>
              <ul className="flex items-center gap-10">
                {LEGAL_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="underline hover:text-white/80">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <p className="pb-2 text-center text-[11px] font-semibold leading-[22px] lg:hidden">
              © 2015 - {new Date().getFullYear()} CFOTech IT Global Services
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
