import Link from 'next/link';
import { NavbarES } from '@/components/es/NavbarES';
import { ContactES } from '@/components/es/ContactES';
import { FooterES } from '@/components/es/FooterES';
import { CATEGORIES, categoryPath } from '@/lib/es/services';
import { pageMetadata } from '@/lib/es/metadata';
import { Breadcrumbs } from '@/components/es/ContentPageES';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbSchema, webPageSchema } from '@/lib/schema';

const DESCRIPTION =
  'Conoce a TommyHQ, agencia de marketing en San Salvador. Hablas directo con quien construye tu sitio, tu SEO local y tus automatizaciones.';
const crumbs = [
  { name: 'Inicio', path: '/es-sv' },
  { name: 'Nosotros', path: '/es-sv/nosotros' },
];

export const metadata = pageMetadata({
  path: '/es-sv/nosotros',
  title: 'Nosotros | Agencia de Marketing en San Salvador | TommyHQ',
  description: DESCRIPTION,
  shareTitle: 'Sobre TommyHQ | Agencia de marketing en San Salvador',
});

const PRINCIPLES = [
  'Primero entendemos tu negocio y a tus clientes',
  'Te decimos con honestidad qué te conviene y qué no',
  'Te mostramos avances pronto, no hasta el final',
  'Te mantenemos al tanto de los avances',
  'Nada se publica sin tu aprobación',
];

export default function NosotrosPage() {
  return (
    <main className="flex flex-col w-full relative">
      <NavbarES />

      <section className="bg-brand-bg pt-36 md:pt-44 pb-20">
        <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-12 items-center">
          <div>
            <Breadcrumbs crumbs={crumbs} />
            <h1 className="font-mono text-[11px] font-normal uppercase tracking-[0.15em] text-brand-accent mb-6">
              Sobre TommyHQ, agencia de marketing en San Salvador
            </h1>
            <p className="font-display italic text-brand-primary text-[44px] md:text-[68px] leading-[1.08]">
              Sin intermediarios. Sin vendedores.
            </p>
            <p className="font-sans font-light text-[18px] text-brand-muted max-w-[560px] mt-8 leading-relaxed">
              Cuando nos escribes, hablas con la persona que va a hacer el trabajo. No con un representante de ventas ni
              con un coordinador.
            </p>
          </div>
          <img
            src="/assets/tommy-portrait.webp"
            alt="Tommy, fundador de TommyHQ"
            className="w-full max-w-[420px] aspect-[4/5] object-cover rounded-[20px] border border-brand-border justify-self-center lg:justify-self-end"
          />
        </div>
      </section>

      <section className="bg-brand-bg py-16 md:py-20 border-t border-brand-border">
        <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-6 md:gap-16">
          <h2 className="font-display text-brand-primary text-[30px] md:text-[38px] leading-tight">Quiénes somos</h2>
          <div className="flex flex-col gap-5 font-sans font-light text-[17px] text-brand-muted leading-[1.75]">
            <p>
              TommyHQ es una agencia de marketing en San Salvador. Ayudamos a negocios locales a aparecer en Google, a
              tener un sitio que trae clientes y a dejar de perder oportunidades por no responder a tiempo.
            </p>
            <p>
              Hablas siempre con una sola persona: la misma que diseña, construye y da seguimiento a tu proyecto de principio
              a fin. El trato es personal, las respuestas son directas y no tienes que explicarle tu negocio a alguien nuevo
              cada vez.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-brand-bg py-16 md:py-20 border-t border-brand-border">
        <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-6 md:gap-16">
          <h2 className="font-display text-brand-primary text-[30px] md:text-[38px] leading-tight">Cómo trabajamos</h2>
          <ul className="flex flex-col gap-3">
            {PRINCIPLES.map((p) => (
              <li key={p} className="flex gap-3 font-sans font-light text-[17px] text-brand-muted leading-[1.6]">
                <span className="text-brand-accent mt-[2px]" aria-hidden="true">
                  —
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-brand-bg py-16 md:py-20 border-t border-brand-border">
        <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-6 md:gap-16">
          <h2 className="font-display text-brand-primary text-[30px] md:text-[38px] leading-tight">Lo que hacemos</h2>
          <div className="flex flex-col gap-5 font-sans font-light text-[17px] text-brand-muted leading-[1.75]">
            <p>
              Ayudamos a que los negocios aparezcan en Google, tengan un sitio que trae clientes, lleguen a más gente con
              anuncios y dejen de perder tiempo en tareas que se pueden automatizar.
            </p>
            <ul className="flex flex-wrap gap-3">
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={categoryPath(c)}
                    className="inline-block font-sans text-[14px] border border-brand-border hover:border-brand-border-hover text-brand-primary rounded-full px-4 py-2 transition-colors"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ContactES />
      <FooterES />
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={webPageSchema({ path: '/es-sv/nosotros', name: 'Sobre TommyHQ', description: DESCRIPTION, type: 'AboutPage' })} />
    </main>
  );
}
