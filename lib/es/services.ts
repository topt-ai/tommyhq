// Content for the Spanish service pages. Pages, sitemap entries and schema are
// all generated from this file.
//
// SEO pattern (see the local SEO doc): `title` and `h1` carry service + city,
// while `headline` and the body copy read naturally for visitors.
// Inline links use [text](/path).

export type Faq = { q: string; a: string };
export type Section = { title: string; body?: string[]; bullets?: string[] };

export type ServiceContent = {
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
};

export type Service = ServiceContent & {
  related: string[];
  /** Hero illustration, when it should differ from the category's. */
  visual?: 'meta-ads';
  /** Optional 3D preview shown from the category page's "Ver más" button. */
  preview?: { scene: 'site' | 'landing' | 'app' | 'chat' | 'pipeline' | 'agent'; points: string[] };
};
export type Include = { icon: 'profile' | 'site' | 'authority' | 'tracking'; title: string; text: string };

export type Category = ServiceContent & {
  services: Service[];
  /** For a category sold as one service: what it includes, shown instead of service cards. */
  includes?: Include[];
  /** Short note under the service cards on the category page. */
  servicesNote?: string;
};

const seoLocal: Category = {
  slug: 'seo-local',
  name: 'SEO local',
  title: 'SEO Local en San Salvador | Posicionamiento en Google Maps | TommyHQ',
  description:
    'SEO local en San Salvador: llevamos tu negocio a los primeros lugares de Google Maps y de las búsquedas de tu zona, para que más clientes te encuentren primero.',
  h1: 'SEO local en San Salvador',
  headline: 'Haz que tu negocio sea la primera opción en tu ciudad.',
  intro:
    'Cuando alguien busca "dentista cerca de mí" o "abogado en San Salvador", Google muestra un mapa con tres negocios. Esos tres se llevan la mayoría de las llamadas. El SEO local es el trabajo de llevar tu negocio a ese lugar y mantenerlo ahí.',
  summary: 'Aparece en Google Maps y en las búsquedas de tu zona.',
  includes: [
    {
      icon: 'profile',
      title: 'Tu perfil de negocio, optimizado',
      text: 'Dejamos tu perfil de Google completo y trabajando a tu favor, para que Google entienda qué haces y a quién debe mostrarte.',
    },
    {
      icon: 'site',
      title: 'Tu sitio, listo para Google',
      text: 'Ajustamos lo que Google lee de tu sitio, aunque tus clientes no lo vean, para que respalde a tu negocio y te muestre en más búsquedas.',
    },
    {
      icon: 'authority',
      title: 'Autoridad local',
      text: 'Le damos a tu negocio presencia y respaldo en los lugares donde Google busca señales de confianza, para que te prefiera sobre tu competencia.',
    },
    {
      icon: 'tracking',
      title: 'Seguimiento constante',
      text: 'Medimos tu posición en distintos puntos de tu zona, ajustamos lo que haga falta y te mantenemos al tanto de los avances.',
    },
  ],
  sections: [
    {
      title: 'Cómo decide Google a quién mostrar',
      body: [
        'Google se fija en tres cosas: qué tan relevante es tu negocio para lo que la persona busca, qué tan cerca está y cuánta confianza le genera. La distancia no la puedes cambiar, pero la relevancia y la confianza sí se trabajan.',
        'Ahí entramos nosotros. Trabajamos tu perfil, tu sitio y tu presencia en internet como un solo sistema, para que Google te vea como la mejor opción de tu zona.',
      ],
    },
    {
      title: 'Cómo trabajamos',
      bullets: [
        'Revisamos dónde apareces hoy y quiénes están en el top',
        'Armamos un plan para tu negocio y tu zona',
        'Hacemos el trabajo, sin que tengas que aprender nada técnico',
        'Te mantenemos al tanto de los avances',
      ],
    },
    {
      title: 'Para quién es',
      body: [
        'Para negocios que atienden clientes en una zona: clínicas, abogados, restaurantes, talleres, salones, contratistas, inmobiliarias. Si tus clientes te buscan en Google antes de llamarte, el SEO local es para ti.',
        '¿Necesitas clientes mientras el SEO toma fuerza? La [publicidad en Google y Meta](/es-sv/publicidad) te pone frente a ellos desde el primer día.',
      ],
    },
  ],
  faqs: [
    {
      q: '¿Cuánto tiempo tarda en verse resultados?',
      a: 'Los primeros cambios en el ranking normalmente se notan en unas semanas. Llegar a las primeras posiciones depende de qué tan competitiva sea tu zona y tu industria. Te mantenemos al tanto de los avances en todo momento.',
    },
    {
      q: '¿Pueden asegurarme el primer lugar?',
      a: 'Nadie controla a Google. Lo que sí te aseguramos es que tu negocio va a estar mejor trabajado que el de tu competencia.',
    },
    {
      q: '¿Basta con tener muchas reseñas?',
      a: 'No. Las reseñas ayudan, pero no son lo que decide. Hay negocios con pocas reseñas en el primer lugar porque todo lo demás está mejor trabajado. Revisa cualquier búsqueda local y lo vas a ver.',
    },
    {
      q: '¿Por qué aparezco en el mapa desde mi negocio, pero no desde otra parte de la ciudad?',
      a: 'Porque Google muestra resultados distintos según dónde está la persona que busca. Por eso medimos tu posición en muchos puntos de tu zona, no solo desde un lugar.',
    },
    {
      q: '¿Qué pasa si todavía no tengo perfil de Google?',
      a: 'Lo creamos y lo verificamos contigo. Un perfil nuevo bien trabajado desde el inicio puede competir con perfiles que llevan años abiertos pero nunca se optimizaron.',
    },
    {
      q: '¿Necesito tener página web?',
      a: 'Ayuda mucho. Tu sitio le confirma a Google quién eres y qué ofreces. Si no tienes uno, [te lo hacemos](/es-sv/paginas-web).',
    },
    {
      q: '¿Es lo mismo que pagar anuncios?',
      a: 'No. Los anuncios aparecen mientras pagas. El SEO local es orgánico: una vez que llegas arriba, te mantienes ahí mientras se siga trabajando.',
    },
  ],
  services: [],
};

