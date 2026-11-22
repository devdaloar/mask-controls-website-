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
  Flame,
  Droplets,
  RotateCw,
  FileCheck2,
  ShieldCheck,
  RefreshCw,
  Wind,
  Pipette,
  Check,
  X,
  HelpCircle,
  Clock,
  Calendar,
  Building2,
  Boxes,
  Sliders,
  MoveVertical,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'Paints & Coatings Automation UK | MASK Controls',
  description: 'ATEX Zone 1 & DSEAR automation for UK paint, resin, and coatings plants. Hazardous solvent batching, explosion-proof MCCs, and SIL-rated safety.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/paints-inks-industrial-coatings/',
  },
  openGraph: {
    title: 'Paints & Coatings Automation UK | MASK Controls',
    description: 'ATEX Zone 1 & DSEAR automation for UK paint, resin, and coatings plants. Hazardous solvent batching, explosion-proof MCCs, and SIL-rated safety.',
    url: 'https://maskcontrols.com/industries/paints-inks-industrial-coatings/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/paints-inks-industrial-coatings.jpg',
        width: 1200,
        height: 675,
        alt: 'Paints, resins, coatings and industrial printing inks automated ATEX manufacturing facility',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Paints & Coatings Automation UK | MASK Controls',
    description: 'ATEX Zone 1 & DSEAR automation for UK paint, resin, and coatings plants. Hazardous solvent batching, explosion-proof MCCs, and SIL-rated safety.',
    images: ['https://maskcontrols.com/images/paints-inks-industrial-coatings.jpg'],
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
          name: 'Specialty Chemicals',
          item: 'https://maskcontrols.com/industries/specialty-chemicals-batch-reactions/',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Paints, Resins & Industrial Coatings',
          item: 'https://maskcontrols.com/industries/paints-inks-industrial-coatings/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/paints-inks-industrial-coatings/#service',
      name: 'Paints, Resins & Industrial Coatings Automation',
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
      serviceType: 'Hazardous Area Batching, ATEX Zone 1 Automation & DSEAR Controls',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Paints and Coatings Automation Engineering Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'ATEX Zone 1 Flameproof (Ex d) & Pressurized Purged (Ex p) Control Panels',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'High-Accuracy Solvent & Resin Coriolis Mass Flow Batching Systems',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'DSEAR 2002 Compliant Static Grounding & Nitrogen Blanketing Interlocks',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Automated Chemical Pigging Control & VOC Solvent Vapor Recovery Systems',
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
          name: 'What ATEX protection methods are used for control panels in paint manufacturing?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'In ATEX Zone 1 and Zone 2 solvent environments, MASK Control Systems utilizes Ex d flameproof cast enclosures for heavy power components, Ex p positive-pressure purged cabinets with continuous inert gas/air purging, and segregated Ex i intrinsic safety barriers for digital and analog instrumentation in vapor zones.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does an Ex p pressurized cabinet protect automation electronics in solvent areas?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'An Ex p enclosure maintains a continuous positive internal pressure relative to the surrounding room using clean dry air or nitrogen. Before power is energized, an automated pre-purge cycle flushes any residual solvent vapors. If internal pressure drops below statutory thresholds, power is automatically and safely disconnected.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can MASK automation systems manage automated pigging pipeline cleanouts?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Our PLC systems automate complete sanitary and chemical pigging sequences: launching foam or magnetic pigs via propellant air/nitrogen, tracking pig velocity via magnetic proximity sensors, verifying full pipe cleanout, and safely recovering solvent residues without manual intervention.',
          },
        },
        {
          '@type': 'Question',
          name: 'What safety interlocks are legally mandatory under DSEAR 2002 for solvent addition?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Under the Dangerous Substances and Explosive Atmospheres Regulations (DSEAR 2002), mandatory controls include static grounding verification interlocks, vessel nitrogen blanketing confirmation, mixer speed interlocks preventing agitation before minimum liquid submersion, and automated solvent shut-off valves linked to LEL gas detectors.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do high-shear disperser VFDs prevent motor overheating in hazardous zones?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We integrate certified Ex d / Ex eb variable speed motors equipped with dual embedded PTC thermistors and force-ventilated auxiliary explosion-proof cooling fans. Our PLC logic actively tracks drive thermal curves and adjusts agitation RPM dynamically as viscosity rises during pigment dispersion.',
          },
        },
      ],
    },
  ],
};

