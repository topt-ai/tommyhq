import Image from 'next/image';
import Link from 'next/link';
import { NavbarES } from '@/components/es/NavbarES';
import { ContactES } from '@/components/es/ContactES';
import { FooterES } from '@/components/es/FooterES';
import { AreasStripES } from '@/components/es/AreasStripES';
import { Breadcrumbs, SITE } from '@/components/es/ContentPageES';
import { PROJECTS, ProjectCard } from '@/components/es/ProjectsES';
import { JsonLd } from '@/components/JsonLd';
import { pageMetadata } from '@/lib/es/metadata';
import { webPageSchema } from '@/lib/schema';

export const metadata = pageMetadata({
  path: '/es-sv/proyectos',
  title: 'Proyectos de Diseño Web y SEO Local en San Salvador | TommyHQ',
  description:
    'Sitios web, posicionamiento en Google Maps y demos que hemos hecho para negocios en El Salvador y la región. Mira el trabajo antes de hablar con nosotros.',
  shareTitle: 'Proyectos | TommyHQ, agencia de marketing en San Salvador',
});

const FEATURED = {
  name: 'The Tooth Boutique',
  href: 'https://www.thetoothboutique.com/',
  steps: [
    { title: 'Sitio web', text: 'Un sitio a la medida, rápido y pensado para el celular, con una página clara para cada tratamiento.' },
    { title: 'SEO local', text: 'Perfil de Google optimizado, datos consistentes en todas partes y un sitio que respalda al perfil.' },
    { title: 'Resultado', text: 'Top 3 en Google Maps al buscar "ortodoncista san salvador".' },
  ],
};

const clientProjects = PROJECTS.filter((p) => !p.tags.includes('Demo') && p.client !== FEATURED.name && p.client !== 'Top Google Places');
const demos = PROJECTS.filter((p) => p.tags.includes('Demo'));

const crumbs = [
  { name: 'Inicio', path: '/es-sv' },
  { name: 'Proyectos', path: '/es-sv/proyectos' },
];

export default function ProyectosPage() {
  return (
    <main className="flex flex-col w-full relative">
      <NavbarES />

      <section className="bg-brand-bg pt-36 md:pt-44 pb-16">
        <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12">
          <Breadcrumbs crumbs={crumbs} />
          <h1 className="font-mono text-[11px] font-normal uppercase tracking-[0.15em] text-brand-accent mb-6">
            Proyectos de diseño web y SEO local en San Salvador
          </h1>
          <p className="font-display italic text-brand-primary text-[44px] md:text-[68px] leading-[1.08] max-w-[880px]">
            Trabajo real, para negocios reales.
          </p>
          <p className="font-sans font-light text-[18px] text-brand-muted max-w-[620px] mt-8 leading-relaxed">
            Antes de hablar con nosotros, mira lo que hacemos. Sitios para clientes, resultados en Google y demos donde
            probamos ideas nuevas.
          </p>
        </div>
      </section>

      <section className="bg-brand-bg pb-24">
        <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="rounded-[24px] border border-brand-border overflow-hidden grid grid-cols-1 lg:grid-cols-[1.2fr_1fr]">
            <div className="relative bg-brand-surface min-h-[320px] md:min-h-[460px] group">
              <Image src="/projects/tooth1.png" alt="Sitio web de The Tooth Boutique" fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover transition-opacity duration-700 group-hover:opacity-0" priority />
              <Image src="/projects/tooth2.png" alt="" fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
            </div>
            <div className="p-8 md:p-12 flex flex-col">
              <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-brand-accent mb-4">Caso destacado</div>
              <h2 className="font-display text-brand-primary text-[36px] md:text-[44px] leading-tight mb-8">{FEATURED.name}</h2>
              <ol className="flex flex-col gap-6 mb-10">
                {FEATURED.steps.map((step, i) => (
                  <li key={step.title} className="grid grid-cols-[32px_1fr] gap-3">
                    <span className="font-mono text-[12px] text-brand-accent pt-1">0{i + 1}</span>
                    <div>
                      <h3 className="font-sans font-medium text-[16px] text-brand-primary mb-1">{step.title}</h3>
                      <p className="font-sans font-light text-[15px] text-brand-muted leading-[1.6]">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-auto flex flex-wrap gap-6">
                <a href={FEATURED.href} target="_blank" rel="noreferrer" className="inline-flex items-center min-h-[44px] font-sans text-[14px] text-brand-accent hover:underline">
                  Ver sitio →
                </a>
                <Link href="/es-sv/seo-local" className="inline-flex items-center min-h-[44px] font-sans text-[14px] text-brand-muted hover:text-brand-primary">
                  Cómo funciona el SEO local
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-[24px] border border-brand-border overflow-hidden relative" style={{ aspectRatio: '1024 / 404' }}>
            <Image src="/projects/project_mapstooth.png" alt="The Tooth Boutique entre los primeros resultados de Google Maps en San Salvador" fill sizes="100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <ProjectGroup
        eyebrow="Clientes"
        title="Sitios para negocios"
        intro="Sitios a la medida para marcas y negocios. Cada uno pensado para su cliente, no sacado de una plantilla."
        projects={clientProjects}
        link={{ href: '/es-sv/paginas-web', label: 'Ver el servicio de páginas web' }}
      />
      <ProjectGroup
        eyebrow="Demos"
        title="Ideas que probamos"
        intro="Demos y experimentos donde exploramos animación, interacción y nuevas formas de contar una historia en la web."
        projects={demos}
      />

      <AreasStripES />
      <ContactES />
      <FooterES />

      <JsonLd
        data={webPageSchema({
          path: '/es-sv/proyectos',
          name: 'Proyectos de TommyHQ',
          description: 'Sitios web, posicionamiento en Google Maps y demos hechos por TommyHQ.',
          type: 'CollectionPage',
        })}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: `${SITE}${c.path}` })),
        }}
      />
    </main>
  );
}

function ProjectGroup({
  eyebrow,
  title,
  intro,
  projects,
  link,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  projects: typeof PROJECTS;
  link?: { href: string; label: string };
}) {
  return (
    <section className="bg-brand-bg py-20 border-t border-brand-border">
      <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-brand-accent mb-4">{eyebrow}</div>
            <h2 className="font-display text-brand-primary text-[32px] md:text-[44px] leading-tight">{title}</h2>
            <p className="font-sans font-light text-[16px] text-brand-muted max-w-[560px] mt-4 leading-relaxed">{intro}</p>
          </div>
          {link && (
            <Link href={link.href} className="inline-flex items-center min-h-[44px] font-sans text-[14px] text-brand-accent hover:underline shrink-0">
              {link.label} →
            </Link>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <ProjectCard key={p.client} project={p} reveal={false} />
          ))}
        </div>
      </div>
    </section>
  );
}