const paginasWeb: Category = {
  slug: 'paginas-web',
  name: 'Páginas web',
  title: 'Diseño de Páginas Web en San Salvador | Sitios que Traen Clientes | TommyHQ',
  description:
    'Diseñamos páginas web a la medida en San Salvador: rápidas, fáciles de usar en el celular y preparadas para aparecer en Google y convertir visitas en clientes.',
  h1: 'Diseño de páginas web en San Salvador',
  headline: 'Ayudamos a que más gente conozca lo que haces.',
  intro: 'Le damos a tu negocio la tarjeta de presentación que necesite.',
  summary: 'Sitios a la medida, rápidos y listos para Google.',
  sections: [
    {
      title: 'Qué tienen nuestros sitios',
      bullets: [
        'Diseño hecho para tu marca, sin plantillas',
        'Carga rápida, también con datos móviles',
        'Pensados primero para el celular, que es donde te buscan',
        'Tú apruebas todo antes de publicarlo',
      ],
    },
    {
      title: 'Tipos de proyecto',
      body: [
        'Desde una [landing page](/es-sv/paginas-web/landing-pages) para una campaña, hasta un [sitio completo](/es-sv/paginas-web/diseno-web) para tu empresa, o una [app web](/es-sv/paginas-web/apps-web) con usuarios, datos y panel de control.',
      ],
    },
    {
      title: 'Un sitio bonito no basta',
      body: [
        'Tu sitio es tu carta de presentación. Pero para que Google lo recomiende, no alcanza con que se vea bien: tiene que estar optimizado para que Google entienda qué haces, dónde estás y a quién atiendes.',
        'Y no trabaja solo. Tu sitio, tu perfil de Google y tus reseñas están conectados: cuando todo cuenta la misma historia, Google confía más en tu negocio y te muestra a más gente. Por eso hacemos cada sitio pensando en cómo se va a sumar a tu [SEO local](/es-sv/seo-local).',
      ],
    },
  ],
  faqs: [
    {
      q: '¿Cuánto tarda en estar listo mi sitio?',
      a: 'Un sitio sencillo está listo en unos 7 días. Recibes una vista previa para revisar antes de publicar. Proyectos más grandes pueden tomar 2 semanas o más, y te mantenemos al tanto todo el tiempo.',
    },
    {
      q: '¿Puedo hacer cambios después?',
      a: 'Sí. Nos pides los cambios cuando los necesites, sin tener que aprender a usar nada.',
    },
    {
      q: '¿Necesito tener fotos y textos listos?',
      a: 'Ayuda, pero no es obligatorio. Te ayudamos con los textos y te decimos qué fotos conviene tener.',
    },
    {
      q: '¿Mi sitio va a aparecer en Google?',
      a: 'Sí. Lo entregamos optimizado para que Google lo encuentre y entienda qué ofreces. Llegar a los primeros lugares de tu zona es otro trabajo: el [SEO local](/es-sv/seo-local), un servicio aparte que se trabaja de forma continua.',
    },
    {
      q: '¿Qué pasa si no me gusta el diseño?',
      a: 'Nada se publica sin tu aprobación. Ajustamos hasta que estés contento.',
    },
  ],
  services: [
    {
      slug: 'diseno-web',
      name: 'Sitios web para negocios',
      title: 'Diseño Web para Negocios en San Salvador | Sitios a la Medida | TommyHQ',
      description:
        'Sitios web a la medida para negocios en San Salvador: una página para cada servicio, rápidos, pensados para el celular y listos para aparecer en Google.',
      h1: 'Diseño web para negocios en San Salvador',
      headline: 'Tu negocio, bien presentado en internet.',
      intro:
        'Un sitio completo para tu empresa: inicio, servicios, quiénes son y contacto. Cada página está pensada para responder lo que tu cliente quiere saber y llevarlo a escribirte o llamarte.',
      summary: 'Sitios completos para tu empresa, con una página para cada servicio.',
      sections: [
        {
          title: 'Lo que incluye',
          bullets: [
            'Diseño a la medida de tu marca',
            'Una página para cada servicio que ofreces',
            'Página de contacto con tus datos, horario y botón de WhatsApp',
            'Formularios que te llegan directo',
            'Textos claros y preparados para Google',
            'Se ve bien en celular, tablet y computadora',
          ],
        },
        {
          title: 'Una página por servicio',
          body: [
            'Si ofreces cinco servicios, tu sitio debería tener cinco páginas. Así, cuando alguien busca uno de ellos en Google, llega directo a la página que le responde en lugar de a un inicio genérico. Es una de las formas más simples de aparecer en más búsquedas.',
          ],
        },
        {
          title: 'Hecho para convertir',
          body: [
            'Un sitio bonito que no genera mensajes no sirve. Cada página tiene un siguiente paso claro: escribir por WhatsApp, llamar o agendar. Y si quieres, conectamos esos mensajes a un [sistema que responde y da seguimiento solo](/es-sv/automatizaciones).',
          ],
        },
      ],
      faqs: [
        {
          q: 'Ya tengo un sitio. ¿Pueden mejorarlo?',
          a: 'Sí. Revisamos lo que tienes y te decimos con honestidad si conviene mejorarlo o empezar de cero. Muchas veces se puede reutilizar el contenido.',
        },
        {
          q: '¿El sitio y el dominio son míos?',
          a: 'Sí. El dominio y el contenido son tuyos.',
        },
        {
          q: '¿Ustedes escriben los textos?',
          a: 'Sí. Hablamos contigo sobre tu negocio y escribimos textos claros, con las palabras que usan tus clientes cuando te buscan.',
        },
        {
          q: '¿Se ve bien en el celular?',
          a: 'Sí. La mayoría de tus clientes te van a ver desde el celular, así que diseñamos primero para pantallas pequeñas.',
        },
      ],
      related: ['/es-sv/paginas-web/landing-pages', '/es-sv/paginas-web/apps-web', '/es-sv/seo-local'],
      preview: {
        scene: 'site',
        points: ['Inicio, servicios, nosotros y contacto', 'Una página para cada servicio', 'Pensado para que te escriban o te llamen'],
      },
    },
    {
      slug: 'landing-pages',
      name: 'Landing pages',
      title: 'Landing Pages en San Salvador | Páginas para Campañas y Anuncios | TommyHQ',
      description:
        'Landing pages para tus campañas en Google y Meta: una sola página, un solo objetivo, hecha para convertir visitas en mensajes y clientes.',
      h1: 'Landing pages en San Salvador',
      headline: 'Una página. Un objetivo. Más clientes.',
      intro:
        'Una landing page es una página enfocada en una sola cosa: que la persona te escriba, agende o compre. Es ideal para anuncios, promociones o para lanzar un servicio nuevo, porque no tiene menús ni distracciones que saquen al cliente.',
      summary: 'Páginas enfocadas en un solo objetivo, ideales para anuncios.',
      sections: [
        {
          title: 'Cuándo te conviene una',
          bullets: [
            'Cuando haces [anuncios en Google o Meta](/es-sv/publicidad) y quieres que cada visita cuente',
            'Cuando lanzas un servicio o una promoción',
            'Cuando quieres probar una idea rápido antes de hacer un sitio completo',
            'Cuando necesitas recibir los datos de clientes interesados',
          ],
        },
        {
          title: 'Qué tiene una buena landing page',
          bullets: [
            'Un titular que dice exactamente lo que ofreces',
            'Pruebas de que funciona: reseñas, fotos, resultados',
            'Respuestas a las dudas más comunes',
            'Un solo botón de acción, repetido en los lugares correctos',
            'Carga rápida, porque cada segundo de espera cuesta clientes',
          ],
        },
        {
          title: 'Anuncio y página, juntos',
          body: [
            'Si pagas por cada clic, la página a la que llega la persona decide si ese dinero se convierte en un cliente o se pierde. Una landing hecha para el anuncio puede bajar bastante lo que te cuesta cada cliente.',
          ],
        },
      ],
      faqs: [
        {
          q: '¿Qué diferencia hay con un sitio web?',
          a: 'Un sitio web presenta todo tu negocio. Una landing page se enfoca en una sola oferta y una sola acción. Muchos negocios tienen las dos.',
        },
        {
          q: '¿Cuánto tarda?',
          a: 'Una landing page suele estar lista en pocos días.',
        },
        {
          q: '¿También pueden manejar los anuncios?',
          a: 'Sí. Podemos manejar tus campañas en [Google Ads](/es-sv/publicidad/google-ads) y [Meta Ads](/es-sv/publicidad/meta-ads) y conectar todo para medir qué funciona.',
        },
      ],
      related: ['/es-sv/publicidad/google-ads', '/es-sv/publicidad/meta-ads', '/es-sv/paginas-web/diseno-web'],
      preview: {
        scene: 'landing',
        points: ['Una sola página, un solo objetivo', 'Ideal para anuncios y promociones', 'Todo lleva al mismo botón'],
      },
    },
    {
      slug: 'apps-web',
      name: 'Apps web',
      title: 'Desarrollo de Apps Web en San Salvador | Sistemas a la Medida | TommyHQ',
      description:
        'Desarrollamos apps web a la medida en San Salvador: portales de clientes, paneles de control, reservas y sistemas internos que se adaptan a tu negocio.',
      h1: 'Desarrollo de apps web en San Salvador',
      headline: 'La herramienta exacta que tu negocio necesita.',
      intro:
        'A veces una hoja de cálculo o tres aplicaciones distintas ya no alcanzan. Una app web es un sistema hecho a la medida de cómo trabajas, que se usa desde el navegador, en la computadora o en el celular, sin instalar nada.',
      summary: 'Sistemas a la medida con usuarios, datos y panel de control.',
      sections: [
        {
          title: 'Ejemplos de lo que hacemos',
          bullets: [
            'Portales donde tus clientes ven su información, citas o pedidos',
            'Paneles para ver ventas, clientes y resultados en un solo lugar',
            'Sistemas de reservas o citas',
            'Catálogos con inventario',
            'Herramientas internas para tu equipo',
          ],
        },
        {
          title: 'Cómo trabajamos',
          body: [
            'Empezamos por entender el problema. Vemos contigo cómo trabajan hoy y qué les quita tiempo. Después te mostramos una primera versión pronto, para ajustarla con uso real en lugar de adivinar.',
            'Si lo que necesitas es que ciertas tareas pasen solas, a veces una [automatización](/es-sv/automatizaciones) lo resuelve más rápido que una app completa. Te decimos con honestidad cuál conviene.',
          ],
        },
      ],
      faqs: [
        {
          q: '¿Funciona en el celular?',
          a: 'Sí. Se usa desde el navegador en cualquier dispositivo, sin descargar nada.',
        },
        {
          q: '¿Mis datos están seguros?',
          a: 'Sí. Cada usuario entra con su propia cuenta y solo ve lo que le corresponde. Tus datos son tuyos.',
        },
        {
          q: '¿Cuánto tarda una app web?',
          a: 'Depende del tamaño. Normalmente entregamos una primera versión en pocas semanas y la vamos mejorando contigo.',
        },
        {
          q: '¿Se puede conectar con lo que ya uso?',
          a: 'En la mayoría de casos sí: correo, WhatsApp, calendarios, hojas de cálculo y otros sistemas.',
        },
      ],
      related: ['/es-sv/paginas-web/diseno-web', '/es-sv/automatizaciones/crm', '/es-sv/automatizaciones/agentes-ia'],
      preview: {
        scene: 'app',
        points: ['Usuarios con su propia cuenta', 'Tu información en un solo panel', 'Hecha a la medida de cómo trabajas'],
      },
    },
  ],
};

