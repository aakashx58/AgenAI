'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Github,
  Globe,
  Hexagon,
  Layers,
  Linkedin,
  Star,
} from 'lucide-react';
import { SectionLabel } from './BrandMark';

const TEAM_MEMBERS = [
  {
    name: 'Noah Reed',
    role: 'ML / Agent Lead: Builds domain agents',
    initials: 'NR',
    accent: 'from-[#f44323] to-[#cc2a0e]',
  },
  {
    name: 'Jordan Brooks',
    role: 'Data Engineer: Secure access policies',
    initials: 'JB',
    accent: 'from-[#ed3b1e] to-[#b9250e]',
  },
  {
    name: 'Lucas Hayes',
    role: 'Solutions Architect: Connects AI to your stack',
    initials: 'LH',
    accent: 'from-[#ff5636] to-[#d93317]',
  },
  {
    name: 'Erin Park',
    role: 'MLOps Engineer: Productionizes with CI/CD',
    initials: 'EP',
    accent: 'from-[#ef4123] to-[#c42c12]',
  },
];

const STATS_SLIDES = [
  {
    value: '230',
    suffix: 'K',
    label: 'OUR GROWTH',
    copy: 'We shipped our first copilot in 7 weeks and cut support tickets by 31%. The eval dashboards made every decision obvious.',
    progress: '34%',
  },
  {
    value: '38',
    suffix: '%',
    label: 'RESPONSE SPEED',
    copy: 'Support teams across SaaS clients resolved complex billing and onboarding inquiries significantly faster with cited drafts.',
    progress: '68%',
  },
  {
    value: '08',
    suffix: 'W',
    label: 'TIME TO PRODUCTION',
    copy: 'From discovery workshop to monitored production release with automated regression evals and full security review.',
    progress: '100%',
  },
];

const AWARDS = [
  {
    brand: 'Velox AI',
    award: 'Innovation in AI',
    project: 'Underwriting Risk Copilot (Fintech)',
    year: '/ 2025',
    icon: Globe,
  },
  {
    brand: 'Northstar',
    award: 'Best AI Product Design',
    project: 'Support Copilot (SaaS)',
    year: '/ 2025',
    icon: Compass,
  },
  {
    brand: 'Kinetix',
    award: 'Data & AI Excellence',
    project: 'Clinical Note Summarizer (Healthcare)',
    year: '/ 2024',
    icon: Hexagon,
  },
  {
    brand: 'Monolith',
    award: 'Production Partner Award',
    project: 'Catalog Intelligence Engine (Retail)',
    year: '/ 2024',
    icon: Layers,
  },
];

const TESTIMONIALS = [
  {
    id: '01/03',
    quote:
      'We shipped our first copilot in 7 weeks and cut support tickets by 31%. The eval dashboards made every decision obvious.',
    name: 'Elena Ruiz',
    role: "Cantos SaaS's VP Product",
    primaryMetric: '-31%',
    primaryLabel: 'Support ticket volume',
    secondaryMetric: '7 wks',
    secondaryLabel: 'Concept to production',
    bars: [92, 84, 72, 64, 58],
  },
  {
    id: '02/03',
    quote:
      'Underwriters stopped drowning in 60-page PDFs. Every summary links right back to the source clause so compliance signed off in days.',
    name: 'Marcus Chen',
    role: 'Northbank Head of Risk',
    primaryMetric: '-42%',
    primaryLabel: 'Manual claim review time',
    secondaryMetric: '97.6%',
    secondaryLabel: 'Verified extraction accuracy',
    bars: [48, 66, 78, 91, 98],
  },
  {
    id: '03/03',
    quote:
      'AgenAI plugged straight into our engineering sprints, built the RAG pipeline cleanly, and left our team completely self-sufficient.',
    name: 'Sophia Laurent',
    role: 'Verge Commerce CTO',
    primaryMetric: '+12%',
    primaryLabel: 'Add-to-cart conversion lift',
    secondaryMetric: '-64%',
    secondaryLabel: 'Zero-result searches',
    bars: [54, 62, 74, 83, 94],
  },
];

