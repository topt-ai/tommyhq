'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { HOME_FAQS as FAQS } from '@/lib/es/homeFaqs';

export function FAQES() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="preguntas" className="bg-brand-bg py-[120px] border-t border-brand-border">
      <div className="w-full max-w-[820px] mx-auto px-6 md:px-12">

        <div className="mb-12 GSAP-reveal" data-reveal>
          <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-brand-accent mb-4">
            Preguntas
          </div>
          <h2 className="font-display font-normal text-brand-primary text-[36px] md:text-[52px] leading-tight">
            Las respuestas honestas.
          </h2>
        </div>

        <div className="border-t border-brand-border GSAP-reveal" data-reveal>
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="border-b border-brand-border">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-6 text-left py-6 cursor-pointer group"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-[20px] md:text-[24px] text-brand-primary leading-snug">
                    {item.q}
                  </span>
                  <Plus
                    size={22}
                    className={`shrink-0 text-brand-accent transition-transform duration-300 ${isOpen ? 'rotate-45' : 'rotate-0'}`}
                  />
                </button>
                <div
                  className="overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
                  style={{ maxHeight: isOpen ? '320px' : '0px', opacity: isOpen ? 1 : 0 }}
                >
                  <p className="font-sans font-light text-[15px] md:text-[16px] text-brand-muted leading-[1.7] pb-6 pr-10">
                    {item.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