const publicidad: Category = {
  slug: 'publicidad',
  name: 'Publicidad',
  title: 'Publicidad en Google y Meta en San Salvador | Anuncios que Traen Clientes | TommyHQ',
  description:
    'Campañas en Google Ads, Facebook e Instagram para negocios en San Salvador. Anuncios frente a clientes que ya te están buscando, con resultados medibles.',
  h1: 'Publicidad en Google y Meta en San Salvador',
  headline: 'Visibilidad para tu negocio desde el primer día.',
  intro:
    'El SEO local toma tiempo; los anuncios no. Aparece frente a clientes de tu zona desde el momento en que activas tu campaña y sabe exactamente cuánto te cuesta cada mensaje o llamada.',
  summary: 'Anuncios en Google, Facebook e Instagram con resultados medibles.',
  sections: [
    {
      title: 'Dos formas de llegar a tus clientes',
      body: [
        'Con [Google Ads](/es-sv/publicidad/google-ads) apareces cuando alguien ya está buscando lo que ofreces, como "clínica dental en San Salvador". Es gente lista para comprar.',
        'Con [Meta Ads](/es-sv/publicidad/meta-ads), es decir Facebook e Instagram, llegas a personas de tu zona que encajan con tu cliente ideal antes de que te busquen. Es ideal para darte a conocer y para promociones.',
      ],
    },
    {
      title: 'Lo que hacemos',
      bullets: [
        'Definimos contigo a quién quieres llegar y cuánto quieres invertir',
        'Creamos los anuncios: textos, imágenes y a quién se muestran',
        'Preparamos la página a donde llegan, o hacemos una [landing page](/es-sv/paginas-web/landing-pages) nueva',
        'Medimos cada mensaje, llamada y formulario',
        'Ajustamos sobre la marcha para bajar el costo por cliente',
      ],
    },
    {
      title: 'Anuncios y SEO, juntos o separados',
      body: [
        'Puedes usar los anuncios mientras el [SEO local](/es-sv/seo-local) toma fuerza, o mantenerlos para zonas donde el mapa no te alcanza. También funcionan por su cuenta. Te recomendamos según tu negocio y tu presupuesto.',
      ],
    },
  ],
  faqs: [
    {
      q: '¿Cuánto tengo que invertir en anuncios?',
      a: 'Depende de tu industria y tu zona. Te recomendamos un presupuesto para empezar, medimos resultados y lo ajustamos según lo que funciona. La inversión en anuncios se paga directo a Google o Meta.',
    },
    {
      q: '¿Cuándo veo resultados?',
      a: 'Los anuncios empiezan a mostrarse en cuanto se aprueban, normalmente en uno o dos días. Las primeras semanas sirven para aprender qué funciona mejor y afinar.',
    },
    {
      q: '¿Google o Meta, cuál me conviene?',
      a: 'Si la gente busca tu servicio en Google, empieza ahí. Si tu producto entra por los ojos o quieres darte a conocer, Meta. Muchos negocios usan los dos.',
    },
    {
      q: '¿Voy a saber qué está funcionando?',
      a: 'Sí. Medimos cada mensaje, llamada y formulario que llega de los anuncios, y te mantenemos al tanto de cómo van.',
    },
  ],
  services: [
    {
      slug: 'google-ads',
      name: 'Google Ads',
      title: 'Google Ads en San Salvador | Campañas de Búsqueda para Negocios | TommyHQ',
      description:
        'Manejamos tus campañas de Google Ads en San Salvador: aparece arriba cuando te buscan, paga solo por clics y mide cuánto te cuesta cada cliente.',
      h1: 'Google Ads en San Salvador',
      headline: 'Arriba en Google, desde hoy.',
      intro:
        'Con Google Ads apareces en los primeros resultados cuando alguien busca lo que vendes en tu zona. Solo pagas cuando hacen clic, y decides en qué búsquedas, en qué horarios y en qué zonas aparecer.',
      summary: 'Aparece arriba cuando alguien busca tu servicio.',
      sections: [
        {
          title: 'Cómo armamos tu campaña',
          bullets: [
            'Elegimos las búsquedas que de verdad traen clientes, no solo visitas',
            'Excluimos búsquedas que gastan tu dinero sin traer nada',
            'Mostramos los anuncios solo en la zona donde atiendes',
            'Escribimos anuncios claros, con tu oferta y lo que te hace diferente',
            'Medimos llamadas, mensajes de WhatsApp y formularios',
          ],
        },
        {
          title: 'También en el mapa',
          body: [
            'Google Ads también puede destacar tu negocio en Google Maps. Junto con el [SEO local](/es-sv/seo-local), te da presencia en las dos partes de la búsqueda.',
          ],
        },
        {
          title: 'La página importa tanto como el anuncio',
          body: [
            'Si el anuncio lleva a una página lenta o confusa, pagas el clic y pierdes al cliente. Revisamos la página de destino y, si hace falta, hacemos una [landing page](/es-sv/paginas-web/landing-pages) específica para la campaña.',
          ],
        },
      ],
      faqs: [
        {
          q: '¿Cuánto cuesta cada clic?',
          a: 'Depende de qué tan competitiva sea tu industria. Antes de empezar revisamos cuánto cuestan los clics en tus búsquedas y te recomendamos un presupuesto realista.',
        },
        {
          q: '¿Puedo pausar la campaña?',
          a: 'Sí, cuando quieras. También puedes subir o bajar el presupuesto según tu temporada.',
        },
        {
          q: '¿Necesito tener página web?',
          a: 'Lo ideal es que sí. Si no tienes, te hacemos una [landing page](/es-sv/paginas-web/landing-pages) lista para recibir a la gente que llega del anuncio.',
        },
      ],
      related: ['/es-sv/publicidad/meta-ads', '/es-sv/paginas-web/landing-pages', '/es-sv/seo-local'],
    },
    {
      slug: 'meta-ads',
      name: 'Facebook e Instagram Ads',
      title: 'Publicidad en Facebook e Instagram en San Salvador | Meta Ads | TommyHQ',
      description:
        'Campañas en Facebook e Instagram para negocios en San Salvador. Llega a personas de tu zona, recibe mensajes por WhatsApp y mide cada resultado.',
      h1: 'Publicidad en Facebook e Instagram en San Salvador',
      headline: 'Que te conozcan antes de buscarte.',
      intro:
        'En Facebook e Instagram puedes mostrar tu negocio a personas de tu zona que encajan con tu cliente ideal, aunque todavía no te estén buscando. Es la mejor forma de darte a conocer, lanzar promociones y llenar tu WhatsApp de conversaciones.',
      summary: 'Llega a clientes de tu zona en Facebook e Instagram.',
      sections: [
        {
          title: 'Lo que hacemos',
          bullets: [
            'Definimos a quién mostrar tus anuncios: zona, edad, intereses',
            'Preparamos anuncios con imagen o video que detengan el scroll',
            'Configuramos anuncios que abren una conversación de WhatsApp',
            'Medimos cada mensaje y cada cliente',
            'Probamos versiones distintas y nos quedamos con las que funcionan',
          ],
        },
        {
          title: 'De mensaje a cliente',
          body: [
            'Los anuncios en Meta generan muchos mensajes. El reto es responderlos todos a tiempo. Si tu equipo no da abasto, un [chatbot de WhatsApp](/es-sv/automatizaciones/chatbot-whatsapp) responde al instante, hace las preguntas básicas y te pasa solo a los interesados.',
          ],
        },
      ],
      faqs: [
        {
          q: '¿Necesito tener redes sociales activas?',
          a: 'Necesitas una página de Facebook o una cuenta de Instagram del negocio para anunciarte. No hace falta publicar todos los días, pero ayuda que se vea activa.',
        },
        {
          q: '¿Facebook o Instagram?',
          a: 'Normalmente los dos. Meta muestra cada anuncio donde mejor funciona, y nosotros lo ajustamos con los resultados.',
        },
        {
          q: '¿Ustedes preparan las imágenes y los textos?',
          a: 'Sí, te ayudamos con los dos. Si tienes fotos o videos reales de tu negocio, mejor: casi siempre funcionan mejor que lo genérico.',
        },
      ],
      related: ['/es-sv/publicidad/google-ads', '/es-sv/automatizaciones/chatbot-whatsapp', '/es-sv/paginas-web/landing-pages'],
      visual: 'meta-ads',
    },
  ],
};

