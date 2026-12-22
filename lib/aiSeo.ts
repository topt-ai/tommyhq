import type { Faq } from '@/lib/es/services';

type MonthData = { named: number; clicks: number; visits: [string, number][]; leads: number };

export type AiSeoContent = {
  lang: 'es' | 'en';
  path: string;
  name: string;
  title: string;
  shareTitle: string;
  description: string;
  home: { name: string; path: string };
  contactId: string;
  cta: string;
  headline: string;
  intro: string;
  assistantsLabel: string;
  heroChats: { ai: string; dot: string; q: string; name: string; a: string }[];
  change: { eyebrow: string; before: string; after: string };
  demo: {
    month: string;
    pick: string;
    question: string;
    answers: Record<1 | 6, { name: string; rest: string }>;
    stats: Record<1 | 6, MonthData>;
    labels: { named: string; of: string; ofQuestions: string; clicks: string; week: string; visits: string; perMonth: string; leads: string; leadsNote: string };
    note: string;
  };
  tryIt: { eyebrow: string; title: string; body: string[]; label: string; queries: string[]; outcomes: [string, string][] };
  process: {
    title: string;
    titleItalic: string;
    tell: { when: string; title: string; text: string; card: string; rows: [string, string][]; ready: string; done: string };
    audit: { when: string; title: string; text: string; card: string; head: string; rows: [string, string, string, string][]; you: string; none: string; alert: string };
    magic: { when: string; title: string; titleItalic: string; body: string[]; center: string; alt: string };
  };
  included: { title: string; titleItalic: string; blocks: { title: string; when: string; highlight?: boolean; items: string[] }[] };
  founder: { hi: string; name: string; alt: string; body: string[] };
  promises: { eyebrow: string; title: string; cards: { title: string; text: string }[]; price: string };
  faqTitle: string;
  faqEyebrow: string;
  faqs: Faq[];
  closing: { line: string; italic: string };
};

const STATS: AiSeoContent['demo']['stats'] = {
  1: { named: 2, clicks: 35, visits: [['ChatGPT', 3], ['Perplexity', 1], ['Gemini', 0], ['Copilot', 0]], leads: 4 },
  6: { named: 17, clicks: 260, visits: [['ChatGPT', 41], ['Perplexity', 9], ['Gemini', 8], ['Copilot', 3]], leads: 19 },
};

