import Link from 'next/link';
import { Check, ScanSearch, ShieldCheck, Store, TrendingUp } from 'lucide-react';
import { NavbarES } from '@/components/es/NavbarES';
import { ContactES } from '@/components/es/ContactES';
import { FooterES } from '@/components/es/FooterES';
import { FaqListES } from '@/components/es/FaqListES';
import { AreasStripES } from '@/components/es/AreasStripES';
import { HeroVisualES, type VisualKind } from '@/components/es/HeroVisualES';
import { RichText } from '@/components/es/RichText';
import { PreviewCardsES, type PreviewCard } from '@/components/es/PreviewCardsES';
import { JsonLd } from '@/components/JsonLd';
import { BUSINESS } from '@/lib/es/business';
import type { Faq, Include, Section } from '@/lib/es/services';

export const SITE = 'https://www.tommyhq.com';

export type Crumb = { name: string; path: string };
export type Card = { name: string; summary: string; path: string };

type Props = {
  crumbs: Crumb[];
  h1: string;
  headline: string;
  intro: string;
  visual: VisualKind;
  sections: Section[];
  faqTitle: string;
  faqs: Faq[];
  /** Cards shown before the sections (e.g. a category's services). */
  leadCards?: { title: string; cards: Card[]; previews?: PreviewCard[]; note?: string };
  /** "Lo que incluye" blocks for a category sold as a single service. */
  includes?: { title: string; items: Include[] };
  /** Cards shown after the sections (e.g. related services). */
  tailCards?: { title: string; cards: Card[] };
  showAreas?: boolean;
  schema?: object[];
};

