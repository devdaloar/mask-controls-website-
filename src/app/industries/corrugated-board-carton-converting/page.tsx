import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ShieldAlert,
  Cpu,
  Layers,
  Activity,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Phone,
  Mail,
  ChevronDown,
  Gauge,
  Factory,
  Cog,
  Wrench,
  Binary,
  Workflow,
  Sparkles,
  BarChart3,
  Zap,
  RotateCw,
  FileCheck2,
  ShieldCheck,
  RefreshCw,
  Check,
  X,
  HelpCircle,
  Clock,
  Building2,
  Boxes,
  Sliders,
  Scale,
  Package,
  Scissors,
  Split,
  Timer,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'Corrugated & Carton Automation UK | MASK Controls',
  description: 'High-speed corrugator line automation, flexo folder gluers, rotary die-cutters, and bundle strapping controls for UK packaging plants under BS EN 1010.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/corrugated-board-carton-converting/',
  },
  openGraph: {
    title: 'Corrugated & Carton Automation UK | MASK Controls',
    description: 'High-speed corrugator line automation, flexo folder gluers, rotary die-cutters, and bundle strapping controls for UK packaging plants under BS EN 1010.',
    url: 'https://maskcontrols.com/industries/corrugated-board-carton-converting/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/corrugated-board-carton-converting.jpg',
        width: 1200,
        height: 675,
        alt: 'High-speed corrugator dry-end line and automated flexo folder gluer converting system',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Corrugated & Carton Automation UK | MASK Controls',
    description: 'High-speed corrugator line automation, flexo folder gluers, rotary die-cutters, and bundle strapping controls for UK packaging plants under BS EN 1010.',
    images: ['https://maskcontrols.com/images/corrugated-board-carton-converting.jpg'],
  },
};

/* =========================================================================
   STRUCTURED DATA (JSON-LD)
   ========================================================================= */
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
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
          name: 'Industries',
          item: 'https://maskcontrols.com/industries/',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Commercial Packaging & Cartoning',
          item: 'https://maskcontrols.com/industries/commercial-packaging-cartoning/',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Corrugated Board & Carton Converting',
          item: 'https://maskcontrols.com/industries/corrugated-board-carton-converting/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/corrugated-board-carton-converting/#service',
      name: 'Corrugated Board & Carton Converting Automation',
      provider: {
        '@type': 'EngineeringService',
        name: 'MASK Control Systems Ltd',
        url: 'https://maskcontrols.com/',
        telephone: '+44 7412 999343',
        email: 'sales@maskcontrols.com',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Unit 11, Simmonds Place, Kingsmill Industrial Estate, Saunders Way',
          addressLocality: 'Cullompton',
          addressRegion: 'Devon',
          postalCode: 'EX15 1BS',
          addressCountry: 'GB',
        },
      },
      serviceType: 'Corrugator Line Control, Flexo Folder Gluer Retrofits & Rotary Die Cutter Motion Systems',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Corrugated & Carton Converting Engineering Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Corrugator Dry-End Flying Cutoff & Slitter-Scorer Synchronization Automation',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Multi-Axis Electronic Camming Retrofits for Flexo Folder Gluers (FFG)',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Rotary Die Cutter (RDC) Anvil Cylinder Speed Equalization Controls',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'WIP Intralogistics, Pre-Feeder Synchronization & Automatic Load Former Palletising',
            },
          },
        ],
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How does electronic camming eliminate mechanical gear backlash on flexo folder gluers?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We replace cumbersome mechanical line shafts and gearboxes with dedicated multi-axis servo drives synchronized across an ultra-fast fieldbus network like Profinet IRT or EtherCAT. The motion controller interpolates virtual master positions in real time, executing millisecond phase shifts for print register, folding, and slotting without mechanical wear, backlash, or speed droop.',
          },
        },
        {
          '@type': 'Question',
          name: 'What mechanisms prevent jam-ups and flute crushing on high-speed corrugator dry ends?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Our automation architecture employs continuous ultrasonic sheet tension monitoring, laser speed encoders, and pneumatic dancer roll closed-loop PID control. During high-speed order changeovers, the flying shear knife accelerates to match web transit speed exactly, achieving zero-speed differential cuts that prevent sheet buckling and edge delamination.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do anvil cylinder trim controls improve rotary die cut quality and extend urethane life?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We integrate precision variable speed micro-trim controllers that automatically measure and compensate for urethane blanket diameter shrinkage as the anvil surface is ground down. By dynamically adjusting the ratio between the die cylinder and anvil cylinder drives, we maintain true peripheral speed matching, yielding clean die cuts and extending blanket lifespan by up to 35%.',
          },
        },
        {
          '@type': 'Question',
          name: 'How are rapid order changeovers achieved on modern carton converting lines?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We implement centralized recipe management through automated servo positioning of feed gates, side guides, print cylinders, folding rails, and counter ejectors. When an operator selects a new SKU or CAD profile, all physical axes re-index simultaneously within 90 seconds, slashing setup waste and scrap board.',
          },
        },
        {
          '@type': 'Question',
          name: 'What functional safety standards apply to corrugator and converting machinery?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'All installations comply strictly with BS EN 1010-1 and BS EN 1010-2 (Safety of printing and paper converting machines) alongside BS EN ISO 13849-1 Cat 4 / PLe. We engineer trapped-key interlocks, category 4 safety light curtains, zero-speed safety monitoring on heavy rotating cylinders, and dual-channel pneumatic dump valves.',
          },
        },
      ],
    },
  ],
};

export default function CorrugatedBoardCartonConvertingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* =========================================
          HERO SECTION (ENTERPRISE B2B ARCHITECTURE)
      ========================================= */}
      <section className="relative bg-[#070D16] text-white pt-28 pb-20 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src="/images/corrugated-board-carton-converting.jpg"
            alt="High-speed corrugator dry-end line and automated flexo folder gluer converting system"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070D16] via-[#070D16]/90 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                <Package className="w-3.5 h-3.5 text-cyan-400" />
                <span>Converting Automation &bull; High-Speed Corrugators &amp; Flexo Folder Gluers</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
                Corrugated Board &amp; Carton Converting Automation Systems
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-[#6DA7BF]" />
                  15 min read
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  BS EN 1010 &amp; ISO 13849-1 Cat 4 / PLe
                </span>
                <span className="flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 text-cyan-400" />
                  Profinet IRT &amp; EtherCAT Motion Sync
                </span>
              </div>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
                High-speed wet-end and dry-end corrugator automation, multi-axis electronic camming retrofits for flexo folder gluers (FFG), rotary die-cutter synchronization, and intelligent WIP conveyor logistics. Engineered for UK packaging converters demanding rapid order changeovers, sub-millimetre dimensional accuracy, and zero mechanical downtime.
              </p>

              {/* 4 KPI Metric Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-white tracking-tight">450 bpm</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Box Output Speed</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-cyan-400 tracking-tight">&plusmn;0.25 mm</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Die Cut Accuracy</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-emerald-400 tracking-tight">&lt; 90 sec</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">SKU Changeover</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-[#6DA7BF] tracking-tight">Cat 4 / PLe</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Machine Safety</div>
                </div>
              </div>

              {/* Action CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <Link
                  href="/contact/"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#6DA7BF] text-[#070D16] font-bold text-sm hover:bg-[#89bdd2] transition-colors shadow-lg shadow-[#6DA7BF]/20"
                >
                  <span>Request Technical Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:+447412999343"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-white/20 bg-white/[0.05] text-white font-semibold text-sm hover:bg-white/10 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#6DA7BF]" />
                  <span>Call Lead Engineer: +44 7412 999343</span>
                </a>
              </div>
            </div>

            {/* Right Engineering Specs Floating Card */}
            <div className="lg:col-span-4">
              <div className="bg-[#0D1522]/90 border border-white/15 rounded-2xl p-6 backdrop-blur-md shadow-2xl relative">
                <div className="flex items-center gap-2 text-cyan-400 mb-4 pb-3 border-b border-white/10">
                  <Cog className="w-5 h-5" />
                  <h3 className="font-bold text-sm tracking-wide text-white uppercase">
                    Engineering Specifications
                  </h3>
                </div>

                <dl className="space-y-3.5 text-xs">
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Safety Standard:</dt>
                    <dd className="text-white font-mono font-semibold">BS EN 1010 / ISO 13849-1</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Safety Integrity:</dt>
                    <dd className="text-emerald-400 font-mono font-semibold">SIL 3 / PLe Functional Safety</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Motion Sync Tech:</dt>
                    <dd className="text-cyan-400 font-mono font-semibold">Virtual Master E-Camming</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Throughput Target:</dt>
                    <dd className="text-white font-mono font-semibold">300 to 450 Boxes / Min</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Drive Topology:</dt>
                    <dd className="text-white font-mono font-semibold">Multi-Axis Servo &amp; Reg. VFD</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Fieldbus Network:</dt>
                    <dd className="text-cyan-400 font-mono font-semibold">Profinet IRT, EtherCAT, CIP</dd>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <dt className="text-slate-400 font-medium">Corrugator Web Speed:</dt>
                    <dd className="text-white font-mono font-semibold">Up to 350 m/min</dd>
                  </div>
                </dl>

                <div className="mt-6 pt-4 border-t border-white/10 text-center">
                  <Link
                    href="/industries/commercial-packaging-cartoning/"
                    className="inline-flex items-center gap-1.5 text-xs text-[#6DA7BF] hover:underline font-semibold"
                  >
                    <span>Part of Commercial Packaging &amp; Cartoning Hub</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 1: CORE TECHNICAL CAPABILITIES
      ========================================= */}
      <section className="py-20 bg-[#0B121E] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#6DA7BF] mb-3">
              Advanced Converting Engineering
            </h2>
            <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              End-to-End Automation for Corrugated Board &amp; Carton Converting Lines
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              From heavy-duty paper reel stand unwinding and single-facer corrugating to high-speed flexo printing, rotary die-cutting, automated bundle strapping, and palletising.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-cyan-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
                <Scissors className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Corrugator Dry-End Flying Shear &amp; Slitter-Scorer
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Microsecond synchronization between dual rotary knife cutoff blades and slitter-scorer positioning heads. Dynamic web tracking maintains clean edge trimming and precise sheet lengths at line speeds up to 350 m/min with instant zero-gap order changeovers.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>Instant order change without line stops</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>Sub-millimetre cutoff accuracy (&plusmn;0.5 mm)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>Automated blade positioning within 1.2 seconds</span>
                </li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-[#6DA7BF]/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-[#6DA7BF]/10 border border-[#6DA7BF]/20 flex items-center justify-center text-[#6DA7BF] mb-6 group-hover:scale-110 transition-transform">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Flexo Folder Gluer (FFG) Electronic Camming
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Total replacement of mechanical line shafts with independent servo axes for feed belts, flexo print cylinders, rotary slotters, folding rails, and counter ejectors. Virtual master motion profiles eliminate mechanical gear wear, backlash, and print skewing.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] flex-shrink-0" />
                  <span>Up to 450 finished cartons per minute</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] flex-shrink-0" />
                  <span>Automated motorized print register adjustment</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] flex-shrink-0" />
                  <span>Closed-loop non-contact hot/cold melt glue monitoring</span>
                </li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-emerald-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-110 transition-transform">
                <RotateCw className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Rotary Die Cutter (RDC) Anvil Speed Equalization
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Automatic anvil cylinder surface speed trimming using closed-loop laser diameter feedback. As the polyurethane anvil blanket wears and is ground, the servo drive continuously adjusts rotational velocity to guarantee exact peripheral speed matching with the die cylinder.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>Extends anvil blanket service life by 35%</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>Eliminates box dimension variation &amp; fish-tailing</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>Vibration monitoring for die cylinder bearing health</span>
                </li>
              </ul>
            </div>

            {/* Card 4 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-amber-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 transition-transform">
                <Gauge className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Wet-End Reel Stand &amp; Tension Control
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Unwind reel stand automation with multi-zone pneumatic brakes, dancer roll position feedback, and load cell tension loops. Prevents paper tears, wrinkling, and flute collapse across varying paper weights, from lightweight testliners to heavy kraft liners.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span>High-speed flying splicer synchronization</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span>Constant tension control regardless of roll diameter</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span>Hydraulic reel arm chucking and auto-centering</span>
                </li>
              </ul>
            </div>

            {/* Card 5 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-purple-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
                <Boxes className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Intelligent WIP Intralogistics &amp; Transfer Cars
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Automated plastic modular chain conveyor networks connecting corrugators, intermediate curing bays, and converting machines. Laser-guided transfer cars (RGVs) route corrugated stacks dynamically based on real-time plant schedule and machine buffer capacity.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                  <span>Zero manual forklift traffic in WIP conveyor bays</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                  <span>Barcode tracking and ERP / MES scheduling sync</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                  <span>Automatic stack turners and centering devices</span>
                </li>
              </ul>
            </div>

            {/* Card 6 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-red-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                BS EN 1010 Cat 4 / PLe Functional Safety Systems
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Integrated machine safety architectures incorporating safety PLCs, optical muting light curtains, trapped-key interlocks on nip points, and zero-speed safe motion monitoring on heavy rotating printing and cutting cylinders.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                  <span>Safe Torque Off (STO) &amp; Safe Limited Speed (SLS)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                  <span>Category 4 nip point light curtains with muting</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                  <span>Dual pneumatic dump valves for rapid cylinder stopping</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 2: CONTROL PLATFORMS & HARDWARE
      ========================================= */}
      <section className="py-20 bg-[#070D16] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/[0.05] border border-white/10 text-xs font-mono text-cyan-400">
                <Cpu className="w-3.5 h-3.5" />
                <span>Deterministic Motion &amp; Fieldbus Architecture</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                Multi-Vendor Hardware Integration for Harsh Converting Environments
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Cardboard converting facilities generate substantial paper dust, abrasive fibres, and severe mechanical vibration. We engineer robust, sealed Form 2b and Form 4 control enclosures with filtered positive-pressure climate control and high-speed motion controllers from leading industrial automation brands.
              </p>
              <div className="space-y-3.5 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white text-sm block">Siemens S7-1500T Technology CPUs &amp; Sinamics S120</strong>
                    <span className="text-slate-400 text-xs">Synchronized multi-axis motion interpolation via Profinet IRT with sub-millisecond bus cycle times.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white text-sm block">Rockwell ControlLogix 5580 &amp; Kinetix 5700 Servos</strong>
                    <span className="text-slate-400 text-xs">High-performance CIP Motion over Ethernet/IP with integrated safety and electronic camming profiles.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white text-sm block">Beckhoff TwinCAT 3 &amp; EtherCAT Terminals</strong>
                    <span className="text-slate-400 text-xs">PC-based high-speed cyclic control with eXtreme Fast Control (XFC) timestamping for microsecond sensor capture.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-[#0B121E] border border-white/15 rounded-2xl p-7 shadow-xl">
                <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                  <Binary className="w-4 h-4 text-[#6DA7BF]" />
                  <span>Converting Automation Hardware Matrix</span>
                </h3>
                <div className="space-y-3 text-xs">
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Motion Controller</div>
                      <div className="text-slate-400 text-[11px]">Virtual master electronic camming</div>
                    </div>
                    <span className="font-mono text-cyan-400 font-medium">Siemens S7-1517TF / AB GuardLogix</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Servo Drives &amp; Motors</div>
                      <div className="text-slate-400 text-[11px]">Direct-drive low inertia torque motors</div>
                    </div>
                    <span className="font-mono text-cyan-400 font-medium">Sinamics S120 / Kinetix 5700 / SEW</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Fieldbus Network</div>
                      <div className="text-slate-400 text-[11px]">Real-time motion &amp; safety protocol</div>
                    </div>
                    <span className="font-mono text-cyan-400 font-medium">Profinet IRT / EtherCAT (1 ms jitter)</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Glue Inspection Vision</div>
                      <div className="text-slate-400 text-[11px]">Non-contact cold/hot melt verification</div>
                    </div>
                    <span className="font-mono text-cyan-400 font-medium">Baumer hhs / Cognex In-Sight 2800</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Enclosure Thermal Protection</div>
                      <div className="text-slate-400 text-[11px]">Dust filtration &amp; cooling units</div>
                    </div>
                    <span className="font-mono text-cyan-400 font-medium">Rittal Blue e+ positive-pressure IP55</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 3: ARCHITECTURE COMPARISON TABLE
      ========================================= */}
      <section className="py-20 bg-[#0B121E] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#6DA7BF] mb-3">
              Performance Benchmark
            </h2>
            <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Modern Electronic Camming vs Legacy Mechanical Line Shafts
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              Why leading UK corrugated packaging plants are upgrading legacy mechanical flexo folder gluers and rotary die-cutters to fully digital multi-axis servo architectures.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/15 bg-white/[0.02]">
                  <th className="py-4 px-4 font-bold text-white uppercase tracking-wider">Operational Parameter</th>
                  <th className="py-4 px-4 font-bold text-red-400 uppercase tracking-wider">Legacy Mechanical Line Shaft</th>
                  <th className="py-4 px-4 font-bold text-cyan-400 uppercase tracking-wider">MASK Electronic Camming Architecture</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Order Changeover Time</td>
                  <td className="py-4 px-4 text-slate-400">20 to 45 minutes (manual crank handles &amp; mechanical stops)</td>
                  <td className="py-4 px-4 text-cyan-300 font-semibold">&lt; 90 seconds (automated recipe-driven multi-axis servo positioning)</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Maximum Production Speed</td>
                  <td className="py-4 px-4 text-slate-400">180 to 250 boxes per minute (limited by vibration &amp; backlash)</td>
                  <td className="py-4 px-4 text-cyan-300 font-semibold">Up to 450 boxes per minute (smooth electronic velocity profiles)</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Print Register Accuracy</td>
                  <td className="py-4 px-4 text-slate-400">&plusmn;1.5 mm (mechanical gear wear causes cumulative drift)</td>
                  <td className="py-4 px-4 text-cyan-300 font-semibold">&plusmn;0.25 mm (closed-loop optical print mark registration)</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Mechanical Wear &amp; Maintenance</td>
                  <td className="py-4 px-4 text-slate-400">Frequent oil changes, gearbox rebuilds, line shaft universal joints</td>
                  <td className="py-4 px-4 text-cyan-300 font-semibold">Zero line shafts, direct drive servo coupling, maintenance-free motors</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Safety Integrity Level</td>
                  <td className="py-4 px-4 text-slate-400">Legacy emergency stop relays, potential coast-down nip hazards</td>
                  <td className="py-4 px-4 text-cyan-300 font-semibold">BS EN 1010 Cat 4 / PLe, Safe Torque Off, safe limited speed jogging</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Start-Up Scrap Board Waste</td>
                  <td className="py-4 px-4 text-slate-400">30 to 80 sheets per changeover during manual alignment</td>
                  <td className="py-4 px-4 text-cyan-300 font-semibold">1 to 3 sheets maximum (pre-calculated electronic zero reference)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 4: TECHNICAL FAQS
      ========================================= */}
      <section className="py-20 bg-[#070D16] text-white border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#6DA7BF] mb-3">
              Engineering Knowledge Base
            </h2>
            <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Corrugated &amp; Carton Converting Automation FAQs
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              Technical answers regarding line retrofits, electronic camming, machine safety compliance, and WIP logistics integration.
            </p>
          </div>

          <div className="space-y-6">
            {/* FAQ 1 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>How does electronic camming eliminate mechanical gear backlash on flexo folder gluers?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                We replace cumbersome mechanical line shafts and gearboxes with dedicated multi-axis servo drives synchronized across an ultra-fast fieldbus network like Profinet IRT or EtherCAT. The motion controller interpolates virtual master positions in real time, executing millisecond phase shifts for print register, folding, and slotting without mechanical wear, backlash, or speed droop.
              </p>
            </div>

            {/* FAQ 2 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>What mechanisms prevent jam-ups and flute crushing on high-speed corrugator dry ends?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Our automation architecture employs continuous ultrasonic sheet tension monitoring, laser speed encoders, and pneumatic dancer roll closed-loop PID control. During high-speed order changeovers, the flying shear knife accelerates to match web transit speed exactly, achieving zero-speed differential cuts that prevent sheet buckling and edge delamination.
              </p>
            </div>

            {/* FAQ 3 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>How do anvil cylinder trim controls improve rotary die cut quality and extend urethane life?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                We integrate precision variable speed micro-trim controllers that automatically measure and compensate for urethane blanket diameter shrinkage as the anvil surface is ground down. By dynamically adjusting the ratio between the die cylinder and anvil cylinder drives, we maintain true peripheral speed matching, yielding clean die cuts and extending blanket lifespan by up to 35%.
              </p>
            </div>

            {/* FAQ 4 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>How are rapid order changeovers achieved on modern carton converting lines?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                We implement centralized recipe management through automated servo positioning of feed gates, side guides, print cylinders, folding rails, and counter ejectors. When an operator selects a new SKU or CAD profile, all physical axes re-index simultaneously within 90 seconds, slashing setup waste and scrap board.
              </p>
            </div>

            {/* FAQ 5 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>What functional safety standards apply to corrugator and converting machinery?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                All installations comply strictly with BS EN 1010-1 and BS EN 1010-2 (Safety of printing and paper converting machines) alongside BS EN ISO 13849-1 Cat 4 / PLe. We engineer trapped-key interlocks, category 4 safety light curtains, zero-speed safety monitoring on heavy rotating cylinders, and dual-channel pneumatic dump valves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 5: BOTTOM CALL TO ACTION
      ========================================= */}
      <section className="py-20 bg-[#0B121E] text-white border-t border-white/10 relative overflow-hidden">
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            Modernize Your Converting Line for Maximum Throughput &amp; Zero Backlash
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Speak directly with our senior automation engineers to review your corrugator dry-end synchronization, flexo folder gluer electronic camming retrofits, or WIP conveyor logistics.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/contact/"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-[#6DA7BF] text-[#070D16] font-bold text-base hover:bg-[#89bdd2] transition-colors shadow-lg shadow-[#6DA7BF]/20"
            >
              <span>Request Technical Consultation</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="tel:+447412999343"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border border-white/20 bg-white/[0.05] text-white font-semibold text-base hover:bg-white/10 transition-colors"
            >
              <Phone className="w-5 h-5 text-[#6DA7BF]" />
              <span>Call Lead Engineer: +44 7412 999343</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-mono pt-4">
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#6DA7BF]" />
              24/7 UK Engineering Support
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              BS EN 1010 Compliant
            </span>
            <span className="flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-cyan-400" />
              Devon Workshop &amp; UK-Wide Field Service
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