const automatizaciones: Category = {
  slug: 'automatizaciones',
  name: 'Automatizaciones',
  title: 'Automatización para Negocios en San Salvador | WhatsApp, CRM e IA | TommyHQ',
  description:
    'Automatizamos las tareas repetitivas de tu negocio en San Salvador: respuestas por WhatsApp, seguimiento de clientes, CRM y citas, funcionando a toda hora.',
  h1: 'Automatización para negocios en San Salvador',
  headline: 'Menos trabajo manual. Ningún cliente olvidado.',
  intro:
    'Responder mensajes, dar seguimiento, pasar datos de un lado a otro, agendar citas... Tareas que te quitan horas de tu semana y que, si se te pasan, te cuestan dinero. Una automatización las hace por ti, 24/7.',
  summary: 'Respuestas, seguimiento y citas que pasan solos.',
  sections: [
    {
      title: 'Qué se puede automatizar',
      body: [
        'Casi todo. Si una tarea se repite y siempre se hace de la misma forma, un sistema la puede hacer por ti. Estos son algunos ejemplos de lo que más piden los negocios:',
      ],
      bullets: [
        'Responder al instante a quien te escribe por WhatsApp, redes o tu sitio',
        'Hacer las preguntas básicas y separar a los interesados de los curiosos',
        'Guardar cada contacto en un [CRM](/es-sv/automatizaciones/crm) sin copiar y pegar',
        'Agendar citas y mandar recordatorios',
        'Dar seguimiento a quien no respondió',
        'Pedirles una reseña en Google a tus clientes después de cada servicio',
        'Enviar cotizaciones y facturas en cuanto se cierra una venta',
        'Recordarles a tus clientes los pagos pendientes',
        'Avisarle a tu equipo cuando entra un pedido o un cliente importante',
        'Pasar los datos de tus formularios a una hoja de cálculo',
        'Darle la bienvenida a cada cliente nuevo con la información que necesita',
        'Llevar el conteo de tus ventas, citas o mensajes en un solo lugar',
      ],
    },
    {
      title: 'Un ejemplo',
      body: [
        'Alguien te escribe por WhatsApp a las 11 de la noche. El sistema le responde al momento, le pregunta qué necesita y le ofrece horarios. La persona elige uno, la cita queda en tu calendario, sus datos en tu CRM, y un día antes le llega un recordatorio. Tú lo ves todo a la mañana siguiente.',
      ],
    },
    {
      title: 'Hecho a tu medida',
      body: [
        'No usamos plantillas. Primero vemos cómo trabajas hoy y dónde se pierde tiempo o clientes. Después armamos el sistema alrededor de tu forma de trabajar, con las herramientas que ya usas cuando se puede.',
      ],
    },
  ],
  faqs: [
    {
      q: '¿Necesito saber de tecnología?',
      a: 'No. Nosotros lo configuramos todo. Tú solo ves los resultados: mensajes respondidos, citas agendadas y clientes organizados.',
    },
    {
      q: '¿Mis clientes van a notar que es automático?',
      a: 'Las respuestas se escriben con tu tono, y cuando una conversación necesita a una persona, el sistema te la pasa. La idea es que el cliente reciba atención rápida, no que hable con un robot.',
    },
    {
      q: '¿Qué pasa si algo falla?',
      a: 'Revisamos que todo funcione y te avisamos si algo necesita atención. Si cambias tu forma de trabajar, ajustamos el sistema.',
    },
    {
      q: '¿Funciona con lo que ya uso?',
      a: 'En la mayoría de casos sí: WhatsApp, correo, calendarios, hojas de cálculo, formularios y la mayoría de CRMs.',
    },
  ],
  servicesNote:
    'Estos son solo algunos de los sistemas que más armamos. Si en tu negocio hay una tarea que se repite, lo más probable es que se pueda automatizar. [Cuéntanos cuál es](#contacto) y te decimos cómo lo haríamos.',
  services: [
    {
      slug: 'chatbot-whatsapp',
      name: 'Chatbot de WhatsApp',
      title: 'Chatbot de WhatsApp para Negocios en San Salvador | TommyHQ',
      description:
        'Un chatbot de WhatsApp que responde al instante, califica a tus clientes y agenda citas por ti, a cualquier hora. Para negocios en San Salvador.',
      h1: 'Chatbot de WhatsApp para negocios en San Salvador',
      headline: 'Cada mensaje, respondido al instante.',
      intro:
        'En El Salvador, los clientes escriben por WhatsApp. Y el que responde primero suele quedarse con el cliente. Un chatbot responde al momento, a cualquier hora, y te pasa las conversaciones que de verdad te necesitan.',
      summary: 'Responde al instante, califica y agenda por WhatsApp.',
      sections: [
        {
          title: 'Lo que puede hacer',
          bullets: [
            'Responder preguntas frecuentes: horarios, ubicación, servicios',
            'Preguntar lo necesario para saber si es un cliente real',
            'Ofrecer horarios y agendar citas',
            'Mandar recordatorios y confirmaciones',
            'Pasarte la conversación cuando hace falta una persona',
            'Guardar cada contacto en tu [CRM](/es-sv/automatizaciones/crm)',
          ],
        },
        {
          title: 'Con tu tono, no como robot',
          body: [
            'Configuramos las respuestas con la forma en que tú hablas con tus clientes. Si el bot no sabe algo, no inventa: te pasa la conversación. Con un [agente de IA](/es-sv/automatizaciones/agentes-ia) puede entender preguntas más abiertas y responder con naturalidad.',
          ],
        },
        {
          title: 'Ideal si haces anuncios',
          body: [
            'Los [anuncios en Facebook e Instagram](/es-sv/publicidad/meta-ads) que abren WhatsApp generan muchos mensajes a la vez. El chatbot los atiende todos al instante, así no pierdes a nadie por tardar en responder.',
          ],
        },
      ],
      faqs: [
        {
          q: '¿Puedo seguir usando mi número?',
          a: 'En la mayoría de los casos sí. Revisamos tu situación y te decimos la mejor forma de conectarlo.',
        },
        {
          q: '¿Puedo responder yo cuando quiera?',
          a: 'Sí. Puedes tomar cualquier conversación en el momento que quieras.',
        },
        {
          q: '¿Qué pasa si un cliente pregunta algo que el bot no sabe?',
          a: 'El bot no inventa respuestas. Si no sabe algo, te avisa y te pasa la conversación.',
        },
      ],
      related: ['/es-sv/automatizaciones/crm', '/es-sv/automatizaciones/agentes-ia', '/es-sv/publicidad/meta-ads'],
      preview: {
        scene: 'chat',
        points: ['Responde al instante, a cualquier hora', 'Agenda citas sin que tengas que intervenir', 'Te pasa la conversación cuando hace falta'],
      },
    },
    {
      slug: 'crm',
      name: 'CRM y seguimiento',
      title: 'CRM y Seguimiento de Clientes en San Salvador | TommyHQ',
      description:
        'Organizamos tus clientes en un CRM que se llena solo y da seguimiento automático, para que ninguna oportunidad se quede olvidada en un chat.',
      h1: 'CRM y seguimiento de clientes en San Salvador',
      headline: 'Todos tus clientes, en un solo lugar.',
      intro:
        'Si tus clientes viven en chats de WhatsApp, notas sueltas y la memoria de tu equipo, se te están escapando ventas. Un CRM guarda cada contacto, en qué etapa está y qué sigue. Lo configuramos para que se llene solo y te recuerde a quién darle seguimiento.',
      summary: 'Cada contacto organizado, con seguimiento automático.',
      sections: [
        {
          title: 'Lo que hacemos',
          bullets: [
            'Elegimos contigo el CRM adecuado, o usamos el que ya tienes',
            'Conectamos tu WhatsApp, tu sitio web y tus formularios para que cada contacto entre solo',
            'Definimos las etapas de tu venta: nuevo, en conversación, cotizado, cliente',
            'Mensajes de seguimiento automáticos para quien no respondió',
            'Avisos para tu equipo cuando hay que llamar a alguien',
          ],
        },
        {
          title: 'El seguimiento es donde se gana',
          body: [
            'La mayoría de ventas no se cierran en el primer mensaje, sino en el segundo o tercer contacto, y ahí es donde casi todos los negocios se rinden. Con seguimiento automático, cada cliente interesado recibe su mensaje a tiempo sin que tengas que acordarte.',
          ],
        },
      ],
      faqs: [
        {
          q: '¿Qué es un CRM?',
          a: 'Es una lista organizada de tus clientes y prospectos: quiénes son, qué te preguntaron, en qué quedaron y qué sigue. Como una agenda de ventas que se actualiza sola.',
        },
        {
          q: '¿Mi equipo tiene que aprender a usarlo?',
          a: 'Lo dejamos lo más simple posible y les enseñamos lo básico. La idea es que trabajen menos, no más.',
        },
        {
          q: '¿Lo puedo usar desde el celular?',
          a: 'Sí. La mayoría de CRMs tienen app o funcionan desde el navegador del celular.',
        },
      ],
      related: ['/es-sv/automatizaciones/chatbot-whatsapp', '/es-sv/automatizaciones/agentes-ia', '/es-sv/paginas-web/apps-web'],
      preview: {
        scene: 'pipeline',
        points: ['Cada contacto entra solo', 'Sabes en qué etapa está cada cliente', 'Seguimiento automático para quien no respondió'],
      },
    },
    {
      slug: 'agentes-ia',
      name: 'Agentes de IA',
      title: 'Agentes de Inteligencia Artificial para Negocios en San Salvador | TommyHQ',
      description:
        'Agentes de inteligencia artificial que atienden clientes, responden preguntas y hacen tareas por tu equipo, con la información de tu negocio.',
      h1: 'Agentes de inteligencia artificial para negocios en San Salvador',
      headline: 'Un asistente que conoce tu negocio.',
      intro:
        'Un agente de IA es un asistente que entiende lo que la gente le escribe y responde con la información de tu negocio, como lo haría alguien de tu equipo. No sigue un menú de opciones: conversa, entiende y actúa.',
      summary: 'Asistentes que entienden, responden y actúan por ti.',
      sections: [
        {
          title: 'En qué te puede ayudar',
          bullets: [
            'Atender clientes por WhatsApp, tu sitio web o redes',
            'Responder preguntas sobre tus servicios, horarios y políticas',
            'Calificar prospectos y agendar citas',
            'Resumir conversaciones y pasarle a tu equipo lo importante',
            'Ordenar información de correos, documentos y formularios',
          ],
        },
        {
          title: 'Con la información de tu negocio',
          body: [
            'Le damos al agente la información de tu negocio: servicios, preguntas frecuentes, horarios y tu forma de hablar. Responde solo con eso, y cuando no sabe algo o la conversación necesita a una persona, te la pasa.',
          ],
        },
        {
          title: 'Empieza por algo pequeño',
          body: [
            'No hace falta automatizar todo de una vez. Muchas veces el mejor inicio es un [chatbot de WhatsApp](/es-sv/automatizaciones/chatbot-whatsapp) que responda las preguntas de siempre. Cuando ves el resultado, lo vamos ampliando.',
          ],
        },
      ],
      faqs: [
        {
          q: '¿La IA puede decir algo incorrecto?',
          a: 'La configuramos para que responda solo con la información de tu negocio y para que te pase la conversación cuando no está segura. Al inicio revisamos sus respuestas para afinarla.',
        },
        {
          q: '¿Reemplaza a mi equipo?',
          a: 'No. Le quita a tu equipo las tareas repetitivas para que se enfoque en lo que necesita a una persona: cerrar ventas y atender bien.',
        },
        {
          q: '¿Qué pasa con la privacidad de mis clientes?',
          a: 'Solo usamos la información necesaria para atender y la manejamos con cuidado. Tus datos y los de tus clientes son tuyos.',
        },
      ],
      related: ['/es-sv/automatizaciones/chatbot-whatsapp', '/es-sv/automatizaciones/crm', '/es-sv/paginas-web/apps-web'],
      preview: {
        scene: 'agent',
        points: ['Entiende lo que le escriben', 'Responde con la información de tu negocio', 'Se conecta con las herramientas que ya usas'],
      },
    },
  ],
};

