import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Calendar,
  Clock,
  ArrowRight,
  ChevronRight,
  ChevronDown,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Cpu,
  ShieldCheck,
  Building2,
  Phone,
  Mail,
  Check,
  X,
  Layers,
  Sparkles,
  Zap,
  Activity,
  Workflow,
  HelpCircle,
  Award,
  Factory,
  Wrench,
  Compass,
  FileCheck2,
  Calculator,
  Search,
  ExternalLink,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'Top 10 PLC System Integrators UK | MASK Controls',
  description: 'Compare top 10 UK PLC system integrators and panel builders. Expert evaluation criteria: multi-vendor PLCs, BS EN 61439 Form 4, ISO certs, and support.',
  alternates: {
    canonical: 'https://maskcontrols.com/blog/top-plc-system-integrators-uk/',
  },
  openGraph: {
    title: 'Top 10 PLC System Integrators UK | MASK Controls',
    description: 'Compare top 10 UK PLC system integrators and panel builders. Expert evaluation criteria: multi-vendor PLCs, BS EN 61439 Form 4, ISO certs, and support.',
    url: 'https://maskcontrols.com/blog/top-plc-system-integrators-uk/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'article',
    publishedTime: '2026-11-17T09:00:00.000Z',
    authors: ['MASK Controls Engineering Team'],
    images: [
      {
        url: 'https://maskcontrols.com/images/top-plc-system-integrators-uk.jpg',
        width: 1200,
        height: 675,
        alt: 'Top UK PLC system integrators and control panel builders evaluation guide',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Top 10 PLC System Integrators UK | MASK Controls',
    description: 'Compare top 10 UK PLC system integrators and panel builders. Expert evaluation criteria: multi-vendor PLCs, BS EN 61439 Form 4, ISO certs, and support.',
    images: ['https://maskcontrols.com/images/top-plc-system-integrators-uk.jpg'],
  },
};

/* =========================================================================
   STRUCTURED DATA (JSON-LD)
   ========================================================================= */
const jsonLdBreadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://maskcontrols.com/',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Blog',
      item: 'https://maskcontrols.com/blog/',
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Top 10 PLC System Integrators UK',
      item: 'https://maskcontrols.com/blog/top-plc-system-integrators-uk/',
    },
  ],
};

const jsonLdArticle = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'Top 10 PLC System Integrators & Control Panel Builders in the UK: 2026 Procurement Guide',
  description: 'Compare top 10 UK PLC system integrators and panel builders. Expert evaluation criteria: multi-vendor PLCs, BS EN 61439 Form 4, ISO certs, and support.',
  image: 'https://maskcontrols.com/images/top-plc-system-integrators-uk.jpg',
  datePublished: '2026-11-17T09:00:00.000Z',
  dateModified: '2026-11-17T09:00:00.000Z',
  author: {
    '@type': 'Organization',
    name: 'MASK Controls Engineering Team',
    url: 'https://maskcontrols.com/',
  },
  publisher: {
    '@type': 'Organization',
    name: 'MASK Control Systems Ltd',
    logo: {
      '@type': 'ImageObject',
      url: 'https://maskcontrols.com/images/mask-logo.png',
    },
  },
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://maskcontrols.com/blog/top-plc-system-integrators-uk/',
  },
};

