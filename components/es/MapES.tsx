import { BUSINESS } from '@/lib/es/business';

// The Google Business Profile map, so visitors and Google connect the site with the listing.
export function MapES() {
  return (
    <section className="bg-brand-bg py-16 border-t border-brand-border">
      <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 items-start">
        <div>
          <h2 className="font-mono text-[11px] font-normal uppercase tracking-[0.15em] text-brand-accent mb-3">
            Ubicación de TommyHQ en San Salvador
          </h2>
          <p className="font-sans font-light text-[15px] text-brand-muted leading-relaxed">
            {BUSINESS.addressLine}.
          </p>
          <a
            href={BUSINESS.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-block mt-4 font-sans text-[14px] text-brand-accent hover:underline"
          >
            Ver TommyHQ en Google Maps
          </a>
        </div>
        <div className="rounded-[16px] overflow-hidden border border-brand-border aspect-[4/3] md:aspect-[16/7]">
          <iframe
            src={BUSINESS.mapEmbedUrl}
            title="Mapa de TommyHQ, Century Tower, San Salvador"
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