export const CATEGORIES: Category[] = [seoLocal, paginasWeb, publicidad, automatizaciones];

export const categoryPath = (c: Pick<Category, 'slug'>) => `/es-sv/${c.slug}`;
export const servicePath = (c: Pick<Category, 'slug'>, s: Pick<Service, 'slug'>) => `/es-sv/${c.slug}/${s.slug}`;

export function getCategory(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getService(categorySlug: string, serviceSlug: string) {
  const category = getCategory(categorySlug);
  const service = category?.services.find((s) => s.slug === serviceSlug);
  return category && service ? { category, service } : undefined;
}

// Resolves a path like /es-sv/paginas-web/landing-pages to its name and summary, for related-page cards.
export function lookupPath(path: string): { name: string; summary: string; path: string } | undefined {
  const [, , categorySlug, serviceSlug] = path.split('/');
  if (serviceSlug) {
    const found = getService(categorySlug, serviceSlug);
    return found && { name: found.service.name, summary: found.service.summary, path };
  }
  const category = getCategory(categorySlug);
  return category && { name: category.name, summary: category.summary, path };
}

// Service links for the menu and footer: every category, plus pages with their own layout.
export const MENU_LINKS = CATEGORIES.flatMap((c) => [
  { key: c.slug, name: c.name, path: categoryPath(c) },
  ...(c.slug === 'seo-local' ? [{ key: 'seo-para-ia', name: 'SEO para IA', path: '/es-sv/seo-para-ia' }] : []),
]);
