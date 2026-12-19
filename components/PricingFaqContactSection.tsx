'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import {
  Building2,
  Check,
  CheckCircle2,
  Github,
  Globe,
  Headphones,
  Linkedin,
  Mail,
  Minus,
  Paperclip,
  Plus,
  Users,
  X,
} from 'lucide-react';
import { BrandMark, SectionLabel } from './BrandMark';

const FAQS = [
  {
    q: "What's the typical timeline from idea to v1?",
    a: 'Most engagements go from discovery workshop to a monitored v1 in production within 6 to 10 weeks, with a clickable UX prototype and evaluation rubric delivered inside the first two weeks.',
  },
  {
    q: 'What do we need to start?',
    a: "A clear problem statement, success metrics, access to sample data, and a stakeholder who can make decisions. We'll run a kickoff workshop to align scope.",
  },
  {
    q: 'Which models/stack do you use?',
    a: 'We stay model-agnostic and plug into your existing infrastructure—supporting Gemini, frontier APIs, open-weight self-hosted deployments, TypeScript/Python orchestration, and major vector databases.',
  },
  {
    q: 'Are model/API costs included in pricing?',
    a: 'Sprint fees cover strategy, design, engineering, and evaluation delivery. Cloud hosting and third-party model inference usage are billed directly to your own cloud accounts with zero markup.',
  },
];

