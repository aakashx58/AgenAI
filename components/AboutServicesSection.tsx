'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import {
  Compass,
  Globe,
  Hexagon,
  Layers,
  Minus,
  Plus,
  Sparkles,
  Star,
  Triangle,
} from 'lucide-react';
import { SectionLabel } from './BrandMark';
import { DottedGlobe } from './DottedGlobe';

const TRUSTED_BRANDS = [
  { name: 'Velox AI', icon: Globe },
  { name: 'Northstar', icon: Compass },
  { name: 'Kinetix', icon: Hexagon },
  { name: 'Monolith', icon: Layers },
  { name: 'Forma', icon: Triangle },
  { name: 'Helix Lab', icon: Sparkles },
];

const SERVICES = [
  {
    id: '01',
    title: 'AI Strategy & Mapping',
    description:
      'Identify high-ROI use cases and define a realistic, measurable AI roadmap aligned to engineering capacity and business KPIs.',
    deliverables: [
      'Stakeholder discovery',
      'Value model & KPI definition',
      'Data readiness assessment',
    ],
  },
  {
    id: '02',
    title: 'AI UX & Product Design',
    description:
      'Design prompts, confidence cues, citation views, and graceful fallback states that earn user trust from day one.',
    deliverables: [
      'Interactive Figma prototypes',
      'Human-in-the-loop patterns',
      'Prompt & guardrail UX',
    ],
  },
  {
    id: '03',
    title: 'LLM / Agent Development',
    description:
      'Ship multi-step agents, tool-calling workflows, and private RAG pipelines instrumented with offline and online evaluations.',
    deliverables: [
      'Production agent orchestration',
      'Evaluation & tracing suite',
      'Latency & cost optimization',
    ],
  },
  {
    id: '04',
    title: 'Data Engineering & Pipelines',
    description:
      'Clean, chunk, embed, and govern enterprise knowledge bases with access policies, freshness SLAs, and audit trails.',
    deliverables: [
      'Vector indexing pipelines',
      'RBAC & PII redaction',
      'Incremental sync connectors',
    ],
  },
];

