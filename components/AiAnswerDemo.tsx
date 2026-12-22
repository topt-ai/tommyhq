'use client';

import { useState } from 'react';
import type { AiSeoContent } from '@/lib/aiSeo';

type Month = 1 | 6;

const card = 'rounded-[20px] border border-brand-border bg-brand-surface p-5 md:p-6';
const label = 'font-sans text-[14px] text-brand-primary';
const unit = 'font-mono text-[10px] uppercase tracking-[0.12em] text-brand-muted';

export function AiAnswerDemo({ t }: { t: AiSeoContent['demo'] }) {
  const [month, setMonth] = useState<Month>(1);
  const a = t.answers[month];
  const s = t.stats[month];
  const maxVisits = 41;

  return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-4 md:gap-5">
        <div className={`${card} shadow-[0_30px_80px_-40px_rgba(0,0,0,0.35)]`}>
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-brand-border">
            <div className="flex items-center gap-2 font-sans text-[14px] text-brand-primary">
              <span className="w-3 h-3 rounded-full bg-[#4A90D9]" aria-hidden="true" />
              ChatGPT
            </div>
            <div className="flex rounded-full bg-glass-fill-strong p-1" role="group" aria-label={t.pick}>
              {([1, 6] as Month[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMonth(m)}
                  aria-pressed={month === m}
                  className={`rounded-full px-4 min-h-[36px] font-sans text-[13px] transition-colors ${
                    month === m ? 'bg-brand-primary text-brand-bg' : 'text-brand-muted hover:text-brand-primary'
                  }`}
                >
                  {t.month} {m}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-6 flex flex-col gap-5 min-h-[220px]">
            <p className="self-end max-w-[85%] rounded-[16px] bg-glass-fill-strong px-4 py-3 font-sans text-[15px] text-brand-primary">
              {t.question}
            </p>
            <p key={month} className="font-sans font-light text-[15px] md:text-[16px] text-brand-muted leading-[1.7] animate-[fadeUp_0.4s_ease-out]">
              <span
                className={`rounded-[6px] px-1.5 py-0.5 font-normal ${
                  month === 1 ? 'bg-[#E5484D]/15 text-[#D13A40]' : 'bg-[#30A46C]/15 text-[#218358]'
                }`}
              >
                {a.name}
              </span>
              {a.rest}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
          <div className={card}>
            <div className="flex justify-between items-baseline">
              <span className={label}>{t.labels.named}</span>
              <span className={unit}>{t.labels.of}</span>
            </div>
            <div className="mt-3 font-display text-[44px] leading-none text-brand-primary tabular-nums">
              {s.named}
              <span className="font-sans text-[14px] text-brand-muted ml-2">{t.labels.ofQuestions}</span>
            </div>
            <div className="mt-4 h-1.5 rounded-full bg-glass-fill-strong overflow-hidden">
              <div className="h-full rounded-full bg-brand-hover transition-all duration-500" style={{ width: `${(s.named / 30) * 100}%` }} />
            </div>
          </div>

          <div className={card}>
            <div className="flex justify-between items-baseline">
              <span className={label}>{t.labels.clicks}</span>
              <span className={unit}>{t.labels.week}</span>
            </div>
            <div className="mt-3 font-display text-[44px] leading-none text-brand-primary tabular-nums">{s.clicks}</div>
            <svg viewBox="0 0 120 30" className="mt-3 w-full h-8" aria-hidden="true">
              <polyline
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-brand-hover transition-all duration-500"
                points={month === 1 ? '0,26 20,25 40,26 60,24 80,25 100,24 120,25' : '0,26 20,24 40,21 60,17 80,12 100,8 120,3'}
              />
            </svg>
          </div>

          <div className={card}>
            <div className="flex justify-between items-baseline">
              <span className={label}>{t.labels.visits}</span>
              <span className={unit}>{t.labels.perMonth}</span>
            </div>
            <ul className="mt-3 flex flex-col gap-2.5">
              {s.visits.map(([name, n]) => (
                <li key={name}>
                  <div className="flex justify-between font-sans text-[13px] text-brand-muted">
                    <span>{name}</span>
                    <span className="tabular-nums text-brand-primary">{n}</span>
                  </div>
                  <div className="mt-1 h-1 rounded-full bg-glass-fill-strong overflow-hidden">
                    <div className="h-full rounded-full bg-brand-hover transition-all duration-500" style={{ width: `${(n / maxVisits) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className={card}>
            <div className="flex justify-between items-baseline">
              <span className={label}>{t.labels.leads}</span>
              <span className={unit}>{t.labels.perMonth}</span>
            </div>
            <div className="mt-3 font-display text-[44px] leading-none text-brand-primary tabular-nums">{s.leads}</div>
            <p className="mt-3 font-sans font-light text-[13px] text-brand-muted leading-snug">
              {t.labels.leadsNote}
            </p>
          </div>
        </div>
      </div>
      <p className="mt-5 font-sans font-light text-[13px] text-brand-muted lg:text-right">
        {t.note}
      </p>
    </div>
  );
}
