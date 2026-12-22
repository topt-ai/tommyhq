import Link from 'next/link';
import { NavbarES } from '@/components/es/NavbarES';
import { FooterES } from '@/components/es/FooterES';
import { Breadcrumbs } from '@/components/es/ContentPageES';
import { BUSINESS } from '@/lib/es/business';
import { pageMetadata } from '@/lib/es/metadata';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/schema';

export const metadata = pageMetadata({
  path: '/es-sv/politicas',
  title: 'Política de Privacidad | TommyHQ',
  description: 'Cómo TommyHQ recopila, usa y protege la información que nos compartes a través de este sitio, WhatsApp y correo.',
});

const UPDATED = '21 de diciembre de 2026';

const SECTIONS: { title: string; paragraphs?: string[]; items?: string[]; after?: string[] }[] = [
  {
    title: 'Quiénes somos',
    paragraphs: [
      `${BUSINESS.name} es una agencia de marketing en ${BUSINESS.city}, ${BUSINESS.country}. Esta política explica qué información recopilamos cuando visitas este sitio o nos contactas, para qué la usamos y qué opciones tienes.`,
    ],
  },
  {
    title: 'Qué información recopilamos',
    paragraphs: ['Solo la que tú nos das cuando llenas un formulario o nos escribes:'],
    items: [
      'Nombre y apellido',
      'Nombre de tu negocio',
      'Correo electrónico y teléfono',
      'Sitio web y enlace de Google Maps de tu negocio, si los compartes',
      'El mensaje que nos escribas',
    ],
  },
  {
    title: 'Para qué la usamos',
    items: [
      'Responder tu consulta y darte seguimiento',
      'Preparar la auditoría o la demo que nos pediste',
      'Enviarte información sobre nuestros servicios, solo si tú la pediste',
    ],
    after: ['No vendemos ni alquilamos tu información a nadie.'],
  },
  {
    title: 'Con quién la compartimos',
    paragraphs: [
      'Usamos proveedores de confianza que nos ayudan a operar el sitio, recibir los formularios y comunicarnos contigo. Solo acceden a la información necesaria para prestar ese servicio.',
      'Si nos escribes por WhatsApp, esa conversación también está sujeta a las políticas de privacidad de WhatsApp.',
    ],
  },
  {
    title: 'Estadísticas del sitio',
    paragraphs: [
      'Usamos Google Analytics para saber cuántas personas visitan el sitio, qué páginas ven y si nos contactan por el formulario, WhatsApp, teléfono o correo. Google Analytics guarda cookies en tu navegador para contar visitas, pero no nos dice tu nombre ni tus datos de contacto. Puedes borrarlas o bloquearlas desde la configuración de tu navegador.',
      'El sitio guarda en tu navegador si prefieres el modo claro u oscuro. Esa preferencia no sale de tu dispositivo.',
    ],
  },
  {
    title: 'Cuánto tiempo la guardamos',
    paragraphs: [
      'Guardamos tu información mientras sea útil para atender tu consulta o mientras trabajemos juntos. Puedes pedirnos que la borremos en cualquier momento.',
    ],
  },
  {
    title: 'Tus derechos',
    paragraphs: [
      `Puedes pedirnos ver, corregir o eliminar la información que tenemos sobre ti. Escríbenos a ${BUSINESS.email} o al ${BUSINESS.phoneDisplay} y lo resolvemos.`,
    ],
  },
  {
    title: 'Cambios a esta política',
    paragraphs: ['Si cambiamos esta política, publicaremos la nueva versión en esta misma página con la fecha de actualización.'],
  },
];

const crumbs = [
  { name: 'Inicio', path: '/es-sv' },
  { name: 'Política de privacidad', path: '/es-sv/politicas' },
];

export default function PoliticasPage() {
  return (
    <main className="flex flex-col w-full relative">
      <NavbarES />
      <section className="bg-brand-bg pt-36 md:pt-44 pb-24">
        <div className="w-full max-w-[760px] mx-auto px-6 md:px-12">
          <Breadcrumbs crumbs={crumbs} />
          <h1 className="font-display text-brand-primary text-[44px] md:text-[56px] leading-tight">Política de privacidad</h1>
          <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-brand-muted mt-4 mb-14">
            Última actualización: {UPDATED}
          </p>

          <div className="flex flex-col gap-12">
            {SECTIONS.map((s) => (
              <div key={s.title}>
                <h2 className="font-display text-brand-primary text-[26px] md:text-[30px] leading-tight mb-4">{s.title}</h2>
                {s.paragraphs?.map((p) => (
                  <p key={p} className="font-sans font-light text-[16px] text-brand-muted leading-[1.75] mb-4">
                    {p}
                  </p>
                ))}
                {s.items && (
                  <ul className="flex flex-col gap-2 mb-4">
                    {s.items.map((item) => (
                      <li key={item} className="flex gap-3 font-sans font-light text-[16px] text-brand-muted leading-[1.6]">
                        <span className="text-brand-accent" aria-hidden="true">—</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
                {s.after?.map((p) => (
                  <p key={p} className="font-sans font-light text-[16px] text-brand-muted leading-[1.75]">
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>

          <p className="font-sans font-light text-[16px] text-brand-muted leading-[1.75] mt-14 pt-8 border-t border-brand-border">
            ¿Dudas? <Link href="/es-sv/contacto" className="text-brand-accent hover:underline">Contáctanos</Link>.
          </p>
        </div>
      </section>
      <FooterES />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </main>
  );
}