const PLANS = [
  {
    id: 'starter',
    name: 'Starter Plan',
    audience: 'For startups',
    annualPrice: '$9,900',
    quarterlyPrice: '$2,900',
    dark: false,
    icon: Users,
    summary:
      'Prove value in two weeks with a clickable UX, tech spike, and a clear go/no-go roadmap.',
    features: [
      'Discovery workshop',
      'Opportunity brief',
      'Clickable UX',
      '1 data source & 1 integration',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise Plan',
    audience: 'For organisations',
    annualPrice: '$19,900',
    quarterlyPrice: '$5,900',
    dark: true,
    icon: Building2,
    summary:
      'Compliance-ready delivery for complex orgs—multi-env releases, canaries, and change management.',
    features: [
      'Everything in Starter',
      'CI/CD, tracing, alerts, guardrails',
      'Full eval dashboard',
      '3 data sources & 3 integrations',
    ],
  },
];

export function PricingFaqContactSection() {
  const [annual, setAnnual] = useState(true);
  const [openFaq, setOpenFaq] = useState(1);

  // Contact form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [project, setProject] = useState('');
  const [selectedPlan, setSelectedPlan] = useState<string>('');
  const [attachmentName, setAttachmentName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const handlePlanSelect = (planName: string) => {
    setSelectedPlan(planName);
    setProject((prev) =>
      prev.trim()
        ? prev
        : `Interested in the ${planName} (${annual ? 'annual' : 'quarterly'} billing). `
    );
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(label);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (project.trim().length < 8) {
      setError('Please share a brief note about your project.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <>
      {/* PRICING PLANS */}
      <section id="pricing" className="px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-12 max-w-[780px]">
            <SectionLabel>Pricing Plans</SectionLabel>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.3rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[#141416]">
              From pilot to enterprise
              <span className="block">
                clear scope, transparent costs{' '}
                <button
                  type="button"
                  role="switch"
                  aria-checked={annual}
                  aria-label="Toggle between annual and quarterly billing"
                  onClick={() => setAnnual((prev) => !prev)}
                  className={`mx-1.5 inline-flex h-[34px] w-[62px] items-center rounded-full p-1 align-middle transition-colors sm:h-[38px] sm:w-[70px] ${
                    annual
                      ? 'bg-gradient-to-b from-[#ff5133] to-[#e43216] shadow-[0_8px_18px_-6px_rgba(237,59,30,0.55),inset_0_1px_1px_rgba(255,255,255,0.3)]'
                      : 'bg-[#d4d4d8] shadow-[inset_0_2px_4px_rgba(0,0,0,0.12)]'
                  }`}
                >
                  <span
                    className={`h-[26px] w-[26px] rounded-full bg-white shadow-[0_3px_8px_rgba(0,0,0,0.2)] transition-transform duration-200 sm:h-[30px] sm:w-[30px] ${
                      annual ? 'translate-x-[28px] sm:translate-x-[32px]' : 'translate-x-0'
                    }`}
                  />
                </button>{' '}
                <span className="text-[#141416]">
                  {annual ? 'annually.' : 'quarterly.'}
                </span>
              </span>
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {PLANS.map((plan) => {
              const Icon = plan.icon;
              const price = annual ? plan.annualPrice : plan.quarterlyPrice;
              const unit = annual ? '/ year' : '/ quarter';
              return (
                <article
                  key={plan.id}
                  className={`flex flex-col justify-between rounded-[30px] p-7 sm:p-9 ${
                    plan.dark
                      ? 'bg-[#0e0e10] text-white shadow-[0_26px_56px_-26px_rgba(0,0,0,0.55)] border border-white/[0.06]'
                      : 'tactile-card text-[#141416]'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2.5 text-[13px]">
                      <Icon
                        className={`h-4 w-4 ${
                          plan.dark ? 'text-[#a1a1aa]' : 'text-[#52525b]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="font-semibold">{plan.name}</span>
                      <span
                        className={
                          plan.dark ? 'text-white/25' : 'text-black/20'
                        }
                      >
                        |
                      </span>
                      <span
                        className={
                          plan.dark ? 'text-[#a1a1aa]' : 'text-[#71717a]'
                        }
                      >
                        {plan.audience}
                      </span>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                      <p className="font-display text-[clamp(2.4rem,4.2vw,3.3rem)] font-medium leading-none tracking-[-0.04em] tabular-nums">
                        {price}{' '}
                        <span
                          className={`text-[15px] font-normal ${
                            plan.dark ? 'text-[#a1a1aa]' : 'text-[#71717a]'
                          }`}
                        >
                          {unit}
                        </span>
                      </p>

                      <button
                        type="button"
                        onClick={() => handlePlanSelect(plan.name)}
                        className="tactile-btn-dark inline-flex min-h-[42px] shrink-0 items-center justify-center whitespace-nowrap rounded-full px-6 py-2.5 text-[13px] font-medium"
                      >
                        Get Started
                      </button>
                    </div>
                  </div>

                  <div
                    className={`mt-9 grid gap-6 border-t pt-7 sm:grid-cols-12 ${
                      plan.dark ? 'border-white/10' : 'border-black/[0.06]'
                    }`}
                  >
                    <div className="sm:col-span-5">
                      <p className="text-[13px] font-semibold">
                        What’s included
                      </p>
                      <p
                        className={`mt-2 text-[13px] leading-[1.6] ${
                          plan.dark ? 'text-[#a1a1aa]' : 'text-[#52525b]'
                        }`}
                      >
                        {plan.summary}
                      </p>
                    </div>

                    <ul className="space-y-2.5 text-[13px] sm:col-span-7">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2.5">
                          <span
                            aria-hidden="true"
                            className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                              plan.dark
                                ? 'bg-white/10 text-white'
                                : 'bg-[#f1f1f3] text-[#18181b]'
                            }`}
                          >
                            <Check className="h-3 w-3" strokeWidth={2.5} />
                          </span>
                          <span
                            className={
                              plan.dark ? 'text-[#e4e4e7]' : 'text-[#27272a]'
                            }
                          >
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section className="px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[820px]">
          <div className="mb-12 flex flex-col items-center text-center">
            <SectionLabel>FAQs</SectionLabel>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[#141416]">
              Frequently Asked
              <span className="block">Questions</span>
            </h2>
          </div>

          <div className="flex flex-col gap-3.5">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="tactile-card overflow-hidden rounded-[22px]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-7 sm:py-6"
                  >
                    <span className="font-display text-[16px] font-medium tracking-[-0.015em] text-[#141416] sm:text-[17px]">
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className="obsidian-icon-tile inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white"
                    >
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="faq-body"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-black/[0.05] px-6 pb-6 pt-4 text-[14px] leading-[1.65] text-[#52525b] sm:px-7">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT CARD */}
      <section id="contact" className="px-3 pb-16 pt-12 sm:px-5 lg:px-6 lg:pb-24">
        <div className="relative mx-auto max-w-[1320px] overflow-hidden rounded-[32px] bg-[#dcdce0] p-6 shadow-[0_26px_64px_-28px_rgba(15,15,20,0.2)] sm:rounded-[40px] sm:p-10 lg:p-12">
          <Image
            src="/images/hero-wave.jpg"
            alt=""
            fill
            sizes="(max-width: 1320px) 100vw, 1320px"
            referrerPolicy="no-referrer"
            className="rotate-180 object-cover object-right opacity-90"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgba(220,222,230,0.92)_0%,rgba(228,229,235,0.72)_45%,rgba(237,59,30,0.42)_100%)]"
          />

          <div className="relative z-10 grid gap-10 lg:grid-cols-12 lg:items-stretch">
            {/* Left Info */}
            <div className="flex flex-col justify-between py-2 lg:col-span-5">
              <div>
                <SectionLabel>Contact</SectionLabel>
                <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[#141416]">
                  Let’s Build
                  <span className="block">Intelligent Things</span>
                </h2>
              </div>

              <div className="mt-12 space-y-4">
                <button
                  type="button"
                  onClick={() => handleCopy('email', 'hello@agenai.studio')}
                  className="group flex w-full max-w-[300px] items-center gap-4 text-left"
                >
                  <span className="tactile-card inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] text-[#18181b] transition-transform group-hover:-translate-y-0.5">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[12px] font-medium text-[#52525b]">
                      {copiedKey === 'email' ? 'Copied email!' : 'E-mail address'}
                    </span>
                    <span className="block text-[14px] font-medium text-[#141416]">
                      hello@agenai.studio
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy('phone', '+1 (647) 555 0172')}
                  className="group flex w-full max-w-[300px] items-center gap-4 text-left"
                >
                  <span className="tactile-card inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] text-[#18181b] transition-transform group-hover:-translate-y-0.5">
                    <Headphones className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[12px] font-medium text-[#52525b]">
                      {copiedKey === 'phone' ? 'Copied phone!' : 'Phone number'}
                    </span>
                    <span className="block text-[14px] font-medium text-[#141416] tabular-nums">
                      +1 (647) 555 0172
                    </span>
                  </span>
                </button>
              </div>
            </div>

            {/* Right White Form Card */}
            <div className="rounded-[26px] bg-white p-6 shadow-[0_24px_60px_-24px_rgba(15,15,20,0.22)] sm:p-9 lg:col-span-7">
              {submitted ? (
                <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
                  <div className="red-glow-tile inline-flex h-14 w-14 items-center justify-center rounded-2xl text-white">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-medium tracking-[-0.025em] text-[#141416]">
                    Inquiry received
                  </h3>
                  <p className="mt-2 max-w-[360px] text-[14px] leading-[1.6] text-[#52525b]">
                    Thanks, {name}. Our Montréal sprint leads will reply to{' '}
                    <span className="font-medium text-[#141416]">{email}</span>{' '}
                    within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setProject('');
                      setSelectedPlan('');
                      setAttachmentName(null);
                    }}
                    className="tactile-btn-light mt-7 inline-flex items-center justify-center rounded-full px-6 py-2.5 text-[13px] font-medium"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-[#141416]">
                      Fill this form below
                    </h3>
                    {selectedPlan && (
                      <span className="text-[12px] font-medium text-[#ed3b1e]">
                        Plan: {selectedPlan}
                      </span>
                    )}
                  </div>

                  <div className="mt-7 space-y-6">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[12px] font-medium text-[#27272a]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your full name"
                        className="mt-2 w-full border-b border-black/10 bg-transparent pb-3 text-[14px] text-[#141416] placeholder:text-[#a1a1aa] focus:border-[#ed3b1e] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[12px] font-medium text-[#27272a]"
                      >
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        className="mt-2 w-full border-b border-black/10 bg-transparent pb-3 text-[14px] text-[#141416] placeholder:text-[#a1a1aa] focus:border-[#ed3b1e] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-project"
                        className="block text-[12px] font-medium text-[#27272a]"
                      >
                        More About The Project
                      </label>
                      <textarea
                        id="contact-project"
                        rows={3}
                        value={project}
                        onChange={(e) => setProject(e.target.value)}
                        placeholder="Share your target workflow, timeline, or stack..."
                        className="mt-2 w-full resize-none border-b border-black/10 bg-transparent pb-2 text-[14px] text-[#141416] placeholder:text-[#a1a1aa] focus:border-[#ed3b1e] focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <input
                        ref={fileRef}
                        type="file"
                        className="hidden"
                        onChange={(e) =>
                          setAttachmentName(e.target.files?.[0]?.name ?? null)
                        }
                      />
                      <button
                        type="button"
                        onClick={() => fileRef.current?.click()}
                        className="inline-flex items-center gap-2 text-[13px] font-medium text-[#3f3f46] transition-colors hover:text-[#141416]"
                      >
                        <Paperclip className="h-4 w-4" aria-hidden="true" />
                        <span>{attachmentName ?? 'Add an Attachment'}</span>
                      </button>
                      {attachmentName && (
                        <button
                          type="button"
                          aria-label="Remove attachment"
                          onClick={() => {
                            setAttachmentName(null);
                            if (fileRef.current) fileRef.current.value = '';
                          }}
                          className="inline-flex items-center gap-1 text-[12px] text-[#71717a] hover:text-[#ed3b1e]"
                        >
                          <X className="h-3.5 w-3.5" />
                          <span>Remove</span>
                        </button>
                      )}
                    </div>

                    {error && (
                      <p
                        role="alert"
                        className="text-[13px] font-medium text-[#dc2626]"
                      >
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="tactile-btn-dark inline-flex min-h-[48px] w-full items-center justify-center rounded-full px-6 py-3 text-[14px] font-medium"
                    >
                      Submit Message
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative overflow-hidden px-4 pt-12 sm:px-6 lg:px-10 lg:pt-20">
        <div className="relative mx-auto flex max-w-[1320px] flex-col items-center">
          {/* Monumental gradient-faded wordmark stage */}
          <div className="relative flex min-h-[260px] w-full flex-col items-center justify-center sm:min-h-[340px] lg:min-h-[400px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-display text-[clamp(4.8rem,22vw,19.5rem)] font-semibold leading-[0.85] tracking-[-0.045em] text-transparent bg-clip-text bg-gradient-to-b from-[#d4d4d8] via-[#e4e4e7]/80 to-transparent"
            >
              AgenAI
            </div>

            {/* Centered glossy obsidian emblem + copy */}
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="obsidian-icon-tile flex h-16 w-16 items-center justify-center rounded-[20px] shadow-[0_18px_36px_-12px_rgba(0,0,0,0.45),0_1px_0_rgba(255,255,255,0.2)_inset] sm:h-[74px] sm:w-[74px] sm:rounded-[22px]">
                <BrandMark tone="light" size="lg" />
              </div>

              <p className="mt-5 font-display text-[19px] font-medium leading-[1.3] tracking-[-0.025em] text-[#141416] sm:text-[22px]">
                Get connected
                <span className="block">with AgenAI on social</span>
              </p>
              <p className="mt-2 text-[13px] text-[#71717a]">
                Don’t miss our new updates!
              </p>
            </div>
          </div>

          {/* Bottom tactile social tile row echoing screenshot edge cards */}
          <div className="relative z-10 mt-6 grid w-full max-w-[1160px] grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-5">
            {[
              {
                label: 'LinkedIn',
                handle: '@agenai-studio',
                href: 'https://linkedin.com',
                icon: Linkedin,
              },
              {
                label: 'GitHub',
                handle: 'agenai-labs',
                href: 'https://github.com',
                icon: Github,
              },
              {
                label: 'Website',
                handle: 'agenai.studio',
                href: '#home',
                icon: Globe,
              },
              {
                label: 'Email',
                handle: 'hello@agenai.studio',
                href: 'mailto:hello@agenai.studio',
                icon: Mail,
              },
            ].map(({ label, handle, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}
                className="group flex flex-col items-center justify-center rounded-t-[24px] border border-b-0 border-black/[0.05] bg-gradient-to-b from-white to-[#f6f6f7] px-5 pb-7 pt-7 text-center shadow-[0_-10px_28px_-18px_rgba(15,15,20,0.12),0_1px_0_rgba(255,255,255,0.95)_inset] transition-transform duration-200 hover:-translate-y-1 sm:rounded-t-[28px] sm:pb-9 sm:pt-8"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#f2f2f3] text-[#18181b] transition-colors group-hover:bg-[#141416] group-hover:text-white">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="mt-3.5 text-[14px] font-medium text-[#141416]">
                  {label}
                </span>
                <span className="mt-0.5 text-[12px] text-[#71717a]">
                  {handle}
                </span>
              </a>
            ))}
          </div>

          <div className="flex w-full max-w-[1160px] flex-col items-center justify-between gap-2 border-t border-black/[0.06] bg-white/60 px-6 py-4 text-[12px] text-[#71717a] sm:flex-row">
            <p>© {new Date().getFullYear()} AgenAI Studio. All rights reserved.</p>
            <p>Montréal, Canada · hello@agenai.studio</p>
          </div>
        </div>
      </footer>
    </>
  );
}
