import { RichText } from '@/components/es/RichText';
import type { Faq } from '@/lib/es/services';

// Server-rendered FAQ with every answer visible, so Google and AI crawlers read it all.
export function FaqListES({ title, faqs }: { title: string; faqs: Faq[] }) {
  return (
    <section className="bg-brand-bg py-20 md:py-[120px] border-t border-brand-border">
      <div className="w-full max-w-[820px] mx-auto px-6 md:px-12">
        <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-brand-accent mb-4">Preguntas</div>
        <h2 className="font-display font-normal text-brand-primary text-[32px] md:text-[44px] leading-tight mb-12">
          {title}
        </h2>

        <div className="border-t border-brand-border">
          {faqs.map((item) => (
            <div key={item.q} className="border-b border-brand-border py-6">
              <h3 className="font-display font-normal text-[20px] md:text-[24px] text-brand-primary leading-snug mb-3">
                {item.q}
              </h3>
              <p className="font-sans font-light text-[15px] md:text-[16px] text-brand-muted leading-[1.7] pr-10">
                <RichText text={item.a} />
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
