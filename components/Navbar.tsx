'use client';

import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

const NAV_ITEMS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Works', href: '#works', id: 'works' },
  { label: 'Pricing', href: '#pricing', id: 'pricing' },
];

export function Navbar() {
  const [activeId, setActiveId] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-4 sm:top-5 sm:px-6">
      <div className="mx-auto flex max-w-[920px] items-center justify-between gap-6 rounded-full border border-white/80 bg-white/88 py-2 pl-4 pr-2 shadow-[0_12px_32px_-14px_rgba(15,15,20,0.16),0_1px_0_rgba(255,255,255,0.95)_inset] backdrop-blur-xl sm:gap-8 sm:pl-5">
        <a
          href="#home"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-[17px] font-bold tracking-tight text-[#121214]"
        >
          <BrandMark size="sm" tone="dark" />
          <span>AgenAI</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex lg:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                className={`relative shrink-0 whitespace-nowrap py-1 text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'text-[#ed3b1e]'
                    : 'text-[#3f3f46] hover:text-[#121214]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-[#ed3b1e]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#contact"
            className="tactile-btn-dark hidden shrink-0 whitespace-nowrap rounded-full px-5 py-2.5 text-[13px] font-medium md:inline-flex"
          >
            Start a Project
          </a>
          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="tactile-btn-light inline-flex h-10 w-10 items-center justify-center rounded-full md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mx-auto mt-2 max-w-[920px] rounded-3xl border border-black/5 bg-white/95 p-4 shadow-[0_18px_40px_-14px_rgba(15,15,20,0.18)] backdrop-blur-xl md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    setActiveId(item.id);
                    setMenuOpen(false);
                  }}
                  className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#ed3b1e]/8 text-[#ed3b1e]'
                      : 'text-[#27272a] hover:bg-black/[0.03]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="tactile-btn-dark mt-2 inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-medium"
            >
              Start a Project
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
