import { ContentPageES } from '@/components/es/ContentPageES';
import { faqSchema } from '@/lib/schema';
import { notFound } from 'next/navigation';
import { AREAS, AREAS_ENABLED, areaPath } from '@/lib/es/areas';
import { pageMetadata } from '@/lib/es/metadata';

export const metadata = pageMetadata({
  path: '/es-sv/zonas',
  title: 'Zonas que Atendemos | Agencia de Marketing en San Salvador y Alrededores | TommyHQ',
  description:
    'Desde San Salvador trabajamos con negocios de Santa Tecla, Antiguo Cuscatlán, Soyapango, Mejicanos y todo El Salvador: páginas web, SEO local, anuncios y automatizaciones.',
  shareTitle: 'Zonas que atendemos | TommyHQ',
});

const FAQS = [
  {
    q: '¿Solo trabajan con negocios del área metropolitana?',
    a: 'No. Trabajamos con negocios de todo El Salvador y también de forma remota. Casi todo se hace a distancia.',
  },
  {
    q: '¿Mi negocio puede aparecer en el mapa de otra ciudad?',
    a: 'Google le da mucho peso a la cercanía, así que tu posición es más fuerte alrededor de tu negocio. Para llegar a otras ciudades, combinamos el SEO local con [anuncios](/es-sv/publicidad) dirigidos a esas zonas.',
  },
  {
    q: '¿Nos podemos reunir en persona?',
    a: 'Sí. Estamos en San Salvador y, cuando hace falta, coordinamos una reunión.',
  },
];

export default function ZonasPage() {
  if (!AREAS_ENABLED) notFound();
  return (
    <ContentPageES
      crumbs={[
        { name: 'Inicio', path: '/es-sv' },
        { name: 'Zonas que atendemos', path: '/es-sv/zonas' },
      ]}
      h1="Zonas que atendemos desde San Salvador"
      headline="Cerca de ti, aunque no estemos en tu calle."
      intro="Estamos en San Salvador y trabajamos con negocios de toda el área metropolitana y del resto del país. Cada zona tiene sus propios clientes y su propia competencia, así que adaptamos el trabajo a dónde estás tú."
      visual="zonas"
      leadCards={{
        title: 'Elige tu zona',
        cards: AREAS.map((a) => ({ name: a.name, summary: a.summary, path: areaPath(a) })),
      }}
      sections={[
        {
          title: 'Por qué importa tu zona',
          body: [
            'Cuando alguien busca un servicio, Google le muestra primero los negocios que están cerca. Por eso no basta con aparecer "en Google": tienes que aparecer en las búsquedas de tu zona, desde los lugares donde están tus clientes.',
            'Medimos tu posición en distintos puntos alrededor de tu negocio y trabajamos tu [perfil de Google](/es-sv/seo-local), tu sitio y tus reseñas para que ganes terreno calle por calle.',
          ],
        },
        {
          title: '¿Tu zona no está en la lista?',
          body: [
            'Igual podemos ayudarte. Trabajamos con negocios de San Miguel, Santa Ana, La Libertad y cualquier parte de El Salvador. Escríbenos y te decimos cómo lo haríamos para tu caso.',
          ],
        },
      ]}
      faqTitle="Preguntas frecuentes sobre las zonas que atendemos"
      faqs={FAQS}
      schema={[faqSchema(FAQS)]}
    />
  );
}