// Shared layout for service, area and other content pages in the Spanish site.
// The H1 carries the keyword + city for Google; the big headline is the visible pitch.
export function ContentPageES({
  crumbs,
  h1,
  headline,
  intro,
  visual,
  sections,
  faqTitle,
  faqs,
  leadCards,
  includes,
  tailCards,
  showAreas,
  schema = [],
}: Props) {
  return (
    <main className="flex flex-col w-full relative">
      <NavbarES />

      <section className="bg-brand-bg pt-36 md:pt-44 pb-24 overflow-hidden">
        <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-16 lg:gap-12 items-center">
          <div>
            <Breadcrumbs crumbs={crumbs} />
            <h1 className="font-mono text-[11px] font-normal uppercase tracking-[0.15em] text-brand-accent mb-6">{h1}</h1>
            <p className="font-display italic text-brand-primary text-[44px] md:text-[64px] leading-[1.08]">{headline}</p>
            <p className="font-sans font-light text-[18px] text-brand-muted max-w-[600px] mt-8 leading-relaxed">
              <RichText text={intro} />
            </p>
            <div className="flex flex-wrap items-center gap-6 mt-10">
              <a
                href="#contacto"
                className="rounded-full bg-brand-hover text-white font-sans font-medium text-[14px] px-[28px] py-[12px] transition-all duration-250 hover:bg-brand-btn-hover hover:shadow-[0_0_20px_rgba(201,113,122,0.3)]"
              >
                Agenda una llamada
              </a>
              <a
                href={BUSINESS.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center min-h-[44px] font-sans text-[14px] text-brand-accent hover:underline"
              >
                Escríbenos por WhatsApp →
              </a>
            </div>
          </div>
          <div className="px-4 md:px-10 lg:px-0">
            <HeroVisualES kind={visual} />
          </div>
        </div>
      </section>

      {leadCards && <CardSection {...leadCards} />}

      {includes && <IncludesSection {...includes} />}

      {sections.map((section, i) => (
        <section key={section.title} className="bg-brand-bg py-16 md:py-24 border-t border-brand-border">
          <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-6 md:gap-16">
            <div>
              <div className="font-mono text-[12px] text-brand-accent mb-4">{String(i + 1).padStart(2, '0')}</div>
              <h2 className="font-display text-brand-primary text-[30px] md:text-[40px] leading-tight md:sticky md:top-32">
                {section.title}
              </h2>
            </div>
            <div className="flex flex-col gap-5">
              {section.body?.map((paragraph, j) => (
                <p key={j} className="font-sans font-light text-[17px] text-brand-muted leading-[1.75]">
                  <RichText text={paragraph} />
                </p>
              ))}
              {section.bullets && (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {section.bullets.map((bullet, j) => (
                    <li
                      key={j}
                      className="flex gap-3 rounded-[14px] border border-brand-border bg-glass-fill p-4 font-sans font-light text-[15px] text-brand-muted leading-[1.55]"
                    >
                      <span
                        className="mt-[2px] w-5 h-5 shrink-0 rounded-full bg-brand-accent/15 flex items-center justify-center"
                        aria-hidden="true"
                      >
                        <Check size={12} className="text-brand-accent" />
                      </span>
                      <span>
                        <RichText text={bullet} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      ))}

      {tailCards && tailCards.cards.length > 0 && <CardSection {...tailCards} />}

      <FaqListES title={faqTitle} faqs={faqs} />

      {showAreas && <AreasStripES />}

      <ContactES />
      <FooterES />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: crumbs.map((c, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: c.name,
            item: `${SITE}${c.path}`,
          })),
        }}
      />
      {schema.map((data, i) => (
        <JsonLd key={i} data={data} />
      ))}
    </main>
  );
}

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Ruta" className="mb-10">
      <ol className="flex flex-wrap items-center gap-2 font-sans font-light text-[13px] text-brand-muted">
        {crumbs.map((c, i) => (
          <li key={c.path} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i < crumbs.length - 1 ? (
              <Link href={c.path} className="inline-flex items-center py-2 hover:text-brand-primary transition-colors">
                {c.name}
              </Link>
            ) : (
              <span className="text-brand-primary" aria-current="page">
                {c.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function CardSection({
  title,
  cards,
  previews,
  note,
}: {
  title: string;
  cards: Card[];
  previews?: PreviewCard[];
  note?: string;
}) {
  return (
    <section className="bg-brand-bg py-20 border-t border-brand-border">
      <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12">
        <h2 className="font-display text-brand-primary text-[32px] md:text-[40px] leading-tight mb-10">{title}</h2>
        {previews ? (
          <PreviewCardsES cards={previews} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cards.map((card, i) => (
              <Link
                key={card.path}
                href={card.path}
                className="group relative flex flex-col overflow-hidden border border-brand-border hover:border-brand-accent/50 rounded-[16px] p-6 md:p-8 transition-all duration-300 hover:-translate-y-1"
              >
                <span className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-brand-accent/0 group-hover:bg-brand-accent/10 blur-2xl transition-colors duration-500" />
                <span className="font-mono text-[11px] text-brand-muted mb-6">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-display text-[26px] text-brand-primary mb-3 leading-tight">{card.name}</h3>
                <p className="font-sans font-light text-[15px] text-brand-muted leading-[1.6] mb-8">{card.summary}</p>
                <span className="mt-auto font-sans text-[14px] text-brand-accent">
                  Ver más <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </span>
              </Link>
            ))}
          </div>
        )}
        {note && (
          <p className="font-sans font-light text-[16px] text-brand-muted leading-[1.7] max-w-[720px] mt-10">
            <RichText text={note} />
          </p>
        )}
      </div>
    </section>
  );
}

const INCLUDE_ICONS = { profile: Store, site: ScanSearch, authority: ShieldCheck, tracking: TrendingUp };

function IncludesSection({ title, items }: { title: string; items: Include[] }) {
  return (
    <section className="bg-brand-bg py-20 border-t border-brand-border">
      <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12">
        <h2 className="font-display text-brand-primary text-[32px] md:text-[40px] leading-tight mb-10">{title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((item, i) => {
            const Icon = INCLUDE_ICONS[item.icon];
            return (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-[16px] border border-brand-border bg-glass-fill p-6 md:p-8 flex gap-5"
              >
                <span className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-brand-accent/0 group-hover:bg-brand-accent/10 blur-2xl transition-colors duration-500" />
                <span
                  className="w-12 h-12 shrink-0 rounded-full bg-brand-accent/15 border border-brand-accent/30 flex items-center justify-center"
                  aria-hidden="true"
                >
                  <Icon size={20} className="text-brand-accent" />
                </span>
                <div>
                  <span className="font-mono text-[11px] text-brand-muted">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="font-display text-[24px] text-brand-primary leading-tight mt-1 mb-3">{item.title}</h3>
                  <p className="font-sans font-light text-[15px] text-brand-muted leading-[1.65]">{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
