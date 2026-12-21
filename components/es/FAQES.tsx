import { HOME_FAQS as FAQS } from '@/lib/es/homeFaqs';

// Every answer stays visible: visible text does better in search than text hidden in an accordion.
export function FAQES() {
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

        <div className="border-t border-brand-border">
          {FAQS.map((item) => (
            <div key={item.q} className="border-b border-brand-border py-6">
              <h3 className="font-display font-normal text-[20px] md:text-[24px] text-brand-primary leading-snug mb-3">
                {item.q}
              </h3>
              <p className="font-sans font-light text-[15px] md:text-[16px] text-brand-muted leading-[1.7] pr-10">
                {item.a}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
