import { Search, Gauge, Smartphone, MessageCircle, CheckCheck, Megaphone, TrendingUp } from 'lucide-react';

import { MapPackWidget } from '@/components/es/MapPackWidget';
import { MetaAdWidget } from '@/components/es/MetaAdWidget';

export type VisualKind = 'seo-local' | 'paginas-web' | 'publicidad' | 'meta-ads' | 'automatizaciones' | 'zonas';

// Decorative illustration for the top of service, area and project pages.
// Same glass-card language as the home page rank tracker.
export function HeroVisualES({ kind }: { kind: VisualKind }) {
  return (
    <div aria-hidden="true" className="relative w-full max-w-[440px] mx-auto lg:mx-0 lg:ml-auto select-none">
      <div className="absolute -inset-10 rounded-full bg-brand-accent/10 blur-3xl pointer-events-none" />
      <div className="relative animate-[float_7s_ease-in-out_infinite]">
        {kind === 'seo-local' && <MapPack />}
        {kind === 'paginas-web' && <BrowserMock />}
        {kind === 'publicidad' && <AdMock />}
        {kind === 'meta-ads' && <MetaAdWidget />}
        {kind === 'automatizaciones' && <ChatMock />}
        {kind === 'zonas' && <AreaMap />}
      </div>
    </div>
  );
}

