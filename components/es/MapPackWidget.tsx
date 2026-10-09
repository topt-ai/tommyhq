'use client';

import { useEffect, useState } from 'react';
import { MapPin, Search, Star } from 'lucide-react';

type Query = { text: string; rank: 1 | 2 | 3; rating: string; reviews: number };

// Your business lands in a different spot of the top 3 for each search.
const QUERIES: Query[] = [
  { text: 'clínica dental cerca de mí', rank: 1, rating: '4.9', reviews: 87 },
  { text: 'salón de belleza en San Salvador', rank: 3, rating: '4.8', reviews: 52 },
  { text: 'abogado en Santa Tecla', rank: 2, rating: '5.0', reviews: 34 },
  { text: 'restaurante cerca de mí', rank: 1, rating: '4.7', reviews: 212 },
  { text: 'agente inmobiliario en San Salvador', rank: 2, rating: '4.9', reviews: 41 },
];

const COMPETITORS = [
  { name: 'Competidor A', rating: '4.6', reviews: 41 },
  { name: 'Competidor B', rating: '4.4', reviews: 19 },
];

const PINS = [
  { left: '30%', top: '34%' },
  { left: '62%', top: '56%' },
  { left: '80%', top: '26%' },
];

const ROW = 52; // row height + gap, in px

export function MapPackWidget() {
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState('');
  const [phase, setPhase] = useState<'typing' | 'ranked' | 'hiding'>('typing');
  const query = QUERIES[index];

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    if (phase === 'typing') {
      t =
        typed.length < query.text.length
          ? setTimeout(() => setTyped(query.text.slice(0, typed.length + 1)), 50)
          : setTimeout(() => setPhase('ranked'), 350);
    } else if (phase === 'ranked') {
      t = setTimeout(() => setPhase('hiding'), 3200);
    } else {
      t = setTimeout(() => {
        setTyped('');
        setIndex((i) => (i + 1) % QUERIES.length);
        setPhase('typing');
      }, 450);
    }
    return () => clearTimeout(t);
  }, [typed, phase, query.text]);

  const revealed = phase === 'ranked';
  const you = { name: 'Tu negocio', rating: query.rating, reviews: query.reviews, you: true };
  const order = [...COMPETITORS.map((c) => ({ ...c, you: false }))];
  order.splice(query.rank - 1, 0, you);

  return (
    <>
      <div className="flex items-center gap-3 rounded-[12px] border border-glass-line bg-glass-fill-strong px-4 py-3 mb-4">
        <Search size={15} className="text-brand-muted shrink-0" />
        <span className="font-sans text-[13px] text-brand-primary truncate">{typed}</span>
        {!revealed && <span className="w-[2px] h-[15px] bg-brand-accent -ml-2 animate-pulse shrink-0" />}
      </div>

      <div className="relative h-[130px] rounded-[12px] border border-glass-line bg-glass-fill overflow-hidden mb-4">
        <svg className="absolute inset-0 w-full h-full opacity-60" viewBox="0 0 400 130" preserveAspectRatio="none">
          <path d="M0 40 Q120 20 200 60 T400 50" fill="none" stroke="var(--brand-border-hover)" strokeWidth="6" />
          <path d="M60 0 L110 130" fill="none" stroke="var(--brand-border-hover)" strokeWidth="4" />
          <path d="M260 0 Q240 70 300 130" fill="none" stroke="var(--brand-border-hover)" strokeWidth="4" />
          <path d="M0 100 L400 95" fill="none" stroke="var(--brand-border)" strokeWidth="3" />
        </svg>
        {PINS.map((pin, i) => {
          const isYou = revealed && i === query.rank - 1;
          return (
            <span
              key={i}
              className="absolute -translate-x-1/2 -translate-y-full transition-all duration-500"
              style={{ left: pin.left, top: pin.top }}
            >
              {isYou && (
                <span className="absolute left-1/2 top-[70%] -translate-x-1/2 w-8 h-8 rounded-full bg-brand-accent/30 animate-ping" />
              )}
              <MapPin
                size={isYou ? 28 : 20}
                className={`transition-all duration-500 ${isYou ? 'text-brand-accent fill-brand-accent/30' : 'text-brand-muted'}`}
              />
            </span>
          );
        })}
      </div>

      <ol className="relative" style={{ height: ROW * 3 - 8 }}>
        {order.map((r, i) => (
          <li
            key={r.name}
            className={`absolute inset-x-0 flex items-center justify-between rounded-[12px] px-4 h-[44px] border transition-all duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
              r.you && revealed ? 'border-brand-accent/50 bg-brand-accent/10' : 'border-glass-line bg-glass-fill'
            }`}
            style={{ transform: `translateY(${i * ROW}px)`, opacity: revealed ? 1 : 0.35 }}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className={`font-display text-[18px] ${r.you && revealed ? 'text-brand-accent' : 'text-brand-muted'}`}>
                {i + 1}
              </span>
              <span className={`font-sans text-[14px] truncate ${r.you ? 'text-brand-primary font-medium' : 'text-brand-muted'}`}>
                {r.name}
              </span>
            </div>
            <span className="flex items-center gap-1 font-sans text-[12px] text-brand-muted shrink-0">
              <Star size={12} className="text-brand-accent fill-brand-accent" />
              {r.rating} ({r.reviews})
            </span>
          </li>
        ))}
      </ol>
    </>
  );
}