export function DarkShowcaseSection() {
  const [statIdx, setStatIdx] = useState(0);
  const [activeAward, setActiveAward] = useState(1);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const stat = STATS_SLIDES[statIdx];
  const testimonial = TESTIMONIALS[testimonialIdx];

  return (
    <section className="px-3 py-8 sm:px-5 lg:px-6 lg:py-12">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[32px] bg-[#0b0b0c] text-white shadow-[0_32px_80px_-30px_rgba(0,0,0,0.65)] sm:rounded-[44px]">
        {/* Sculpted top center notch */}
        <div
          aria-hidden="true"
          className="mx-auto h-5 w-44 rounded-b-[20px] bg-[#f2f2f3] sm:h-6 sm:w-56"
        />

        {/* TEAM MEMBERS */}
        <div className="mx-auto max-w-[1200px] px-5 pb-20 pt-14 sm:px-8 lg:px-10 lg:pb-28 lg:pt-20">
          <div className="mb-12 flex flex-col items-center text-center">
            <SectionLabel dark>Team Members</SectionLabel>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.8vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.035em] text-white">
              The Squad Shipping
              <span className="block">Your AI</span>
            </h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            {/* Lead portrait card */}
            <article className="tactile-dark-card flex flex-col rounded-[28px] p-5 lg:col-span-5">
              <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-[20px] bg-[#ed3b1e]">
                <Image
                  src="/images/team-ava.jpg"
                  alt="Ava Collins — AgenAI Design Lead"
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  referrerPolicy="no-referrer"
                  className="scale-[1.08] object-cover object-top"
                />
              </div>
              <div className="mt-6 flex items-end justify-between gap-4 px-1 pb-1">
                <div>
                  <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-white">
                    Ava Collins
                  </h3>
                  <p className="mt-1 text-[13px] text-[#a1a1aa]">
                    AgenAI’s Design Lead
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href="#contact"
                    aria-label="Connect with Ava Collins on LinkedIn"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-[#d4d4d8] transition-colors hover:bg-white/15 hover:text-white"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="#contact"
                    aria-label="View Ava Collins on GitHub"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-[#d4d4d8] transition-colors hover:bg-white/15 hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>

            {/* Right 2x2 squad grid */}
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {TEAM_MEMBERS.map((member) => (
                <article
                  key={member.name}
                  className="tactile-dark-card flex flex-col justify-between rounded-[26px] p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-[18px] bg-gradient-to-br ${member.accent} font-display text-2xl font-semibold tracking-tight text-white shadow-[0_12px_24px_-10px_rgba(237,59,30,0.55)]`}
                    >
                      {member.initials}
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href="#contact"
                        aria-label={`Connect with ${member.name} on GitHub`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-[#a1a1aa] transition-colors hover:bg-white/15 hover:text-white"
                      >
                        <Github className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href="#contact"
                        aria-label={`Connect with ${member.name} on LinkedIn`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-[#a1a1aa] transition-colors hover:bg-white/15 hover:text-white"
                      >
                        <Linkedin className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                  <div className="mt-10">
                    <h3 className="font-display text-lg font-medium tracking-[-0.02em] text-white">
                      {member.name}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-[1.5] text-[#a1a1aa]">
                      {member.role}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* STATISTIC */}
          <div className="mt-24 border-t border-white/[0.08] pt-20 lg:mt-32 lg:pt-24">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-6">
                <SectionLabel dark>Statistic</SectionLabel>
                <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.035em] text-white">
                  Human-centered
                  <span className="block">AI, built for</span>
                  <span className="block text-[#d4d4d8]">production</span>
                </h2>
              </div>

              <div className="lg:col-span-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <p className="max-w-[440px] text-[14px] leading-[1.6] text-[#a1a1aa]">
                      {stat.copy}
                    </p>

                    <div className="mt-8 flex items-center gap-4">
                      <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-white/15">
                        <div
                          className="h-full rounded-full bg-[#ed3b1e] transition-all duration-300"
                          style={{ width: stat.progress }}
                        />
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          aria-label="Previous statistic"
                          onClick={() =>
                            setStatIdx(
                              (prev) => (prev - 1 + STATS_SLIDES.length) % STATS_SLIDES.length
                            )
                          }
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[#d4d4d8] transition-colors hover:bg-white/10 hover:text-white"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          aria-label="Next statistic"
                          onClick={() =>
                            setStatIdx((prev) => (prev + 1) % STATS_SLIDES.length)
                          }
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[#d4d4d8] transition-colors hover:bg-white/10 hover:text-white"
                        >
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="mt-8 text-[11px] font-medium tracking-[0.14em] text-[#71717a]">
                      {stat.label}
                    </p>
                    <p className="mt-1 font-display text-[clamp(4.2rem,8.5vw,6.8rem)] font-medium leading-[0.95] tracking-[-0.045em] text-white tabular-nums">
                      {stat.value}
                      <span className="text-[#ed3b1e]">{stat.suffix}</span>
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* AWARDS */}
          <div className="mt-24 lg:mt-28">
            <div className="mb-8 flex justify-center">
              <SectionLabel dark>Awards</SectionLabel>
            </div>
            <div className="flex flex-col gap-3">
              {AWARDS.map((item, idx) => {
                const Icon = item.icon;
                const isActive = activeAward === idx;
                return (
                  <button
                    key={`${item.brand}-${item.year}`}
                    type="button"
                    onMouseEnter={() => setActiveAward(idx)}
                    onClick={() => setActiveAward(idx)}
                    className={`grid w-full grid-cols-1 items-center gap-3 rounded-[20px] px-6 py-5 text-left transition-all duration-200 sm:grid-cols-12 sm:px-8 ${
                      isActive
                        ? 'border border-white/12 bg-[#1a1a1d] shadow-[0_14px_30px_-14px_rgba(0,0,0,0.65)]'
                        : 'border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5 text-[15px] font-semibold text-white sm:col-span-3">
                      <Icon className="h-4 w-4 text-[#a1a1aa]" aria-hidden="true" />
                      <span>{item.brand}</span>
                    </span>
                    <span className="text-[14px] text-[#e4e4e7] sm:col-span-3">
                      {item.award}
                    </span>
                    <span className="text-[13px] text-[#a1a1aa] sm:col-span-4">
                      {item.project}
                    </span>
                    <span className="text-[13px] text-[#a1a1aa] tabular-nums sm:col-span-2 sm:text-right">
                      {item.year}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* TESTIMONIALS */}
          <div className="mt-24 border-t border-white/[0.08] pt-20 lg:mt-28 lg:pt-24">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <SectionLabel dark>Testimonials</SectionLabel>
                <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.035em] text-white">
                  What Our
                  <span className="block">Clients Say</span>
                </h2>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={testimonial.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-8"
                  >
                    <div
                      className="flex items-center gap-1"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-[#ed3b1e] text-[#ed3b1e]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <blockquote className="mt-5 max-w-[460px] text-[17px] leading-[1.55] text-[#f4f4f5]">
                      “{testimonial.quote}”
                    </blockquote>
                    <p className="mt-5 text-[13px] text-[#a1a1aa]">
                      <span className="font-medium text-white">
                        {testimonial.name}
                      </span>{' '}
                      | {testimonial.role}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-8 flex items-center justify-between gap-4 sm:justify-start sm:gap-8">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      aria-label="Previous testimonial"
                      onClick={() =>
                        setTestimonialIdx(
                          (prev) =>
                            (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                        )
                      }
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition-colors hover:bg-white/12"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next testimonial"
                      onClick={() =>
                        setTestimonialIdx(
                          (prev) => (prev + 1) % TESTIMONIALS.length
                        )
                      }
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#121214] transition-transform hover:scale-[1.04]"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                  <span className="font-display text-lg font-medium tracking-tight text-[#71717a] tabular-nums">
                    {testimonial.id}
                  </span>
                </div>
              </div>

              {/* Impact readout visual panel */}
              <div className="lg:col-span-6">
                <div className="tactile-dark-card rounded-[28px] p-7 sm:p-10">
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
                    <span className="text-[12px] font-medium text-[#a1a1aa]">
                      Verified Production Outcome
                    </span>
                    <span className="text-[12px] font-medium text-[#ed3b1e] tabular-nums">
                      {testimonial.id}
                    </span>
                  </div>

                  <div className="mt-8 grid gap-6 sm:grid-cols-2">
                    <div>
                      <p className="font-display text-[clamp(2.5rem,4vw,3.5rem)] font-medium leading-none tracking-[-0.04em] text-white tabular-nums">
                        {testimonial.primaryMetric}
                      </p>
                      <p className="mt-2 text-[13px] text-[#a1a1aa]">
                        {testimonial.primaryLabel}
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-[clamp(2.5rem,4vw,3.5rem)] font-medium leading-none tracking-[-0.04em] text-[#ed3b1e] tabular-nums">
                        {testimonial.secondaryMetric}
                      </p>
                      <p className="mt-2 text-[13px] text-[#a1a1aa]">
                        {testimonial.secondaryLabel}
                      </p>
                    </div>
                  </div>

                  {/* Minimalist eval trend bars */}
                  <div className="mt-10 flex h-24 items-end gap-3 rounded-2xl bg-black/40 p-4">
                    {testimonial.bars.map((pct, i) => (
                      <div
                        key={i}
                        className="flex h-full flex-1 flex-col justify-end gap-1.5"
                      >
                        <motion.div
                          initial={false}
                          animate={{ height: `${pct}%` }}
                          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                          className={`w-full rounded-md ${
                            i === testimonial.bars.length - 1
                              ? 'bg-[#ed3b1e]'
                              : 'bg-white/18'
                          }`}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sculpted bottom center notch */}
        <div
          aria-hidden="true"
          className="mx-auto h-5 w-44 rounded-t-[20px] bg-[#f2f2f3] sm:h-6 sm:w-56"
        />
      </div>
    </section>
  );
}
