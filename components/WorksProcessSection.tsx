'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Rocket,
  Search,
  SlidersHorizontal,
  X,
  Zap,
} from 'lucide-react';
import { SectionLabel } from './BrandMark';

interface CaseStudy {
  id: string;
  index: number;
  title: string;
  description: string;
  deliverables: string;
  industry: string;
  metric: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'support-copilot',
    index: 0,
    title: 'Support Copilot for SaaS',
    description:
      'Draft replies and pulls account context; reduced first-response time by 38%.',
    deliverables: 'AI strategy, AI UX flows, LLM agent, RAG',
    industry: 'SaaS',
    metric: '-38% first-response time',
    image: '/images/work-clock.jpg',
    imageAlt: 'Minimalist silver and orange digital desk clock showing 7:08',
    summary:
      'Embedded directly into the Zendesk agent sidebar, retrieving subscription history, past incidents, and fresh product docs with inline source citations before every reply.',
    highlights: [
      '92% draft acceptance rate after 4 weeks of human feedback tuning',
      'Sub-1.4s median retrieval latency across 180k indexed help articles',
      'Zero hallucinated billing commitments under automated regression evals',
    ],
  },
  {
    id: 'underwriting-copilot',
    index: 1,
    title: 'Underwriting Risk Copilot',
    description:
      'Built a triage assistant to summarize claims; cut manual review time by 42%.',
    deliverables: 'Use-case mapping, Prompt & UI patterns',
    industry: 'Fintech',
    metric: '-42% manual review time',
    image: '/images/work-robot.jpg',
    imageAlt: 'Precision matte black and white optical hardware unit with orange braided cables',
    summary:
      'Unified PDF intake, policy clause checks, and historical loss ratios into a structured review brief with click-to-highlight source passages for licensed underwriters.',
    highlights: [
      'Processed 14,000+ monthly submissions with full audit logging',
      'Structured extraction accuracy verified at 97.6% against gold set',
      'SOC 2 aligned RBAC and automated PII redaction before inference',
    ],
  },
  {
    id: 'clinical-summarizer',
    index: 2,
    title: 'Clinical Note Summarizer',
    description:
      'Clinic-lobby assistant answering pre-visit questions; decreased front-desk calls by 28%.',
    deliverables: 'PHI-safe RAG, HIPAA-aligned workflows',
    industry: 'Healthcare',
    metric: '-28% front-desk calls',
    image: '/images/work-auto.jpg',
    imageAlt: 'Glossy crimson automotive macro bodywork with precision dark mirror reflection',
    summary:
      'Delivered a bilingual intake companion grounded solely in approved clinician guidance, surfacing concise triage notes straight into the EHR queue.',
    highlights: [
      'Zero PHI retention with VPC-isolated inference endpoints',
      'English and French parity evaluated with board-certified nurses',
      'Saved 6.2 staff hours per clinic site every single day',
    ],
  },
  {
    id: 'catalog-intelligence',
    index: 3,
    title: 'Catalog Intelligence Engine',
    description:
      'Launched a shopping copilot that understands attributes; raised add-to-cart by 12%.',
    deliverables: 'Data cleaning & embeddings',
    industry: 'Ecommerce / Retail',
    metric: '+12% add-to-cart rate',
    image: '/images/work-prism.jpg',
    imageAlt: 'Optical geometric wave composed of orange, black, and white glass prisms',
    summary:
      'Normalized 420k messy SKU records into dense multimodal attribute vectors, turning vague natural-language searches into exact curated collections.',
    highlights: [
      'Cut zero-result search sessions by 64% within first month live',
      'Real-time catalog webhook sync keeps inventory availability fresh',
      'A/B validated across 1.8M organic storefront sessions',
    ],
  },
];

const PROCESS_STEPS = [
  {
    num: '01/03',
    duration: '3–7 Days',
    title: 'Discover & Scope',
    description:
      'Align on problems, data reality, and success metrics. Opportunity brief, KPI model, phased roadmap, effort and cost ranges.',
    icon: Search,
  },
  {
    num: '02/03',
    duration: '1–2 Weeks',
    title: 'Prototype',
    description:
      'De-risk unknowns and validate value quickly. Clickable UX, tech spike repository, initial eval rubric, and working stakeholder demo.',
    icon: Zap,
  },
  {
    num: '03/03',
    duration: '3–6 Weeks',
    title: 'Productionize & Eval',
    description:
      'Harden guardrails, wire CI/CD tracing, and ship with canary rollouts, observability dashboards, and clear handoff documentation.',
    icon: Rocket,
  },
];

