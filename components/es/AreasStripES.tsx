import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { AREAS, AREAS_ENABLED, areaPath } from '@/lib/es/areas';

// "Zonas que atendemos": links to every area page (home, contact and service pages).
export function AreasStripES() {
  if (!AREAS_ENABLED) return null;
  return (
    <section className="bg-brand-bg py-16 border-t border-brand-border">
      <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
        <div className="shrink-0">
          <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-brand-accent mb-2">Zonas que atendemos</div>
          <p className="font-sans font-light text-[15px] text-brand-muted max-w-[320px]">
            Estamos en San Salvador y trabajamos con negocios de todo El Salvador.
          </p>
        </div>
        <ul className="flex flex-wrap gap-3">
          <li>
            <Link
              href="/es-sv"
              className="flex items-center gap-2 rounded-full border border-brand-accent/40 bg-brand-accent/10 px-4 py-2 font-sans text-[14px] text-brand-primary"
            >
              <MapPin size={14} className="text-brand-accent" aria-hidden="true" />
              San Salvador
            </Link>
          </li>
          {AREAS.map((a) => (
            <li key={a.slug}>
              <Link
                href={areaPath(a)}
                className="flex items-center gap-2 rounded-full border border-brand-border hover:border-brand-border-hover px-4 py-2 font-sans text-[14px] text-brand-muted hover:text-brand-primary transition-colors"
              >
                <MapPin size={14} aria-hidden="true" />
                {a.name}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/es-sv/zonas"
              className="flex items-center gap-2 px-2 py-2 font-sans text-[14px] text-brand-accent hover:underline"
            >
              Ver todas →
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
