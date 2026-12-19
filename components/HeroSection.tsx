'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import {
  ArrowDown,
  Bot,
  Cpu,
  Layers,
  Sparkles,
} from 'lucide-react';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative px-3 pt-3 sm:px-5 sm:pt-5 lg:px-6 lg:pt-6"
    >
      <div className="relative mx-auto min-h-[680px] max-w-[1400px] overflow-hidden rounded-[28px] bg-[#ececef] shadow-[0_24px_60px_-28px_rgba(15,15,20,0.18)] sm:min-h-[760px] sm:rounded-[36px] lg:min-h-[820px]">
        {/* Fluid abstract wave backdrop */}
        <Image
          src="/images/hero-wave.jpg"
          alt="Abstract flowing ribbons in vermilion red, obsidian black, and pearl silver"
          fill
          priority
          sizes="(max-width: 1440px) 100vw, 1400px"
          referrerPolicy="no-referrer"
          className="object-cover object-center"
        />
        {/* Soft readability radial scrim keeping central typography crisp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_56%_at_50%_50%,rgba(248,248,249,0.88)_0%,rgba(244,244,246,0.62)_52%,rgba(240,240,242,0.08)_100%)]"
        />

        {/* Hero Centerpiece */}
        <div className="relative z-10 flex min-h-[680px] flex-col items-center justify-center px-6 pb-24 pt-28 text-center sm:min-h-[760px] sm:px-10 sm:pt-32 lg:min-h-[820px]">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/[0.06] bg-white/90 px-4 py-1.5 text-[13px] font-medium text-[#27272a] shadow-[0_8px_20px_-10px_rgba(15,15,20,0.14)] backdrop-blur-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#ed3b1e]" aria-hidden="true" />
            <span>AI-Driven Agency</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[920px] font-display text-[clamp(2.6rem,6.1vw,5.25rem)] font-medium leading-[1.03] tracking-[-0.04em] text-[#141416]"
          >
            <span className="block">Your AI Sprint Team</span>
            <span className="mt-2 inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-3 sm:mt-3">
              {/* Signature vermilion floating stack tile */}
              <span
                aria-hidden="true"
                className="red-glow-tile relative inline-flex h-[54px] w-[108px] items-center justify-center rounded-[18px] align-middle sm:h-[68px] sm:w-[138px] sm:rounded-[22px]"
              >
                <span className="absolute -top-2.5 left-2.5 inline-flex h-8 w-8 -rotate-12 items-center justify-center rounded-[10px] bg-white text-[#141416] shadow-[0_8px_16px_-6px_rgba(0,0,0,0.22)] sm:h-10 sm:w-10 sm:rounded-[12px]">
                  <Cpu className="h-4 w-4 text-[#0d9488] sm:h-5 sm:w-5" />
                </span>
                <span className="inline-flex h-8 w-8 rotate-6 items-center justify-center rounded-[10px] bg-white text-[#141416] shadow-[0_8px_16px_-6px_rgba(0,0,0,0.22)] sm:h-10 sm:w-10 sm:rounded-[12px]">
                  <Layers className="h-4 w-4 text-[#4f46e5] sm:h-5 sm:w-5" />
                </span>
                <span className="absolute -bottom-2 right-2.5 inline-flex h-8 w-8 rotate-12 items-center justify-center rounded-[10px] bg-white text-[#141416] shadow-[0_8px_16px_-6px_rgba(0,0,0,0.22)] sm:h-10 sm:w-10 sm:rounded-[12px]">
                  <Bot className="h-4 w-4 text-[#ed3b1e] sm:h-5 sm:w-5" />
                </span>
              </span>
              <span>on Demand</span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-[500px] text-[15px] leading-[1.6] text-[#3f3f46] sm:text-[16px]"
          >
            From discovery to deployment, we plug into your stack to prototype,
            validate, and launch AI experiences your users actually love.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
          >
            <a
              href="#services"
              className="tactile-btn-dark inline-flex min-h-[46px] shrink-0 items-center justify-center whitespace-nowrap rounded-full px-7 py-3 text-[14px] font-medium"
            >
              Explore Services
            </a>
            <a
              href="#pricing"
              className="tactile-btn-light inline-flex min-h-[46px] shrink-0 items-center justify-center whitespace-nowrap rounded-full px-7 py-3 text-[14px] font-medium"
            >
              View Pricing Plans
            </a>
          </motion.div>
        </div>

        {/* Sculpted bottom notch tab overlapping canvas */}
        <a
          href="#about"
          className="absolute bottom-0 left-1/2 z-20 inline-flex -translate-x-1/2 items-center gap-2 rounded-t-[20px] bg-[#f2f2f3] px-7 py-3.5 text-[12px] font-medium text-[#3f3f46] transition-colors hover:text-[#121214]"
        >
          <span>Scroll for more</span>
          <ArrowDown className="h-3.5 w-3.5 text-[#ed3b1e]" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
