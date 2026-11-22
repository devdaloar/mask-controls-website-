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
  Droplets,
  Plane,
  Wind,
  Timer,
  Crosshair,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'Aerospace Plating Automation UK | MASK Controls',
  description: 'Automated flight bar hoist lines, rectifiers, tank chemistry dosing, and Nadcap AC7108 compliance SCADA for UK aerospace surface finishing facilities.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/aerospace-surface-treatment-plating/',
  },
  openGraph: {
    title: 'Aerospace Plating Automation UK | MASK Controls',
    description: 'Automated flight bar hoist lines, rectifiers, tank chemistry dosing, and Nadcap AC7108 compliance SCADA for UK aerospace surface finishing facilities.',
    url: 'https://maskcontrols.com/industries/aerospace-surface-treatment-plating/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/aerospace-surface-treatment-plating.jpg',
        width: 1200,
        height: 675,
        alt: 'Automated aerospace anodizing and chemical processing flight bar hoist line in clean plating facility',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aerospace Plating Automation UK | MASK Controls',
    description: 'Automated flight bar hoist lines, rectifiers, tank chemistry dosing, and Nadcap AC7108 compliance SCADA for UK aerospace surface finishing facilities.',
    images: ['https://maskcontrols.com/images/aerospace-surface-treatment-plating.jpg'],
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
          name: 'Aerospace & Defence',
          item: 'https://maskcontrols.com/industries/aerospace-defence/',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Aerospace Surface Treatment & Plating',
          item: 'https://maskcontrols.com/industries/aerospace-surface-treatment-plating/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/aerospace-surface-treatment-plating/#service',
      name: 'Aerospace Surface Treatment & Plating Automation',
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
      serviceType: 'Automated Flight Bar Hoists, Plating Rectifier Controls & Nadcap SCADA Integration',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Aerospace Surface Finishing Engineering Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Multi-Hoist Overhead Flight Bar Transporter Automation with Laser Positioning',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'High-Precision Switch-Mode DC Rectifier & Amp-Hour Dosing Control Systems',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Chemical Tank Cascade Temperature PID, Toroidal Conductivity & Auto-Dosing Skids',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Nadcap AC7108 & AMS 2750 Compliant Process Historian & Flight Bar Batch Validation',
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
          name: 'How does automated flight bar hoist scheduling eliminate tank bottlenecks and immersion errors?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Our supervisory dynamic scheduling engine calculates flight bar transit sequences in real time using non-blocking Gantt algorithms. Multiple overhead hoists execute concurrent flight bar moves with laser distance positioning (+/- 1.0 mm). Immersion durations are tracked to the exact second, automatically raising flight bars into drip positions to guarantee zero over-etching or bath cross-contamination across complex anodizing, passivating, and plating cycles.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does MASK achieve full compliance with Nadcap AC7108 audit criteria?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Nadcap AC7108 mandates uncompromised process verification for chemical processing. Our SCADA architecture records tamper-proof digital batch records with 1-second timestamps: flight bar ID, part numbers, immersion entry/exit times, bath temperatures, tank conductivity, rectifier voltage/current curves, and amp-hour accumulation. If any parameter drifts outside specification limits, the software halts automatic transport and alerts quality managers immediately.',
          },
        },
        {
          '@type': 'Question',
          name: 'What advantages do high-frequency switch-mode rectifiers offer over legacy thyristor rectifiers?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Switch-mode DC power supplies deliver ultra-low current ripple (< 1% across the full operational range) compared to 5% or higher on traditional silicon-controlled rectifiers (SCR). This minimal ripple eliminates micro-porosity and burning during anodizing (TSA/CAA) and cadmium/nickel plating, while closed-loop current density control (A/dm2) automatically adjusts current based on calculated component surface area.',
          },
        },
        {
          '@type': 'Question',
          name: 'How are hazardous fumes and corrosive tank environments controlled safely?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We integrate automated wet fume packed-bed scrubber towers with differential pressure transmitter monitoring and closed-loop caustic/acid neutralization dosing. Stainless steel control panels are isolated in pressurized electrical switchrooms, while field enclosures use Grade 316L stainless steel or chemically resistant GRP with IP66 ratings and positive-pressure nitrogen/air purge systems.',
          },
        },
        {
          '@type': 'Question',
          name: 'What DSEAR safeguards are engineered for hydrogen gas generated during electroplating?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Electroplating processes generate explosive hydrogen gas (H2) at the cathode. Under DSEAR 2002 regulations, we engineer continuous catalytic and electrochemical H2 gas detection interlocked with ATEX Zone 1 rated exhaust air extraction fans. Differential pressure airflow switches prevent rectifier activation unless proven extraction velocity is verified, and automatic emergency tank covers seal off solutions during plant trips.',
          },
        },
      ],
    },
  ],
};

