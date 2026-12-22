'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { ThemeToggle } from '@/components/ThemeToggle';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      router.push(`/#${id}`);
    }
  };

  return (
    <nav
      className={cn(
        'fixed top-6 left-1/2 -translate-x-1/2 z-50 rounded-full transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] items-center px-4 py-2 flex gap-4 sm:gap-8 max-w-[calc(100vw-24px)]',
        scrolled
          ? 'bg-brand-glass/85 backdrop-blur-[12px] border border-brand-border'
          : 'bg-transparent border border-transparent'
      )}
    >
      <Link
        href="/"
        className="text-[16px] tracking-[0.04em] text-brand-primary whitespace-nowrap font-brand"
        style={{ fontWeight: 500 }}
      >
        Tommy HQ
      </Link>
      <div className="hidden sm:flex items-center gap-6">
        <button
          onClick={() => scrollToSection('work')}
          className="font-sans font-normal text-[14px] text-brand-muted hover:text-brand-primary transition-colors duration-250 cursor-pointer"
        >
          Demos
        </button>
        <button
          onClick={() => scrollToSection('services')}
          className="font-sans font-normal text-[14px] text-brand-muted hover:text-brand-primary transition-colors duration-250 cursor-pointer"
        >
          Services
        </button>
        <Link
          href="/ai-seo"
          className="font-sans font-normal text-[14px] text-brand-muted hover:text-brand-primary transition-colors duration-250"
        >
          AI SEO
        </Link>
      </div>
      <ThemeToggle />
      <button
        onClick={() => scrollToSection('contact')}
        className="rounded-full bg-brand-hover text-white font-sans font-medium text-[13px] px-[20px] py-[8px] transition-all duration-250 hover:bg-brand-btn-hover hover:shadow-[0_0_20px_rgba(201,113,122,0.3)] whitespace-nowrap cursor-pointer"
      >
        Book a call
      </button>
    </nav>
  );
}
