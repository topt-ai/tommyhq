'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Check, X } from 'lucide-react';
import type { WebSceneKind } from '@/components/es/webTypeScenes';

export type PreviewCard = {
  category: string;
  name: string;
  summary: string;
  path: string;
  scene: WebSceneKind;
  points: string[];
};

// Cards whose "Ver más" opens a panel with a 3D preview of that kind of project.
// The title still links to the full page, so the internal links stay crawlable.
export function PreviewCardsES({ cards }: { cards: PreviewCard[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => {
    setOpen(null);
    triggerRef.current?.focus();
  }, []);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, i) => (
          <div
            key={card.path}
            className="group relative flex flex-col overflow-hidden border border-brand-border hover:border-brand-accent/50 rounded-[16px] p-6 md:p-8 transition-all duration-300 hover:-translate-y-1"
          >
            <span className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-brand-accent/0 group-hover:bg-brand-accent/10 blur-2xl transition-colors duration-500" />
            <span className="font-mono text-[11px] text-brand-muted mb-6">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="font-display text-[26px] text-brand-primary mb-3 leading-tight">
              <Link href={card.path} className="hover:text-brand-accent transition-colors">
                {card.name}
              </Link>
            </h3>
            <p className="font-sans font-light text-[15px] text-brand-muted leading-[1.6] mb-8">{card.summary}</p>
            <button
              type="button"
              onClick={(e) => {
                triggerRef.current = e.currentTarget;
                setOpen(i);
              }}
              className="mt-auto self-start inline-flex items-center min-h-[44px] -mb-3 font-sans text-[14px] text-brand-accent cursor-pointer"
            >
              Ver más <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </button>
          </div>
        ))}
      </div>

      {open !== null && <PreviewDialog card={cards[open]} onClose={close} />}
    </>
  );
}

function PreviewDialog({ card, onClose }: { card: PreviewCard; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    closeRef.current?.focus();
    const raf = requestAnimationFrame(() => setVisible(true));
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div
      className={`fixed inset-0 z-[60] flex items-end md:items-center justify-center p-3 md:p-8 transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
      data-lenis-prevent
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="preview-title"
        className={`relative w-full max-w-[1040px] max-h-[92dvh] overflow-y-auto rounded-[24px] border border-brand-border bg-brand-surface grid grid-cols-1 md:grid-cols-[1.3fr_1fr] transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
          visible ? 'translate-y-0 scale-100' : 'translate-y-6 scale-[0.98]'
        }`}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full border border-brand-border bg-brand-bg/80 flex items-center justify-center text-brand-primary hover:border-brand-border-hover cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
        >
          <X size={16} />
        </button>

        <div className="relative h-[280px] md:h-auto md:min-h-[480px] bg-brand-bg border-b md:border-b-0 md:border-r border-brand-border overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,var(--brand-faint),transparent_70%)]" />
          <Scene kind={card.scene} />
        </div>

        <div className="p-7 md:p-10 flex flex-col">
          <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-brand-accent mb-4">{card.category}</div>
          <h2 id="preview-title" className="font-display text-brand-primary text-[34px] md:text-[40px] leading-tight mb-4">
            {card.name}
          </h2>
          <p className="font-sans font-light text-[16px] text-brand-muted leading-[1.65] mb-8">{card.summary}</p>
          <ul className="flex flex-col gap-3 mb-10">
            {card.points.map((point) => (
              <li key={point} className="flex gap-3 font-sans font-light text-[15px] text-brand-primary leading-[1.5]">
                <span className="mt-[2px] w-5 h-5 shrink-0 rounded-full bg-brand-accent/15 flex items-center justify-center" aria-hidden="true">
                  <Check size={12} className="text-brand-accent" />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <Link
            href={card.path}
            className="mt-auto self-start rounded-full bg-brand-hover text-white font-sans font-medium text-[14px] px-[24px] py-[11px] transition-all duration-250 hover:bg-brand-btn-hover"
          >
            Ver página completa →
          </Link>
        </div>
      </div>
    </div>
  );
}

function Scene({ kind }: { kind: WebSceneKind }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    let disposed = false;
    let cleanup = () => {};
    Promise.all([import('three'), import('@/components/es/webTypeScenes')]).then(([THREE, { buildWebScene }]) => {
      if (!disposed) cleanup = buildWebScene(THREE, container, kind);
    });
    return () => {
      disposed = true;
      cleanup();
    };
  }, [kind]);

  return <div ref={ref} className="absolute inset-0" aria-hidden="true" />;
}
