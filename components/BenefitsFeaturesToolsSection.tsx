'use client';

import React from 'react';
import { motion } from 'motion/react';
import {
  Bot,
  Check,
  CheckSquare,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileText,
  Gauge,
  Lock,
  Plug,
  Shield,
  Sparkles,
  Target,
  UserCheck,
  Wallet,
  Workflow,
} from 'lucide-react';
import { BrandMark, SectionLabel } from './BrandMark';

const OUTCOME_BARS = [
  { label: 'Accuracy', width: '90%', icon: Target },
  { label: 'Latency', width: '68%', icon: Gauge },
  { label: 'Safety', width: '82%', icon: Shield },
  { label: 'Cost', width: '54%', icon: Wallet },
];

const TOP_FEATURES = [
  {
    title: 'Agent-Powered Workflows',
    description:
      'Turn repetitive tasks into autonomous flows—agents plan, execute, and report with guardrails, audit trails, and clear handoff to humans.',
    icon: Bot,
  },
  {
    title: 'Eval-First Quality',
    description:
      'Measure accuracy, latency, safety, and cost from day one. Our evals and dashboards keep models reliable and budgets predictable.',
    icon: CheckSquare,
  },
  {
    title: 'Private Knowledge RAG',
    description:
      'Make your docs, tickets, and wikis instantly useful with retrieval augmented generation—freshness, citations, and explainability built in.',
    icon: FileText,
  },
];

const BOTTOM_FEATURES = [
  {
    title: 'Human-Centered AI UX',
    description:
      'Interfaces, prompts, and error states designed for trust and adoption—so the smart thing is also the obvious thing to do.',
    icon: UserCheck,
  },
  {
    title: 'Secure by Design',
    description:
      'PII handling, SSO/SAML, RBAC, secrets management, and compliance workflows—ship AI that is safe, auditable, and enterprise-ready.',
    icon: Shield,
  },
  {
    title: 'Seamless Integrations',
    description:
      'Plug into your stack (CRM, helpdesk, ERP, data warehouse) with webhooks and APIs to turn insights into action—fast.',
    icon: Plug,
  },
];

const TOOL_TILES_LEFT = [
  { name: 'Vector DB', icon: Database, color: 'text-[#059669]', rotate: '-rotate-12' },
  { name: 'Orchestration', icon: Workflow, color: 'text-[#ed3b1e]', rotate: 'rotate-6' },
];

const TOOL_TILES_RIGHT = [
  { name: 'Cloud Ops', icon: Cloud, color: 'text-[#2563eb]', rotate: 'rotate-12' },
  { name: 'Model APIs', icon: Cpu, color: 'text-[#7c3aed]', rotate: '-rotate-6' },
];

