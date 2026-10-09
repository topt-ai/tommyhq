// "Zonas que atendemos" pages. Each one proves local relevance without claiming
// an address we don't have: we're in San Salvador and serve these areas.
// The home page already targets San Salvador, so it isn't repeated here.

import type { Faq, Section } from '@/lib/es/services';

// Hidden for now: while false, the zone pages return 404 and every link to them
// (menu, footer, sitemap, "Zonas que atendemos" strip) is left out. Flip to true to publish.
export const AREAS_ENABLED = false;

export type Area = {
  slug: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  headline: string;
  intro: string;
  summary: string;
  sections: Section[];
  faqs: Faq[];
  services: string[];
};

export const AREAS: Area[] = [
  {
    slug: 'santa-tecla',
    name: 'Santa Tecla',
    title: 'Marketing Digital para Negocios en Santa Tecla | SEO Local y Páginas Web | TommyHQ',
    description:
      'Ayudamos a negocios de Santa Tecla a aparecer en Google Maps, tener una página web que trae clientes y responder cada mensaje a tiempo.',
    h1: 'Marketing digital para negocios en Santa Tecla',
    headline: 'Que te encuentren en Santa Tecla antes que a la competencia.',
    intro:
      'Santa Tecla tiene de todo: restaurantes y cafés alrededor del Paseo El Carmen, clínicas, colegios, talleres y comercios en cada colonia. Con tanta oferta, el negocio que aparece primero en Google se lleva la llamada. Te ayudamos a ser ese negocio.',
    summary: 'Restaurantes, clínicas y comercios que quieren aparecer primero en el mapa.',
    sections: [
      {
        title: 'Lo que buscan tus clientes',
        body: [
          'Quien está en Santa Tecla busca cerca: "restaurante en Santa Tecla", "dentista cerca de mí", "taller en Santa Tecla". Google les muestra los negocios más cercanos y mejor trabajados. Si tu [perfil de Google](/es-sv/seo-local) está incompleto o tu sitio no menciona dónde estás, Google le da el lugar a otro.',
        ],
      },
      {
        title: 'Cómo te ayudamos',
        bullets: [
          'Optimizamos tu perfil para las búsquedas de Santa Tecla y sus alrededores',
          'Medimos tu posición en distintos puntos de la ciudad, no solo desde tu local',
          'Hacemos o mejoramos tu [página web](/es-sv/paginas-web) para que confirme dónde estás y qué ofreces',
          'Activamos un sistema para que tus clientes dejen reseñas',
          'Si tienes mucho movimiento por WhatsApp, un [chatbot](/es-sv/automatizaciones/chatbot-whatsapp) responde al instante',
        ],
      },
      {
        title: 'Cerca, aunque no estemos en tu calle',
        body: [
          'Estamos en San Salvador, muy cerca de Santa Tecla. Casi todo lo hacemos a distancia, y cuando hace falta, nos reunimos contigo.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Pueden posicionarme en Santa Tecla si mi negocio está ahí?',
        a: 'Sí. Google le da mucho peso a la cercanía, así que tu negocio tiene ventaja en las búsquedas de tu propia zona. Nuestro trabajo es que esa ventaja se note.',
      },
      {
        q: '¿Tienen que venir a mi negocio?',
        a: 'No es necesario. La mayoría del trabajo se hace a distancia. Si prefieres reunirte en persona, lo coordinamos.',
      },
      {
        q: '¿Trabajan con restaurantes?',
        a: 'Sí. Para restaurantes y cafés el perfil de Google, las fotos y las reseñas pesan muchísimo, y es justo lo que trabajamos.',
      },
    ],
    services: ['/es-sv/seo-local', '/es-sv/paginas-web/diseno-web'],
  },
  {
    slug: 'antiguo-cuscatlan',
    name: 'Antiguo Cuscatlán',
    title: 'Marketing Digital para Negocios en Antiguo Cuscatlán | SEO Local y Web | TommyHQ',
    description:
      'Páginas web, SEO local, publicidad y automatizaciones para empresas y negocios de Antiguo Cuscatlán. Más visibilidad en Google y más clientes.',
    h1: 'Marketing digital para negocios en Antiguo Cuscatlán',
    headline: 'Una presencia en internet a la altura de tu negocio.',
    intro:
      'Antiguo Cuscatlán reúne oficinas, consultorios, centros comerciales y empresas que compiten por clientes exigentes. En una zona así, tu sitio web y tu perfil de Google son tu primera impresión. Tienen que verse serios y aparecer cuando te buscan.',
    summary: 'Oficinas, consultorios y empresas que necesitan una presencia seria.',
    sections: [
      {
        title: 'Lo que más funciona en la zona',
        bullets: [
          'Un [sitio web](/es-sv/paginas-web/diseno-web) profesional, con una página clara para cada servicio',
          'Un [perfil de Google](/es-sv/seo-local) completo, con horarios, fotos y reseñas',
          'Campañas en [Google Ads](/es-sv/publicidad/google-ads) para servicios que la gente busca con urgencia',
          'Un [CRM](/es-sv/automatizaciones/crm) para dar seguimiento a cada prospecto',
        ],
      },
      {
        title: 'Para quién es',
        body: [
          'Para clínicas y consultorios, despachos de abogados y contadores, inmobiliarias, academias y empresas de servicios que atienden clientes en Antiguo Cuscatlán y sus alrededores.',
          'Si tus clientes comparan opciones antes de decidir, lo que encuentran en Google decide a quién llaman.',
        ],
      },
      {
        title: 'Cerca, aunque no estemos en tu calle',
        body: [
          'Estamos en San Salvador, a pocos minutos. Trabajamos casi todo a distancia y nos reunimos contigo cuando hace falta.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Hacen sitios para empresas, no solo negocios pequeños?',
        a: 'Sí. Hacemos desde landing pages para una campaña hasta sitios completos y [apps web](/es-sv/paginas-web/apps-web) con usuarios y panel de control.',
      },
      {
        q: '¿Puedo aparecer en búsquedas de San Salvador también?',
        a: 'Tu posición en el mapa es más fuerte cerca de tu negocio. Para llegar más lejos, combinamos el SEO local con anuncios dirigidos a otras zonas.',
      },
      {
        q: '¿Cómo empezamos?',
        a: 'Con una auditoría sin costo: revisamos dónde apareces hoy y te decimos qué te está frenando.',
      },
    ],
    services: ['/es-sv/paginas-web/diseno-web', '/es-sv/seo-local', '/es-sv/publicidad/google-ads'],
  },
  {
    slug: 'soyapango',
    name: 'Soyapango',
    title: 'Marketing Digital para Negocios en Soyapango | Google Maps y WhatsApp | TommyHQ',
    description:
      'Ayudamos a negocios de Soyapango a aparecer en Google Maps, atraer clientes con anuncios y responder por WhatsApp al instante.',
    h1: 'Marketing digital para negocios en Soyapango',
    headline: 'Más clientes de tu zona, sin complicarte.',
    intro:
      'Soyapango es una de las zonas con más movimiento del área metropolitana: comercios, talleres, clínicas, ferreterías, salones de belleza. Mucha gente busca en el celular lo que necesita cerca. Si no apareces, se van con el que sí aparece.',
    summary: 'Comercios y servicios que quieren más clientes de su zona.',
    sections: [
      {
        title: 'Lo básico que hace la diferencia',
        bullets: [
          'Tu negocio en [Google Maps](/es-sv/seo-local) con dirección, horario y teléfono correctos',
          'Fotos reales y reseñas que den confianza',
          'Un botón para escribirte por WhatsApp desde Google',
          '[Anuncios en Facebook e Instagram](/es-sv/publicidad/meta-ads) para la gente de tu zona',
        ],
      },
      {
        title: 'Responde rápido, vende más',
        body: [
          'En zonas con mucha competencia, el que responde primero se queda con el cliente. Un [chatbot de WhatsApp](/es-sv/automatizaciones/chatbot-whatsapp) contesta al instante, da tus horarios y precios, y te pasa a los que ya están listos para comprar.',
        ],
      },
      {
        title: 'Cerca, aunque no estemos en tu calle',
        body: [
          'Estamos en San Salvador, muy cerca de Soyapango. Trabajamos casi todo a distancia y nos reunimos contigo cuando hace falta.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Esto sirve para negocios pequeños?',
        a: 'Sí. De hecho, los negocios pequeños son los que más ganan cuando aparecen en el mapa, porque compiten con la cercanía y no con el tamaño.',
      },
      {
        q: '¿Necesito página web para empezar?',
        a: 'No. Podemos empezar por tu perfil de Google y tus reseñas. La [página web](/es-sv/paginas-web) ayuda, y la puedes sumar después.',
      },
      {
        q: '¿Puedo pagar anuncios con poco presupuesto?',
        a: 'Sí. Empezamos con un presupuesto pequeño, medimos qué funciona y lo ajustamos.',
      },
    ],
    services: ['/es-sv/seo-local', '/es-sv/publicidad/meta-ads', '/es-sv/automatizaciones/chatbot-whatsapp'],
  },
  {
    slug: 'mejicanos',
    name: 'Mejicanos',
    title: 'Marketing Digital para Negocios en Mejicanos | SEO Local y Páginas Web | TommyHQ',
    description:
      'SEO local, páginas web y automatizaciones para negocios de Mejicanos. Aparece en Google cuando te buscan cerca y no pierdas ningún mensaje.',
    h1: 'Marketing digital para negocios en Mejicanos',
    headline: 'Que tu colonia te encuentre primero.',
    intro:
      'En Mejicanos la mayoría de clientes llegan de la misma zona: vecinos que buscan en el celular un taller, una clínica, una tienda o un servicio a domicilio. Para ellos, lo que aparece en Google Maps es lo que existe. Te ayudamos a estar ahí.',
    summary: 'Negocios de barrio y servicios a domicilio que viven de su zona.',
    sections: [
      {
        title: 'Lo que trabajamos',
        bullets: [
          'Tu [perfil de Google](/es-sv/seo-local) completo y activo',
          'Tus datos iguales en Google, redes y directorios',
          'Un sistema simple para pedir reseñas a tus clientes',
          'Una [landing page](/es-sv/paginas-web/landing-pages) clara si todavía no tienes sitio',
        ],
      },
      {
        title: 'Si das servicio a domicilio',
        body: [
          'Si vas a donde está tu cliente, configuramos tu perfil con las zonas que cubres y armamos tu sitio para que quede claro hasta dónde llegas. Con [anuncios en Google](/es-sv/publicidad/google-ads) puedes llegar a colonias que el mapa no alcanza.',
        ],
      },
      {
        title: 'Cerca, aunque no estemos en tu calle',
        body: [
          'Estamos en San Salvador, muy cerca de Mejicanos. Trabajamos casi todo a distancia y nos reunimos contigo cuando hace falta.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Puedo aparecer en el mapa si trabajo desde casa?',
        a: 'Sí. Revisamos contigo cómo atiendes a tus clientes y configuramos tu perfil de Google de la forma correcta para tu caso.',
      },
      {
        q: '¿En cuánto tiempo me empiezan a llamar más?',
        a: 'Los primeros cambios suelen notarse en unas semanas. Te mantenemos al tanto de los avances.',
      },
      {
        q: '¿Me ayudan con las reseñas?',
        a: 'Sí. Te damos un enlace y un mensaje listo para que pedir reseñas a tus clientes te tome segundos.',
      },
    ],
    services: ['/es-sv/seo-local', '/es-sv/paginas-web/landing-pages'],
  },
];

export const areaPath = (a: Pick<Area, 'slug'>) => `/es-sv/zonas/${a.slug}`;

export function getArea(slug: string) {
  return AREAS.find((a) => a.slug === slug);
}