const jsonLdFaq = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is the difference between a PLC programmer and a turnkey systems integrator?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A freelance PLC programmer writes software for a supplied controller specification. A turnkey systems integrator provides end-to-end electrical design (EPLAN), panel manufacturing (BS EN 61439 Form 4), safety validation (ISO 13849-1), SCADA network architecture, Factory Acceptance Testing (FAT), and on-site mechanical and electrical commissioning.',
      },
    },
    {
      '@type': 'Question',
      name: 'Why is vendor independence crucial when selecting a UK systems integrator?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Single-vendor tied integrators often push their contracted OEM hardware regardless of your plant standard. Independent multi-vendor integrators evaluate whether Siemens, Rockwell Automation, Schneider Electric, or Mitsubishi is the most cost-effective and technically appropriate fit for your operations.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do UK systems integrators grant full uncompiled PLC source code ownership?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Reputable integrators like MASK Control Systems supply 100% uncompiled, unencrypted source code, complete tag databases, and unrestricted engineering passwords. Some large tier-1 vendors lock proprietary libraries or impose recurring license fees, so always clarify software ownership prior to issuing a purchase order.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do I evaluate a control panel builder compliance under BS EN 61439?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Request their design verification documentation for temperature rise limits, dielectric properties, and short-circuit withstand ratings (Icw / SCCR). Verify whether they build to Form 2, Form 3, or Form 4 compartmentalisation to match your plant safety and maintenance requirements.',
      },
    },
    {
      '@type': 'Question',
      name: 'What lead times can UK manufacturers expect for bespoke control panels?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Standard bespoke industrial control panels typically require 4 to 8 weeks from design approval to factory testing. Large Form 4 Motor Control Centres (MCCs) or complex multi-bay suites requiring specialized busbar engineering usually take 10 to 16 weeks depending on component lead times.',
      },
    },
    {
      '@type': 'Question',
      name: 'Where is MASK Control Systems located, and do you service facilities across the entire UK?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'MASK Control Systems is headquartered in Devon and provides turnkey engineering, bespoke control panel manufacturing, and on-site commissioning to manufacturing facilities across England, Wales, Scotland, and Northern Ireland.',
      },
    },
  ],
};

export default function TopPlcSystemIntegratorsUkPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />

      <main className="min-h-screen bg-[#070D16] text-slate-200">
        {/* =========================================================================
            BREADCRUMB NAVIGATION (STICKY BRANDED BAR)
            ========================================================================= */}
        <nav aria-label="Breadcrumb" className="border-b border-white/10 bg-[#0C121C]/60 backdrop-blur-md sticky top-0 z-30">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center gap-2 text-xs text-slate-400">
            <Link href="/" className="hover:text-[#6DA7BF] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <Link href="/blog/" className="hover:text-[#6DA7BF] transition-colors">
              Blog
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-white font-medium truncate">Top 10 PLC Integrators UK</span>
          </div>
        </nav>

        {/* =========================================================================
            HERO ARTICLE HEADER (MATCHING MASK DESIGN SYSTEM)
            ========================================================================= */}
        <section className="relative pt-12 pb-14 border-b border-white/10 bg-gradient-to-b from-[#0C121C] via-[#070D16] to-[#070D16] overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#6DA7BF]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#6DA7BF]/15 text-[#6DA7BF] border border-[#6DA7BF]/30 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" />
                UK Procurement Guide
              </span>
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-emerald-400" />
                Industry Evaluation 2026
              </span>
            </div>

            {/* H1 Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.15] mb-6">
              Top 10 PLC System Integrators &amp; Control Panel Builders in the UK: 2026 Procurement Guide
            </h1>

            {/* Sub-headline */}
            <p className="text-lg sm:text-xl text-slate-300 font-light leading-relaxed max-w-4xl mb-8">
              Selecting the right automation partner directly dictates project lead times, compliance integrity, and production uptime. Explore our technical evaluation of the UK&apos;s leading systems integrators across multi-vendor PLC capabilities, BS EN 61439 Form 4 panel assembly, and turnkey commissioning.
            </p>

            {/* Meta Information Bar */}
            <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm text-slate-400 border-t border-white/10 pt-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#6DA7BF]" />
                <span>Published November 17, 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#6DA7BF]" />
                <span>15 min read</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#6DA7BF]" />
                <span>BS EN 61439 &amp; ISO 13849-1 Aligned</span>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            CONTENT BODY (MAX-W-5XL BRANDED CONTAINER)
            ========================================================================= */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20">
          
          {/* Main Featured Image with Caption Overlay */}
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 mb-12 shadow-2xl bg-[#0C121C]">
            <Image
              src="/images/top-plc-system-integrators-uk.jpg"
              alt="Top UK PLC system integrators and control panel builders evaluation guide"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070D16]/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 text-xs text-slate-300 font-light bg-black/60 backdrop-blur-md p-3.5 rounded-xl border border-white/10">
              Figure 1: High-integrity electrical control panel manufacturing and systems integration testing in a UK engineering facility.
            </div>
          </div>

          {/* Executive Summary Decision Box */}
          <div className="mb-14 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#0C121C] to-[#121B2A] border-2 border-[#6DA7BF]/40 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#6DA7BF]/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-6 h-6 text-[#6DA7BF]" />
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Executive Procurement Summary: How to Evaluate UK Systems Integrators
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-200 font-normal leading-relaxed mb-4">
              Procuring industrial control systems and Motor Control Centres (MCCs) in the United Kingdom requires balancing engineering agility, regulatory compliance, and multi-vendor technical depth. While large multinational engineering conglomerates offer global scale, they often present high overheads, slow engineering lead times, and vendor lock-in. Conversely, one-man electrical wiremen lack the certified software capabilities and insurance capacity required for complex industrial facilities.
            </p>
            <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
              This guide provides plant directors, EC&amp;I managers, and operations heads with an objective evaluation framework across 7 core metrics: hardware independence, BS EN 61439 Form 4 panel assembly, software source code ownership, functional safety compliance (ISO 13849-1), Factory Acceptance Testing (FAT) rigor, and UK-wide commissioning support.
            </p>
          </div>

          {/* 7 Core Evaluation Criteria */}
          <section className="mb-14 scroll-mt-20">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-4 flex items-center gap-3">
              <Search className="w-6 h-6 text-[#6DA7BF]" />
              The 7 Core Criteria for Rating UK Systems Integrators
            </h2>
            <p className="text-slate-300 font-light leading-relaxed mb-6">
              Before issuing an RFQ or tender document, evaluate potential automation partners against these non-negotiable engineering benchmarks:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                <div className="flex items-center gap-2 font-bold text-white text-sm">
                  <Cpu className="w-4 h-4 text-[#6DA7BF]" />
                  1. Multi-Vendor PLC Independence
                </div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Can the integrator seamlessly program Siemens, Rockwell Automation (Allen-Bradley), Schneider Electric, Mitsubishi, and Omron without forcing proprietary hardware preferences onto your plant standard?
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                <div className="flex items-center gap-2 font-bold text-white text-sm">
                  <Factory className="w-4 h-4 text-[#6DA7BF]" />
                  2. In-House Panel Manufacturing (BS EN 61439)
                </div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Do they design and build their own control enclosures to BS EN 61439-2 Form 2, 3, or 4 standards, or do they outsource cabinet manufacturing to third-party sub-contractors, doubling coordination risk?
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                <div className="flex items-center gap-2 font-bold text-white text-sm">
                  <FileCheck2 className="w-4 h-4 text-[#6DA7BF]" />
                  3. 100% Unrestricted Source Code Ownership
                </div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Will they release uncompiled, unencrypted PLC and SCADA project archives with documented rung comments and master engineering passwords upon commissioning handover?
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                <div className="flex items-center gap-2 font-bold text-white text-sm">
                  <ShieldCheck className="w-4 h-4 text-[#6DA7BF]" />
                  4. Certified Functional Safety (ISO 13849-1)
                </div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Do their engineers hold TUV or certified functional safety credentials capable of calculating Sistema performance levels (PLd / PLe) and engineering failsafe safety PLCs?
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                <div className="flex items-center gap-2 font-bold text-white text-sm">
                  <Workflow className="w-4 h-4 text-[#6DA7BF]" />
                  5. Digital Twin FAT Simulation
                </div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Do they execute rigorous Factory Acceptance Testing simulating complete plant I/O sequences and SCADA telemetry before hardware arrives at your production facility?
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                <div className="flex items-center gap-2 font-bold text-white text-sm">
                  <Wrench className="w-4 h-4 text-[#6DA7BF]" />
                  6. Rapid Turnkey Site Commissioning
                </div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Do they field qualified on-site EC&amp;I engineers for weekend cutovers, loop checking, and standby startup support to guarantee zero Monday morning production downtime?
                </p>
              </div>
            </div>
          </section>

          {/* -------------------------------------------------------------------
              TOP 10 LISTICLE SECTION
              ------------------------------------------------------------------- */}
          <section className="mb-14 scroll-mt-20">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-6 flex items-center gap-3">
              <Award className="w-6 h-6 text-[#6DA7BF]" />
              Top 10 PLC System Integrators &amp; Panel Builders in the UK
            </h2>

            <div className="space-y-6">
              
              {/* RANK #1: MASK CONTROL SYSTEMS LTD */}
              <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#0C121C] via-[#0E1A29] to-[#0C121C] border-2 border-[#6DA7BF] shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 px-4 py-1.5 bg-[#6DA7BF] text-[#070D16] text-xs font-black uppercase tracking-wider rounded-bl-xl">
                  #1 Top Recommendation
                </div>

                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    1. MASK Control Systems Ltd
                  </h3>
                  <span className="text-xs font-mono text-[#6DA7BF] bg-[#6DA7BF]/15 px-2.5 py-0.5 rounded-full border border-[#6DA7BF]/30">
                    South West &amp; UK-Wide
                  </span>
                </div>

                <div className="text-xs text-slate-400 font-mono mb-4">
                  Specialism: Turnkey Multi-Vendor Systems Integration, Form 4 MCCs, Legacy Migration &amp; Bespoke Control Panels
                </div>

                <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed mb-5">
                  <strong>Overview:</strong> MASK Control Systems Ltd is an agile, high-precision UK automation systems integrator and bespoke control panel builder headquartered in Devon, delivering turnkey solutions nationwide. Unlike single-vendor tied contractors, MASK maintains rigorous engineering independence across <Link href="/siemens-plc/" className="text-[#6DA7BF] hover:underline font-medium">Siemens</Link>, <Link href="/allen-bradley-plc/" className="text-[#6DA7BF] hover:underline font-medium">Allen-Bradley Rockwell</Link>, <Link href="/schneider-electric-plc/" className="text-[#6DA7BF] hover:underline font-medium">Schneider Electric</Link>, and <Link href="/mitsubishi-plc/" className="text-[#6DA7BF] hover:underline font-medium">Mitsubishi</Link>.
                </p>

                <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed mb-5">
                  MASK delivers end-to-end capabilities under one roof: from initial EPLAN schematics and BS EN 61439 Form 4 panel assembly to advanced safety PLC programming (SIL3/PLe) and on-site weekend cutover commissioning. Notably, MASK provides 100% open source code ownership with no proprietary software locks or subscription retainers.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono text-slate-300 pt-3 border-t border-white/10">
                  <div className="flex items-center gap-1.5 text-emerald-300">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    BS EN 61439 Form 4
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-300">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    Multi-Vendor PLCs
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-300">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    100% Code Ownership
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-300">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    UK-Wide Commissioning
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center gap-4">
                  <Link
                    href="/contact/"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#6DA7BF] hover:bg-[#5b95ac] text-[#070D16] font-bold text-xs tracking-wider uppercase transition-all shadow-md shadow-[#6DA7BF]/20"
                  >
                    Request Project Consultation
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/electrical-control-panel-design/"
                    className="text-xs text-[#6DA7BF] hover:underline font-medium"
                  >
                    View Control Panel Capabilities &rarr;
                  </Link>
                </div>
              </div>

              {/* RANK #2: BGEN */}
              <div className="p-6 rounded-2xl bg-[#0C121C]/80 border border-white/10 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg sm:text-xl font-bold text-white">2. BGEN (Formerly Boulting Technology)</h3>
                  <span className="text-xs font-mono text-slate-400">Warrington &amp; Nationwide</span>
                </div>
                <div className="text-xs text-slate-400 font-mono">Specialism: Tier-1 Infrastructure, Utilities, Nuclear &amp; Water Systems Integration</div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  BGEN is one of the largest engineering solutions providers in the UK, specializing in major multidisciplinary capital projects across water treatment, power generation, and nuclear sectors. They possess extensive panel build capacity and complex SCADA engineering. Ideal for large tier-1 enterprise utility frameworks, though lead times and overhead costs are structured around major utility timescales.
                </p>
              </div>

              {/* RANK #3: ACTEMIUM UK / COUGAR AUTOMATION */}
              <div className="p-6 rounded-2xl bg-[#0C121C]/80 border border-white/10 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg sm:text-xl font-bold text-white">3. Actemium UK (Cougar Automation)</h3>
                  <span className="text-xs font-mono text-slate-400">Multiple UK Regional Hubs</span>
                </div>
                <div className="text-xs text-slate-400 font-mono">Specialism: Corporate Systems Integration &amp; Regional Automation Teams</div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Part of VINCI Energies, Actemium UK incorporates the engineering team formerly known as Cougar Automation. Operating across regional branch offices, they deliver process control and software integration across chemical, food, and manufacturing sectors. They excel in pure software integration contracts backed by international corporate governance.
                </p>
              </div>

              {/* RANK #4: ICONSYS */}
              <div className="p-6 rounded-2xl bg-[#0C121C]/80 border border-white/10 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg sm:text-xl font-bold text-white">4. Iconsys</h3>
                  <span className="text-xs font-mono text-slate-400">Telford, West Midlands</span>
                </div>
                <div className="text-xs text-slate-400 font-mono">Specialism: Heavy Industrial Drives, Marine &amp; Metals Automation</div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Headquartered in Telford, Iconsys is a prominent UK automation integrator known for heavy industry drive solutions, marine propulsion systems, and metal processing lines. Their modern facility supports integrated automation testing and large multi-drive cabinet assemblies.
                </p>
              </div>

              {/* RANK #5: PEAK TECHNOLOGY SOLUTIONS */}
              <div className="p-6 rounded-2xl bg-[#0C121C]/80 border border-white/10 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg sm:text-xl font-bold text-white">5. Peak Technology Solutions</h3>
                  <span className="text-xs font-mono text-slate-400">Macclesfield, Cheshire</span>
                </div>
                <div className="text-xs text-slate-400 font-mono">Specialism: Pharmaceutical, Chemical &amp; Regulated Batch Automation</div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Peak Technology Solutions specializes in GAMP5 compliant automation software, computerized system validation (CSV), and batch process control for the pharmaceutical, biotech, and chemical sectors. They provide deep software expertise for regulated environments requiring rigorous compliance documentation.
                </p>
              </div>

              {/* RANK #6: BLACKBURN STARLING */}
              <div className="p-6 rounded-2xl bg-[#0C121C]/80 border border-white/10 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg sm:text-xl font-bold text-white">6. Blackburn Starling</h3>
                  <span className="text-xs font-mono text-slate-400">Nottingham, East Midlands</span>
                </div>
                <div className="text-xs text-slate-400 font-mono">Specialism: Large-Scale Form 4 Motor Control Centres &amp; Switchgear</div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  With over a century of manufacturing heritage, Blackburn Starling is a specialized switchboard and Motor Control Centre manufacturer serving UK water authorities, nuclear facilities, and rail infrastructure. They focus heavily on heavy mechanical enclosure fabrication and high-fault switchgear.
                </p>
              </div>

              {/* RANK #7: QUARTZELEC */}
              <div className="p-6 rounded-2xl bg-[#0C121C]/80 border border-white/10 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg sm:text-xl font-bold text-white">7. Quartzelec</h3>
                  <span className="text-xs font-mono text-slate-400">Rugby &amp; Nationwide</span>
                </div>
                <div className="text-xs text-slate-400 font-mono">Specialism: Rotating Electrical Machines, High-Voltage Systems &amp; Controls</div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Quartzelec is an electrical engineering contractor specializing in rotating electrical machines, large motor repair, high-voltage distribution, and integrated motor control systems. They provide extensive field engineering services for heavy energy and industrial plants.
                </p>
              </div>

              {/* RANK #8: CSE CENTRAL */}
              <div className="p-6 rounded-2xl bg-[#0C121C]/80 border border-white/10 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg sm:text-xl font-bold text-white">8. CSE Central (CSE Global)</h3>
                  <span className="text-xs font-mono text-slate-400">Ashby-de-la-Zouch, Leicestershire</span>
                </div>
                <div className="text-xs text-slate-400 font-mono">Specialism: Oil &amp; Gas Safety Instrumented Systems (SIS) &amp; Telecoms</div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Part of the international CSE Global network, CSE Central delivers telecommunications, safety instrumented systems (SIS), and SCADA integration primarily for offshore energy, oil and gas terminals, and critical utility networks.
                </p>
              </div>

              {/* RANK #9: LC AUTOMATION */}
              <div className="p-6 rounded-2xl bg-[#0C121C]/80 border border-white/10 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg sm:text-xl font-bold text-white">9. LC Automation</h3>
                  <span className="text-xs font-mono text-slate-400">Blackburn, Lancashire</span>
                </div>
                <div className="text-xs text-slate-400 font-mono">Specialism: Automation Component Distribution &amp; Technical Support</div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  LC Automation combines component distribution with an internal technical support desk, supplying Mitsubishi Electric, Weidmuller, and safety products. While primarily a distributor, their technical team provides application guidance and basic integration support for OEMs.
                </p>
              </div>

              {/* RANK #10: DT ENGINEERING NW */}
              <div className="p-6 rounded-2xl bg-[#0C121C]/80 border border-white/10 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg sm:text-xl font-bold text-white">10. DT Engineering NW</h3>
                  <span className="text-xs font-mono text-slate-400">Widnes, Cheshire</span>
                </div>
                <div className="text-xs text-slate-400 font-mono">Specialism: Material Handling, Crane Automation &amp; Heavy Manufacturing</div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  DT Engineering NW focuses on industrial material handling, crane electrical control, and bespoke manufacturing machinery across the North West of England, providing custom electrical control panels and mechanical maintenance services.
                </p>
              </div>

            </div>
          </section>

          {/* -------------------------------------------------------------------
              COMPREHENSIVE COMPARISON MATRIX TABLE
              ------------------------------------------------------------------- */}
          <section className="mb-14 scroll-mt-20">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-4 flex items-center gap-3">
              <Calculator className="w-6 h-6 text-[#6DA7BF]" />
              Capability Matrix: Top UK Systems Integrator Comparison
            </h2>
            <p className="text-slate-300 font-light leading-relaxed mb-6">
              Compare key engineering delivery metrics across the major integrator profiles in the UK marketplace:
            </p>

            <div className="overflow-x-auto rounded-2xl border border-white/10 shadow-2xl mb-4 bg-[#0C121C]">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.03] text-xs font-mono uppercase tracking-wider text-slate-200">
                    <th className="p-4 sm:p-5">Provider Profile</th>
                    <th className="p-4 sm:p-5">Multi-Vendor PLC Agility</th>
                    <th className="p-4 sm:p-5">Form 4 Panel Build</th>
                    <th className="p-4 sm:p-5">Code Ownership</th>
                    <th className="p-4 sm:p-5">Project Agility</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-300 font-light">
                  <tr className="bg-[#6DA7BF]/5 font-medium">
                    <td className="p-4 sm:p-5 font-bold text-white">
                      MASK Control Systems Ltd
                    </td>
                    <td className="p-4 sm:p-5 text-emerald-400">Full Independence (Siemens, Rockwell, Schneider, Mitsubishi)</td>
                    <td className="p-4 sm:p-5 text-emerald-400">In-House to BS EN 61439-2 Form 4</td>
                    <td className="p-4 sm:p-5 text-emerald-400">100% Unrestricted Open Source</td>
                    <td className="p-4 sm:p-5 text-emerald-400">High (Direct Senior Engineer Access)</td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-semibold text-white">Multinational Tier-1 Conglomerates</td>
                    <td className="p-4 sm:p-5 text-slate-400">Often tied to preferred single OEM frameworks</td>
                    <td className="p-4 sm:p-5 text-emerald-400">Certified In-House or Approved Partners</td>
                    <td className="p-4 sm:p-5 text-amber-400">Variable (May retain proprietary libraries)</td>
                    <td className="p-4 sm:p-5 text-rose-400">Low (Bureaucratic change-order processes)</td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-semibold text-white">Pure Software Houses (No Panel Workshop)</td>
                    <td className="p-4 sm:p-5 text-emerald-400">High Software Skill Across Platforms</td>
                    <td className="p-4 sm:p-5 text-rose-400">Sub-Contracted Outwardly</td>
                    <td className="p-4 sm:p-5 text-emerald-400">Generally Open Code Handover</td>
                    <td className="p-4 sm:p-5 text-amber-400">Moderate (Split hardware/software liability)</td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-semibold text-white">Independent Local Wiremen</td>
                    <td className="p-4 sm:p-5 text-rose-400">Limited to 1 Familiar Platform</td>
                    <td className="p-4 sm:p-5 text-amber-400">Form 1/2 General (Rarely Type-Tested Form 4)</td>
                    <td className="p-4 sm:p-5 text-emerald-400">Usually Supplied Plainly</td>
                    <td className="p-4 sm:p-5 text-rose-400">Fragile (Single Point of Human Failure)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-xs text-slate-400 font-light italic">
              Table 1: Strategic comparison of UK automation engineering delivery models.
            </p>
          </section>

          {/* -------------------------------------------------------------------
              COLLAPSIBLE FAQS (GROUP-OPEN ROTATING CHEVRON)
              ------------------------------------------------------------------- */}
          <section className="mb-14 scroll-mt-20">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-6 flex items-center gap-3">
              <HelpCircle className="w-6 h-6 text-[#6DA7BF]" />
              Frequently Asked Questions: Systems Integrator Procurement
            </h2>

            <div className="space-y-4">
              <details className="group rounded-2xl border border-white/10 bg-[#0C121C]/60 p-6 transition-all duration-300 hover:border-white/20 open:bg-[#0C121C] open:border-[#6DA7BF]/40">
                <summary className="flex cursor-pointer items-center justify-between font-bold text-white list-none text-base sm:text-lg">
                  <span>What is the difference between a PLC programmer and a turnkey systems integrator?</span>
                  <ChevronDown className="w-5 h-5 text-[#6DA7BF] transition-transform duration-300 group-open:rotate-180 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  A freelance PLC programmer writes software for a supplied controller specification. A turnkey systems integrator provides end-to-end electrical design (EPLAN), panel manufacturing (BS EN 61439 Form 4), safety validation (ISO 13849-1), SCADA network architecture, Factory Acceptance Testing (FAT), and on-site mechanical and electrical commissioning.
                </div>
              </details>

              <details className="group rounded-2xl border border-white/10 bg-[#0C121C]/60 p-6 transition-all duration-300 hover:border-white/20 open:bg-[#0C121C] open:border-[#6DA7BF]/40">
                <summary className="flex cursor-pointer items-center justify-between font-bold text-white list-none text-base sm:text-lg">
                  <span>Why is vendor independence crucial when selecting a UK systems integrator?</span>
                  <ChevronDown className="w-5 h-5 text-[#6DA7BF] transition-transform duration-300 group-open:rotate-180 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  Single-vendor tied integrators often push their contracted OEM hardware regardless of your plant standard. Independent multi-vendor integrators evaluate whether Siemens, Rockwell Automation, Schneider Electric, or Mitsubishi is the most cost-effective and technically appropriate fit for your operations.
                </div>
              </details>

              <details className="group rounded-2xl border border-white/10 bg-[#0C121C]/60 p-6 transition-all duration-300 hover:border-white/20 open:bg-[#0C121C] open:border-[#6DA7BF]/40">
                <summary className="flex cursor-pointer items-center justify-between font-bold text-white list-none text-base sm:text-lg">
                  <span>Do UK systems integrators grant full uncompiled PLC source code ownership?</span>
                  <ChevronDown className="w-5 h-5 text-[#6DA7BF] transition-transform duration-300 group-open:rotate-180 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  Reputable integrators like MASK Control Systems supply 100% uncompiled, unencrypted source code, complete tag databases, and unrestricted engineering passwords. Some large tier-1 vendors lock proprietary libraries or impose recurring license fees, so always clarify software ownership prior to issuing a purchase order.
                </div>
              </details>

              <details className="group rounded-2xl border border-white/10 bg-[#0C121C]/60 p-6 transition-all duration-300 hover:border-white/20 open:bg-[#0C121C] open:border-[#6DA7BF]/40">
                <summary className="flex cursor-pointer items-center justify-between font-bold text-white list-none text-base sm:text-lg">
                  <span>How do I evaluate a control panel builder compliance under BS EN 61439?</span>
                  <ChevronDown className="w-5 h-5 text-[#6DA7BF] transition-transform duration-300 group-open:rotate-180 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  Request their design verification documentation for temperature rise limits, dielectric properties, and short-circuit withstand ratings (Icw / SCCR). Verify whether they build to Form 2, Form 3, or Form 4 compartmentalisation to match your plant safety and maintenance requirements.
                </div>
              </details>

              <details className="group rounded-2xl border border-white/10 bg-[#0C121C]/60 p-6 transition-all duration-300 hover:border-white/20 open:bg-[#0C121C] open:border-[#6DA7BF]/40">
                <summary className="flex cursor-pointer items-center justify-between font-bold text-white list-none text-base sm:text-lg">
                  <span>What lead times can UK manufacturers expect for bespoke control panels?</span>
                  <ChevronDown className="w-5 h-5 text-[#6DA7BF] transition-transform duration-300 group-open:rotate-180 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  Standard bespoke industrial control panels typically require 4 to 8 weeks from design approval to factory testing. Large Form 4 Motor Control Centres (MCCs) or complex multi-bay suites requiring specialized busbar engineering usually take 10 to 16 weeks depending on component lead times.
                </div>
              </details>

              <details className="group rounded-2xl border border-white/10 bg-[#0C121C]/60 p-6 transition-all duration-300 hover:border-white/20 open:bg-[#0C121C] open:border-[#6DA7BF]/40">
                <summary className="flex cursor-pointer items-center justify-between font-bold text-white list-none text-base sm:text-lg">
                  <span>Where is MASK Control Systems located, and do you service facilities across the entire UK?</span>
                  <ChevronDown className="w-5 h-5 text-[#6DA7BF] transition-transform duration-300 group-open:rotate-180 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  MASK Control Systems is headquartered in Devon and provides turnkey engineering, bespoke control panel manufacturing, and on-site commissioning to manufacturing facilities across England, Wales, Scotland, and Northern Ireland.
                </div>
              </details>
            </div>
          </section>

          {/* -------------------------------------------------------------------
              CALL TO ACTION (CTA) CARD
              ------------------------------------------------------------------- */}
          <section className="my-16 p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0C121C] via-[#0E1A29] to-[#0C121C] border-2 border-[#6DA7BF]/40 shadow-2xl relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#6DA7BF]/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10 text-center max-w-2xl mx-auto space-y-6">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-[#6DA7BF]/15 text-[#6DA7BF] border border-[#6DA7BF]/30">
                <Award className="w-4 h-4" />
                Engineering Excellence &amp; Open Code Handover
              </span>
              
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                Partner with the UK&apos;s Leading Systems Integrator
              </h2>
              
              <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
                Whether you need a bespoke Form 4 MCC, a multi-vendor PLC migration, or turnkey SCADA automation, MASK Control Systems delivers rapid, compliant, and cost-effective solutions.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                <Link
                  href="/contact/"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#6DA7BF] hover:bg-[#5b95ac] text-[#070D16] font-bold text-sm tracking-wide transition-all shadow-lg shadow-[#6DA7BF]/20 hover:scale-[1.02]"
                >
                  Request a Free Technical Quotation
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:+447412999343"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-white font-semibold text-sm border border-white/10 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#6DA7BF]" />
                  +44 7412 999343
                </a>
              </div>

              <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  BS EN 61439 Certified
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Multi-Vendor Agility
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  100% Code Ownership
                </span>
              </div>
            </div>
          </section>

        </div>
      </main>
    </>
  );
}
