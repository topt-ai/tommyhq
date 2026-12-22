// Six assistants take turns sending a signal to the business in the middle.
// Pure SVG and CSS, no script. Styles live in globals.css (.ai-orbit).
const NODES = [
  { name: 'ChatGPT', x: 270, y: 52 },
  { name: 'Gemini', x: 452, y: 142 },
  { name: 'Google', x: 452, y: 338 },
  { name: 'Perplexity', x: 270, y: 428 },
  { name: 'Claude', x: 88, y: 338 },
  { name: 'Copilot', x: 88, y: 142 },
];
const CX = 270;
const CY = 240;

export function AiOrbit({ center, alt }: { center: string; alt: string }) {
  return (
    <svg viewBox="0 0 540 480" role="img" aria-label={alt} className="ai-orbit w-full h-auto">
      <defs>
        <radialGradient id="ai-orbit-glow">
          <stop offset="0%" stopColor="var(--brand-hover)" stopOpacity="0.55" />
          <stop offset="100%" stopColor="var(--brand-hover)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={CX} cy={CY} r="205" className="ai-orbit-ring" />
      <circle cx={CX} cy={CY} r="140" className="ai-orbit-ring ai-orbit-ring-slow" />
      <circle cx={CX} cy={CY} r="170" fill="url(#ai-orbit-glow)" className="ai-orbit-glow" />
      {NODES.map((n, i) => (
        <g key={n.name} style={{ '--d': `${i * 1.5}s` } as React.CSSProperties}>
          <path d={`M${n.x} ${n.y} L${CX} ${CY}`} pathLength={100} className="ai-orbit-line" />
          <path d={`M${n.x} ${n.y} L${CX} ${CY}`} pathLength={100} className="ai-orbit-pulse" />
        </g>
      ))}
      {NODES.map((n, i) => (
        <g key={n.name} style={{ '--d': `${i * 1.5}s` } as React.CSSProperties}>
          <rect x={n.x - 66} y={n.y - 24} width="132" height="48" rx="24" className="ai-orbit-node" />
          <text x={n.x} y={n.y + 7} textAnchor="middle" className="ai-orbit-label">
            {n.name}
          </text>
        </g>
      ))}
      <circle cx={CX} cy={CY} r="78" className="ai-orbit-core" />
      <text x={CX} y={CY + 7} textAnchor="middle" className="ai-orbit-center">
        {center}
      </text>
    </svg>
  );
}
