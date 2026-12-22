'use client';

import { useEffect, useState } from 'react';

const NAMES = ['ChatGPT', 'Gemini', 'Google', 'Perplexity'];

// Swaps the assistant name in the headline. The server renders "ChatGPT", so the
// raw HTML always has a full sentence. Stays still for people who ask for less motion.
export function AiNameCycler() {
  const [i, setI] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setI((n) => (n + 1) % NAMES.length);
        setVisible(true);
      }, 280);
    }, 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <span className="inline-flex items-center gap-3 md:gap-4">
      <span
        aria-hidden="true"
        className="inline-block w-[0.55em] h-[0.55em] rounded-full bg-gradient-to-br from-brand-accent to-brand-hover shadow-[0_0_24px_rgba(201,113,122,0.45)]"
      />
      <span
        className={`not-italic inline-block transition-all duration-300 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}
      >
        {NAMES[i]}
      </span>
    </span>
  );
}
