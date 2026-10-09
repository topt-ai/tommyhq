import Link from 'next/link';
import { Fragment } from 'react';

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

// Renders copy with inline [text](/path) links as internal links.
export function RichText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    const [whole, label, href] = match;
    parts.push(text.slice(last, match.index));
    parts.push(
      <Link key={match.index} href={href} className="text-brand-accent underline underline-offset-4 decoration-brand-accent/40 hover:decoration-brand-accent transition-colors">
        {label}
      </Link>
    );
    last = match.index! + whole.length;
  }
  parts.push(text.slice(last));
  return <>{parts.map((p, i) => <Fragment key={i}>{p}</Fragment>)}</>;
}