function Glass({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-[20px] border border-glass-line p-5 ${className}`}
      style={{
        background: 'var(--glass-gradient)',
        boxShadow: 'var(--glass-shadow)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}
    >
      {children}
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-brand-muted">{children}</span>;
}

function MapPack() {
  return (
    <Glass>
      <MapPackWidget />
    </Glass>
  );
}

function BrowserMock() {
  return (
    <div className="relative">
      <Glass className="p-0 overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-glass-line">
          <span className="w-2.5 h-2.5 rounded-full bg-brand-border-hover" />
          <span className="w-2.5 h-2.5 rounded-full bg-brand-border-hover" />
          <span className="w-2.5 h-2.5 rounded-full bg-brand-border-hover" />
          <span className="ml-3 flex-1 rounded-full bg-glass-fill-strong px-3 py-1 font-mono text-[10px] text-brand-muted truncate">
            tunegocio.com
          </span>
        </div>
        <div className="p-5">
          <div className="h-3 w-24 rounded-full bg-brand-accent/60 mb-5" />
          <div className="h-6 w-[85%] rounded-[6px] bg-brand-primary/80 mb-2" />
          <div className="h-6 w-[60%] rounded-[6px] bg-brand-primary/80 mb-5" />
          <div className="h-2.5 w-[90%] rounded-full bg-brand-muted/40 mb-2" />
          <div className="h-2.5 w-[75%] rounded-full bg-brand-muted/40 mb-6" />
          <div className="flex gap-3 mb-6">
            <div className="h-9 w-32 rounded-full bg-brand-hover" />
            <div className="h-9 w-24 rounded-full border border-glass-line" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-16 rounded-[10px] border border-glass-line bg-glass-fill" />
            ))}
          </div>
        </div>
      </Glass>
      <Glass className="absolute -bottom-8 -left-6 md:-left-10 w-[150px] py-4">
        <div className="flex items-center gap-2 mb-1">
          <Gauge size={14} className="text-brand-accent" />
          <Label>Velocidad</Label>
        </div>
        <div className="font-display text-[30px] text-brand-primary leading-none">98</div>
        <div className="font-sans text-[11px] text-brand-muted mt-1">Carga en menos de 2 s</div>
      </Glass>
      <Glass className="absolute -top-6 -right-4 md:-right-8 py-3 px-4 flex items-center gap-2">
        <Smartphone size={14} className="text-brand-accent" />
        <span className="font-sans text-[12px] text-brand-primary">Listo para celular</span>
      </Glass>
    </div>
  );
}

function AdMock() {
  return (
    <div className="relative">
      <Glass>
        <div className="flex items-center gap-3 rounded-[12px] border border-glass-line bg-glass-fill-strong px-4 py-3 mb-4">
          <Search size={15} className="text-brand-muted shrink-0" />
          <span className="font-sans text-[13px] text-brand-primary truncate">abogado laboral san salvador</span>
        </div>
        <div className="rounded-[12px] border border-brand-accent/50 bg-brand-accent/10 px-4 py-4 mb-3">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-sans font-medium text-[11px] text-brand-primary">Patrocinado</span>
            <span className="font-sans text-[11px] text-brand-muted">· tunegocio.com</span>
          </div>
          <div className="font-sans text-[15px] text-brand-accent mb-1">Asesoría laboral hoy mismo | Primera consulta</div>
          <div className="font-sans text-[12px] text-brand-muted leading-snug">Te atendemos por WhatsApp en minutos. Más de 10 años de experiencia.</div>
        </div>
        {[0, 1].map((i) => (
          <div key={i} className="rounded-[12px] border border-glass-line bg-glass-fill px-4 py-3 mb-2 last:mb-0">
            <div className="h-2.5 w-[55%] rounded-full bg-brand-muted/40 mb-2" />
            <div className="h-2 w-[80%] rounded-full bg-brand-muted/25" />
          </div>
        ))}
      </Glass>
      <Glass className="absolute -bottom-10 -right-4 md:-right-8 w-[190px] py-4">
        <div className="flex items-center gap-2 mb-2">
          <TrendingUp size={14} className="text-brand-accent" />
          <Label>Esta semana</Label>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="font-sans text-[12px] text-brand-muted">Mensajes</span>
          <span className="font-display text-[22px] text-brand-primary">+41</span>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="font-sans text-[12px] text-brand-muted">Llamadas</span>
          <span className="font-display text-[22px] text-brand-primary">+17</span>
        </div>
      </Glass>
      <Glass className="absolute -top-6 -left-4 md:-left-8 py-3 px-4 flex items-center gap-2">
        <Megaphone size={14} className="text-brand-accent" />
        <span className="font-sans text-[12px] text-brand-primary">Google · Facebook · Instagram</span>
      </Glass>
    </div>
  );
}

function ChatMock() {
  const messages = [
    { me: false, text: 'Hola, ¿tienen cita disponible el sábado?' },
    { me: true, text: '¡Hola! Sí, el sábado tenemos 9:00 y 11:30. ¿Cuál te queda mejor?' },
    { me: false, text: '11:30 porfa' },
    { me: true, text: 'Listo, quedó agendada el sábado a las 11:30. Te mando un recordatorio un día antes.' },
  ];
  return (
    <div className="relative">
      <Glass>
        <div className="flex items-center gap-3 pb-4 mb-4 border-b border-glass-line">
          <span className="w-9 h-9 rounded-full bg-[#25D366]/15 flex items-center justify-center">
            <MessageCircle size={17} className="text-[#25D366]" />
          </span>
          <div>
            <div className="font-sans text-[14px] text-brand-primary">Tu negocio</div>
            <div className="font-sans text-[11px] text-[#4ADE80]">en línea</div>
          </div>
          <span className="ml-auto font-mono text-[10px] text-brand-muted">11:48 PM</span>
        </div>
        <div className="flex flex-col gap-2.5">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`max-w-[82%] rounded-[14px] px-3.5 py-2.5 font-sans text-[13px] leading-snug ${
                m.me
                  ? 'self-end bg-brand-accent/15 border border-brand-accent/30 text-brand-primary rounded-br-[4px]'
                  : 'self-start bg-glass-fill-strong border border-glass-line text-brand-primary rounded-bl-[4px]'
              }`}
            >
              {m.text}
              {m.me && <CheckCheck size={13} className="inline ml-1.5 text-[#4ADE80] -mt-0.5" />}
            </div>
          ))}
        </div>
      </Glass>
      <Glass className="absolute -bottom-8 -left-4 md:-left-10 py-3 px-4">
        <Label>Respondido en</Label>
        <div className="font-display text-[24px] text-brand-primary leading-none mt-1">3 segundos</div>
      </Glass>
    </div>
  );
}

function AreaMap() {
  const points = [
    { name: 'Mejicanos', x: 205, y: 70 },
    { name: 'Santa Tecla', x: 70, y: 175 },
    { name: 'San Salvador', x: 215, y: 150, home: true },
    { name: 'Soyapango', x: 330, y: 135 },
    { name: 'Antiguo Cuscatlán', x: 150, y: 225 },
  ];
  const home = points.find((p) => p.home)!;
  return (
    <Glass className="p-3">
      <svg viewBox="0 0 400 290" className="w-full h-auto">
        {[60, 110, 160].map((r) => (
          <circle key={r} cx={home.x} cy={home.y} r={r} fill="none" stroke="var(--brand-border-hover)" strokeDasharray="3 6" />
        ))}
        {points
          .filter((p) => !p.home)
          .map((p) => (
            <line key={p.name} x1={home.x} y1={home.y} x2={p.x} y2={p.y} stroke="var(--brand-accent)" strokeOpacity="0.35" />
          ))}
        {points.map((p) => (
          <g key={p.name}>
            {p.home && <circle cx={p.x} cy={p.y} r="18" fill="var(--brand-accent)" opacity="0.15" />}
            <circle cx={p.x} cy={p.y} r={p.home ? 7 : 5} fill={p.home ? 'var(--brand-accent)' : 'var(--brand-primary)'} />
            <text
              x={p.x}
              y={p.y - 14}
              textAnchor="middle"
              fill={p.home ? 'var(--brand-accent)' : 'var(--brand-muted)'}
              fontSize="12"
              fontFamily="var(--font-dm-sans), sans-serif"
            >
              {p.name}
            </text>
          </g>
        ))}
      </svg>
    </Glass>
  );
}
