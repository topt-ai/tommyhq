import { BUSINESS } from '@/lib/es/business';
import { HOME_FAQS } from '@/lib/es/homeFaqs';
import { CATEGORIES, categoryPath, servicePath, type Faq, type Section } from '@/lib/es/services';
import { SITE } from '@/lib/schema';

// Plain-text summaries for AI assistants (https://llmstxt.org). Generated from the
// same data as the pages, so they never drift from what the site says.

const url = (path: string) => `${SITE}${path}`;
const plain = (text: string) => text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label: string, href: string) =>
  href.startsWith('/') ? `${label} (${url(href)})` : label
);

const HEADER = `# TommyHQ

> TommyHQ es una agencia de marketing en San Salvador, El Salvador. Ayuda a negocios locales a aparecer en Google y Google Maps (SEO local), a tener páginas web que traen clientes, a conseguir clientes con anuncios en Google, Facebook e Instagram, y a automatizar tareas como responder WhatsApp, dar seguimiento y agendar citas. Trabaja con negocios de todo El Salvador y también de forma remota.

TommyHQ is a marketing agency based in San Salvador, El Salvador. It builds websites, local SEO and Google Business Profile optimization, Google and Meta ads, and automations for local businesses. English site: ${SITE}/

## Datos del negocio
- Nombre: ${BUSINESS.name}
- Categoría: Agencia de marketing
- Dirección: ${BUSINESS.addressLine}
- Teléfono y WhatsApp: ${BUSINESS.phoneDisplay}
- Correo: ${BUSINESS.email}
- Horario: ${BUSINESS.hours}
- Zona: San Salvador y todo El Salvador; también trabaja de forma remota
- Idiomas: español e inglés
- Sitio en español: ${BUSINESS.url}

## Cómo trabaja
- El cliente habla siempre con una sola persona, la misma que diseña, construye y da seguimiento al proyecto.
- Mantiene al cliente al tanto de los avances.
- Nada se publica sin la aprobación del cliente.
- Los sitios y las automatizaciones se hacen a la medida, sin plantillas.
- No compra ni inventa reseñas: solo trabaja con reseñas reales.
`;

export function llmsTxt() {
  const services = CATEGORIES.map(
    (c) =>
      `## ${c.name}\n- [${c.h1}](${url(categoryPath(c))}): ${c.description}\n` +
      c.services.map((s) => `- [${s.h1}](${url(servicePath(c, s))}): ${s.description}`).join('\n')
  ).join('\n\n');

  return `${HEADER}
${services}

## Más
- [Proyectos](${url('/es-sv/proyectos')}): sitios web, resultados en Google Maps y demos.
- [Nosotros](${url('/es-sv/nosotros')}): quiénes somos y cómo trabajamos.
- [Contacto](${url('/es-sv/contacto')}): WhatsApp, teléfono, correo y formulario.
- [Contenido completo para asistentes de IA](${url('/llms-full.txt')})
`;
}

const sectionText = (s: Section) =>
  `### ${s.title}\n` +
  [...(s.body ?? []).map(plain), ...(s.bullets ?? []).map((b) => `- ${plain(b)}`)].join('\n');

const faqText = (faqs: Faq[]) => faqs.map((f) => `**${f.q}**\n${plain(f.a)}`).join('\n\n');

export function llmsFullTxt() {
  const pages = CATEGORIES.flatMap((c) => [
    { path: categoryPath(c), page: c },
    ...c.services.map((s) => ({ path: servicePath(c, s), page: s })),
  ])
    .map(
      ({ path, page }) =>
        `## ${page.h1}\nURL: ${url(path)}\n\n${plain(page.intro)}\n\n${page.sections.map(sectionText).join('\n\n')}\n\n### Preguntas frecuentes\n${faqText(page.faqs)}`
    )
    .join('\n\n---\n\n');

  return `${HEADER}
## Preguntas frecuentes generales
${faqText(HOME_FAQS)}

---

${pages}
`;
}
