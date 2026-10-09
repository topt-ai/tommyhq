import { Plus } from 'lucide-react';
import { RichText } from '@/components/es/RichText';
import type { Faq } from '@/lib/es/services';

// Server-rendered FAQ (native <details>), so every answer is in the HTML for Google.
export function FaqListES({ title, faqs }: { title: string; faqs: Faq[] }) {
  return (
    <section className="bg-brand-bg py-20 md:py-[120px] border-t border-brand-border">
      <div className="w-full max-w-[820px] mx-auto px-6 md:px-12">
        <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-brand-accent mb-4">Preguntas</div>
        <h2 className="font-display font-normal text-brand-primary text-[32px] md:text-[44px] leading-tight mb-12">
          {title}
        </h2>

        <div className="border-t border-brand-border">
          {faqs.map((item, i) => (
            <details key={item.q} open={i === 0} className="group border-b border-brand-border">
              <summary className="w-full flex items-center justify-between gap-6 text-left py-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <h3 className="font-display font-normal text-[20px] md:text-[24px] text-brand-primary leading-snug">
                  {item.q}
                </h3>
                <Plus
                  size={22}
                  aria-hidden="true"
                  className="shrink-0 text-brand-accent transition-transform duration-300 group-open:rotate-45"
                />
              </summary>
              <p className="font-sans font-light text-[15px] md:text-[16px] text-brand-muted leading-[1.7] pb-6 pr-10">
                <RichText text={item.a} />
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