export function AboutServicesSection() {
  const [openService, setOpenService] = useState('01');

  return (
    <>
      {/* ABOUT US */}
      <section id="about" className="px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-10 max-w-[640px] sm:mb-12">
            <SectionLabel>About Us</SectionLabel>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[#141416]">
              Human-Centered AI,
              <span className="block text-[#9ca3af]">Built for Production</span>
            </h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-12 lg:items-stretch">
            {/* Left Dark Globe Card */}
            <div className="relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#0d0d0e] p-7 text-white shadow-[0_24px_50px_-24px_rgba(0,0,0,0.45)] sm:p-9 lg:col-span-6 lg:min-h-[460px]">
              <div className="relative z-10">
                <p className="inline-flex items-center gap-2 text-xs font-medium text-[#d4d4d8]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#ed3b1e]"
                  />
                  <span>Available for worldwide projects</span>
                </p>
                <h3 className="mt-4 font-display text-[clamp(1.75rem,2.6vw,2.35rem)] font-medium leading-[1.15] tracking-[-0.03em] text-white">
                  Based in{' '}
                  <span className="text-[#ed3b1e]">Montréal, Canada</span>
                </h3>
                <div className="mt-6">
                  <a
                    href="#contact"
                    className="tactile-btn-dark inline-flex min-h-[42px] items-center justify-center whitespace-nowrap rounded-full border border-white/15 px-6 py-2.5 text-[13px] font-medium"
                  >
                    Start a Project
                  </a>
                </div>
              </div>

              <div className="pointer-events-none relative -mx-7 -mb-7 mt-8 flex justify-center sm:-mx-9 sm:-mb-9">
                <DottedGlobe />
              </div>
            </div>

            {/* Right Column Stacked Bento Cards */}
            <div className="flex flex-col gap-5 lg:col-span-6">
              {/* Metrics + Trustpilot Card */}
              <div className="tactile-card flex flex-1 flex-col justify-between rounded-[28px] p-7 sm:p-8">
                <p className="max-w-[380px] text-[15px] font-medium leading-[1.5] text-[#27272a]">
                  Trusted by 120+ clients across 4 industries — shipping AI from
                  idea to production in 8–10 weeks.
                </p>

                <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <div className="mb-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-[#18181b]">
                      <Star className="h-4 w-4 fill-[#00b67a] text-[#00b67a]" aria-hidden="true" />
                      <span>Trustpilot</span>
                    </div>
                    <div className="flex items-center gap-1" aria-label="Rated 5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <span
                          key={idx}
                          className="inline-flex h-5 w-5 items-center justify-center rounded-[3px] bg-[#18181b]"
                        >
                          <Star className="h-3 w-3 fill-white text-white" aria-hidden="true" />
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="font-display text-[clamp(3rem,5vw,4.25rem)] font-medium leading-none tracking-[-0.04em] text-[#e4e4e7] tabular-nums">
                    120+
                  </p>
                </div>
              </div>

              {/* Quote Card with Ava Portrait */}
              <div className="tactile-card grid grid-cols-1 items-center gap-6 rounded-[28px] p-7 sm:grid-cols-[1fr_148px] sm:p-8">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <span
                      aria-hidden="true"
                      className="block font-display text-4xl leading-none text-[#e4e4e7]"
                    >
                      “
                    </span>
                    <blockquote className="mt-2 font-display text-[17px] font-medium leading-[1.45] tracking-[-0.02em] text-[#18181b]">
                      Good AI feels obvious—because the hard work is hidden.
                    </blockquote>
                  </div>
                  <p className="mt-6 text-[12px] text-[#71717a]">
                    <span className="font-semibold text-[#18181b]">
                      Ava Collins
                    </span>{' '}
                    | AgenAI’s Design Lead
                  </p>
                </div>

                <div className="relative mx-auto aspect-square w-36 overflow-hidden rounded-[20px] bg-[#ed3b1e] shadow-[0_12px_28px_-12px_rgba(237,59,30,0.45)] sm:w-full">
                  <Image
                    src="/images/team-ava.jpg"
                    alt="Ava Collins, Design Lead at AgenAI"
                    fill
                    sizes="160px"
                    referrerPolicy="no-referrer"
                    className="scale-[1.08] object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Trusted Brands Strip */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-black/[0.06] pt-10 md:flex-row md:items-center">
            <p className="shrink-0 text-[12px] font-medium leading-[1.45] text-[#71717a]">
              Trusted by 100+
              <span className="block">top-tier brands</span>
            </p>
            <div className="grid w-full grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3 md:flex md:w-auto md:flex-wrap md:items-center md:justify-end md:gap-x-10">
              {TRUSTED_BRANDS.map(({ name, icon: Icon }) => (
                <div
                  key={name}
                  className="inline-flex items-center gap-2 text-[15px] font-semibold tracking-tight text-[#52525b]/80 transition-colors hover:text-[#18181b]"
                >
                  <Icon className="h-4 w-4 text-[#71717a]" aria-hidden="true" />
                  <span>{name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
        <div className="mx-auto max-w-[1280px] rounded-[32px] border border-black/[0.04] bg-white px-5 py-12 shadow-[0_18px_50px_-30px_rgba(15,15,20,0.08)] sm:px-10 sm:py-16 lg:rounded-[40px] lg:px-14 lg:py-20">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionLabel>Services</SectionLabel>
              <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[#141416]">
                End-to-End
                <span className="block">AI Services</span>
              </h2>
            </div>
            <p className="max-w-[360px] text-[14px] leading-[1.6] text-[#52525b]">
              We turn ambiguous AI ideas into production features your users
              trust—combining strategy, design, engineering, and rigorous
              evaluation.
            </p>
          </div>

          <div className="flex flex-col gap-3.5">
            {SERVICES.map((service) => {
              const isOpen = openService === service.id;
              return (
                <div
                  key={service.id}
                  className={`overflow-hidden rounded-[22px] transition-all duration-200 ${
                    isOpen
                      ? 'bg-[#0e0e10] text-white shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)]'
                      : 'tactile-card-soft text-[#18181b] hover:bg-white'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenService(service.id)}
                    className="flex w-full items-center justify-between gap-6 px-6 py-6 text-left sm:px-8 sm:py-7"
                  >
                    <span className="font-display text-[clamp(1.25rem,2.2vw,1.85rem)] font-medium tracking-[-0.025em]">
                      {service.title}
                    </span>
                    <span className="flex shrink-0 items-center gap-4">
                      <span
                        className={`text-xs font-medium tabular-nums ${
                          isOpen ? 'text-[#a1a1aa]' : 'text-[#71717a]'
                        }`}
                      >
                        ({service.id})
                      </span>
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                          isOpen
                            ? 'bg-white/10 text-white'
                            : 'bg-black/[0.05] text-[#18181b]'
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-3.5 w-3.5" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-white/10 px-6 pb-8 pt-5 sm:px-8">
                          <p className="max-w-[540px] text-[14px] leading-[1.6] text-[#a1a1aa]">
                            {service.description}
                          </p>
                          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-medium text-[#e4e4e7]">
                            {service.deliverables.map((item, idx) => (
                              <span
                                key={item}
                                className="inline-flex items-center gap-5"
                              >
                                <span>{item}</span>
                                {idx < service.deliverables.length - 1 && (
                                  <span
                                    aria-hidden="true"
                                    className="text-white/25"
                                  >
                                    ·
                                  </span>
                                )}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
