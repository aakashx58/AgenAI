# AgenAI — Landing Page

A high-craft, responsive agency landing page for **AgenAI** built with Next.js 15 (App Router), React 19, Tailwind CSS v4, Motion, and Lenis smooth scrolling.

<img width="2608" height="1496" alt="Macbook-Air-localhost (8)" src="https://github.com/user-attachments/assets/16afe03e-86a0-4a7e-b017-9159c8b0db16" />

## Features

- **Hero & Navigation**: Floating three-zone pill navbar with active section highlighting, mobile drawer, fluid abstract backdrop, tactile dual CTAs, and bottom scroll notch.
- **About & Services**: Asymmetric bento grid with an interactive HTML5 canvas dotted globe highlighting Montréal, Trustpilot rating card, lead quote card, partner brand strip, and expandable 4-service accordion.
- **Featured Works & Process**: Spotlight hardware showcase, 4 case-study cards opening an interactive detail modal, and a horizontal snap-scroll process carousel.
- **Benefits, Features & Tools**: 2×2 tactile bento grid, hub-and-spoke feature showcase centered around the AgenAI badge, and orbiting AI stack tiles.
- **Dark Showcase Monolith**: Obsidian section with sculpted top and bottom notches featuring the team squad grid, rotating statistics slider, interactive awards rows, and a 3-slide client testimonials carousel with live outcome bars.
- **Pricing, FAQs & Contact**: Interactive annual/quarterly billing toggle updating prices live and pre-filling inquiries, expandable FAQ accordion, validated contact form with file attachment selection, and copy-to-clipboard contact info.
- **Footer & Scrolling**: Monumental gradient-faded `AgenAI` wordmark footer with centered glossy emblem and tactile social cards, Lenis momentum scrolling across the page and anchor links, and a custom WebKit/Firefox scrollbar.

## Tech Stack

- **Framework**: Next.js 15 (`app/` App Router, `output: 'standalone'`)
- **UI & Styling**: React 19, TypeScript, Tailwind CSS v4
- **Animation & Icons**: `motion` (`motion/react`), `lucide-react`
- **Smooth Scrolling**: `lenis`
- **Fonts**: Plus Jakarta Sans & DM Sans (via `next/font/google`)

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables (optional)**

   Copy `.env.example` to `.env.local` if you plan to wire server-side API routes or custom URLs:

   ```bash
   cp .env.example .env.local
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Next.js development server on port 3000 |
| `npm run build` | Build the production application |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint across the project |
| `npm run clean` | Remove Next.js build cache (`.next`) |

## Project Structure

```text
app/
  globals.css                       # Tailwind v4 theme, tactile surfaces, scrollbar, Lenis rules
  layout.tsx                        # Fonts, metadata, and SmoothScrollProvider wrapper
  page.tsx                          # Home page assembling all landing sections
components/
  AboutServicesSection.tsx          # About bento, brand strip, and Services accordion
  BenefitsFeaturesToolsSection.tsx  # Benefits bento, hub-and-spoke features, and tools band
  BrandMark.tsx                     # Pure CSS geometric emblem and section label
  DarkShowcaseSection.tsx           # Team squad, stats slider, awards, and testimonials
  DottedGlobe.tsx                   # High-DPI canvas dotted hemisphere globe
  HeroSection.tsx                   # Hero panel with abstract wave artwork and CTAs
  Navbar.tsx                        # Floating pill navigation bar with scroll spy
  PricingFaqContactSection.tsx      # Pricing toggle, FAQs, contact form, and footer
  SmoothScrollProvider.tsx          # Lenis smooth scrolling and anchor link integration
  WorksProcessSection.tsx           # Case studies, detail modal, and process carousel
public/images/                      # Local high-resolution visual assets
.vscode/launch.json                 # VS Code debugging configurations
```

## Debugging in VS Code

A `.vscode/launch.json` file is included with server-side, client-side, and full-stack Next.js debugging presets. Open the **Run and Debug** panel in VS Code, choose **Next.js: debug full stack**, and press `F5`.
