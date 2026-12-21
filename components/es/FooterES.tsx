import Link from 'next/link';
import { BUSINESS } from '@/lib/es/business';
import { CATEGORIES, categoryPath } from '@/lib/es/services';
import { AREAS_ENABLED } from '@/lib/es/areas';

const linkClass = 'inline-block py-1.5 font-sans font-light text-[13px] text-brand-muted hover:text-brand-primary transition-colors duration-250';

export function FooterES() {
  return (
    <footer className="bg-brand-bg border-t border-brand-border relative z-10">
      <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <Link href="/es-sv" className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-[8px] border border-brand-border bg-brand-surface flex items-center justify-center">
              <span className="font-display text-brand-accent text-[18px] leading-none">T</span>
            </span>
            <span className="font-sans font-light text-[13px] text-brand-muted">Tommy HQ</span>
          </Link>
          <p className="font-mono text-[11px] text-brand-muted mt-5 tracking-wide leading-relaxed max-w-[220px]">
            Sistemas que funcionan aunque tú no estés.
          </p>
        </div>

        <nav aria-label="Servicios">
          <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-brand-accent mb-4">Servicios</div>
          <ul className="flex flex-col gap-1">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={categoryPath(c)} className={linkClass}>
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Empresa">
          <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-brand-accent mb-4">TommyHQ</div>
          <ul className="flex flex-col gap-1">
            <li>
              <Link href="/es-sv/nosotros" className={linkClass}>
                Nosotros
              </Link>
            </li>
            <li>
              <Link href="/es-sv/proyectos" className={linkClass}>
                Proyectos
              </Link>
            </li>
            {AREAS_ENABLED && (
              <li>
                <Link href="/es-sv/zonas" className={linkClass}>
                  Zonas que atendemos
                </Link>
              </li>
            )}
            <li>
              <Link href="/es-sv/contacto" className={linkClass}>
                Contacto
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-brand-accent mb-4">Contacto</div>
          <address className="font-sans font-light text-[13px] text-brand-muted not-italic leading-relaxed flex flex-col gap-1">
            <span className="text-brand-primary font-medium">{BUSINESS.name}</span>
            <span>{BUSINESS.addressLine}</span>
            <a href={BUSINESS.phoneHref} className="hover:text-brand-primary transition-colors">
              {BUSINESS.phoneDisplay}
            </a>
            <a href={`mailto:${BUSINESS.email}`} className="hover:text-brand-primary transition-colors">
              {BUSINESS.email}
            </a>
          </address>
          <p className="font-sans font-light text-[13px] text-brand-muted leading-relaxed mt-4">
            {BUSINESS.hours}
            <br />
            Atendemos San Salvador y todo El Salvador
          </p>
        </div>
      </div>

      <div className="border-t border-brand-border">
        <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12 py-4 flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="font-sans font-light text-[12px] text-brand-muted">
            Todos los derechos reservados &middot; {new Date().getFullYear()}
          </div>
          <div className="flex items-center gap-5">
            <Link href="/es-sv/politicas" className="inline-block py-2 font-sans font-light text-[12px] text-brand-muted hover:text-brand-primary transition-colors">
              Política de privacidad
            </Link>
            <Link href="/es-sv/terminos" className="inline-block py-2 font-sans font-light text-[12px] text-brand-muted hover:text-brand-primary transition-colors">
              Términos y condiciones
            </Link>
          </div>
          <div className="font-sans font-light text-[12px] text-brand-muted">
            Hecho por <span className="text-brand-accent">TommyHQ</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
