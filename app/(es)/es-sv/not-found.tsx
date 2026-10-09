import Link from 'next/link';
import { NavbarES } from '@/components/es/NavbarES';
import { FooterES } from '@/components/es/FooterES';
import { CATEGORIES, categoryPath } from '@/lib/es/services';

export default function NotFoundES() {
  return (
    <main className="flex flex-col w-full relative">
      <title>Página no encontrada | TommyHQ</title>
      <NavbarES />
      <section className="bg-brand-bg pt-40 md:pt-48 pb-28 min-h-[70vh]">
        <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-brand-accent mb-6">Error 404</div>
          <h1 className="font-display italic text-brand-primary text-[44px] md:text-[68px] leading-[1.08] max-w-[760px]">
            Esta página no existe. Tu próximo cliente sí.
          </h1>
          <p className="font-sans font-light text-[18px] text-brand-muted max-w-[560px] mt-8 leading-relaxed">
            Puede que el enlace esté mal escrito o que la página se haya movido. Esto es lo que sí tenemos:
          </p>
          <ul className="flex flex-wrap gap-3 mt-10">
            <li>
              <Link href="/es-sv" className="inline-block rounded-full bg-brand-hover text-white font-sans font-medium text-[14px] px-6 py-3 hover:bg-brand-btn-hover transition-colors">
                Ir al inicio
              </Link>
            </li>
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={categoryPath(c)} className="inline-block rounded-full border border-brand-border hover:border-brand-border-hover text-brand-primary font-sans text-[14px] px-6 py-3 transition-colors">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FooterES />
    </main>
  );
}
