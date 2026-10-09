'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ChevronDown, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { BUSINESS } from '@/lib/es/business';
import { CATEGORIES, categoryPath } from '@/lib/es/services';
import { AREAS_ENABLED } from '@/lib/es/areas';
import { ThemeToggle } from '@/components/ThemeToggle';

const WHATSAPP_URL = BUSINESS.whatsappUrl;

export function NavbarES() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  // Close the mobile menu after navigating.
  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Every page ends with the contact form; fall back to the contact page just in case.
  const goToContact = () => {
    setMenuOpen(false);
    const el = document.getElementById('contacto');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    else router.push('/es-sv/contacto');
  };

  return (
    <>
    <nav
      className={cn(
        'fixed top-6 left-1/2 -translate-x-1/2 z-50 rounded-full transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] items-center px-4 py-2 flex gap-4 sm:gap-8 max-w-[calc(100vw-24px)]',
        scrolled
          ? 'bg-brand-glass/85 backdrop-blur-[12px] border border-brand-border'
          : menuOpen
            ? 'bg-brand-glass/95 backdrop-blur-[12px] border border-brand-border'
            : 'bg-transparent border border-transparent'
      )}
    >
      <Link
        href="/es-sv"
        className="py-2 text-[16px] tracking-[0.04em] text-brand-primary whitespace-nowrap font-brand"
        style={{ fontWeight: 500 }}
      >
        Tommy HQ
      </Link>
      <div className="hidden md:flex items-center gap-6">
        <div className="relative group">
          <Link
            href="/es-sv#servicios"
            className="flex items-center gap-1 font-sans font-normal text-[14px] text-brand-muted hover:text-brand-primary transition-colors duration-250"
          >
            Servicios
            <ChevronDown size={14} aria-hidden="true" />
          </Link>
          <div className="absolute left-1/2 -translate-x-1/2 top-full pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200">
            <ul className="min-w-[220px] rounded-[14px] border border-brand-border bg-brand-glass/95 backdrop-blur-[12px] p-2">
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={categoryPath(c)}
                    className="block rounded-[10px] px-4 py-2.5 font-sans text-[14px] text-brand-muted hover:text-brand-primary hover:bg-glass-fill-strong transition-colors"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Link
          href="/es-sv/proyectos"
          className="font-sans font-normal text-[14px] text-brand-muted hover:text-brand-primary transition-colors duration-250"
        >
          Proyectos
        </Link>
        {AREAS_ENABLED && (
          <Link
            href="/es-sv/zonas"
            className="font-sans font-normal text-[14px] text-brand-muted hover:text-brand-primary transition-colors duration-250"
          >
            Zonas
          </Link>
        )}
        <Link
          href="/es-sv/nosotros"
          className="font-sans font-normal text-[14px] text-brand-muted hover:text-brand-primary transition-colors duration-250"
        >
          Nosotros
        </Link>
      </div>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Escríbenos por WhatsApp"
        className="flex items-center justify-center w-[34px] h-[34px] rounded-full border border-brand-border text-[#4ADE80] hover:border-brand-border-hover hover:text-[#6EEB9E] transition-colors duration-250 shrink-0"
      >
        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91C21.96 6.45 17.5 2 12.04 2Zm5.83 14.13c-.25.7-1.24 1.28-2.03 1.45-.54.11-1.25.2-3.63-.78-3.05-1.26-5.01-4.36-5.16-4.56-.15-.2-1.23-1.64-1.23-3.13s.77-2.22 1.05-2.52c.25-.28.62-.4.99-.4.12 0 .23 0 .32.01.28.01.42-.02.65.5.28.63.95 2.16 1.03 2.32.08.16.13.35.03.56-.1.2-.15.32-.3.5-.15.18-.31.4-.44.53-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.37 2.46 1.52.31.15.49.13.67-.08.18-.2.77-.9.98-1.21.2-.3.4-.25.68-.15.28.1 1.79.85 2.1 1.01.31.15.51.23.59.36.08.13.08.75-.17 1.45Z" />
        </svg>
      </a>
      <div className="hidden md:flex">
        <ThemeToggle toLightLabel="Cambiar a modo claro" toDarkLabel="Cambiar a modo oscuro" />
      </div>
      <button
        onClick={goToContact}
        className="rounded-full bg-brand-hover text-white font-sans font-medium text-[13px] px-[20px] py-[8px] transition-all duration-250 hover:bg-brand-btn-hover hover:shadow-[0_0_20px_rgba(201,113,122,0.3)] whitespace-nowrap cursor-pointer"
      >
        <span className="hidden sm:inline">Agenda una llamada</span>
        <span className="sm:hidden">Agendar</span>
      </button>
      <button
        type="button"
        onClick={() => setMenuOpen((o) => !o)}
        aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={menuOpen}
        aria-controls="menu-movil"
        className="md:hidden flex items-center justify-center w-[34px] h-[34px] rounded-full border border-brand-border text-brand-primary shrink-0 cursor-pointer"
      >
        {menuOpen ? <X size={17} /> : <Menu size={17} />}
      </button>
    </nav>

    <div
      id="menu-movil"
      className={cn(
        'md:hidden fixed left-3 right-3 top-[84px] z-40 rounded-[20px] border border-brand-border bg-brand-glass/95 backdrop-blur-[12px] p-3 max-h-[calc(100dvh-100px)] overflow-y-auto transition-all duration-300',
        menuOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-2 invisible'
      )}
    >
      <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-brand-accent px-4 pt-3 pb-2">Servicios</div>
      <ul>
        {CATEGORIES.map((c) => (
          <li key={c.slug}>
            <Link href={categoryPath(c)} onClick={() => setMenuOpen(false)} className="block rounded-[12px] px-4 py-3 font-sans text-[16px] text-brand-primary hover:bg-glass-fill-strong">
              {c.name}
            </Link>
          </li>
        ))}
      </ul>
      <div className="h-px bg-brand-border my-2 mx-4" />
      <ul>
        {[
          { href: '/es-sv/proyectos', label: 'Proyectos' },
          ...(AREAS_ENABLED ? [{ href: '/es-sv/zonas', label: 'Zonas que atendemos' }] : []),
          { href: '/es-sv/nosotros', label: 'Nosotros' },
          { href: '/es-sv/contacto', label: 'Contacto' },
        ].map((l) => (
          <li key={l.href}>
            <Link href={l.href} onClick={() => setMenuOpen(false)} className="block rounded-[12px] px-4 py-3 font-sans text-[16px] text-brand-muted hover:text-brand-primary hover:bg-glass-fill-strong">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between px-4 pt-4 pb-2 mt-2 border-t border-brand-border">
        <span className="font-sans text-[14px] text-brand-muted">Tema</span>
        <ThemeToggle toLightLabel="Cambiar a modo claro" toDarkLabel="Cambiar a modo oscuro" />
      </div>
    </div>
    </>
  );
}
