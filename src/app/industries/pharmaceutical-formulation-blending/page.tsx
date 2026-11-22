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
  Droplets,
  RotateCw,
  FileCheck2,
  ShieldCheck,
  RefreshCw,
  Pipette,
  Check,
  X,
  HelpCircle,
  Clock,
  Building2,
  Boxes,
  Sliders,
  HeartPulse,
  Thermometer,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'Pharma Formulation & Blending UK | MASK Controls',
  description: 'cGMP & GAMP 5 pharmaceutical formulation, sterile liquid blending, CIP/SIP validation, and 21 CFR Part 11 automation for UK pharmaceutical plants.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/pharmaceutical-formulation-blending/',
  },
  openGraph: {
    title: 'Pharma Formulation & Blending UK | MASK Controls',
    description: 'cGMP & GAMP 5 pharmaceutical formulation, sterile liquid blending, CIP/SIP validation, and 21 CFR Part 11 automation for UK pharmaceutical plants.',
    url: 'https://maskcontrols.com/industries/pharmaceutical-formulation-blending/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/pharmaceutical-formulation-blending.jpg',
        width: 1200,
        height: 675,
        alt: 'Sterile pharmaceutical formulation and automated liquid blending cleanroom facility',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pharma Formulation & Blending UK | MASK Controls',
    description: 'cGMP & GAMP 5 pharmaceutical formulation, sterile liquid blending, CIP/SIP validation, and 21 CFR Part 11 automation for UK pharmaceutical plants.',
    images: ['https://maskcontrols.com/images/pharmaceutical-formulation-blending.jpg'],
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
          name: 'Pharmaceutical & Medical',
          item: 'https://maskcontrols.com/industries/pharmaceutical-medical/',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Pharmaceutical Formulation & Blending',
          item: 'https://maskcontrols.com/industries/pharmaceutical-formulation-blending/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/pharmaceutical-formulation-blending/#service',
      name: 'Pharmaceutical Formulation & Liquid Blending Automation',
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
      serviceType: 'Sterile Pharmaceutical Formulation, CIP/SIP Validation & GAMP 5 Controls',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Pharmaceutical Blending Automation Engineering Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'ASME BPE 316L Jacketed Batch Formulation Vessels & Magnetic Mixing Controls',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Automated Validated Clean-in-Place (CIP) & Steam-in-Place (SIP) Skid Systems',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'FDA 21 CFR Part 11 & EU Annex 11 Electronic Batch Records (EBR) & Audit Trails',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'GAMP 5 V-Model Qualification Documentation (URS, FDS, DQ, IQ, OQ, SAT)',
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
          name: 'How does MASK ensure full compliance with FDA 21 CFR Part 11 and EU Annex 11?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Our automation architectures incorporate role-based access control (RBAC), multi-level password security, automated time-stamped audit trails, and cryptographically secure electronic signatures for all critical batch steps, setpoint edits, and recipe authorizations.',
          },
        },
        {
          '@type': 'Question',
          name: 'What qualification documentation is supplied under the GAMP 5 lifecycle?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We deliver comprehensive validation packs following the GAMP 5 V-Model: User Requirements Specification (URS), Functional Design Specification (FDS), Hardware/Software Design Specifications (HDS/SDS), Design Qualification (DQ), Installation Qualification (IQ), Operational Qualification (OQ), and full Factory Acceptance Testing (FAT) protocols.',
          },
        },
        {
          '@type': 'Question',
          name: 'How are thermal cold spots eliminated during Steam-in-Place (SIP) cycles?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Our PLC control algorithms place calibrated PT100 temperature sensors at every vessel low point and steam trap condensate drain. The sterilization hold timer (minimum 121.1C for 30 minutes) will only start once all sensor locations simultaneously confirm saturated steam temperature, preventing cold pockets.',
          },
        },
        {
          '@type': 'Question',
          name: 'What mixing controls protect shear-sensitive biological active pharmaceutical ingredients (APIs)?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We utilize bottom-mount magnetically coupled mixers with variable frequency drives (VFDs) programmed with smooth S-curve acceleration profiles. PLC algorithms continuously monitor power consumption, viscosity torque feedback, and impeller tip speeds to guarantee complete homogenization without denaturing delicate proteins.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can MASK integrate formulation vessels with purified water (WFI) generation loops?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. We program automated Water-for-Injection (WFI) take-off valve sequences featuring continuous sanitary conductivity monitoring, sanitary recirculation loops, and backpressure regulation to guarantee zero stagnation and constant sterile delivery.',
          },
        },
      ],
    },
  ],
};

