import Link from 'next/link';
import { NavbarES } from '@/components/es/NavbarES';
import { FooterES } from '@/components/es/FooterES';
import { Breadcrumbs } from '@/components/es/ContentPageES';
import { BUSINESS } from '@/lib/es/business';
import { pageMetadata } from '@/lib/es/metadata';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/schema';

export const metadata = pageMetadata({
  path: '/es-sv/terminos',
  title: 'Términos y Condiciones | TommyHQ',
  description: 'Las reglas de uso de este sitio y cómo trabajamos los proyectos de TommyHQ: cotizaciones, pagos, entregas y propiedad del trabajo.',
});

const UPDATED = '21 de diciembre de 2026';

const SECTIONS: { title: string; paragraphs?: string[]; items?: string[]; after?: string[] }[] = [
  {
    title: 'Quiénes somos',
    paragraphs: [
      `${BUSINESS.name} es una agencia de marketing en ${BUSINESS.city}, ${BUSINESS.country}. Al usar este sitio aceptas estos términos. Si no estás de acuerdo con ellos, te pedimos no usarlo.`,
    ],
  },
  {
    title: 'Uso del sitio',
    paragraphs: [
      'Puedes navegar el sitio, leer su contenido y contactarnos libremente. No está permitido copiar el diseño, los textos o las imágenes para usarlos como propios, ni usar el sitio para enviar spam o información falsa en los formularios.',
    ],
  },
  {
    title: 'Cotizaciones y propuestas',
    paragraphs: [
      'Cada proyecto se cotiza por separado. El precio, lo que incluye, los tiempos de entrega y la forma de pago quedan por escrito en la propuesta que te enviamos antes de empezar. Lo que diga esa propuesta manda sobre cualquier texto general de este sitio.',
    ],
  },
  {
    title: 'Pagos',
    paragraphs: [
      'Los pagos se hacen según lo acordado en la propuesta. Los servicios mensuales se cobran por adelantado y puedes cancelarlos cuando quieras, avisándonos antes del siguiente cobro.',
    ],
  },
  {
    title: 'Lo que necesitamos de ti',
    items: [
      'Información correcta de tu negocio: nombre, dirección, teléfono, servicios y precios',
      'Los accesos que el proyecto requiera, como tu dominio o tu perfil de Google, siempre como administrador invitado y nunca con tu contraseña',
      'Fotos, logotipo y textos que quieras usar, con permiso para publicarlos',
      'Respuestas a tiempo para no atrasar la entrega',
    ],
  },
  {
    title: 'Propiedad del trabajo',
    paragraphs: [
      'Una vez pagado el proyecto, el sitio web, los textos y el material hechos para ti son tuyos. Tu perfil de Google, tus redes y tu dominio siempre están a tu nombre. Podemos mostrar el proyecto terminado en nuestro portafolio, salvo que nos pidas que no lo hagamos.',
    ],
  },
  {
    title: 'Resultados en Google y otras plataformas',
    paragraphs: [
      'Trabajamos para que tu negocio aparezca más arriba en Google, Google Maps y en las respuestas de herramientas de IA, pero esas plataformas son de terceros y cambian sus reglas sin avisar. Por eso no prometemos una posición exacta en una fecha exacta. Lo que sí hacemos es mostrarte el avance con datos reales.',
    ],
  },
  {
    title: 'Responsabilidad',
    paragraphs: [
      'Hacemos nuestro mejor trabajo, pero no respondemos por fallas de servicios de terceros como hosting, plataformas de anuncios o redes sociales, ni por cambios que otras personas hagan a tu sitio o a tus perfiles.',
    ],
  },
  {
    title: 'Privacidad',
    paragraphs: ['El uso de tus datos lo explica nuestra política de privacidad.'],
  },
  {
    title: 'Ley aplicable',
    paragraphs: ['Estos términos se rigen por las leyes de El Salvador.'],
  },
  {
    title: 'Cambios a estos términos',
    paragraphs: [
      `Si cambiamos estos términos, publicaremos la nueva versión en esta misma página con la fecha de actualización. Para cualquier duda escríbenos a ${BUSINESS.email} o al ${BUSINESS.phoneDisplay}.`,
    ],
  },
];

const crumbs = [
  { name: 'Inicio', path: '/es-sv' },
  { name: 'Términos y condiciones', path: '/es-sv/terminos' },
];

export default function TerminosPage() {
  return (
    <main className="flex flex-col w-full relative">
      <NavbarES />
      <section className="bg-brand-bg pt-36 md:pt-44 pb-24">
        <div className="w-full max-w-[760px] mx-auto px-6 md:px-12">
          <Breadcrumbs crumbs={crumbs} />
          <h1 className="font-display text-brand-primary text-[44px] md:text-[56px] leading-tight">Términos y condiciones</h1>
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
            Lee también nuestra <Link href="/es-sv/politicas" className="text-brand-accent hover:underline">política de privacidad</Link>, o <Link href="/es-sv/contacto" className="text-brand-accent hover:underline">contáctanos</Link> si tienes dudas.
          </p>
        </div>
      </section>
      <FooterES />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </main>
  );
}
