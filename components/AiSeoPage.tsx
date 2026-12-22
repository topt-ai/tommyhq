import type { ReactNode } from 'react';
import { AiNameCycler } from '@/components/AiNameCycler';
import { AiAnswerDemo } from '@/components/AiAnswerDemo';
import { AiOrbit } from '@/components/AiOrbit';
import { RotatingQuery } from '@/components/RotatingQuery';
import { JsonLd } from '@/components/JsonLd';
import { RichText } from '@/components/es/RichText';
import { BUSINESS } from '@/lib/es/business';
import { breadcrumbSchema, faqSchema, ORG_ID, SITE } from '@/lib/schema';
import type { AiSeoContent } from '@/lib/aiSeo';

const eyebrow = 'font-mono text-[11px] uppercase tracking-[0.15em] text-brand-accent';
const h2 = 'font-display font-normal text-brand-primary text-[38px] md:text-[60px] leading-[1.05]';
const body = 'font-sans font-light text-[17px] text-brand-muted leading-[1.7]';
const surface = 'rounded-[20px] border border-brand-border bg-brand-surface';
const section = 'bg-brand-bg py-20 md:py-28 border-t border-brand-border';
const wrap = 'w-full max-w-[1200px] mx-auto px-6 md:px-12';

const ASSISTANTS = ['ChatGPT', 'Gemini', 'Google AI', 'Perplexity', 'Claude', 'Copilot'];