export default function PharmaceuticalFormulationBlendingPage() {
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
            src="/images/pharmaceutical-formulation-blending.jpg"
            alt="Sterile pharmaceutical formulation and automated liquid blending cleanroom facility"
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
                <HeartPulse className="w-3.5 h-3.5 text-cyan-400" />
                <span>Sanitary Process Automation &bull; cGMP &amp; GAMP 5 Compliance</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
                Pharmaceutical Formulation &amp; Sterile Liquid Blending Automation
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-[#6DA7BF]" />
                  16 min read
                </span>
                <span className="text-slate-600">&bull;</span>
                <span className="flex items-center gap-1.5 text-cyan-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  21 CFR Part 11 &amp; GAMP 5
                </span>
                <span className="text-slate-600">&bull;</span>
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <ShieldCheck className="w-4 h-4" />
                  ASME BPE &amp; ISPE Aligned
                </span>
              </div>

              <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed max-w-3xl">
                Turnkey sanitary process automation, automated CIP/SIP validation skids, and precision liquid formulation batching for UK pharmaceutical and sterile bioprocessing facilities. Engineered for strict cGMP compliance, 21 CFR Part 11 electronic batch records, and zero cross-batch bioburden.
              </p>

              {/* Technical Capability Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
                  <span className="block text-xl font-bold text-cyan-400 font-mono">&plusmn;0.02%</span>
                  <span className="text-[11px] text-slate-400">Dosing Precision</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
                  <span className="block text-xl font-bold text-white font-mono">100% Validated</span>
                  <span className="text-[11px] text-slate-400">21 CFR Part 11 Audit</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
                  <span className="block text-xl font-bold text-emerald-400 font-mono">ASME BPE</span>
                  <span className="text-[11px] text-slate-400">Ra &lt; 0.4 &mu;m Wetted</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
                  <span className="block text-xl font-bold text-[#6DA7BF] font-mono">Auto CIP/SIP</span>
                  <span className="text-[11px] text-slate-400">Zero Bioburden</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  href="/contact/"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#6DA7BF] text-[#070D16] font-bold text-sm hover:bg-[#5b95ad] transition-all shadow-lg shadow-[#6DA7BF]/20"
                >
                  <span>Request Pharma Technical Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:+447412999343"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 text-white font-semibold text-sm hover:bg-white/15 transition-all border border-white/10"
                >
                  <Phone className="w-4 h-4 text-[#6DA7BF]" />
                  <span>Call Lead Engineer: +44 7412 999343</span>
                </a>
              </div>
            </div>

            {/* Quick Specs Card */}
            <div className="lg:col-span-4">
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-cyan-500/30 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl" />
                <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                  <Gauge className="w-5 h-5 text-cyan-400" />
                  Engineering Specifications
                </h3>
                <ul className="space-y-3 text-xs text-slate-300">
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Regulatory Standard:</span>
                    <span className="font-semibold text-white">cGMP / EU Annex 11 / FDA 21 CFR Part 11</span>
                  </li>
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Lifecycle Model:</span>
                    <span className="font-semibold text-cyan-300">GAMP 5 (URS, FDS, DQ, IQ, OQ)</span>
                  </li>
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Wetted Metallurgy:</span>
                    <span className="font-semibold text-emerald-400">316L Stainless (Ra &lt; 0.4 &mu;m EP)</span>
                  </li>
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Dosing Accuracy:</span>
                    <span className="font-semibold text-white">&plusmn;0.02% Coriolis Mass &amp; Load Cell</span>
                  </li>
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Sterilization Cycle:</span>
                    <span className="font-semibold text-white">Automated SIP (121.1&deg;C to 125&deg;C Pure Steam)</span>
                  </li>
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Agitation System:</span>
                    <span className="font-semibold text-white">Bottom-Mount Magnetic Drive Mixers</span>
                  </li>
                  <li className="flex justify-between py-1.5">
                    <span className="text-slate-400">Software Controls:</span>
                    <span className="font-semibold text-white">Siemens S7-1500F / Allen-Bradley</span>
                  </li>
                </ul>

                <div className="mt-6 pt-4 border-t border-white/10 text-center">
                  <Link
                    href="/industries/pharmaceutical-medical/"
                    className="text-xs font-semibold text-[#6DA7BF] hover:text-white inline-flex items-center gap-1 transition-colors"
                  >
                    <span>Part of Pharmaceutical &amp; Medical Hub</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          EXECUTIVE OVERVIEW (LIVING ISLAND DESIGN)
      ========================================= */}
      <section className="py-16 bg-[#0B1320] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 rounded-2xl bg-gradient-to-r from-cyan-950/20 via-[#0C121C] to-[#070D16] border border-cyan-500/20">
            <div className="flex flex-col lg:flex-row gap-8 items-start justify-between">
              <div className="space-y-4 max-w-4xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-mono font-semibold">
                  <HeartPulse className="w-3.5 h-3.5 text-cyan-400" />
                  EXECUTIVE ENGINEERING SUMMARY
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Validated Liquid Compounding, Bioburden Prevention &amp; Digital Compliance
                </h2>
                <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  In pharmaceutical manufacturing, sterile liquid compounding of parenterals, ophthalmic solutions, biological suspensions, and oral syrups tolerates zero margin for deviation. Critical quality attributes (CQAs) including active ingredient potency, pH, dissolved oxygen, and sterility depend upon absolute mechanical precision and rigorous electronic batch record validation.
                </p>
                <p className="text-sm text-slate-400 font-light leading-relaxed">
                  MASK Control Systems engineers complete, fully documented automation solutions for liquid formulation cleanrooms across the UK. We combine fail-safe Siemens S7-1500 and Rockwell Allen-Bradley PLC architectures with ASME BPE compliant sanitary manifolds, magnetic drive agitators, automated CIP/SIP skids, and 21 CFR Part 11 compliant SCADA platforms. From raw API addition to sterile surge tank transfer, our systems deliver flawless batch repeatability and rapid regulatory audit approval.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-auto shrink-0">
                <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center">
                  <span className="block text-2xl font-bold text-cyan-400 font-mono">GAMP 5</span>
                  <span className="text-xs text-slate-300">V-Model Lifecycle</span>
                </div>
                <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center">
                  <span className="block text-2xl font-bold text-emerald-400 font-mono">Zero</span>
                  <span className="text-xs text-slate-300">Bioburden Holdover</span>
                </div>
                <Link
                  href="/contact/"
                  className="px-5 py-3 rounded-xl bg-[#6DA7BF] hover:bg-[#5b95ad] text-[#070D16] font-bold text-xs text-center transition-all"
                >
                  Book Validation Review
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 1: CORE PHARMACEUTICAL ARCHITECTURES
      ========================================= */}
      <section className="py-20 bg-[#070D16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              Cleanroom Unit Operations
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
              Validated Process Units for Sterile Formulations
            </h2>
            <p className="text-slate-400 text-sm mt-3 font-light">
              Integrating sanitary hardware, automated CIP/SIP sequences, and compliant digital batch management.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-cyan-500/40 transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Pipette className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">
                Sterile Batch Formulation Vessels
              </h3>
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                Jacketed 316L stainless steel vessels designed to ASME BPE standards with internal electropolish surface finish (Ra &lt; 0.4 &mu;m). Multi-cell gravimetric load cells and Coriolis mass meters ensure high-precision dosing of excipients, buffers, and active pharmaceutical ingredients (APIs).
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 pt-2 border-t border-white/5">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Electropolished 316L Wetted Surfaces</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Precision Multi-Cell Load Cell Weighing</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Hermetic Magnetic Impeller Agitation</span>
                </li>
              </ul>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-cyan-500/40 transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <RefreshCw className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">
                Automated Validated CIP / SIP Skids
              </h3>
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                Automated Clean-in-Place and Steam-in-Place systems executing multi-step validated cleaning recipes. Features dynamic conductivity tracking for detergent rinse cycles, sanitary diaphragm valve manifolds, and automated pure steam hold-timer validation at 121.1&deg;C.
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 pt-2 border-t border-white/5">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>WFI Final Rinse Conductivity &lt; 1.3 &mu;S/cm</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Zero Dead-Leg ASME BPE Block Valves</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Automated Steam Sterilization F0 Calculation</span>
                </li>
              </ul>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-cyan-500/40 transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
                <FileCheck2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">
                21 CFR Part 11 Electronic Records
              </h3>
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                Full digital compliance software integrated into HMI and SCADA supervisory layers. Delivers cryptographically secured electronic signatures, time-stamped audit trails, automated PDF batch report generation, and strict role-based operator permissions.
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 pt-2 border-t border-white/5">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
                  <span>Automated Tamper-Evident Audit Trails</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
                  <span>Dual e-Signature Step Authorizations</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
                  <span>ISA-88 Compliant Recipe Batch Engines</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 2: PROCESS ENGINEERING DEEP DIVE
      ========================================= */}
      <section className="py-20 bg-[#0C121C] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-300">
                <Workflow className="w-3.5 h-3.5" />
                <span>Sanitary Piping &amp; Automation</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                ASME BPE Sanitary Manifolds &amp; WFI Distribution
              </h2>
              <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
                Contamination risks in pharmaceutical liquid blending originate most frequently at pipe junctions, mechanical shaft seals, and stagnant dead legs. MASK engineering eliminates these vulnerability points through rigorous design:
              </p>

              <div className="space-y-4 pt-2">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0 font-bold text-xs">
                    WFI
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Closed-Loop Water-For-Injection (WFI) Sub-Loops</h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Continuous recirculation at 80&deg;C with sanitary backpressure control and sanitary zero dead-leg (ZDL) take-off valves feeding compounding vessels on automated volumetric demand.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 font-bold text-xs">
                    MAG
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Hermetic Bottom-Mount Magnetic Drive Mixers</h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Eliminates rotating mechanical shaft seals entering vessel headspaces. Drive magnets rotate an internal sanitary impeller levitated inside a weld-sealed containment shell, guaranteeing sterile isolation.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0 font-bold text-xs">
                    HMI
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Cleanroom Flush Stainless Steel Operator Consoles</h3>
                    <p className="text-xs text-slate-400 mt-1">
                      IP69K ingress-rated flush-mounted capacitive touchscreens built into 316L stainless cleanroom wall panels, fully compatible with aggressive sanitizing agents (VHP, IPA, and Spor-Klenz).
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="p-8 rounded-2xl bg-[#070D16] border border-cyan-500/30 relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl" />
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-cyan-400" />
                  GAMP 5 Validation Deliverables
                </h3>

                <ul className="space-y-3.5 text-xs text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>User Requirements Specification (URS) Traceability Matrix</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Functional Design Specification (FDS) &amp; Software Design (SDS)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Installation Qualification (IQ) &amp; Hardware Test Scripts</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Operational Qualification (OQ) Functional Challenge Protocols</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Electropolish Surface Ra Roughness &amp; Boroscope Weld Inspection Logs</span>
                  </li>
                </ul>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <Link
                    href="/contact/"
                    className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold text-xs uppercase tracking-wider text-center block transition-colors"
                  >
                    Request Validation Package
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 3: ENGINEERING CHALLENGES & SOLUTIONS
      ========================================= */}
      <section className="py-20 bg-[#070D16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              Problem &bull; Engineered Solution
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
              Solving Critical Liquid Compounding Vulnerabilities
            </h2>
            <p className="text-slate-400 text-sm mt-3 font-light">
              How MASK Control Systems eliminates cross-contamination, thermal cold spots, and data integrity non-compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Challenge 1 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-cyan-500/30 transition-all space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold text-sm">
                  01
                </div>
                <h3 className="text-base font-bold text-white">
                  Bioburden Accumulation in Dead-Leg Piping
                </h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                <strong className="text-slate-300">Hazard:</strong> Pipe tees exceeding two pipe diameters (2D dead legs) trap stagnant fluid, enabling biofilm development that resists standard chemical sanitization and contaminates subsequent batches.
              </p>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-300 space-y-1">
                <span className="font-semibold text-emerald-400 block">MASK Engineered Solution:</span>
                <span>Zero dead-leg block diaphragm valves (ASME BPE compliant L/D &lt; 1.5) integrated directly into vessel nozzles. Automated pulsed CIP spray ball regimes deliver turbulent wall impingement exceeding 1.5 m/s fluid velocity.</span>
              </div>
            </div>

            {/* Challenge 2 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-cyan-500/30 transition-all space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold text-sm">
                  02
                </div>
                <h3 className="text-base font-bold text-white">
                  Condensate Cold Spots During SIP Sterilization
                </h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                <strong className="text-slate-300">Hazard:</strong> Incomplete air displacement or trapped condensate at drain traps prevents pure steam from reaching 121.1&deg;C, invalidating sterilization and risking regulatory warning letters.
              </p>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-300 space-y-1">
                <span className="font-semibold text-emerald-400 block">MASK Engineered Solution:</span>
                <span>Dual PT100 temperature transmitters installed at every steam trap condensate leg. The PLC automated sterilization hold timer will only initiate when all drain points confirm saturated steam conditions simultaneously.</span>
              </div>
            </div>

            {/* Challenge 3 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-cyan-500/30 transition-all space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold text-sm">
                  03
                </div>
                <h3 className="text-base font-bold text-white">
                  Shear-Induced Denaturation of Active Proteins
                </h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                <strong className="text-slate-300">Hazard:</strong> High-speed mechanical agitation generates excessive shear rates that destroy tertiary protein structures in monoclonal antibodies and therapeutic vaccines, causing formulation precipitation.
              </p>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-300 space-y-1">
                <span className="font-semibold text-emerald-400 block">MASK Engineered Solution:</span>
                <span>Custom low-shear pitched-blade magnetic impellers driven by precision variable speed drives. The PLC monitors active drive torque feedback and liquid level sensors, modulating RPM to ensure rapid blend times without foaming.</span>
              </div>
            </div>

            {/* Challenge 4 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-cyan-500/30 transition-all space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold text-sm">
                  04
                </div>
                <h3 className="text-base font-bold text-white">
                  Audit Trail Data Integrity Non-Compliance
                </h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                <strong className="text-slate-300">Hazard:</strong> Shared operator logins or unlogged manual setpoint overrides during compounding violate MHRA and FDA data integrity guidance, risking regulatory quarantine of entire product batches.
              </p>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-300 space-y-1">
                <span className="font-semibold text-emerald-400 block">MASK Engineered Solution:</span>
                <span>Biometric / RFID badge reader login integrated directly with Windows Active Directory. Every recipe parameter change, alarm acknowledge, and valve command is permanently written to an encrypted, unalterable SQL audit log.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 4: REGULATORY COMPLIANCE MATRIX
      ========================================= */}
      <section className="py-20 bg-[#0C121C] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              Pharmaceutical Governance
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
              Statutory Alignment &amp; Validation Standards
            </h2>
            <p className="text-slate-400 text-sm mt-3 font-light">
              Every MASK liquid compounding installation satisfies rigorous UK MHRA, European EMA, and US FDA inspectorate expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-[#070D16] border border-white/10 hover:border-cyan-500/40 transition-all space-y-3">
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">Standard 1</span>
              <h3 className="text-base font-bold text-white">GAMP 5 (Second Edition)</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                Risk-based approach to compliant GxP computerized systems. Category 4 configured software lifecycle verification and formal traceability.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#070D16] border border-white/10 hover:border-cyan-500/40 transition-all space-y-3">
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">Standard 2</span>
              <h3 className="text-base font-bold text-white">FDA 21 CFR Part 11</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                Electronic records and electronic signatures. System security, audit trails, operational checks, and record retention protocols.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#070D16] border border-white/10 hover:border-cyan-500/40 transition-all space-y-3">
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">Standard 3</span>
              <h3 className="text-base font-bold text-white">ASME BPE-2022</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                Bioprocessing equipment standard for dimensions, tolerances, surface finishes (SF4 electropolish), orbital welds, and hygienic seals.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#070D16] border border-white/10 hover:border-cyan-500/40 transition-all space-y-3">
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">Standard 4</span>
              <h3 className="text-base font-bold text-white">EU GMP Annex 1</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                Manufacture of sterile medicinal products. Barrier separation, clean air velocity regulation, bioburden control, and continuous particulate monitoring.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 5: TECHNICAL FAQS (ACCORDION)
      ========================================= */}
      <section className="py-20 bg-[#070D16] border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              Engineering Support
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
              Frequently Asked Technical Questions
            </h2>
            <p className="text-slate-400 text-sm mt-3 font-light">
              Common engineering queries on sterile liquid blending, CIP/SIP validation, and GAMP 5 compliance documentation.
            </p>
          </div>

          <div className="space-y-4">
            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-cyan-400 transition-colors">
                <span>How does MASK ensure full compliance with FDA 21 CFR Part 11 and EU Annex 11?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-cyan-400 shrink-0" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                Our automation architectures incorporate role-based access control (RBAC), multi-level password security, automated time-stamped audit trails, and cryptographically secure electronic signatures for all critical batch steps, setpoint edits, and recipe authorizations.
              </div>
            </details>

            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-cyan-400 transition-colors">
                <span>What qualification documentation is supplied under the GAMP 5 lifecycle?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-cyan-400 shrink-0" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                We deliver comprehensive validation packs following the GAMP 5 V-Model: User Requirements Specification (URS), Functional Design Specification (FDS), Hardware/Software Design Specifications (HDS/SDS), Design Qualification (DQ), Installation Qualification (IQ), Operational Qualification (OQ), and full Factory Acceptance Testing (FAT) protocols.
              </div>
            </details>

            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-cyan-400 transition-colors">
                <span>How are thermal cold spots eliminated during Steam-in-Place (SIP) cycles?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-cyan-400 shrink-0" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                Our PLC control algorithms place calibrated PT100 temperature sensors at every vessel low point and steam trap condensate drain. The sterilization hold timer (minimum 121.1&deg;C for 30 minutes) will only start once all sensor locations simultaneously confirm saturated steam temperature, preventing cold pockets.
              </div>
            </details>

            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-cyan-400 transition-colors">
                <span>What mixing controls protect shear-sensitive biological active pharmaceutical ingredients (APIs)?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-cyan-400 shrink-0" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                We utilize bottom-mount magnetically coupled mixers with variable frequency drives (VFDs) programmed with smooth S-curve acceleration profiles. PLC algorithms continuously monitor power consumption, viscosity torque feedback, and impeller tip speeds to guarantee complete homogenization without denaturing delicate proteins.
              </div>
            </details>

            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-cyan-400 transition-colors">
                <span>Can MASK integrate formulation vessels with purified water (WFI) generation loops?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-cyan-400 shrink-0" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                Yes. We program automated Water-for-Injection (WFI) take-off valve sequences featuring continuous sanitary conductivity monitoring, sanitary recirculation loops, and backpressure regulation to guarantee zero stagnation and constant sterile delivery.
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 6: CONSULTATION CTA
      ========================================= */}
      <section className="py-20 bg-gradient-to-b from-[#0C121C] to-[#070D16] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-bold uppercase tracking-wider">
            <HeartPulse className="w-3.5 h-3.5" />
            Discuss Your Pharmaceutical Compounding Facility
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Consult Directly with Our UK Pharmaceutical Controls Engineers
          </h2>

          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto font-light leading-relaxed">
            From new sterile liquid compounding suites to automated CIP/SIP skid integration or 21 CFR Part 11 software validation, our GAMP 5 certified engineers are ready to assist.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/contact/"
              className="px-8 py-4 rounded-xl bg-[#6DA7BF] text-[#070D16] font-bold text-sm hover:bg-[#5b95ad] transition-all shadow-xl shadow-[#6DA7BF]/20 flex items-center gap-2"
            >
              <span>Schedule Engineering Scope Review</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href="tel:+447412999343"
              className="px-8 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-sm hover:bg-white/10 transition-all flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#6DA7BF]" />
              <span>+44 7412 999343</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