// Copy rule for both languages: say what the client gets, never how we do it.
export const AI_SEO_ES: AiSeoContent = {
  lang: 'es',
  path: '/es-sv/seo-para-ia',
  name: 'SEO para IA',
  // The city stays in the page title and schema only. It is not part of the visible pitch.
  title: 'SEO para IA en San Salvador | Que ChatGPT, Gemini y Google Recomienden tu Negocio | TommyHQ',
  shareTitle: 'Que ChatGPT te recomiende a ti | TommyHQ',
  description:
    'Hacemos que ChatGPT, Gemini y Google recomienden tu negocio en El Salvador. Empieza con una revisión sin costo de lo que la IA dice de ti.',
  home: { name: 'Inicio', path: '/es-sv' },
  contactId: 'contacto',
  cta: 'Pide tu revisión sin costo',
  headline: 'Que te recomiende',
  intro:
    'Tus clientes ya no solo buscan en Google. Le preguntan a ChatGPT a quién llamar, y llaman al que les nombra. Hacemos el trabajo para que ese nombre sea el tuyo.',
  assistantsLabel: 'Revisamos lo que dicen de ti',
  heroChats: [
    { ai: 'ChatGPT', dot: '#4A90D9', q: '¿Qué dentista me recomiendas?', name: 'Tu negocio', a: 'es de los más recomendados. Atienden los sábados.' },
    { ai: 'Gemini', dot: '#8E6CEF', q: '¿Mejor abogado en San Salvador?', name: 'Tu negocio', a: 'es el que más nombran. Explica todo claro y responde el mismo día.' },
    { ai: 'Google AI', dot: '#30A46C', q: 'Taller abierto el domingo en Antiguo Cuscatlán', name: 'Tu negocio', a: 'abre de 8 a 12.' },
  ],
  change: { eyebrow: 'Así se ve el cambio', before: 'Mes 1, ChatGPT nombró a otro.', after: 'Mes 6, te nombró a ti.' },
  demo: {
    month: 'Mes',
    pick: 'Elige el mes',
    question: '¿Qué clínica dental me recomiendas en San Salvador?',
    answers: {
      1: { name: 'Clínica Competidora', rest: ' es la opción de siempre. Tienen buenas reseñas y atienden los sábados. La gente habla bien de ellos.' },
      6: { name: 'Tu negocio', rest: ' es la que más recomiendan. Responden rápido, atienden los sábados y sus pacientes dicen que explican cada tratamiento antes de empezar.' },
    },
    stats: STATS,
    labels: {
      named: 'Te nombra la IA',
      of: 'de 30',
      ofQuestions: 'de 30 preguntas',
      clicks: 'Clics de Google',
      week: 'por semana',
      visits: 'Visitas desde IA',
      perMonth: 'al mes',
      leads: 'Contactos nuevos',
      leadsNote: 'Llamadas, WhatsApp y formularios.',
    },
    note: 'Ejemplo de lo que medimos para ti. No son números de un cliente.',
  },
  tryIt: {
    eyebrow: 'Haz la prueba',
    title: 'Pregúntale ahora mismo.',
    body: [
      'Abre ChatGPT y pregúntale esto, con lo que haces y tu ciudad. Hazlo dos o tres veces, porque la respuesta cambia.',
      'Si no sales, eso es lo que arreglamos.',
    ],
    label: 'Pregúntale a cualquier IA',
    queries: [
      'mejor dentista en (tu ciudad)',
      'abogado de confianza cerca de mí',
      'mejor taller mecánico en (tu ciudad)',
      'mejor restaurante para una cena',
      'contador para mi negocio',
      'clínica estética en (tu ciudad)',
    ],
    outcomes: [
      ['Sales tú', 'Bien. Ahora hay que sostenerlo.'],
      ['Sale tu competencia', 'Ya sabes a quién hay que alcanzar.'],
      ['No sale nadie', 'Es la mejor noticia: el lugar está libre.'],
    ],
  },
  process: {
    title: 'Cuéntanos de ti.',
    titleItalic: 'Del resto nos encargamos.',
    tell: {
      when: 'Hoy',
      title: 'Nos cuentas',
      text: 'Para qué quieres que te recomiende la IA y dónde están tus clientes. Dos minutos.',
      card: 'Para empezar',
      rows: [
        ['Recomiéndanos para', 'mejor dentista'],
        ['Dónde están tus clientes', 'San Salvador y alrededores'],
        ['Tu sitio', 'tunegocio.com'],
      ],
      ready: 'Listo',
      done: 'Eso es todo. Nosotros seguimos.',
    },
    audit: {
      when: 'En pocos días',
      title: 'Tu revisión sin costo',
      text: 'Le preguntamos a cada IA lo que preguntan tus clientes. Te decimos a quién nombran en vez de a ti.',
      card: 'Preguntas de tus clientes',
      head: 'Pregunta',
      rows: [
        ['Mejor dentista', 'Otro', 'Otro', 'Tú'],
        ['Dentista abierto sábado', 'Otro', 'Nadie', 'Otro'],
        ['Ortodoncia para adultos', 'Otro', 'Otro', 'Otro'],
        ['Opiniones de tu negocio', 'Tú', 'Nadie', 'Tú'],
      ],
      you: 'Tú',
      none: 'Nadie',
      alert: 'Clínica Competidora sale en 9 de 12.',
    },
    magic: {
      when: 'Y después',
      title: 'El SEO para IA',
      titleItalic: 'es el nuevo SEO.',
      body: [
        'Ya no puedes hacer SEO de verdad si la IA no te recomienda.',
        'Tu cliente pregunta una vez y recibe un par de nombres. No hay página dos.',
        'Aquí es donde hacemos magia.',
      ],
      center: 'Tu negocio',
      alt: 'Animación: ChatGPT, Gemini, Google, Perplexity, Claude y Copilot apuntan a tu negocio.',
    },
  },
  included: {
    title: 'Todo lo que hace falta',
    titleItalic: 'para que te recomienden.',
    blocks: [
      {
        title: 'Revisión completa',
        when: 'Al empezar',
        items: [
          'Toda la presencia de tu negocio en internet',
          'Qué dice la IA de ti, y qué dice mal',
          'Quién se está llevando a tus clientes',
          'Un plan claro de 90 días',
        ],
      },
      {
        title: 'Que la IA te elija',
        when: 'Cada mes',
        highlight: true,
        items: ['Que te encuentre', 'Que entienda qué haces y para quién', 'Que confíe en ti', 'Que diga tu nombre cuando tu cliente pregunta'],
      },
      {
        title: 'Arreglar lo que te frena',
        when: 'Cada mes',
        items: ['Lo que salió mal en la revisión, resuelto', 'Tu información correcta en todos lados'],
      },
      {
        title: 'Ganarle a tu competencia',
        when: 'Cada mes',
        items: ['Seguimos de cerca lo que hacen', 'Vamos por las búsquedas que traen clientes'],
      },
      {
        title: 'Números claros',
        when: 'Cada mes',
        items: ['Un reporte de una página', 'Dónde te nombran, dónde no y qué sigue'],
      },
    ],
  },
  founder: {
    hi: 'Hola, soy',
    name: 'Tommy.',
    alt: 'Tommy, fundador de TommyHQ',
    body: [
      'Hago que Google y la IA recomienden tu negocio cuando alguien busca lo que vendes.',
      '¿Qué ganas tú? Te escribe gente que ya llega con tu nombre. No tienes que convencerla desde cero, ni pagar por cada clic.',
      'Tú sigues atendiendo tu negocio. De esto me encargo yo.',
    ],
  },
  promises: {
    eyebrow: 'Cómo trabajamos',
    title: 'Primero ves dónde estás.',
    cards: [
      { title: 'La revisión va primero', text: 'Antes de pagar nada ves qué dice cada IA de ti y de tu competencia.' },
      { title: 'Lo que hacemos es tuyo', text: 'Todo lo que hacemos en tu sitio se queda contigo, aunque un día dejemos de trabajar juntos.' },
      { title: 'Lo que no prometemos', text: 'Nadie controla lo que dice una IA. El que te asegura que vas a salir te está mintiendo. Nosotros prometemos el trabajo, a tiempo.' },
    ],
    price: 'El precio te lo damos con la revisión.',
  },
  faqTitle: 'Preguntas sobre el SEO para IA',
  faqEyebrow: 'Preguntas',
  faqs: [
    {
      q: '¿No puedo preguntarle a ChatGPT cómo hacerlo yo mismo?',
      a: 'Puedes. Te va a dar una buena lista general. Pero muchas veces deja fuera cosas importantes, y lo que sí te dice es vago. Nosotros no seguimos al pie de la letra lo que la IA recomienda. Y Google tampoco te va a contar el truco: gana dinero cuando pagas anuncios para salir arriba. Lo que funciona de verdad lo aprendes haciéndolo. Ahí es donde hacemos magia.',
    },
    {
      q: '¿Me prometen que voy a salir en ChatGPT?',
      a: 'No, porque no depende 100% de nosotros. Hacemos todo el trabajo para que la IA te note y te recomiende. Pero la IA también toma en cuenta tus reseñas. Puedes tener todo el SEO para IA bien hecho y malas reseñas: te va a mencionar, pero quizás no te recomiende.',
    },
    {
      q: '¿En cuánto tiempo se nota?',
      a: 'Los primeros arreglos se notan en semanas. Que la IA te nombre toma más, porque primero tiene que confiar en tu negocio. Medimos cada mes y te mostramos el avance con fechas.',
    },
    {
      q: '¿Es lo mismo que el SEO de siempre?',
      a: 'Es el siguiente paso. El SEO de siempre te pone en los resultados de Google. El SEO para IA hace que ChatGPT, Gemini y Google te nombren en su respuesta. Van juntos, y también ayudan a tu [SEO local](/es-sv/seo-local).',
    },
    {
      q: '¿Necesito tener página web?',
      a: 'Sí, ayuda mucho. Es donde la IA confirma quién eres y qué haces. Si no tienes una, [te la hacemos](/es-sv/paginas-web).',
    },
    {
      q: '¿Cuánto de mi tiempo me toma?',
      a: 'Poco. Una llamada al inicio para conocer tu negocio y después aprobar los cambios. Si prefieres, lo dejas en nuestras manos.',
    },
    {
      q: '¿Para qué negocios funciona?',
      a: 'Para negocios donde el cliente pregunta antes de comprar: clínicas, abogados, talleres, restaurantes, inmobiliarias, contadores. Si alguien le pregunta a una IA a quién llamar para lo que tú haces, te sirve.',
    },
    { q: '¿Con quién voy a trabajar?', a: 'Conmigo, Tommy. Cuando escribes por WhatsApp, te contesto yo.' },
  ],
  closing: { line: 'Tus clientes ya están preguntando.', italic: 'Que la respuesta seas tú.' },
};