// One layout for both languages. Copy lives in lib/aiSeo.ts; each route passes its own menu, form and footer.
export function AiSeoPage({ t, navbar, contact, footer }: { t: AiSeoContent; navbar: ReactNode; contact: ReactNode; footer: ReactNode }) {
  const crumbs = [t.home, { name: t.name, path: t.path }];
  const { tell, audit, magic } = t.process;
  const cta = (
    <a
      href={`#${t.contactId}`}
      className="inline-flex items-center gap-2 rounded-full bg-brand-hover text-white font-sans font-medium text-[15px] px-[28px] min-h-[48px] transition-all duration-250 hover:bg-brand-btn-hover hover:shadow-[0_0_20px_rgba(201,113,122,0.3)]"
    >
      {t.cta} <span aria-hidden="true">→</span>
    </a>
  );

  return (
    <main className="flex flex-col w-full relative">
      {navbar}

      {/* Hero */}
      <section className="relative bg-brand-bg pt-36 md:pt-44 pb-20 md:pb-28 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full bg-brand-accent/10 blur-[120px]"
        />
        <div className={`relative ${wrap} grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-16 lg:gap-10 items-center`}>
          <div>
            <h1 className={`${eyebrow} font-normal mb-6`}>{t.name}</h1>
            <p className="font-display italic text-brand-primary text-[48px] md:text-[76px] leading-[1.02]">
              {t.headline}
              <br />
              <AiNameCycler />
            </p>
            <p className={`${body} text-[18px] max-w-[560px] mt-8`}>{t.intro}</p>
            <div className="flex flex-wrap items-center gap-6 mt-10">
              {cta}
              {t.lang === 'es' && (
                <a
                  href={BUSINESS.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center min-h-[44px] font-sans text-[14px] text-brand-accent hover:underline"
                >
                  Escríbeme por WhatsApp →
                </a>
              )}
            </div>
            <div className="mt-12">
              <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-brand-muted mb-3">{t.assistantsLabel}</div>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 font-sans text-[15px] text-brand-primary/80">
                {ASSISTANTS.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative flex flex-col gap-4 max-w-[420px] w-full mx-auto lg:mx-0" aria-hidden="true">
            {t.heroChats.map((c, i) => (
              <div
                key={c.ai}
                className={`${surface} p-4 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.35)] animate-[float_7s_ease-in-out_infinite] ${
                  i === 1 ? 'lg:ml-10' : i === 2 ? 'lg:-ml-4' : ''
                }`}
                style={{ animationDelay: `${i * 1.3}s` }}
              >
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-brand-muted">
                  <span className="w-2 h-2 rounded-full" style={{ background: c.dot }} />
                  {c.ai}
                </div>
                <p className="mt-3 rounded-[12px] bg-glass-fill-strong px-3 py-2 font-sans text-[13px] text-brand-primary">{c.q}</p>
                <p className="mt-3 font-sans font-light text-[13px] text-brand-muted leading-snug">
                  <span className="rounded-[5px] bg-[#30A46C]/15 px-1 text-[#218358]">{c.name}</span> {c.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Month 1 vs month 6 */}
      <section className={section}>
        <div className={wrap}>
          <div className={`${eyebrow} mb-5`}>{t.change.eyebrow}</div>
          <h2 className={`${h2} mb-12 md:mb-16`}>
            {t.change.before}
            <br />
            <span className="italic text-brand-accent">{t.change.after}</span>
          </h2>
          <AiAnswerDemo t={t.demo} />
        </div>
      </section>

      {/* Try it */}
      <section className={section}>
        <div className={`${wrap} grid grid-cols-1 md:grid-cols-2 gap-12 items-center`}>
          <div>
            <div className={`${eyebrow} mb-5`}>{t.tryIt.eyebrow}</div>
            <h2 className={h2}>{t.tryIt.title}</h2>
            {t.tryIt.body.map((b) => (
              <p key={b} className={`${body} mt-5 max-w-[480px]`}>
                {b}
              </p>
            ))}
          </div>
          <div className={`${surface} p-6 md:p-8`}>
            <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-brand-muted mb-4">{t.tryIt.label}</div>
            <div className="rounded-[14px] bg-glass-fill-strong px-5 py-4">
              <RotatingQuery phrases={t.tryIt.queries} />
            </div>
            <div className="mt-6 flex flex-col gap-3">
              {t.tryIt.outcomes.map(([k, v]) => (
                <div key={k} className="flex items-baseline gap-3 font-sans text-[14px]">
                  <span className="text-brand-primary min-w-[150px]">{k}</span>
                  <span className="font-light text-brand-muted">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className={section}>
        <div className={wrap}>
          <h2 className={`${h2} text-center mb-14 md:mb-20`}>
            {t.process.title}
            <br />
            <span className="italic">{t.process.titleItalic}</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-10 max-w-[960px] mx-auto">
            <div>
              <StepHead {...tell} />
              <div className={`${surface} overflow-hidden`}>
                <CardHead left={tell.card} right="3/3" />
                {tell.rows.map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between gap-3 px-4 py-3 border-b border-brand-border">
                    <div>
                      <div className="font-sans text-[13px] text-brand-primary">{k}</div>
                      <div className="font-sans font-light text-[12px] text-brand-muted">{v}</div>
                    </div>
                    <span className="font-sans text-[12px] text-[#218358] whitespace-nowrap">● {tell.ready}</span>
                  </div>
                ))}
                <div className="m-3 rounded-[10px] bg-[#4A90D9]/12 px-3 py-2.5 font-sans text-[13px] text-[#2F6DB0]">✓ {tell.done}</div>
              </div>
            </div>

            <div>
              <StepHead {...audit} />
              <div className={`${surface} overflow-hidden`}>
                <CardHead left={audit.card} right="12" />
                <table className="w-full font-sans text-[12px]">
                  <thead>
                    <tr className="font-mono text-[10px] text-brand-muted text-left">
                      {[audit.head, 'ChatGPT', 'Gemini', 'Google'].map((h, i) => (
                        <th key={h} className={`font-normal py-2 ${i === 0 ? 'px-4' : 'px-1.5'}`}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {audit.rows.map(([q, ...r]) => (
                      <tr key={q} className="border-t border-brand-border">
                        <td className="px-4 py-2.5 text-brand-primary">{q}</td>
                        {r.map((v, j) => (
                          <td key={j} className={`px-1.5 py-2.5 ${v === audit.you ? 'text-[#218358]' : v === audit.none ? 'text-brand-muted' : 'text-[#D13A40]'}`}>
                            {v}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="m-3 rounded-[10px] bg-[#E5484D]/12 px-3 py-2.5 font-sans text-[13px] text-[#D13A40]">{audit.alert}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI SEO is the new SEO */}
      <section className={`${section} overflow-hidden`}>
        <div className={`${wrap} grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16 items-center`}>
          <div>
            <div className={`${eyebrow} mb-5`}>{magic.when}</div>
            <h2 className={h2}>
              {magic.title}
              <br />
              <span className="italic text-brand-accent">{magic.titleItalic}</span>
            </h2>
            {magic.body.map((b, i) => (
              <p key={b} className={i === magic.body.length - 1 ? 'mt-8 font-display italic text-[24px] text-brand-primary' : `${body} mt-5 max-w-[480px]`}>
                {b}
              </p>
            ))}
          </div>
          <div className="w-full max-w-[560px] mx-auto">
            <AiOrbit center={magic.center} alt={magic.alt} />
          </div>
        </div>
      </section>

      {/* Everything included */}
      <section className={section}>
        <div className={wrap}>
          <h2 className={`${h2} text-center mb-14 md:mb-20`}>
            {t.included.title}
            <br />
            <span className="italic">{t.included.titleItalic}</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
            {t.included.blocks.map((b) => (
              <div
                key={b.title}
                className={`rounded-[20px] p-6 md:p-7 ${b.highlight ? 'bg-brand-hover text-white md:row-span-2 md:flex md:flex-col md:justify-center' : 'border border-brand-border bg-brand-surface'}`}
              >
                <h3 className={`font-display leading-tight ${b.highlight ? 'text-white text-[34px]' : 'text-brand-primary text-[26px]'}`}>{b.title}</h3>
                <div className={`font-mono text-[11px] mt-1 ${b.highlight ? 'text-white/85' : 'text-brand-accent'}`}>{b.when}</div>
                <ul className="mt-5 flex flex-col gap-3">
                  {b.items.map((it) => (
                    <li key={it} className={`flex gap-3 font-sans leading-snug ${b.highlight ? 'text-white text-[17px]' : 'font-light text-brand-muted text-[15px]'}`}>
                      <span aria-hidden="true" className={b.highlight ? 'text-white' : 'text-brand-accent'}>
                        ✓
                      </span>
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className={section}>
        <div className="w-full max-w-[1000px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-[280px_1fr] gap-10 md:gap-16 items-center">
          <div className="aspect-[4/5] rounded-[24px] overflow-hidden border border-brand-border max-w-[280px]">
            <img src="/assets/tommy-portrait.webp" alt={t.founder.alt} className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div>
            <h2 className="font-display text-brand-primary text-[40px] md:text-[56px] leading-[1.05]">
              {t.founder.hi} <span className="italic text-brand-accent">{t.founder.name}</span>
            </h2>
            {t.founder.body.map((para) => (
              <p key={para} className={`${body} md:text-[19px] mt-5`}>
                {para}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Promises */}
      <section className={section}>
        <div className={wrap}>
          <div className={`${eyebrow} mb-5`}>{t.promises.eyebrow}</div>
          <h2 className={`${h2} mb-12 md:mb-16`}>{t.promises.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
            {t.promises.cards.map((c) => (
              <div key={c.title} className={`${surface} p-6 md:p-7`}>
                <h3 className="font-display text-[24px] leading-tight text-brand-primary">{c.title}</h3>
                <p className="mt-3 font-sans font-light text-[15px] text-brand-muted leading-[1.65]">{c.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-5">
            {cta}
            <span className="font-sans font-light text-[14px] text-brand-muted">{t.promises.price}</span>
          </div>
        </div>
      </section>

      {/* FAQ, every answer visible */}
      <section className={section}>
        <div className="w-full max-w-[820px] mx-auto px-6 md:px-12">
          <div className={`${eyebrow} mb-4`}>{t.faqEyebrow}</div>
          <h2 className="font-display font-normal text-brand-primary text-[32px] md:text-[44px] leading-tight mb-12">{t.faqTitle}</h2>
          <div className="border-t border-brand-border">
            {t.faqs.map((f) => (
              <div key={f.q} className="border-b border-brand-border py-6">
                <h3 className="font-display font-normal text-[20px] md:text-[24px] text-brand-primary leading-snug mb-3">{f.q}</h3>
                <p className="font-sans font-light text-[15px] md:text-[16px] text-brand-muted leading-[1.7] pr-10">
                  <RichText text={f.a} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing line */}
      <section className="bg-brand-bg py-24 md:py-32 border-t border-brand-border text-center">
        <div className="max-w-[900px] mx-auto px-6">
          <p className="font-display text-brand-primary text-[44px] md:text-[72px] leading-[1.02] mb-12">
            {t.closing.line}
            <br />
            <span className="italic text-brand-accent">{t.closing.italic}</span>
          </p>
          {cta}
        </div>
      </section>

      {contact}
      {footer}

      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: t.name,
          serviceType: t.name,
          description: t.description,
          url: `${SITE}${t.path}`,
          provider: { '@id': t.lang === 'es' ? BUSINESS.id : ORG_ID },
          areaServed:
            t.lang === 'es'
              ? [
                  { '@type': 'City', name: 'San Salvador' },
                  { '@type': 'Country', name: 'El Salvador' },
                ]
              : { '@type': 'Country', name: 'United States' },
        }}
      />
      <JsonLd data={faqSchema(t.faqs)} />
    </main>
  );
}

function CardHead({ left, right }: { left: string; right: string }) {
  return (
    <div className="flex justify-between px-4 py-3 border-b border-brand-border font-sans text-[13px] text-brand-primary">
      <span>{left}</span>
      <span className="font-mono text-brand-muted">{right}</span>
    </div>
  );
}

function StepHead({ when, title, text }: { when: string; title: string; text: string }) {
  return (
    <div className="mb-6 md:min-h-[150px]">
      <div className="font-mono text-[12px] text-brand-accent">{when}</div>
      <h3 className="font-display text-[30px] text-brand-primary mt-1">{title}</h3>
      <p className="font-sans font-light text-[15px] text-brand-muted leading-[1.6] mt-2">{text}</p>
    </div>
  );
}