export function BenefitsFeaturesToolsSection() {
  return (
    <>
      {/* WHY CHOOSE US (BENEFITS BENTO) */}
      <section className="px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-12 flex flex-col items-center text-center">
            <SectionLabel>Benefits</SectionLabel>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium tracking-[-0.035em] text-[#141416]">
              Why Choose Us
            </h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            {/* Outcome over Output (wide) */}
            <div className="tactile-card flex flex-col justify-between rounded-[28px] p-7 sm:p-8 lg:col-span-7">
              <div className="space-y-3.5 py-2">
                {OUTCOME_BARS.map(({ label, width, icon: Icon }) => (
                  <div key={label} className="flex items-center gap-3">
                    <div className="relative h-7 flex-1 rounded-full bg-[#f1f1f3] shadow-[inset_0_2px_4px_rgba(0,0,0,0.06)]">
                      <div
                        className="absolute inset-y-1 left-1 flex items-center justify-end rounded-full bg-white pr-3 shadow-[0_4px_10px_-3px_rgba(0,0,0,0.1)]"
                        style={{ width }}
                      >
                        <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[11px] font-medium text-[#27272a]">
                          <Icon className="h-3 w-3 text-[#71717a]" aria-hidden="true" />
                          <span>{label}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <h3 className="font-display text-[20px] font-medium tracking-[-0.02em] text-[#141416]">
                  Outcome over Output
                </h3>
                <p className="mt-2 max-w-[460px] text-[14px] leading-[1.6] text-[#52525b]">
                  We measure what matters—accuracy, latency, safety, and cost—so
                  every sprint ships business value, not just features.
                </p>
              </div>
            </div>

            {/* Eval-First Reliability (narrow) */}
            <div className="tactile-card flex flex-col justify-between rounded-[28px] p-7 sm:p-8 lg:col-span-5">
              <div className="relative flex items-center justify-center gap-4 py-10">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-10 top-1/2 h-2 -translate-y-1/2 rounded-full bg-[#ececef] shadow-[inset_0_1px_3px_rgba(0,0,0,0.08)]"
                />
                {[0, 1, 2].map((idx) => (
                  <div
                    key={idx}
                    className={`relative z-10 inline-flex h-16 w-16 items-center justify-center rounded-[18px] bg-white shadow-[0_12px_24px_-10px_rgba(15,15,20,0.14),0_1px_0_rgba(255,255,255,0.95)_inset] ${
                      idx === 1 ? 'scale-105 ring-1 ring-[#ed3b1e]/20' : ''
                    }`}
                  >
                    <Check
                      className={`h-6 w-6 ${
                        idx === 1 ? 'text-[#ed3b1e]' : 'text-[#18181b]'
                      }`}
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <h3 className="font-display text-[20px] font-medium tracking-[-0.02em] text-[#141416]">
                  Eval-First Reliability
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#52525b]">
                  From day one, we run offline and online evals, canary tests,
                  and tracing. You see how models perform—and why.
                </p>
              </div>
            </div>

            {/* Secure by Design (narrow) */}
            <div className="tactile-card flex flex-col justify-between rounded-[28px] p-7 sm:p-8 lg:col-span-5">
              <div className="flex items-center justify-center py-8">
                <div className="relative flex h-36 w-32 items-center justify-center rounded-[28px] rounded-b-[56px] bg-gradient-to-b from-[#ededf0] to-[#f9f9fa] shadow-[inset_0_2px_10px_rgba(0,0,0,0.06),0_1px_0_rgba(255,255,255,0.9)]">
                  <div className="obsidian-icon-tile flex h-14 w-14 items-center justify-center rounded-full text-white">
                    <Lock className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <h3 className="font-display text-[20px] font-medium tracking-[-0.02em] text-[#141416]">
                  Secure by Design
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#52525b]">
                  PII handling, SSO/SAML, RBAC, encryption, and audit trails—built
                  in, not bolted on. Enterprise-ready from the start.
                </p>
              </div>
            </div>

            {/* Design-Led AI Experiences (wide) */}
            <div className="tactile-card flex flex-col justify-between rounded-[28px] p-7 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-center gap-5 py-6 sm:flex-nowrap">
                {/* Mini prompt waveform bubble */}
                <div className="flex h-24 w-28 items-end justify-center gap-1.5 rounded-[22px] bg-white p-4 shadow-[0_14px_30px_-14px_rgba(15,15,20,0.12)]">
                  <span className="h-8 w-1.5 rounded-full bg-[#18181b]" />
                  <span className="h-12 w-1.5 rounded-full bg-[#18181b]" />
                  <span className="h-6 w-1.5 rounded-full bg-[#18181b]" />
                  <span className="h-14 w-1.5 rounded-full bg-[#18181b]" />
                  <span className="h-10 w-1.5 rounded-full bg-[#ed3b1e]" />
                </div>

                {/* Mini UI preview card */}
                <div className="relative flex w-full max-w-[260px] flex-col gap-3 rounded-[22px] bg-[#f7f7f8] p-5 shadow-[0_16px_34px_-16px_rgba(15,15,20,0.12),inset_0_1px_0_rgba(255,255,255,0.9)]">
                  <div className="flex items-center gap-2.5">
                    <BrandMark size="sm" tone="dark" />
                    <span className="h-2.5 w-24 rounded-full bg-[#d4d4d8]" />
                  </div>
                  <div className="h-2 w-4/5 rounded-full bg-[#e4e4e7]" />
                  <div className="h-2 w-3/5 rounded-full bg-[#e4e4e7]" />
                  <div className="h-8 w-full rounded-xl bg-white shadow-sm" />
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-3 -right-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#18181b] shadow-[0_10px_22px_-8px_rgba(15,15,20,0.16)]"
                  >
                    <Check className="h-4 w-4 text-[#ed3b1e]" strokeWidth={2.5} />
                  </span>
                </div>
              </div>

              <div className="mt-4">
                <h3 className="font-display text-[20px] font-medium tracking-[-0.02em] text-[#141416]">
                  Design-Led AI Experiences
                </h3>
                <p className="mt-2 max-w-[480px] text-[14px] leading-[1.6] text-[#52525b]">
                  We craft prompts, interfaces, and guardrails that feel
                  intuitive—so adoption rises and support tickets fall.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ALL FEATURES IN ONE (HUB & SPOKE) */}
      <section className="px-4 py-12 sm:px-6 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-10 flex flex-col items-center text-center">
            <SectionLabel>Features</SectionLabel>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium tracking-[-0.035em] text-[#141416]">
              All Features in One
            </h2>
          </div>

          <div className="rounded-[32px] border border-black/[0.04] bg-white px-5 py-10 shadow-[0_20px_50px_-30px_rgba(15,15,20,0.08)] sm:px-10 sm:py-14 lg:rounded-[40px]">
            {/* Top 3 */}
            <div className="grid gap-5 md:grid-cols-3">
              {TOP_FEATURES.map(({ title, description, icon: Icon }) => (
                <article
                  key={title}
                  className="tactile-card-soft flex flex-col rounded-[24px] p-6"
                >
                  <div className="obsidian-icon-tile inline-flex h-11 w-11 items-center justify-center rounded-[13px] text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-[17px] font-medium tracking-[-0.02em] text-[#141416]">
                    {title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-[1.6] text-[#52525b]">
                    {description}
                  </p>
                </article>
              ))}
            </div>

            {/* Hub Connector */}
            <div className="relative my-8 flex items-center justify-center py-4 lg:my-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[16%] top-1/2 hidden h-px -translate-y-1/2 bg-black/[0.08] md:block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[16%] top-0 hidden h-full w-px bg-black/[0.08] md:block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-black/[0.08] md:block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-[16%] top-0 hidden h-full w-px bg-black/[0.08] md:block"
              />

              <motion.div
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.2 }}
                className="red-glow-tile relative z-10 flex h-28 w-28 flex-col items-center justify-center gap-2 rounded-[26px] text-white"
              >
                <BrandMark tone="light" size="lg" />
                <span className="font-display text-[15px] font-semibold tracking-tight">
                  AgenAI
                </span>
              </motion.div>
            </div>

            {/* Bottom 3 */}
            <div className="grid gap-5 md:grid-cols-3">
              {BOTTOM_FEATURES.map(({ title, description, icon: Icon }) => (
                <article
                  key={title}
                  className="tactile-card-soft flex flex-col rounded-[24px] p-6"
                >
                  <div className="obsidian-icon-tile inline-flex h-11 w-11 items-center justify-center rounded-[13px] text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-[17px] font-medium tracking-[-0.02em] text-[#141416]">
                    {title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-[1.6] text-[#52525b]">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* POWERFUL AI TOOLS */}
      <section className="overflow-hidden px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <div className="relative mx-auto flex max-w-[1200px] items-center justify-center">
          {/* Left Floating Tiles */}
          <div className="hidden flex-1 flex-col items-start gap-12 lg:flex">
            {TOOL_TILES_LEFT.map(({ name, icon: Icon, color, rotate }, idx) => (
              <div
                key={name}
                title={name}
                className={`tactile-card inline-flex h-20 w-20 items-center justify-center rounded-[22px] ${rotate} ${
                  idx === 0 ? 'ml-12' : 'ml-28'
                }`}
              >
                <Icon className={`h-8 w-8 ${color}`} aria-hidden="true" />
              </div>
            ))}
          </div>

          {/* Center Copy */}
          <div className="relative z-10 max-w-[540px] text-center">
            <SectionLabel>Tools</SectionLabel>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.3rem)] font-medium leading-[1.06] tracking-[-0.035em] text-[#141416]">
              We work with
              <span className="block">powerful AI tools</span>
            </h2>
            <p className="mx-auto mt-5 max-w-[440px] text-[14px] leading-[1.6] text-[#52525b] sm:text-[15px]">
              We design, build, and evaluate with a modern AI stack—LLMs, vector
              search, orchestration, and observability—so your features are fast,
              reliable, and secure.
            </p>
            <div className="mt-8 flex items-center justify-center gap-3">
              <a
                href="#contact"
                className="tactile-btn-dark inline-flex min-h-[46px] items-center justify-center whitespace-nowrap rounded-full px-8 py-3 text-[14px] font-medium"
              >
                Get Started
              </a>
            </div>

            {/* Mobile stack preview */}
            <div className="mt-10 flex items-center justify-center gap-3 lg:hidden">
              {[Database, Workflow, Code2, Sparkles, Cloud, Cpu].map((Icon, i) => (
                <span
                  key={i}
                  className="tactile-card inline-flex h-11 w-11 items-center justify-center rounded-xl text-[#3f3f46]"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
              ))}
            </div>
          </div>

          {/* Right Floating Tiles */}
          <div className="hidden flex-1 flex-col items-end gap-12 lg:flex">
            {TOOL_TILES_RIGHT.map(({ name, icon: Icon, color, rotate }, idx) => (
              <div
                key={name}
                title={name}
                className={`tactile-card inline-flex h-20 w-20 items-center justify-center rounded-[22px] ${rotate} ${
                  idx === 0 ? 'mr-12' : 'mr-28'
                }`}
              >
                <Icon className={`h-8 w-8 ${color}`} aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