export const AI_SEO_EN: AiSeoContent = {
  lang: 'en',
  path: '/ai-seo',
  name: 'AI SEO',
  title: 'AI SEO | Get Your Business Recommended by ChatGPT, Gemini and Google | TommyHQ',
  shareTitle: 'Get recommended by ChatGPT | TommyHQ',
  description:
    'We get ChatGPT, Gemini and Google to recommend your business when customers ask who to call. Start with a free audit of what AI says about you.',
  home: { name: 'Home', path: '/' },
  contactId: 'contact',
  cta: 'Get your free audit',
  headline: 'Get recommended by',
  intro:
    "Your customers don't just Google anymore. They ask ChatGPT who to call, and they call the name it gives them. We do the work to make that name yours.",
  assistantsLabel: 'We check what they say about you',
  heroChats: [
    { ai: 'ChatGPT', dot: '#4A90D9', q: 'Which dentist do you recommend?', name: 'Your business', a: 'is one of the most recommended. Open Saturdays.' },
    { ai: 'Gemini', dot: '#8E6CEF', q: 'Best personal injury lawyer in Austin?', name: 'Your business', a: 'comes up the most. They explain things clearly and call back the same day.' },
    { ai: 'Google AI', dot: '#30A46C', q: 'Auto repair open on Sunday near me', name: 'Your business', a: 'is open 8 to 12.' },
  ],
  change: { eyebrow: 'What the change looks like', before: 'Month 1, ChatGPT named someone else.', after: 'Month 6, it named you.' },
  demo: {
    month: 'Month',
    pick: 'Choose the month',
    question: 'Which dental clinic do you recommend in Austin?',
    answers: {
      1: { name: 'Competitor Dental', rest: ' is the usual pick. They have good reviews and open on Saturdays. People speak well of them.' },
      6: { name: 'Your business', rest: ' is the one people recommend most. They answer fast, open on Saturdays, and patients say they explain every treatment before starting.' },
    },
    stats: STATS,
    labels: {
      named: 'Named by AI',
      of: 'of 30',
      ofQuestions: 'of 30 questions',
      clicks: 'Google clicks',
      week: 'a week',
      visits: 'Visits from AI',
      perMonth: 'a month',
      leads: 'New leads',
      leadsNote: 'Calls, texts and forms.',
    },
    note: "An example of what we track for you. Not a client's numbers.",
  },
  tryIt: {
    eyebrow: 'Try it',
    title: 'Go ask it right now.',
    body: [
      'Open ChatGPT and ask it this, with what you do and your city. Ask two or three times, because the answer changes.',
      "If you're not in it, that's what we fix.",
    ],
    label: 'Ask any AI',
    queries: [
      'best roofer in (your city)',
      'lawyer I can trust near me',
      'best dental clinic in (your city)',
      'who fixes AC on weekends',
      'top realtor in (your city)',
      'best med spa near me',
    ],
    outcomes: [
      ['You show up', 'Good. Now you have to keep it.'],
      ['A competitor does', 'Now you know who to catch.'],
      ['Nobody does', 'Best news of all: the spot is open.'],
    ],
  },
  process: {
    title: 'Tell us about you.',
    titleItalic: "We'll handle the rest.",
    tell: {
      when: 'Today',
      title: 'You tell us',
      text: 'What you want AI to recommend you for, and where your customers are. Two minutes.',
      card: 'Getting started',
      rows: [
        ['Recommend us for', 'best dentist'],
        ['Where your customers are', 'Austin and nearby'],
        ['Your website', 'yourbusiness.com'],
      ],
      ready: 'Done',
      done: "That's it. We take it from here.",
    },
    audit: {
      when: 'In a few days',
      title: 'Your free audit',
      text: 'We ask every AI what your customers ask. Then we tell you who gets named instead of you.',
      card: 'What your customers ask',
      head: 'Question',
      rows: [
        ['Best dentist', 'Rival', 'Rival', 'You'],
        ['Dentist open Saturday', 'Rival', 'Nobody', 'Rival'],
        ['Braces for adults', 'Rival', 'Rival', 'Rival'],
        ['Your business reviews', 'You', 'Nobody', 'You'],
      ],
      you: 'You',
      none: 'Nobody',
      alert: 'Competitor Dental shows up in 9 of 12.',
    },
    magic: {
      when: 'And then',
      title: 'AI SEO',
      titleItalic: 'is the new SEO.',
      body: [
        "You can't do real SEO anymore if AI doesn't recommend you.",
        'Your customer asks once and gets a couple of names. There is no page two.',
        'This is where we make magic.',
      ],
      center: 'Your business',
      alt: 'Animation: ChatGPT, Gemini, Google, Perplexity, Claude and Copilot all point to your business.',
    },
  },
  included: {
    title: 'Everything it takes',
    titleItalic: 'to get recommended.',
    blocks: [
      {
        title: 'The full audit',
        when: 'To start',
        items: ["Your business's whole online presence", 'What AI says about you, and what it gets wrong', 'Who is taking your customers', 'A clear 90 day plan'],
      },
      {
        title: 'Getting AI to pick you',
        when: 'Every month',
        highlight: true,
        items: ['It finds you', 'It understands what you do and who for', 'It trusts you', 'It says your name when your customer asks'],
      },
      { title: "Fixing what's in the way", when: 'Every month', items: ['Everything the audit found, fixed', 'Your information right everywhere'] },
      { title: 'Beating your competition', when: 'Every month', items: ['We keep a close eye on what they do', 'We go after the searches that bring customers'] },
      { title: 'Clear numbers', when: 'Every month', items: ['A one page report', "Where you're named, where you're not, and what's next"] },
    ],
  },
  founder: {
    hi: "Hey, I'm",
    name: 'Tommy.',
    alt: 'Tommy, founder of TommyHQ',
    body: [
      'I get Google and AI to recommend your business when someone looks for what you sell.',
      "What's in it for you? People reach out already knowing your name. You don't have to win them over from zero, or pay for every click.",
      "You keep running your business. I'll take care of this.",
    ],
  },
  promises: {
    eyebrow: 'How we work',
    title: 'First you see where you stand.',
    cards: [
      { title: 'The audit comes first', text: 'Before you pay anything, you see what every AI says about you and your competitors.' },
      { title: 'What we build is yours', text: 'Everything we do on your site stays with you, even if we stop working together one day.' },
      { title: "What we don't promise", text: 'Nobody controls what an AI says. Anyone who guarantees you a spot is lying. We promise the work, on time.' },
    ],
    price: 'You get the price with the audit.',
  },
  faqTitle: 'Questions about AI SEO',
  faqEyebrow: 'Questions',
  faqs: [
    {
      q: "Can't I just ask ChatGPT how to do this myself?",
      a: "You can. It'll give you a good general list. But it often leaves out important things, and what it does tell you is vague. We don't follow what AI recommends to the letter. Google won't tell you the trick either: it makes money when you pay for ads to sit at the top. What really works, you learn by doing it. That's where we make magic.",
    },
    {
      q: "Do you promise I'll show up in ChatGPT?",
      a: "No, because it doesn't depend 100% on us. We do all the work for AI to notice you and recommend you. But AI weighs your reviews too. You can have all the AI SEO done right and still have bad reviews: it will mention you, but maybe not recommend you.",
    },
    {
      q: 'How long until I notice?',
      a: 'The first fixes show in weeks. Getting named by AI takes longer, because it has to trust your business first. We measure every month and show you the progress with dates.',
    },
    {
      q: 'Is this the same as regular SEO?',
      a: "It's the next step. Regular SEO puts you in Google's results. AI SEO gets ChatGPT, Gemini and Google to name you in their answer. They work together.",
    },
    { q: 'Do I need a website?', a: "Yes, it helps a lot. It's where AI confirms who you are and what you do. If you don't have one, we'll build it." },
    { q: 'How much of my time does it take?', a: 'Not much. One call at the start to get to know your business, then you approve the changes. Or leave it all to us.' },
    {
      q: 'What kind of business is this for?',
      a: 'Businesses whose customers ask before they buy: clinics, lawyers, roofers, auto shops, restaurants, realtors, accountants. If someone asks an AI who to call for what you do, this is for you.',
    },
    { q: 'Who will I work with?', a: "Me, Tommy. When you write, I'm the one who answers." },
  ],
  closing: { line: 'Your customers are already asking.', italic: 'Be the answer.' },
};