export default function AerospaceSurfaceTreatmentPlatingPage() {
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
            src="/images/aerospace-surface-treatment-plating.jpg"
            alt="Automated aerospace anodizing and chemical processing flight bar hoist line in clean plating facility"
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
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-xs font-semibold uppercase tracking-wider text-blue-300">
                <Plane className="w-3.5 h-3.5 text-blue-400" />
                <span>Aerospace Finishing &bull; Nadcap AC7108 &amp; Multi-Hoist Flight Bar Automation</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
                Aerospace Surface Treatment &amp; Plating Automation Systems
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-[#6DA7BF]" />
                  15 min read
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Nadcap AC7108 &amp; AMS 2750 Compliant
                </span>
                <span className="flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-blue-400" />
                  &lt; 1% Ripple DC Switch-Mode Rectifiers
                </span>
              </div>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
                Turnkey electrical control panels, multi-hoist flight bar automation, and supervisory SCADA for UK aerospace surface finishing facilities. Tartaric Sulfuric Acid (TSA) and Chromic Acid Anodizing (CAA), passivation lines, electroless nickel, cadmium/zinc-nickel plating, chemical milling, precision switch-mode rectifiers, and Nadcap AC7108 digital compliance.
              </p>

              {/* 4 KPI Metric Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-white tracking-tight">Nadcap</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">AC7108 Certified</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-blue-400 tracking-tight">&plusmn;1.0 mm</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Hoist Accuracy</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-cyan-400 tracking-tight">&lt; 1%</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Current Ripple</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-emerald-400 tracking-tight">AMS 2750</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Thermal Pyrometry</div>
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
                <div className="flex items-center gap-2 text-blue-400 mb-4 pb-3 border-b border-white/10">
                  <Cog className="w-5 h-5" />
                  <h3 className="font-bold text-sm tracking-wide text-white uppercase">
                    Engineering Specifications
                  </h3>
                </div>

                <dl className="space-y-3.5 text-xs">
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Audit Standards:</dt>
                    <dd className="text-white font-mono font-semibold">Nadcap AC7108 / AMS 2750</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Safety Integrity:</dt>
                    <dd className="text-emerald-400 font-mono font-semibold">SIL 2 / PLd Functional Safety</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Hoist Positioning:</dt>
                    <dd className="text-blue-400 font-mono font-semibold">Dual Laser &plusmn;1.0 mm Accuracy</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Rectifier Topology:</dt>
                    <dd className="text-cyan-400 font-mono font-semibold">Switch-Mode DC &lt; 1% Ripple</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Chemical Processes:</dt>
                    <dd className="text-white font-mono font-semibold">TSA, CAA, Passivate, Plating</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Immersion Timing:</dt>
                    <dd className="text-cyan-400 font-mono font-semibold">Exact-Second Auto Raise</dd>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <dt className="text-slate-400 font-medium">Fume Abatement:</dt>
                    <dd className="text-emerald-400 font-mono font-semibold">Wet Packed-Bed Scrubber</dd>
                  </div>
                </dl>

                <div className="mt-6 pt-4 border-t border-white/10 text-center">
                  <Link
                    href="/industries/aerospace-defence/"
                    className="inline-flex items-center gap-1.5 text-xs text-[#6DA7BF] hover:underline font-semibold"
                  >
                    <span>Part of Aerospace &amp; Defence Hub</span>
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
              Precision Chemical Processing
            </h2>
            <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Complete Control Integration for Aerospace Surface Treatment &amp; Plating
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              Eliminate immersion timing drift, non-conforming coating thicknesses, and environmental fume hazards with deterministic multi-hoist scheduling and closed-loop process automation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-blue-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                <Workflow className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Automated Multi-Hoist Overhead Flight Bar Transport
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Dual and triple-crane flight bar transporter automation with absolute laser distance meters (&plusmn;1.0 mm). S-curve variable speed motion profiles prevent chemical splash and part sway, while synchronized multi-hoist Gantt scheduling optimizes random-access recipe processing.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                  <span>Exact-second immersion duration tracking</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                  <span>Automated drip-tray deployment and tank drain timers</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                  <span>Dynamic anti-collision zone interlocks between hoists</span>
                </li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-cyan-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                High-Frequency Switch-Mode DC Plating Rectifiers
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Ultra-low current ripple (&lt; 1%) switch-mode DC power supply integration for Tartaric Sulfuric Acid (TSA) anodizing, zinc-nickel, and cadmium plating. Real-time amp-hour (Ah) dosing control, pulsed reverse voltage profiles, and automatic current density (A/dm&sup2;) regulation.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>Sub-1% current ripple eliminates coating burning &amp; porosity</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>Closed-loop Amp-Hour integration for chemical replenishment</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>Profinet and Ethernet/IP high-speed digital bus interfacing</span>
                </li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-[#6DA7BF]/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-[#6DA7BF]/10 border border-[#6DA7BF]/20 flex items-center justify-center text-[#6DA7BF] mb-6 group-hover:scale-110 transition-transform">
                <Droplets className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Chemical Tank Temperature PID &amp; Reagent Dosing
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Multi-tank thermal regulation utilizing PTFE/titanium electric immersion elements and steam coils. Toroidal non-contact conductivity sensors govern automated acid, caustic etch, and brightener dosing pumps, while eductor jet circulation prevents bath stratification.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] flex-shrink-0" />
                  <span>High-precision cascade temperature control (&plusmn;0.5 &deg;C)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] flex-shrink-0" />
                  <span>Automatic level float interlocks prevent heater dry-firing</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] flex-shrink-0" />
                  <span>Rinse water conductivity monitoring optimizing water conservation</span>
                </li>
              </ul>
            </div>

            {/* Card 4 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-emerald-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-110 transition-transform">
                <FileCheck2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Nadcap AC7108 &amp; AMS 2750 SCADA Traceability
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Encrypted process historian logging 100% of flight bar parameters under Nadcap AC7108 audit criteria. Automatically archives flight bar part numbers, immersion timestamps, bath temperatures, voltage/current curves, and calibration certificates for 10+ years.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>Automatic flight bar lock-out on out-of-spec chemical tanks</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>AMS 2750 pyrometry calibration drift notifications</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>21 CFR Part 11 compliant electronic signatures and audit trails</span>
                </li>
              </ul>
            </div>

            {/* Card 5 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-purple-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
                <Wind className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Wet Packed-Bed Fume Scrubber Automation
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Multi-stage wet fume extraction scrubbers neutralizing acid, chromic, and alkali aerosols. Differential pressure sensors monitor packing bed and demister health, while automated dosing pumps continuously balance scrubbing liquor pH and oxidation-reduction potential (ORP).
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                  <span>Differential pressure clogging alarms across demister pads</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                  <span>VFD fan speed modulation matching active tank lip-exhaust demand</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                  <span>Automated chemical make-up water blowdown sequencing</span>
                </li>
              </ul>
            </div>

            {/* Card 6 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-red-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 mb-6 group-hover:scale-110 transition-transform">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                DSEAR Hydrogen Gas Detection &amp; ATEX Safety
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Life safety and explosion prevention under DSEAR 2002. Continuous catalytic hydrogen (H2) gas detection monitoring above electroplating tanks, interlocked with ATEX Zone 1 rated exhaust ventilation fans. Plating rectifiers trip automatically on loss of airflow.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                  <span>Continuous H2 lower explosive limit (LEL) monitoring</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                  <span>Fail-safe airflow differential pressure switches interlocked to rectifiers</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                  <span>Emergency tank lip-exhaust booster override routines</span>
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
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/[0.05] border border-white/10 text-xs font-mono text-blue-400">
                <Cpu className="w-3.5 h-3.5" />
                <span>Corrosion-Resistant Hardware Architecture</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                Multi-Vendor Integration Built for Acid &amp; Chemical Vapors
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Aerospace plating shops subject electrical equipment to aggressive hydrochloric, nitric, and sulfuric acid aerosols. We build Form 4 control enclosures isolated in pressurized air-conditioned control rooms, coupled with Grade 316L stainless steel and GRP field enclosures with positive-pressure purged conduits.
              </p>
              <div className="space-y-3.5 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white text-sm block">Siemens S7-1500F Fail-Safe PLCs &amp; ET 200SP</strong>
                    <span className="text-slate-400 text-xs">High-speed Profinet IRT coordinating laser distance hoist positioning, anti-collision zones, and rectifier interfaces.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white text-sm block">KraftPowercon &amp; Dynapower Plating Rectifiers</strong>
                    <span className="text-slate-400 text-xs">High-frequency switch-mode DC power modules integrated via digital fieldbus for low-ripple amp-hour precision.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white text-sm block">Endress+Hauser &amp; Sick Instrumentation</strong>
                    <span className="text-slate-400 text-xs">Toroidal electrodeless conductivity probes, digital PT100 temperature transmitters, and optical laser hoist positioning.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-[#0B121E] border border-white/15 rounded-2xl p-7 shadow-xl">
                <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                  <Binary className="w-4 h-4 text-[#6DA7BF]" />
                  <span>Plating Automation Technical Specifications</span>
                </h3>
                <div className="space-y-3 text-xs">
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Aerospace Quality Audit</div>
                      <div className="text-slate-400 text-[11px]">Chemical processing compliance</div>
                    </div>
                    <span className="font-mono text-emerald-400 font-medium">Nadcap AC7108 / AMS 2750</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Hoist Positioning Precision</div>
                      <div className="text-slate-400 text-[11px]">Dual optical laser distance sensor</div>
                    </div>
                    <span className="font-mono text-blue-400 font-medium">&plusmn;1.0 mm Laser Feedback</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">DC Output Current Ripple</div>
                      <div className="text-slate-400 text-[11px]">Switch-mode rectifier specification</div>
                    </div>
                    <span className="font-mono text-cyan-400 font-medium">&lt; 1% Full Range Ripple</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Hazardous Area Safety</div>
                      <div className="text-slate-400 text-[11px]">Hydrogen gas generation safeguards</div>
                    </div>
                    <span className="font-mono text-emerald-400 font-medium">DSEAR 2002 / ATEX Zone 1/2</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Field Enclosure Material</div>
                      <div className="text-slate-400 text-[11px]">Acid mist &amp; chemical resistance</div>
                    </div>
                    <span className="font-mono text-white font-medium">Grade 316L Stainless / GRP IP66</span>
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
              Automated Multi-Hoist Nadcap SCADA vs Manual Crane Plating
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              Why high-precision UK aerospace prime contractors and tier-1 finishing facilities are modernizing manual overhead hoists with MASK fully automated Nadcap-accredited systems.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/15 bg-white/[0.02]">
                  <th className="py-4 px-4 font-bold text-white uppercase tracking-wider">Operational Parameter</th>
                  <th className="py-4 px-4 font-bold text-red-400 uppercase tracking-wider">Manual Pendant Crane Operation</th>
                  <th className="py-4 px-4 font-bold text-blue-400 uppercase tracking-wider">MASK Automated Multi-Hoist Nadcap SCADA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Immersion Timing Accuracy</td>
                  <td className="py-4 px-4 text-slate-400">&plusmn;30 to 90 seconds (human operator delays cause over-etching or thin coats)</td>
                  <td className="py-4 px-4 text-blue-300 font-semibold">&plusmn;1 second (automated exact-second raise and programmed drip timers)</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Nadcap Audit Traceability</td>
                  <td className="py-4 px-4 text-slate-400">Manual paper travelers vulnerable to missing entries and audit failure</td>
                  <td className="py-4 px-4 text-blue-300 font-semibold">100% automated 21 CFR Part 11 encrypted SQL logging with live bath telemetry</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Plating Current Ripple &amp; Quality</td>
                  <td className="py-4 px-4 text-slate-400">5% to 8% ripple from legacy thyristor rectifiers causing coating micro-porosity</td>
                  <td className="py-4 px-4 text-blue-300 font-semibold">&lt; 1% ripple via high-frequency switch-mode DC modules with Ah integration</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Chemical Cross-Contamination</td>
                  <td className="py-4 px-4 text-slate-400">Frequent drag-out contamination from hurried manual hoist movements</td>
                  <td className="py-4 px-4 text-blue-300 font-semibold">Automated drip-tray deployment and sway-free acceleration profiles</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Hydrogen Gas (H2) Safety</td>
                  <td className="py-4 px-4 text-slate-400">No active interlocking between rectifiers and tank exhaust airflow rates</td>
                  <td className="py-4 px-4 text-blue-300 font-semibold">DSEAR 2002 catalytic H2 sensors interlocked with fail-safe airflow switches</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Line Production Throughput</td>
                  <td className="py-4 px-4 text-slate-400">Limited by single operator bottleneck; hoists wait for manual direction</td>
                  <td className="py-4 px-4 text-blue-300 font-semibold">2x to 3x throughput increase via dynamic multi-hoist scheduling optimization</td>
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
              Aerospace Surface Treatment &amp; Plating FAQs
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              Technical answers regarding flight bar hoist scheduling, Nadcap compliance, switch-mode rectifiers, and DSEAR hydrogen safety.
            </p>
          </div>

          <div className="space-y-6">
            {/* FAQ 1 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-blue-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>How does automated flight bar hoist scheduling eliminate tank bottlenecks and immersion errors?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Our supervisory dynamic scheduling engine calculates flight bar transit sequences in real time using non-blocking Gantt algorithms. Multiple overhead hoists execute concurrent flight bar moves with laser distance positioning (+/- 1.0 mm). Immersion durations are tracked to the exact second, automatically raising flight bars into drip positions to guarantee zero over-etching or bath cross-contamination across complex anodizing, passivating, and plating cycles.
              </p>
            </div>

            {/* FAQ 2 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-blue-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>How does MASK achieve full compliance with Nadcap AC7108 audit criteria?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Nadcap AC7108 mandates uncompromised process verification for chemical processing. Our SCADA architecture records tamper-proof digital batch records with 1-second timestamps: flight bar ID, part numbers, immersion entry/exit times, bath temperatures, tank conductivity, rectifier voltage/current curves, and amp-hour accumulation. If any parameter drifts outside specification limits, the software halts automatic transport and alerts quality managers immediately.
              </p>
            </div>

            {/* FAQ 3 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-blue-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>What advantages do high-frequency switch-mode rectifiers offer over legacy thyristor rectifiers?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Switch-mode DC power supplies deliver ultra-low current ripple (&lt; 1% across the full operational range) compared to 5% or higher on traditional silicon-controlled rectifiers (SCR). This minimal ripple eliminates micro-porosity and burning during anodizing (TSA/CAA) and cadmium/nickel plating, while closed-loop current density control (A/dm2) automatically adjusts current based on calculated component surface area.
              </p>
            </div>

            {/* FAQ 4 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-blue-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>How are hazardous fumes and corrosive tank environments controlled safely?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                We integrate automated wet fume packed-bed scrubber towers with differential pressure transmitter monitoring and closed-loop caustic/acid neutralization dosing. Stainless steel control panels are isolated in pressurized electrical switchrooms, while field enclosures use Grade 316L stainless steel or chemically resistant GRP with IP66 ratings and positive-pressure nitrogen/air purge systems.
              </p>
            </div>

            {/* FAQ 5 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-blue-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>What DSEAR safeguards are engineered for hydrogen gas generated during electroplating?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Electroplating processes generate explosive hydrogen gas (H2) at the cathode. Under DSEAR 2002 regulations, we engineer continuous catalytic and electrochemical H2 gas detection interlocked with ATEX Zone 1 rated exhaust air extraction fans. Differential pressure airflow switches prevent rectifier activation unless proven extraction velocity is verified, and automatic emergency tank covers seal off solutions during plant trips.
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
            Upgrade Your Surface Finishing Line to Automated Nadcap Excellence
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Speak directly with our senior aerospace chemical process automation engineers to review flight bar hoist retrofits, switch-mode rectifiers, or Nadcap AC7108 SCADA systems.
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
              Nadcap AC7108 &amp; DSEAR Compliant
            </span>
            <span className="flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-blue-400" />
              Devon Workshop &amp; UK-Wide Field Service
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
