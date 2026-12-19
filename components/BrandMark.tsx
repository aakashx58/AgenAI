import React from 'react';

interface BrandMarkProps {
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

export function BrandMark({ tone = 'dark', size = 'md' }: BrandMarkProps) {
  const outerSize =
    size === 'lg' ? 'h-9 w-9' : size === 'sm' ? 'h-5 w-5' : 'h-6 w-6';
  const innerSize =
    size === 'lg' ? 'h-6 w-3.5' : size === 'sm' ? 'h-3.5 w-2' : 'h-4 w-2.5';
  const bg = tone === 'light' ? 'bg-white' : 'bg-[#121214]';
  const cut = tone === 'light' ? 'bg-[#ed3b1e]' : 'bg-white';

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full ${outerSize} ${bg}`}
    >
      <span
        className={`h-[68%] w-[44%] rounded-full ${cut} shadow-[0_0_0_1px_rgba(0,0,0,0.04)]`}
      />
      <span
        className={`sr-only`}
      />
      {/* Crisp dual-lobe symmetry matching the AgenAI aperture emblem */}
      <span
        className={`pointer-events-none absolute -left-[1px] ${innerSize} rounded-r-full ${bg} opacity-0`}
      />
    </span>
  );
}

export function SectionLabel({
  children,
  dark = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <p
      className={`inline-flex items-center gap-2 text-xs font-medium tracking-wide ${
        dark ? 'text-[#d4d4d8]' : 'text-[#52525b]'
      }`}
    >
      <span
        aria-hidden="true"
        className="inline-block h-1 w-1 rounded-full bg-[#ed3b1e]"
      />
      <span>{children}</span>
    </p>
  );
}