export function WorksProcessSection() {
  const [selectedWork, setSelectedWork] = useState<CaseStudy | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const slideTo = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(PROCESS_STEPS.length - 1, nextIdx));
    setActiveStep(clamped);
    if (trackRef.current) {
      const card = trackRef.current.children[clamped] as HTMLElement | undefined;
      card?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    }
  };

  return (
    <>
      {/* FEATURED WORKS */}
      <section id="works" className="px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-10 flex flex-col items-center text-center sm:mb-12">
            <SectionLabel>Featured Works</SectionLabel>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium tracking-[-0.035em] text-[#141416]">
              Production AI Case Studies
            </h2>
          </div>

          {/* Spotlight Hero Row matching screenshot */}
          <div className="mb-8 grid gap-5 lg:grid-cols-12 lg:items-stretch">
            <div className="tactile-card flex flex-col justify-between rounded-[28px] p-7 sm:p-8 lg:col-span-4">
              <div>
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f2f2f3] text-[#18181b]">
                  <SlidersHorizontal className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="text-[12px] font-medium text-[#71717a]">
                  01 / 04 · Robotics & Vision
                </p>
                <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.025em] text-[#141416]">
                  Autonomous Perception Rig
                </h3>
                <p className="mt-3 text-[14px] leading-[1.6] text-[#52525b]">
                  Edge-deployed multimodal inspection assistant calibrating optical
                  sensors in real time with human-verified confidence bounds.
                </p>
              </div>
              <div className="mt-8 flex items-center justify-between border-t border-black/[0.06] pt-5">
                <span className="text-[13px] font-semibold text-[#18181b] tabular-nums">
                  -42% QA cycle time
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedWork(CASE_STUDIES[1])}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#ed3b1e] hover:underline"
                >
                  <span>Read brief</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedWork(CASE_STUDIES[1])}
              className="group relative min-h-[340px] overflow-hidden rounded-[28px] bg-[#d4d4d8] text-left shadow-[0_24px_50px_-28px_rgba(15,15,20,0.22)] lg:col-span-8 lg:min-h-[420px]"
            >
              <Image
                src="/images/work-robot.jpg"
                alt="Autonomous robotic vision camera unit with orange braided cables"
                fill
                sizes="(max-width: 1024px) 100vw, 800px"
                referrerPolicy="no-referrer"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
              <span className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-black/45 px-4 py-2 text-[13px] font-medium text-white backdrop-blur-md transition-transform group-hover:scale-[1.03]">
                <span>View Project</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>

          {/* 4 Case Study Cards */}
          <div className="grid gap-6 md:grid-cols-2">
            {CASE_STUDIES.map((study) => (
              <article
                key={study.id}
                className="tactile-card group flex flex-col overflow-hidden rounded-[28px] p-3"
              >
                <button
                  type="button"
                  onClick={() => setSelectedWork(study)}
                  className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-[#e4e4e7] text-left"
                >
                  <Image
                    src={study.image}
                    alt={study.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 560px"
                    referrerPolicy="no-referrer"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-[12px] font-medium text-[#141416] shadow-sm backdrop-blur-md transition-colors group-hover:bg-[#141416] group-hover:text-white">
                    <span>View</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="mb-3 flex items-center gap-1.5" aria-hidden="true">
                      {CASE_STUDIES.map((dot) => (
                        <span
                          key={dot.id}
                          className={`h-1.5 rounded-full transition-all ${
                            dot.index === study.index
                              ? 'w-4 bg-[#ed3b1e]'
                              : 'w-1.5 bg-[#d4d4d8]'
                          }`}
                        />
                      ))}
                    </div>
                    <h3 className="font-display text-[22px] font-medium leading-tight tracking-[-0.025em] text-[#141416]">
                      {study.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.55] text-[#52525b]">
                      {study.description}
                    </p>
                  </div>

                  <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-black/[0.06] pt-4 text-[12px]">
                    <div>
                      <dt className="text-[#71717a]">Deliverables</dt>
                      <dd className="mt-1 font-medium text-[#18181b]">
                        {study.deliverables}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#71717a]">Industry</dt>
                      <dd className="mt-1 font-medium text-[#18181b]">
                        {study.industry}
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <SectionLabel>Process</SectionLabel>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[#141416]">
              From Idea
              <span className="block">to Production</span>
            </h2>
            <p className="mt-4 max-w-[290px] text-[14px] leading-[1.6] text-[#52525b]">
              A tight, transparent sprint rhythm designed to de-risk model
              behavior before full engineering investment.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous process step"
                onClick={() => slideTo(activeStep - 1)}
                disabled={activeStep === 0}
                className={`inline-flex h-11 w-11 items-center justify-center rounded-full transition-all disabled:opacity-40 ${
                  activeStep === 0 ? 'tactile-btn-light' : 'tactile-btn-dark'
                }`}
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next process step"
                onClick={() => slideTo(activeStep + 1)}
                disabled={activeStep === PROCESS_STEPS.length - 1}
                className={`inline-flex h-11 w-11 items-center justify-center rounded-full transition-all disabled:opacity-40 ${
                  activeStep === PROCESS_STEPS.length - 1
                    ? 'tactile-btn-light'
                    : 'tactile-btn-dark'
                }`}
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={trackRef}
            className="scrollbar-subtle flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 lg:col-span-8"
          >
            {PROCESS_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isCurrent = idx === activeStep;
              return (
                <article
                  key={step.num}
                  onClick={() => slideTo(idx)}
                  className={`tactile-card flex min-w-[280px] flex-1 snap-start flex-col justify-between rounded-[28px] p-7 transition-all sm:min-w-[320px] sm:p-8 ${
                    isCurrent ? 'ring-1 ring-[#ed3b1e]/25' : ''
                  }`}
                >
                  <div>
                    <div className="red-glow-tile inline-flex h-14 w-14 items-center justify-center rounded-[18px] text-white">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-10 font-display text-[22px] font-medium tracking-[-0.025em] text-[#141416]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-[1.6] text-[#52525b]">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-10 flex items-center justify-between border-t border-black/[0.06] pt-5">
                    <span className="text-[12px] font-medium text-[#3f3f46] tabular-nums">
                      {step.duration}
                    </span>
                    <span className="font-display text-2xl font-medium tracking-[-0.03em] text-[#a1a1aa] tabular-nums">
                      {step.num}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CASE STUDY DETAIL MODAL */}
      <AnimatePresence>
        {selectedWork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            onClick={() => setSelectedWork(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[680px] overflow-hidden rounded-[28px] bg-white shadow-[0_32px_80px_-20px_rgba(0,0,0,0.4)]"
            >
              <div className="relative h-56 w-full sm:h-64">
                <Image
                  src={selectedWork.image}
                  alt={selectedWork.imageAlt}
                  fill
                  sizes="680px"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
                <button
                  type="button"
                  aria-label="Close case study"
                  onClick={() => setSelectedWork(null)}
                  className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md transition-colors hover:bg-black/80"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-[12px] font-medium text-[#71717a]">
                  {selectedWork.industry} ·{' '}
                  <span className="font-semibold text-[#ed3b1e]">
                    {selectedWork.metric}
                  </span>
                </p>
                <h3
                  id="case-study-title"
                  className="mt-2 font-display text-2xl font-medium tracking-[-0.03em] text-[#141416] sm:text-3xl"
                >
                  {selectedWork.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#3f3f46]">
                  {selectedWork.summary}
                </p>
                <ul className="mt-5 space-y-2 border-t border-black/[0.06] pt-5 text-[14px] text-[#27272a]">
                  {selectedWork.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ed3b1e]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[12px] text-[#71717a]">
                    Deliverables: {selectedWork.deliverables}
                  </span>
                  <a
                    href="#contact"
                    onClick={() => setSelectedWork(null)}
                    className="tactile-btn-dark inline-flex items-center justify-center rounded-full px-6 py-2.5 text-[13px] font-medium"
                  >
                    Build something similar
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
