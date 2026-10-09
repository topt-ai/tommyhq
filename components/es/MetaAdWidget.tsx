'use client';

import { useEffect, useState } from 'react';
import { Heart, MessageCircle, MoreHorizontal, Send, Users } from 'lucide-react';

// A sponsored post in the Facebook / Instagram feed whose "Enviar mensaje"
// button keeps opening new WhatsApp conversations.
const MESSAGES = [
  { name: 'María', text: '¿Tienen cita disponible el sábado?' },
  { name: 'Carlos', text: 'Hola, vi su anuncio. ¿Me da más info?' },
  { name: 'Ana', text: '¿Todavía está vigente la promo?' },
  { name: 'José', text: '¿A qué hora abren mañana?' },
];

const glass = {
  background: 'var(--glass-gradient)',
  boxShadow: 'var(--glass-shadow)',
  backdropFilter: 'blur(12px)',
  WebkitBackdropFilter: 'blur(12px)',
} as const;

export function MetaAdWidget() {
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(23);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let swap: ReturnType<typeof setTimeout>;
    const id = setInterval(() => {
      setVisible(false);
      swap = setTimeout(() => {
        setIndex((i) => (i + 1) % MESSAGES.length);
        setCount((c) => c + 1);
        setVisible(true);
      }, 400);
    }, 2800);
    return () => {
      clearInterval(id);
      clearTimeout(swap);
    };
  }, []);

  const message = MESSAGES[index];

  return (
    <div className="relative">
      <div className="rounded-[20px] border border-glass-line overflow-hidden" style={glass}>
        <div className="flex items-center gap-3 px-5 pt-5 pb-4">
          <span className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-accent to-brand-hover" />
          <div className="leading-tight">
            <div className="font-sans text-[14px] text-brand-primary font-medium">Tu negocio</div>
            <div className="font-sans text-[11px] text-brand-muted">Patrocinado</div>
          </div>
          <MoreHorizontal size={18} className="ml-auto text-brand-muted" />
        </div>

        <div className="relative mx-5 rounded-[14px] overflow-hidden aspect-[4/3] border border-glass-line bg-gradient-to-br from-brand-accent/35 via-brand-hover/15 to-transparent">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,var(--brand-accent),transparent_55%)] opacity-30" />
          <div className="absolute left-5 bottom-5 right-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-brand-primary/70 mb-2">Solo este mes</div>
            <div className="font-display italic text-[30px] leading-[1.05] text-brand-primary">Agenda tu cita esta semana</div>
          </div>
        </div>

        <div className="mx-5 mt-4 flex items-center justify-between rounded-[12px] bg-glass-fill-strong border border-glass-line px-4 py-3">
          <span className="font-sans text-[13px] text-brand-primary">tunegocio.com</span>
          <span className="flex items-center gap-2 rounded-full bg-[#25D366] text-[#0A0A0A] font-sans font-medium text-[12px] px-3 py-1.5">
            <Send size={12} />
            Enviar mensaje
          </span>
        </div>

        <div className="relative flex items-center gap-5 px-5 py-4">
          <span className="flex items-center gap-1.5 font-sans text-[12px] text-brand-muted">
            <Heart size={15} className="text-brand-accent fill-brand-accent" />
            1.2 mil
          </span>
          <span className="flex items-center gap-1.5 font-sans text-[12px] text-brand-muted">
            <MessageCircle size={15} />
            86
          </span>
          {[0, 1, 2].map((i) => (
            <Heart
              key={i}
              size={14}
              className="absolute left-5 bottom-4 text-brand-accent fill-brand-accent opacity-0 animate-[rise_2.6s_ease-out_infinite]"
              style={{ animationDelay: `${i * 0.85}s`, marginLeft: i * 6 }}
            />
          ))}
        </div>
      </div>

      <div className="absolute -top-6 -left-4 md:-left-8 rounded-[20px] border border-glass-line py-3 px-4 flex items-center gap-2" style={glass}>
        <Users size={14} className="text-brand-accent" />
        <span className="font-sans text-[12px] text-brand-primary">San Salvador · 25 a 45 años</span>
      </div>

      <div
        className="absolute -bottom-24 -right-4 md:-right-10 w-[230px] rounded-[20px] border border-glass-line p-4"
        style={glass}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-brand-muted">Conversaciones hoy</span>
          <span className="font-display text-[22px] text-brand-primary leading-none">{count}</span>
        </div>
        <div
          className="flex items-start gap-2.5 rounded-[12px] bg-glass-fill-strong border border-glass-line p-2.5 transition-all duration-400"
          style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(6px)' }}
        >
          <span className="w-7 h-7 shrink-0 rounded-full bg-[#25D366]/20 flex items-center justify-center">
            <MessageCircle size={13} className="text-[#25D366]" />
          </span>
          <div className="min-w-0">
            <div className="font-sans text-[12px] text-brand-primary font-medium">{message.name}</div>
            <div className="font-sans text-[11px] text-brand-muted leading-snug">{message.text}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