export default function PaintsInksIndustrialCoatingsPage() {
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
            src="/images/paints-inks-industrial-coatings.jpg"
            alt="Paints, resins, coatings and industrial printing inks automated ATEX manufacturing facility"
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
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs font-semibold uppercase tracking-wider text-amber-300">
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                <span>ATEX Zone 1 &amp; 2 Process Control &bull; DSEAR Compliance</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
                Paints, Resins &amp; Industrial Coatings Automation &amp; Batch Controls
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-[#6DA7BF]" />
                  16 min read
                </span>
                <span className="text-slate-600">&bull;</span>
                <span className="flex items-center gap-1.5 text-amber-300">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  DSEAR 2002 &amp; BS EN 60079
                </span>
                <span className="text-slate-600">&bull;</span>
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <ShieldCheck className="w-4 h-4" />
                  Ex d, Ex p &amp; SIL 2 Certified
                </span>
              </div>

              <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed max-w-3xl">
                Turnkey process automation, explosion-proof control panels, and precision solvent batching for UK manufacturers of industrial paints, synthetic resins, specialized coatings, and solvent-based printing inks. Engineered for strict DSEAR 2002 compliance, automated pigging pipeline cleanouts, and zero VOC release.
              </p>

              {/* Technical Capability Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
                  <span className="block text-xl font-bold text-amber-400 font-mono">&plusmn;0.05%</span>
                  <span className="text-[11px] text-slate-400">Mass Flow Precision</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
                  <span className="block text-xl font-bold text-white font-mono">Zone 1 / 21</span>
                  <span className="text-[11px] text-slate-400">ATEX &amp; IECEx Rating</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
                  <span className="block text-xl font-bold text-emerald-400 font-mono">&lt; 2 sec</span>
                  <span className="text-[11px] text-slate-400">Emergency Dump Valve</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
                  <span className="block text-xl font-bold text-[#6DA7BF] font-mono">Zero VOC</span>
                  <span className="text-[11px] text-slate-400">Closed Pigging Line</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  href="/contact/"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#6DA7BF] text-[#070D16] font-bold text-sm hover:bg-[#5b95ad] transition-all shadow-lg shadow-[#6DA7BF]/20"
                >
                  <span>Request ATEX Technical Consultation</span>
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
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-amber-500/30 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl" />
                <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                  <Gauge className="w-5 h-5 text-amber-400" />
                  Engineering Specifications
                </h3>
                <ul className="space-y-3 text-xs text-slate-300">
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Safety Standard:</span>
                    <span className="font-semibold text-white">DSEAR 2002 / BS EN 60079</span>
                  </li>
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Enclosure Type:</span>
                    <span className="font-semibold text-amber-300">Ex d Flameproof / Ex p Purged</span>
                  </li>
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Safety Integrity:</span>
                    <span className="font-semibold text-emerald-400">SIL 2 / SIL 3 Functional Safety</span>
                  </li>
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Dosing Accuracy:</span>
                    <span className="font-semibold text-white">&plusmn;0.05% Coriolis Mass Flow</span>
                  </li>
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Mixing Drives:</span>
                    <span className="font-semibold text-white">Ex eb Inverter-Duty Motors</span>
                  </li>
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Fieldbus Protocol:</span>
                    <span className="font-semibold text-white">Profinet, Modbus TCP IS</span>
                  </li>
                  <li className="flex justify-between py-1.5">
                    <span className="text-slate-400">VOC Abatement:</span>
                    <span className="font-semibold text-white">Nitrogen Pigging &amp; Scrubber SCADA</span>
                  </li>
                </ul>

                <div className="mt-6 pt-4 border-t border-white/10 text-center">
                  <Link
                    href="/industries/specialty-chemicals-batch-reactions/"
                    className="text-xs font-semibold text-[#6DA7BF] hover:text-white inline-flex items-center gap-1 transition-colors"
                  >
                    <span>Part of Specialty Chemicals Hub</span>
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
          <div className="p-8 rounded-2xl bg-gradient-to-r from-amber-950/20 via-[#0C121C] to-[#070D16] border border-amber-500/20">
            <div className="flex flex-col lg:flex-row gap-8 items-start justify-between">
              <div className="space-y-4 max-w-4xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-mono font-semibold">
                  <Flame className="w-3.5 h-3.5 text-amber-400" />
                  EXECUTIVE ENGINEERING SUMMARY
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Precision Solvent Dosing, Static Mitigation &amp; Fail-Safe Pigging
                </h2>
                <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  Industrial coating, polymer resin, and printing ink manufacturing involves volatile organic compounds (VOCs) including toluene, xylene, MEK, and ethyl acetate. These volatile liquids generate high explosive vapor concentrations (Zone 1/Zone 2), alongside combustible pigment dust clouds (Zone 21/Zone 22). Standard industrial automation hardware poses fatal ignition hazards without certified intrinsic barriers, purge systems, and static earthing interlocks.
                </p>
                <p className="text-sm text-slate-400 font-light leading-relaxed">
                  MASK Control Systems engineers complete, certified automation architectures for paints and coatings plants across the UK. We combine Siemens S7-1500F and Rockwell GuardLogix safety PLCs with ATEX Zone 1 field instrumentation, nitrogen-purged Ex p operator HMIs, automated multi-port pigging manifolds, and precision mass flow metering skids. The result is rapid recipe changeovers, zero cross-color contamination, and full statutory compliance under UK DSEAR 2002 regulations.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-auto shrink-0">
                <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center">
                  <span className="block text-2xl font-bold text-amber-400 font-mono">100%</span>
                  <span className="text-xs text-slate-300">Spark-Free Interlocks</span>
                </div>
                <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center">
                  <span className="block text-2xl font-bold text-emerald-400 font-mono">Zero</span>
                  <span className="text-xs text-slate-300">Solvent Line Residue</span>
                </div>
                <Link
                  href="/contact/"
                  className="px-5 py-3 rounded-xl bg-[#6DA7BF] hover:bg-[#5b95ad] text-[#070D16] font-bold text-xs text-center transition-all"
                >
                  Book Plant ATEX Survey
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 1: CORE AUTOMATION ARCHITECTURES
      ========================================= */}
      <section className="py-20 bg-[#070D16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              Process Unit Operations
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
              Turnkey Control Architectures for Hazardous Liquids
            </h2>
            <p className="text-slate-400 text-sm mt-3 font-light">
              Engineering safety, repeatability, and throughput across batch vessels, disperser drives, and pipeline recovery networks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-amber-500/40 transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Pipette className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">
                Solvent &amp; Resin Mass Batching Skids
              </h3>
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                Gravimetric batching skids engineered with dual Coriolis mass flow meters and pneumatic modulating control valves. We engineer multi-speed fill algorithms that transition from high-velocity bulk addition to precision micro-drip dribble feeds, achieving &plusmn;0.05% formulation accuracy independent of solvent temperature fluctuations.
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 pt-2 border-t border-white/5">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>Coriolis Direct Mass Metering</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>Two-Stage Dribble Feed Cutoff</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>Recipe Management with ISA-88 Batch</span>
                </li>
              </ul>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-amber-500/40 transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <RotateCw className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">
                High-Shear Dispersion &amp; Viscosity Control
              </h3>
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                Industrial dissolvers require heavy motor power to disperse titanium dioxide and color pigments into viscous resins. Our control panels integrate certified Ex eb inverter-duty motors, dynamic drive torque monitoring, and automatic blade speed adjustment to maintain constant tip speed as batch rheology changes.
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 pt-2 border-t border-white/5">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Closed-Loop Viscosity Torque Tracking</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Thermistor Motor Winding Protection</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Submersion Level Safety Speed Interlock</span>
                </li>
              </ul>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-amber-500/40 transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <RefreshCw className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">
                Automated Pipeline Pigging Cleanout
              </h3>
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                Changing from dark to light paint formulations traditionally wasted thousands of litres of wash solvent. We deploy automated pipeline pigging systems featuring magnetic projectile detectors, pressurized nitrogen launch stations, and receiving manifolds that recover over 99% of residual product without opening lines.
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 pt-2 border-t border-white/5">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Nitrogen Propellant Sequence Automation</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Magnetic Proximity Pig Detection</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>90% Reduction in Effluent Wash Solvent</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 2: HAZARDOUS ENCLOSURE ARCHITECTURE
      ========================================= */}
      <section className="py-20 bg-[#0C121C] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs font-semibold text-amber-300">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>ATEX Protection Concepts</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                Ex d Flameproof &amp; Ex p Purged Panel Engineering
              </h2>
              <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
                Standard control panels cannot be located near mixing tanks where flammable solvent vapors are present. MASK manufactures custom certified assemblies engineered according to BS EN 60079-14:
              </p>

              <div className="space-y-4 pt-2">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 font-bold text-xs">
                    Ex p
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Pressurized Continuous Purge (BS EN 60079-2)</h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Maintains positive dry air or nitrogen pressure inside standard mild steel or 316 stainless enclosures. Features automatic pre-purge flow timing and fail-safe power isolation if chamber pressure drops below safe statutory limits.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-[#6DA7BF]/20 text-[#6DA7BF] flex items-center justify-center shrink-0 font-bold text-xs">
                    Ex d
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Heavy-Duty Flameproof Enclosures (BS EN 60079-1)</h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Machined aluminum or cast stainless enclosures capable of containing an internal explosion without propagating flames to surrounding flammable factory atmospheres. Used for main breakers, motor starters, and contactors.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 font-bold text-xs">
                    Ex i
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Intrinsically Safe Galvanic Barriers (BS EN 60079-11)</h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Limiting electrical energy and thermal output below the ignition threshold of Class IIA, IIB, and IIC gases for analog flowmeters, load cells, level switches, and emergency stops located directly in Zone 0 and Zone 1 vessels.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="p-8 rounded-2xl bg-[#070D16] border border-amber-500/30 relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl" />
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                  <FileCheck2 className="w-5 h-5 text-amber-400" />
                  Statutory Deliverables Package
                </h3>

                <ul className="space-y-3.5 text-xs text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>DSEAR 2002 Hazardous Area Classification (HAC) Zoning</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Full Intrinsic Safety Loop Calculation Dossier</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>UKCA / CE Declaration of Conformity to ATEX 2014/34/EU</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Functional Safety Assessment to EN ISO 13849-1 (SIL 2 / PLd)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Comprehensive EPLAN Pro Panel 3D Schematics &amp; O&amp;M Manuals</span>
                  </li>
                </ul>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <Link
                    href="/contact/"
                    className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs uppercase tracking-wider text-center block transition-colors"
                  >
                    Request Compliance Review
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
              Solving Hazardous Coatings Production Bottlenecks
            </h2>
            <p className="text-slate-400 text-sm mt-3 font-light">
              How MASK Control Systems eliminates ignition risks, batch errors, and equipment degradation in chemical plants.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Challenge 1 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-amber-500/30 transition-all space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold text-sm">
                  01
                </div>
                <h3 className="text-base font-bold text-white">
                  Static Charge Ignition During Solvent Transfer
                </h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                <strong className="text-slate-300">Hazard:</strong> Transferring non-conductive solvents (e.g. xylene, toluene) generates high electrostatic potential. An ungrounded vessel or hose connection creates spark discharge inside vapor-rich atmospheres.
              </p>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-300 space-y-1">
                <span className="font-semibold text-emerald-400 block">MASK Engineered Solution:</span>
                <span>Active grounding monitoring clamps interlocked directly into the PLC safety circuit. Solvent transfer pumps will not energize unless earth loop resistance measures strictly below 10 Ohms with positive vessel capacitance verification.</span>
              </div>
            </div>

            {/* Challenge 2 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-amber-500/30 transition-all space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold text-sm">
                  02
                </div>
                <h3 className="text-base font-bold text-white">
                  Exothermic Reaction Runaway in Alkyd &amp; Acrylic Resins
                </h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                <strong className="text-slate-300">Hazard:</strong> Polymerization reactions are intensely exothermic. If cooling jacket circulation slows or catalyst dosing overshoots, uncontrolled thermal runaway risks vessel overpressure and catastrophic rupture.
              </p>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-300 space-y-1">
                <span className="font-semibold text-emerald-400 block">MASK Engineered Solution:</span>
                <span>Split-range cascade PID temperature control managing thermal oil and chilled glycol jackets simultaneously. Automated SIL 2 high-high temperature trip valves instantly dump reaction inhibitor quench media into the vessel core.</span>
              </div>
            </div>

            {/* Challenge 3 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-amber-500/30 transition-all space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold text-sm">
                  03
                </div>
                <h3 className="text-base font-bold text-white">
                  Cross-Contamination in Shared Pigment Manifolds
                </h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                <strong className="text-slate-300">Hazard:</strong> Traces of black or red pigment remaining in piping can ruin consecutive batches of white primer or clear topcoats, resulting in thousands of pounds of scrap and lengthy manual flush downtime.
              </p>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-300 space-y-1">
                <span className="font-semibold text-emerald-400 block">MASK Engineered Solution:</span>
                <span>Fully automated dual-pig launch and retrieve systems using food/chemical grade polyurethane projectiles driven by inert nitrogen. Manifold flush sequences are recorded to SQL batch historians for full quality traceability.</span>
              </div>
            </div>

            {/* Challenge 4 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-amber-500/30 transition-all space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold text-sm">
                  04
                </div>
                <h3 className="text-base font-bold text-white">
                  HSE Statutory VOC Discharge Breaches
                </h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                <strong className="text-slate-300">Hazard:</strong> Unmonitored solvent evaporation during tank filling and vessel cleaning triggers heavy Environmental Agency penalties and occupational exposure limits for plant operators.
              </p>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-300 space-y-1">
                <span className="font-semibold text-emerald-400 block">MASK Engineered Solution:</span>
                <span>Integrated vapor balance line controls and wet scrubber telemetry. Flame arrestors and LEL gas monitoring sensors feedback continuously to central SCADA, automatically throttling filling speeds if VOC threshold limits approach.</span>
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
              Statutory Alignment
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
              UK &amp; International Safety Standards
            </h2>
            <p className="text-slate-400 text-sm mt-3 font-light">
              Every MASK control installation is certified to satisfy UK HSE inspectorate guidelines and global explosive safety directives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-[#070D16] border border-white/10 hover:border-amber-500/40 transition-all space-y-3">
              <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Regulation 1</span>
              <h3 className="text-base font-bold text-white">DSEAR 2002</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                Statutory risk assessment, zone classification, spark mitigation, and formal ventilation verification across explosive liquid processing facilities.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#070D16] border border-white/10 hover:border-amber-500/40 transition-all space-y-3">
              <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Regulation 2</span>
              <h3 className="text-base font-bold text-white">BS EN 60079-14</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                Electrical installations design, selection, and erection in explosive atmospheres. Segregation of IS circuits and certified cable glanding.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#070D16] border border-white/10 hover:border-amber-500/40 transition-all space-y-3">
              <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Regulation 3</span>
              <h3 className="text-base font-bold text-white">BS EN 60204-1</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                Safety of machinery electrical equipment. Short-circuit calculations, earthing bonding verification, and emergency stop interlock integrity.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#070D16] border border-white/10 hover:border-amber-500/40 transition-all space-y-3">
              <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Regulation 4</span>
              <h3 className="text-base font-bold text-white">ATEX 2014/34/EU</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                Equipment and protective systems intended for use in potentially explosive atmospheres. UKCA / CE conformity declarations and serial traceability.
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
              Common engineering queries on ATEX panel certifications, DSEAR compliance, and automated pigging systems.
            </p>
          </div>

          <div className="space-y-4">
            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-amber-400 transition-colors">
                <span>What ATEX protection methods are used for control panels in paint manufacturing?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-amber-400 shrink-0" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                In ATEX Zone 1 and Zone 2 solvent environments, MASK Control Systems utilizes Ex d flameproof cast enclosures for heavy power components, Ex p positive-pressure purged cabinets with continuous inert gas/air purging, and segregated Ex i intrinsic safety barriers for digital and analog instrumentation in vapor zones.
              </div>
            </details>

            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-amber-400 transition-colors">
                <span>How does an Ex p pressurized cabinet protect automation electronics in solvent areas?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-amber-400 shrink-0" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                An Ex p enclosure maintains a continuous positive internal pressure relative to the surrounding room using clean dry air or nitrogen. Before power is energized, an automated pre-purge cycle flushes any residual solvent vapors. If internal pressure drops below statutory thresholds, power is automatically and safely disconnected.
              </div>
            </details>

            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-amber-400 transition-colors">
                <span>Can MASK automation systems manage automated pigging pipeline cleanouts?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-amber-400 shrink-0" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                Yes. Our PLC systems automate complete sanitary and chemical pigging sequences: launching foam or magnetic pigs via propellant air/nitrogen, tracking pig velocity via magnetic proximity sensors, verifying full pipe cleanout, and safely recovering solvent residues without manual intervention.
              </div>
            </details>

            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-amber-400 transition-colors">
                <span>What safety interlocks are legally mandatory under DSEAR 2002 for solvent addition?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-amber-400 shrink-0" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                Under the Dangerous Substances and Explosive Atmospheres Regulations (DSEAR 2002), mandatory controls include static grounding verification interlocks, vessel nitrogen blanketing confirmation, mixer speed interlocks preventing agitation before minimum liquid submersion, and automated solvent shut-off valves linked to LEL gas detectors.
              </div>
            </details>

            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-amber-400 transition-colors">
                <span>How do high-shear disperser VFDs prevent motor overheating in hazardous zones?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-amber-400 shrink-0" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                We integrate certified Ex d / Ex eb variable speed motors equipped with dual embedded PTC thermistors and force-ventilated auxiliary explosion-proof cooling fans. Our PLC logic actively tracks drive thermal curves and adjusts agitation RPM dynamically as viscosity rises during pigment dispersion.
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
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Flame className="w-3.5 h-3.5" />
            Discuss Your Hazardous Coatings Facility
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Consult Directly with Our UK ATEX Automation Engineers
          </h2>

          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto font-light leading-relaxed">
            From new solvent batching skids to retrofitting Ex p pressurized panels or executing DSEAR compliant migrations, our certified controls specialists are ready to assist.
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
