import { NavbarES } from '@/components/es/NavbarES';
import { ContactES } from '@/components/es/ContactES';
import { FooterES } from '@/components/es/FooterES';
import { AreasStripES } from '@/components/es/AreasStripES';
import { MapES } from '@/components/es/MapES';
import { BUSINESS } from '@/lib/es/business';
import { pageMetadata } from '@/lib/es/metadata';
import { Breadcrumbs } from '@/components/es/ContentPageES';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbSchema, webPageSchema } from '@/lib/schema';

const DESCRIPTION =
  'Escríbenos por WhatsApp, llámanos o déjanos tus datos. TommyHQ, agencia de marketing en Century Tower, San Salvador. Lunes a sábado.';
const crumbs = [
  { name: 'Inicio', path: '/es-sv' },
  { name: 'Contacto', path: '/es-sv/contacto' },
];

export const metadata = pageMetadata({
  path: '/es-sv/contacto',
  title: 'Contacto | Agencia de Marketing en San Salvador | TommyHQ',
  description: DESCRIPTION,
  shareTitle: 'Contacto | TommyHQ, agencia de marketing en San Salvador',
});

const ROWS = [
  { label: 'Dirección', value: BUSINESS.addressLine },
  { label: 'Teléfono', value: BUSINESS.phoneDisplay, href: BUSINESS.phoneHref },
  { label: 'WhatsApp', value: BUSINESS.phoneDisplay, href: BUSINESS.whatsappUrl, external: true },
  { label: 'Correo', value: BUSINESS.email, href: `mailto:${BUSINESS.email}` },
  { label: 'Horario', value: BUSINESS.hours },
];

export default function ContactoPage() {
  return (
    <main className="flex flex-col w-full relative">
      <NavbarES />

      <section className="bg-brand-bg pt-36 md:pt-44 pb-20">
        <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <Breadcrumbs crumbs={crumbs} />
            <h1 className="font-mono text-[11px] font-normal uppercase tracking-[0.15em] text-brand-accent mb-6">
              Contacto de TommyHQ, agencia de marketing en San Salvador
            </h1>
            <p className="font-display italic text-brand-primary text-[44px] md:text-[68px] leading-[1.08]">
              Hablemos de tu negocio.
            </p>
            <p className="font-sans font-light text-[18px] text-brand-muted max-w-[520px] mt-8 leading-relaxed">
              Escríbenos por WhatsApp para una respuesta rápida, o deja tus datos abajo y te contactamos.
            </p>
          </div>

          <address className="not-italic self-end rounded-[16px] border border-brand-border p-6 md:p-8">
            <div className="font-display text-[24px] text-brand-primary mb-6">{BUSINESS.name}</div>
            <dl className="flex flex-col gap-4">
              {ROWS.map((row) => (
                <div key={row.label} className="grid grid-cols-[90px_1fr] gap-4">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-brand-muted pt-[3px]">{row.label}</dt>
                  <dd className="font-sans font-light text-[15px] text-brand-primary">
                    {row.href ? (
                      <a
                        href={row.href}
                        {...(row.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                        className="hover:text-brand-accent transition-colors"
                      >
                        {row.value}
                      </a>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </address>
        </div>
      </section>

      <ContactES />
      <MapES />
      <AreasStripES />
      <FooterES />
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={webPageSchema({ path: '/es-sv/contacto', name: 'Contacto | TommyHQ', description: DESCRIPTION, type: 'ContactPage' })} />
    </main>
  );
}
