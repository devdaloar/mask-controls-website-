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
  Wind,
  Thermometer,
  Droplets,
  DoorClosed,
  FileCheck2,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'Cleanroom HVAC & Pressure Cascades Automation | MASK',
  description: 'Specialist cleanroom HVAC automation, ISO 14644 pressure cascade control, 21 CFR Part 11 EMS, and HEPA filtration monitoring for UK life sciences.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/cleanroom-hvac-pressure-cascades/',
  },
  openGraph: {
    title: 'Cleanroom HVAC & Pressure Cascades Automation | MASK',
    description: 'Specialist cleanroom HVAC automation, ISO 14644 pressure cascade control, 21 CFR Part 11 EMS, and HEPA filtration monitoring for UK life sciences.',
    url: 'https://maskcontrols.com/industries/cleanroom-hvac-pressure-cascades/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/cleanroom-hvac-pressure-cascades.jpg',
        width: 1200,
        height: 630,
        alt: 'Pharmaceutical cleanroom HVAC control panel and air pressure cascade automation system',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cleanroom HVAC & Pressure Cascades Automation | MASK',
    description: 'Specialist cleanroom HVAC automation, ISO 14644 pressure cascade control, 21 CFR Part 11 EMS, and HEPA filtration monitoring for UK life sciences.',
    images: ['https://maskcontrols.com/images/cleanroom-hvac-pressure-cascades.jpg'],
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
          name: 'Cleanroom HVAC & Pressure Cascades',
          item: 'https://maskcontrols.com/industries/cleanroom-hvac-pressure-cascades/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/cleanroom-hvac-pressure-cascades/#service',
      name: 'Cleanroom HVAC & Differential Pressure Cascade Automation Systems',
      provider: {
        '@type': 'EngineeringService',
        name: 'MASK Control Systems Ltd',
        url: 'https://maskcontrols.com/',
        telephone: '+44 7412 999343',
        email: 'info@maskcontrols.com',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Unit 4, Enterprise Court',
          addressLocality: 'St Helens',
          addressRegion: 'Merseyside',
          postalCode: 'WA9 5FZ',
          addressCountry: 'GB',
        },
      },
      serviceType: 'Cleanroom HVAC Automation, Pressure Cascade Controls & 21 CFR Part 11 EMS',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Cleanroom HVAC Automation Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'ISO 14644-1 and EU GMP Annex 1 Cleanroom Differential Pressure Cascade Controls',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'FDA 21 CFR Part 11 and EU GMP Annex 11 Environmental Monitoring Systems (EMS)',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Air Handling Unit (AHU) EC Fan Array, VAV and Psychrometric Temperature-Humidity Control',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'HEPA and ULPA Filter Differential Pressure Monitoring and Airlock Door Interlocking Panels',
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
          name: 'What differential pressure cascade is required between cleanroom classifications under EU GMP Annex 1?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Under EU GMP Annex 1 (2022 revision), a pressure differential of 10 to 15 Pascals (target 12.5 Pa) is typically required between rooms of different cleanliness grades (e.g., Grade B to Grade C, or Grade C to Grade D) when all doors are closed. For aseptic processing zones (Grade A/B), positive pressure must be maintained to prevent airborne particulate ingress. In hazardous potent drug or bio-containment facilities (BSL-3/4), negative pressure cascades are engineered with sink airlocks to contain airborne contaminants while protecting operators.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does MASK ensure cleanroom pressure cascades do not collapse when doors open?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'MASK implements high-speed VAV damper control combined with magnetic door interlocks and personnel airlock (PAL) / material airlock (MAL) logic. When an operator badges into an airlock, the opposing door is electronically held shut, preventing cross-contamination. Control loops utilize fast-acting actuators (<2 to 3 second travel time) with feed-forward door status triggers to quickly compensate airflow before pressure drops below critical regulatory alarm thresholds.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the difference between a Cleanroom BMS and an EMS under 21 CFR Part 11?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A Building Management System (BMS) manages general facility HVAC equipment, comfort conditioning, and energy efficiency. A validated Environmental Monitoring System (EMS) monitors critical process parameters (room pressure, temperature, relative humidity, and non-viable / viable particle counts). Under FDA 21 CFR Part 11 and EU GMP Annex 11, the EMS requires immutable audit trails, restricted operator permissions, cryptographic log security, and continuous historical archiving for regulatory batch release.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does the control system handle automatic duty and standby AHU changeover without room contamination?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Our control panels incorporate bumpless duty and standby changeover sequences. If a primary AHU fan trips or static duct pressure drops, motorized backdraft isolation dampers on the standby AHU actuate while its VFD or EC fan array ramps up simultaneously. This synchronized transition ensures continuous airflow and eliminates pressure inversion or reverse flow through HEPA filter banks.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can MASK integrate viable and non-viable particle counters directly into the PLC and SCADA?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. We integrate optical particle counters (measuring 0.5 micrometre and 5.0 micrometre particles) and active air microbial samplers via Modbus TCP, OPC UA, or Profinet. Live count readings are displayed on local touch panels and SCADA displays, triggering automated alert and action level alarms per ISO 14644-2 standards.',
          },
        },
        {
          '@type': 'Question',
          name: 'What validation documentation does MASK provide for cleanroom control panel installations?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'In alignment with GAMP 5 V-model lifecycles, MASK provides complete documentation packages including User Requirements Specification (URS) traceability matrices, Functional Design Specifications (FDS), Hardware/Software Design Specifications (HDS/SDS), Factory Acceptance Testing (FAT) protocols, Site Acceptance Testing (SAT), and IQ/OQ execution scripts with sensor calibration certificates.',
          },
        },
      ],
    },
  ],
};

export default function CleanroomHvacPressureCascadesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* =========================================
          HERO SECTION
      ========================================= */}
      <section className="relative bg-[#070D16] text-white pt-28 pb-20 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src="/images/cleanroom-hvac-pressure-cascades.jpg"
            alt="Pharmaceutical cleanroom HVAC control panel and air pressure cascade automation system"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070D16] via-[#070D16]/90 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li className="text-slate-600">/</li>
              <li>
                <Link href="/industries/" className="hover:text-white transition-colors">
                  Industries
                </Link>
              </li>
              <li className="text-slate-600">/</li>
              <li>
                <Link href="/industries/pharmaceutical-medical/" className="hover:text-white transition-colors">
                  Pharmaceutical &amp; Medical
                </Link>
              </li>
              <li className="text-slate-600">/</li>
              <li className="text-[#6DA7BF] font-medium">Cleanroom HVAC &amp; Pressure Cascades</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                <Wind className="w-3.5 h-3.5" />
                <span>Pharmaceutical Cleanroom Automation &amp; HVAC Controls</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
                Cleanroom HVAC &amp; Differential Pressure Cascade Automation Systems
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-[#6DA7BF]" />
                  16 min read
                </span>
                <span className="text-slate-600">•</span>
                <span className="flex items-center gap-1.5 text-cyan-300">
                  <CheckCircle2 className="w-4 h-4" />
                  ISO 14644-1 &amp; EU GMP Annex 1
                </span>
                <span className="text-slate-600">•</span>
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <ShieldCheck className="w-4 h-4" />
                  21 CFR Part 11 Compliant
                </span>
              </div>

              <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed max-w-3xl">
                Bespoke cleanroom HVAC control panels, automated differential pressure cascade loops, closed-loop psychrometric temperature-humidity regulation, and 21 CFR Part 11 validated environmental monitoring systems (EMS) engineered for UK pharmaceutical facilities, aseptic fill-finish suites, and biotech laboratories.
              </p>

              {/* Technical Capability Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
                  <span className="block text-xl font-bold text-cyan-400 font-mono">±1 Pa</span>
                  <span className="text-[11px] text-slate-400">Pressure Stability</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
                  <span className="block text-xl font-bold text-white font-mono">20-60+</span>
                  <span className="text-[11px] text-slate-400">Air Changes / Hour</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
                  <span className="block text-xl font-bold text-emerald-400 font-mono">&lt;2 sec</span>
                  <span className="text-[11px] text-slate-400">VAV Damper Trim</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
                  <span className="block text-xl font-bold text-[#6DA7BF] font-mono">GAMP 5</span>
                  <span className="text-[11px] text-slate-400">Category 4/5 Software</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  href="/contact/"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#6DA7BF] text-[#070D16] font-bold text-sm hover:bg-[#5b95ad] transition-all shadow-lg shadow-[#6DA7BF]/20"
                >
                  <span>Request Cleanroom Technical Consultation</span>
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
                    <span className="text-slate-400">Cleanroom Standard:</span>
                    <span className="font-semibold text-white">ISO 14644-1 (ISO 5-8)</span>
                  </li>
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">GMP Classifications:</span>
                    <span className="font-semibold text-cyan-300">EU GMP Grade A, B, C, D</span>
                  </li>
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Pressure Differential:</span>
                    <span className="font-semibold text-white">10 to 15 Pa Cascades</span>
                  </li>
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Temperature Tolerance:</span>
                    <span className="font-semibold text-white">±0.5°C Closed-Loop PID</span>
                  </li>
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Relative Humidity:</span>
                    <span className="font-semibold text-white">±3% RH Psychrometric Trim</span>
                  </li>
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Data Integrity:</span>
                    <span className="font-semibold text-emerald-400">FDA 21 CFR Part 11 / Annex 11</span>
                  </li>
                  <li className="flex justify-between py-1.5">
                    <span className="text-slate-400">Door Interlocks:</span>
                    <span className="font-semibold text-white">PAL / MAL Airlock Mag-Locks</span>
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
          EXECUTIVE OVERVIEW (NO BLUF TEXT)
      ========================================= */}
      <section className="py-16 bg-[#0B1320] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 rounded-2xl bg-gradient-to-r from-cyan-950/30 to-[#070D16] border border-cyan-500/20">
            <div className="flex flex-col lg:flex-row gap-8 items-start justify-between">
              <div className="space-y-4 max-w-4xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-mono font-semibold">
                  <Wind className="w-3.5 h-3.5" />
                  EXECUTIVE ENGINEERING SUMMARY
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Precision Air Handling &amp; Pressure Cascade Integrity for Regulated Environments
                </h2>
                <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  In pharmaceutical manufacturing, biotechnology suites, and aseptic compounding rooms, maintaining strict air pressure differentials is the primary physical defense against airborne cross-contamination. Under revised EU GMP Annex 1 guidelines, cleanroom operators face tightened scrutiny regarding continuous pressure recording, air velocity profiles, HEPA filter integrity, and airlock door discipline.
                </p>
                <p className="text-sm text-slate-400 font-light leading-relaxed">
                  MASK Control Systems designs and integrates fully validated PLC-based cleanroom HVAC and Environmental Monitoring Systems (EMS). By decoupling critical regulatory monitoring from general building automation, we provide life sciences manufacturers with ultra-stable differential pressure cascades (±1 Pa control accuracy), rapid-response VAV air velocity control, and 21 CFR Part 11 compliant audit trails that guarantee seamless MHRA and FDA inspection readiness.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-auto shrink-0">
                <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center">
                  <span className="block text-2xl font-bold text-cyan-400 font-mono">100%</span>
                  <span className="text-xs text-slate-300">Annex 1 Compliance</span>
                </div>
                <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center">
                  <span className="block text-2xl font-bold text-emerald-400 font-mono">Zero</span>
                  <span className="text-xs text-slate-300">Pressure Inversion Risk</span>
                </div>
                <Link
                  href="/contact/"
                  className="px-5 py-3 rounded-xl bg-[#6DA7BF] hover:bg-[#5b95ad] text-[#070D16] font-bold text-xs text-center transition-all"
                >
                  Book Site Survey
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 1: PRESSURE CASCADE REGIMES
      ========================================= */}
      <section className="py-20 bg-[#070D16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              Differential Pressure Control
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
              Engineered Pressure Cascades: Positive vs Negative Regimes
            </h2>
            <p className="text-slate-400 text-sm mt-3 font-light">
              Designing air pressure hierarchies that balance operator safety, biological containment, and sterile product integrity across all classified zones.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Positive Pressure Regimes */}
            <div className="p-8 rounded-2xl bg-[#0C121C] border border-cyan-500/30 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-md text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                    Aseptic Protection
                  </span>
                  <span className="text-xs font-mono text-cyan-400">POSITIVE CASCADE</span>
                </div>
                <h3 className="text-xl font-bold text-white">
                  Positive Pressure Cascades (Grade A / B / C / D)
                </h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Used in sterile fill-finish suites, sterile powder compounding, and medical implant packaging. The highest cleanliness zone (Grade A/B) is maintained at the highest static pressure (+45 to +60 Pa relative to ambient), cascading down through Grade C (+30 Pa), Grade D (+15 Pa), and unclassified corridors.
                </p>
                <div className="space-y-2.5 pt-2">
                  <div className="flex items-start gap-2.5 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span><strong>Outward Air Velocity:</strong> Guarantees that opening any access door causes clean air to blow outward, preventing particulate ingress into the core sterile field.</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span><strong>Cascade Differentials:</strong> Maintained at 10 to 15 Pa steps across airlocks per EU GMP Annex 1 guidelines.</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span><strong>Overpressure Relief:</strong> Precision counterweighted or motorized barometric relief dampers prevent envelope overpressurization.</span>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 text-xs font-mono text-cyan-400">
                Target: 12.5 Pa (+/-1 Pa) differential between adjacent grades
              </div>
            </div>

            {/* Negative Pressure Regimes */}
            <div className="p-8 rounded-2xl bg-[#0C121C] border border-purple-500/30 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-md text-xs font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                    Biohazard &amp; Potent Containment
                  </span>
                  <span className="text-xs font-mono text-purple-400">NEGATIVE CASCADE</span>
                </div>
                <h3 className="text-xl font-bold text-white">
                  Negative Pressure Cascades (BSL-2/3 &amp; HPAPI)
                </h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Engineered for High-Potency Active Pharmaceutical Ingredients (HPAPI), cytotoxic vial filling, viral vector gene therapies, and biosafety laboratories. The active processing suite is held negative relative to surrounding buffer zones to prevent airborne biological or chemical escape.
                </p>
                <div className="space-y-2.5 pt-2">
                  <div className="flex items-start gap-2.5 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span><strong>Sink Airlocks (Negative Airlock):</strong> Airlock pressure is lower than both the cleanroom and the corridor, drawing air in from both sides for total exhaust.</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span><strong>Bubble Airlocks (Positive Airlock):</strong> Buffer airlock is positive to both the corridor and negative suite, creating an air barrier that prevents cross-contamination.</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span><strong>Safe-Change Bag-In/Bag-Out:</strong> Exhaust HEPA filtration monitoring with automated negative pressure isolation during filter swap-out.</span>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 text-xs font-mono text-purple-400">
                COSHH &amp; ACDP Class 2/3 containment interlocks verified
              </div>
            </div>
          </div>

          {/* Airlock Door Interlocking System */}
          <div className="mt-8 p-6 rounded-2xl bg-[#0C121C] border border-white/10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
                  <DoorClosed className="w-4 h-4" />
                  <span>Airlock Integrity Control</span>
                </div>
                <h3 className="text-xl font-bold text-white">
                  Automated Personnel (PAL) &amp; Material (MAL) Airlock Door Interlocking
                </h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Pressure cascades immediately fail if opposing airlock doors are opened simultaneously. MASK engineers integrated door management panels featuring 1200 lb electromagnetic locks, capacitive push buttons, LED status beacons (Green = Free to Enter, Red = Locked / Flushing), and adjustable purge delay timers. Control algorithms notify operators of door hold-open violations through audible sounders and SCADA event logs before room pressure decays.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col gap-2">
                <div className="p-3 rounded-lg bg-black/40 border border-white/5 text-xs text-slate-300 flex items-center justify-between">
                  <span>Simultaneous Door Inhibit:</span>
                  <span className="font-mono text-emerald-400 font-bold">100% Interlocked</span>
                </div>
                <div className="p-3 rounded-lg bg-black/40 border border-white/5 text-xs text-slate-300 flex items-center justify-between">
                  <span>Emergency Break-Glass:</span>
                  <span className="font-mono text-cyan-400 font-bold">Hardware Failsafe</span>
                </div>
                <div className="p-3 rounded-lg bg-black/40 border border-white/5 text-xs text-slate-300 flex items-center justify-between">
                  <span>Purge Timer Sequence:</span>
                  <span className="font-mono text-amber-400 font-bold">15 - 90s Variable</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 2: AHU AUTOMATION & PSYCHROMETRIC CONTROL
      ========================================= */}
      <section className="py-20 bg-[#0A101A] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              Air Handling Automation
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
              High-Precision AHU Automation &amp; Psychrometric Control
            </h2>
            <p className="text-slate-400 text-sm mt-3 font-light">
              Regulating variable air volume dampers, EC plug fan arrays, chilled water cooling coils, and clean steam humidification for tight microclimate tolerances.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-cyan-500/40 transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Wind className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">
                VAV &amp; EC Fan Array Regulation
              </h3>
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                Cleanrooms require massive volumetric throughput (20 to 60+ Air Changes per Hour). We integrate multi-fan EC plug fan arrays over high-speed Profinet/Modbus networks. If an individual fan module faults, the remaining fans dynamically ramp up within 500 milliseconds to preserve supply CFM without pressure drop.
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 pt-2 border-t border-white/5">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>N+1 Fan Array Redundancy</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Fast-Acting VAV Dampers (&lt;3s stroke)</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Night Setback &amp; Unoccupied Eco Modes</span>
                </li>
              </ul>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-cyan-500/40 transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <Thermometer className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">
                Temperature &amp; Humidity PID Loops
              </h3>
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                Tight environmental control (19°C to 21°C ±0.5°C and 45% to 55% RH ±3%) is vital for pharmaceutical tablet formulation, moisture-sensitive powders, and operator comfort under bunny suits. We program decoupled cascade PID loops coordinating chilled water coils, electric heaters, and steam humidifiers.
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 pt-2 border-t border-white/5">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                  <span>Chilled Water Dehumidification Reheat</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                  <span>Clean Steam / Ultrasonic Humidifier Trim</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                  <span>Psychrometric Dew-Point Calculations</span>
                </li>
              </ul>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-cyan-500/40 transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Gauge className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">
                HEPA / ULPA Filtration Monitoring
              </h3>
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                Terminal H14 HEPA (99.995%) and U15 ULPA filters require continuous differential pressure surveillance across their life cycle. Piezoresistive differential pressure transmitters (0 to 500 Pa) track filter loading, triggering preventative maintenance warnings before face velocity collapses below 0.36 to 0.54 m/s.
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 pt-2 border-t border-white/5">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Filter Clogging Pre-Alarms &amp; Trip Limits</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>EN 1822 / ISO 29463 Verification Support</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>DOP / Emery Aerosol Test Port Integration</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 3: 21 CFR PART 11 EMS ARCHITECTURE
      ========================================= */}
      <section className="py-20 bg-[#070D16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full">
                Regulatory Data Integrity
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                FDA 21 CFR Part 11 &amp; Annex 11 Environmental Monitoring Systems (EMS)
              </h2>

              <p className="text-sm text-slate-300 font-light leading-relaxed">
                While a standard Building Management System (BMS) manages utility equipment for operational efficiency, an Environmental Monitoring System (EMS) directly influences product quality and batch release. Under Good Automated Manufacturing Practice (GAMP 5), MASK engineers segregated, fully validated EMS architectures.
              </p>

              <div className="space-y-4 pt-2">
                <div className="p-4 rounded-xl bg-[#0C121C] border border-white/10 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                    <FileCheck2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Immutable Audit Trails &amp; E-Signatures</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Every parameter adjustment, setpoint change, alarm acknowledgment, and calibration offset is recorded with user ID, timestamp, old value, new value, and mandatory reason for change.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#0C121C] border border-white/10 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                    <Activity className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Particle Counter &amp; Microbiological Sampling</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Direct integration with continuous airborne optical particle counters (0.5µm &amp; 5.0µm) and viable microbial samplers with automated Grade A/B alert threshold excursion triggers.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#0C121C] border border-white/10 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                    <RefreshCw className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Redundant Historians &amp; NTP Time Sync</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Dual SQL database historians with automated failover and Network Time Protocol (NTP) synchronization ensure all PLCs, HMIs, and SCADA servers share identical millisecond timebases.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="p-8 rounded-2xl bg-[#0C121C] border border-white/10 space-y-6">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Layers className="w-5 h-5 text-[#6DA7BF]" />
                  BMS vs EMS Architecture Matrix
                </h3>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 text-slate-400">
                        <th className="py-2.5 font-semibold">Attribute</th>
                        <th className="py-2.5 font-semibold text-slate-300">Cleanroom BMS</th>
                        <th className="py-2.5 font-semibold text-emerald-400">Validated EMS</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-slate-300">
                      <tr>
                        <td className="py-2.5 font-medium text-white">Primary Purpose</td>
                        <td className="py-2.5 text-slate-400">Equipment control &amp; energy</td>
                        <td className="py-2.5 text-emerald-300 font-medium">GMP Product release records</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 font-medium text-white">Regulatory Impact</td>
                        <td className="py-2.5 text-slate-400">Non-GMP / Indirect impact</td>
                        <td className="py-2.5 text-emerald-300 font-medium">Direct GMP Critical Quality</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 font-medium text-white">21 CFR Part 11</td>
                        <td className="py-2.5 text-slate-400">Not typically enforced</td>
                        <td className="py-2.5 text-emerald-300 font-medium">Strictly mandatory</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 font-medium text-white">Data Storage</td>
                        <td className="py-2.5 text-slate-400">Cyclic standard buffer</td>
                        <td className="py-2.5 text-emerald-300 font-medium">Cryptographic tamper-proof</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 font-medium text-white">Calibration Traceability</td>
                        <td className="py-2.5 text-slate-400">Annual standard check</td>
                        <td className="py-2.5 text-emerald-300 font-medium">ISO 17025 accredited points</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 font-medium text-white">Change Control</td>
                        <td className="py-2.5 text-slate-400">Engineering log</td>
                        <td className="py-2.5 text-emerald-300 font-medium">Formal QA change control (CC)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs text-slate-300 leading-relaxed">
                  <strong className="text-cyan-400">MASK Hybrid Option:</strong> We also deploy single-platform architectures where control loops reside in high-reliability PLCs while validated EMS data paths are partitioned into secure, cryptographically signed partitions, saving substantial capital expenditure.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 4: SAFETY INTERLOCKS & REDUNDANCY
      ========================================= */}
      <section className="py-20 bg-[#0A101A] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full">
              Mission-Critical Reliability
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
              AHU Redundancy, Smoke Purge &amp; Emergency Containment
            </h2>
            <p className="text-slate-400 text-sm mt-3 font-light">
              Automated safety interlocks engineered to protect human operators, prevent loss of multimillion-pound batch stock, and meet strict UK building safety codes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <RefreshCw className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">
                Bumpless Duty/Standby AHU Switch
              </h3>
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                Critical sterile suites cannot tolerate fan downtime. If primary air handling encounters a belt snap, drive fault, or static duct pressure decay, the PLC commands standby AHU damper actuators to open while soft-starting its VFD. Cleanroom pressure cascade differentials remain within validated boundaries throughout transition.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">
                Fire Damper &amp; Smoke Purge Loops
              </h3>
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                Hardwired interlocks connected to the site Fire Alarm System (FAS) command spring-return motorized fire and smoke dampers to slam closed within seconds, compartmentalising fire zones. Dedicated smoke extraction modes purge contaminated cleanroom volumes post-incident without cross-contaminating adjoining suites.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">
                Gas Spill &amp; Biohazard Purge Modes
              </h3>
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                In biological or solvent extraction suites, ambient toxic gas sensors (O2 depletion, VOCs, CO2) or aerosol alarms trigger automated 100% full-exhaust purge cycles. Recirculation dampers snap shut, while high-capacity exhaust fans ramp to 100% speed to evacuate hazardous vapours through carbon scrubbing stages.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 5: HARDWARE & PLATFORMS
      ========================================= */}
      <section className="py-20 bg-[#070D16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              Industrial Platforms
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
              Supported Cleanroom Automation Platforms
            </h2>
            <p className="text-slate-400 text-sm mt-3 font-light">
              We build on industry-leading, vendor-agnostic PLC and SCADA architectures trusted across UK bio-pharmaceutical manufacturing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF] transition-all space-y-3">
              <span className="text-xs font-mono text-cyan-400 font-semibold">SIEMENS</span>
              <h3 className="text-base font-bold text-white">S7-1500 &amp; Desigo CC</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Siemens SIMATIC S7-1500 fail-safe PLCs, ET 200SP remote I/O on Profinet, and WinCC Unified or Desigo CC SCADA with native Audit viewer tools.
              </p>
              <Link href="/siemens-plc/" className="text-xs text-[#6DA7BF] font-semibold hover:underline inline-flex items-center gap-1 pt-2">
                Siemens Capabilities <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF] transition-all space-y-3">
              <span className="text-xs font-mono text-cyan-400 font-semibold">ROCKWELL</span>
              <h3 className="text-base font-bold text-white">Allen-Bradley ControlLogix</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Rockwell CompactLogix 5380 and ControlLogix 5580 platforms, FactoryTalk View SE, and FactoryTalk AssetCentre for rigorous electronic change tracking.
              </p>
              <Link href="/allen-bradley-plc/" className="text-xs text-[#6DA7BF] font-semibold hover:underline inline-flex items-center gap-1 pt-2">
                Allen-Bradley Services <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF] transition-all space-y-3">
              <span className="text-xs font-mono text-cyan-400 font-semibold">SCHNEIDER</span>
              <h3 className="text-base font-bold text-white">Modicon &amp; EcoStruxure</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Schneider Electric Modicon M580 ePACs, Modbus TCP instrumentation integration, and EcoStruxure Building Operation for compliant life sciences facilities.
              </p>
              <Link href="/schneider-electric-plc/" className="text-xs text-[#6DA7BF] font-semibold hover:underline inline-flex items-center gap-1 pt-2">
                Schneider Integration <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF] transition-all space-y-3">
              <span className="text-xs font-mono text-cyan-400 font-semibold">BECKHOFF</span>
              <h3 className="text-base font-bold text-white">TwinCAT 3 &amp; EtherCAT</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                High-speed PC-based automation with sub-millisecond EtherCAT I/O response, ideal for ultra-fast VAV damper regulation and precision pressure balancing.
              </p>
              <Link href="/plc-programming/" className="text-xs text-[#6DA7BF] font-semibold hover:underline inline-flex items-center gap-1 pt-2">
                PLC Programming <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 6: GAMP 5 VALIDATION LIFECYCLE
      ========================================= */}
      <section className="py-20 bg-[#0A101A] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              Validation Protocol
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
              GAMP 5 Validation &amp; Documentation Lifecycle
            </h2>
            <p className="text-slate-400 text-sm mt-3 font-light">
              Every cleanroom control system delivered by MASK follows a rigorous V-model validation methodology from initial URS scoping to qualification handover.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="p-5 rounded-xl bg-[#0C121C] border border-white/10 space-y-2">
              <span className="text-xs font-mono text-[#6DA7BF] font-bold">PHASE 01</span>
              <h3 className="text-sm font-bold text-white">URS Scoping &amp; Risk Assessment</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Translation of cleanroom design specs into functional requirements, identifying GAMP 5 category classifications and critical quality attributes (CQAs).
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#0C121C] border border-white/10 space-y-2">
              <span className="text-xs font-mono text-[#6DA7BF] font-bold">PHASE 02</span>
              <h3 className="text-sm font-bold text-white">FDS, SDS &amp; Panel Build</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Detailed Functional Design Specifications, electrical CAD schematics, and control panel assembly at our St Helens manufacturing facility.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#0C121C] border border-white/10 space-y-2">
              <span className="text-xs font-mono text-[#6DA7BF] font-bold">PHASE 03</span>
              <h3 className="text-sm font-bold text-white">Rigorous FAT Protocol</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Complete Factory Acceptance Testing with simulated sensor inputs, verifying pressure cascade loops, alarm trips, and door interlock sequences.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#0C121C] border border-white/10 space-y-2">
              <span className="text-xs font-mono text-[#6DA7BF] font-bold">PHASE 04</span>
              <h3 className="text-sm font-bold text-white">Site SAT &amp; Commissioning</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Onsite installation, loop checking, VAV balance calibration, and integration with site mechanical dampers, chillers, and steam generators.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#0C121C] border border-white/10 space-y-2">
              <span className="text-xs font-mono text-[#6DA7BF] font-bold">PHASE 05</span>
              <h3 className="text-sm font-bold text-white">IQ / OQ Qualification</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Execution of formal Installation Qualification (IQ) and Operational Qualification (OQ) protocols, traceability matrices, and audit sign-off.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 7: FREQUENTLY ASKED QUESTIONS
      ========================================= */}
      <section className="py-20 bg-[#070D16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              Technical Clarity
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
              Frequently Asked Questions: Cleanroom HVAC Controls
            </h2>
            <p className="text-slate-400 text-sm mt-3 font-light">
              Clear engineering insights regarding pressure cascade standards, 21 CFR Part 11 architectures, and cleanroom air handling automation.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-[#6DA7BF] transition-colors">
                <span>What differential pressure cascade is required between cleanroom classifications under EU GMP Annex 1?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-[#6DA7BF]" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                Under EU GMP Annex 1 (2022 revision), a pressure differential of 10 to 15 Pascals (target 12.5 Pa) is typically required between rooms of different cleanliness grades (e.g., Grade B to Grade C, or Grade C to Grade D) when all doors are closed. For aseptic processing zones (Grade A/B), positive pressure must be maintained to prevent airborne particulate ingress. In hazardous potent drug or bio-containment facilities (BSL-3/4), negative pressure cascades are engineered with sink airlocks to contain airborne contaminants while protecting operators.
              </div>
            </details>

            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-[#6DA7BF] transition-colors">
                <span>How does MASK ensure cleanroom pressure cascades do not collapse when doors open?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-[#6DA7BF]" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                MASK implements high-speed VAV damper control combined with magnetic door interlocks and personnel airlock (PAL) / material airlock (MAL) logic. When an operator badges into an airlock, the opposing door is electronically held shut, preventing cross-contamination. Control loops utilize fast-acting actuators (&lt;2 to 3 second travel time) with feed-forward door status triggers to quickly compensate airflow before pressure drops below critical regulatory alarm thresholds.
              </div>
            </details>

            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-[#6DA7BF] transition-colors">
                <span>What is the difference between a Cleanroom BMS and an EMS under 21 CFR Part 11?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-[#6DA7BF]" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                A Building Management System (BMS) manages general facility HVAC equipment, comfort conditioning, and energy efficiency. A validated Environmental Monitoring System (EMS) monitors critical process parameters (room pressure, temperature, relative humidity, and non-viable / viable particle counts). Under FDA 21 CFR Part 11 and EU GMP Annex 11, the EMS requires immutable audit trails, restricted operator permissions, cryptographic log security, and continuous historical archiving for regulatory batch release.
              </div>
            </details>

            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-[#6DA7BF] transition-colors">
                <span>How does the control system handle automatic duty and standby AHU changeover without room contamination?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-[#6DA7BF]" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                Our control panels incorporate bumpless duty and standby changeover sequences. If a primary AHU fan trips or static duct pressure drops, motorized backdraft isolation dampers on the standby AHU actuate while its VFD or EC fan array ramps up simultaneously. This synchronized transition ensures continuous airflow and eliminates pressure inversion or reverse flow through HEPA filter banks.
              </div>
            </details>

            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-[#6DA7BF] transition-colors">
                <span>Can MASK integrate viable and non-viable particle counters directly into the PLC and SCADA?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-[#6DA7BF]" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                Yes. We integrate optical particle counters (measuring 0.5 micrometre and 5.0 micrometre particles) and active air microbial samplers via Modbus TCP, OPC UA, or Profinet. Live count readings are displayed on local touch panels and SCADA displays, triggering automated alert and action level alarms per ISO 14644-2 standards.
              </div>
            </details>

            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-[#6DA7BF] transition-colors">
                <span>What validation documentation does MASK provide for cleanroom control panel installations?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-[#6DA7BF]" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                In alignment with GAMP 5 V-model lifecycles, MASK provides complete documentation packages including User Requirements Specification (URS) traceability matrices, Functional Design Specifications (FDS), Hardware/Software Design Specifications (HDS/SDS), Factory Acceptance Testing (FAT) protocols, Site Acceptance Testing (SAT), and IQ/OQ execution scripts with sensor calibration certificates.
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 8: RELATED MICRO-VERTICALS & CTA
      ========================================= */}
      <section className="py-20 bg-[#0A101A] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Related Life Sciences Solutions
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
                Explore More Specialized Verticals
              </h2>
            </div>
            <Link
              href="/industries/pharmaceutical-medical/"
              className="text-xs font-bold text-[#6DA7BF] hover:text-[#5B95AD] inline-flex items-center gap-1.5"
            >
              <span>View Pharmaceutical Hub</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              href="/industries/specialty-chemicals-batch-reactions/"
              className="p-6 rounded-2xl bg-[#0C121C] border border-purple-500/30 hover:border-purple-400 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30 px-2 py-0.5 rounded">
                  ATEX Zone 1 / ISA-88
                </span>
                <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors mt-3 mb-2">
                  Specialty Chemicals &amp; Exd Batch Reactions
                </h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Modular ISA-88 batch recipe control, ATEX Zone 1/21 explosion-proof panels, and cascade jacket reactor loops.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 text-xs font-semibold text-purple-400 flex items-center justify-between">
                <span>View Chemical Guide</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <Link
              href="/electrical-control-panel-design/"
              className="p-6 rounded-2xl bg-[#0C121C] border border-cyan-500/30 hover:border-cyan-400 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 px-2 py-0.5 rounded">
                  BS EN 61439 Form 4
                </span>
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors mt-3 mb-2">
                  Bespoke Cleanroom Control Panels
                </h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  IP65/IP66 stainless steel enclosures, flush silicone gaskets, and compartmentalized low-voltage distribution.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 text-xs font-semibold text-cyan-400 flex items-center justify-between">
                <span>View Panel Services</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <Link
              href="/remote-monitoring/"
              className="p-6 rounded-2xl bg-[#0C121C] border border-emerald-500/30 hover:border-emerald-400 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded">
                  Secure Telemetry
                </span>
                <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors mt-3 mb-2">
                  Remote Cleanroom SCADA &amp; Cloud Telemetry
                </h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Encrypted remote VPN diagnostics, SMS/email out-of-spec excursions, and automated regulatory reporting dashboards.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 text-xs font-semibold text-emerald-400 flex items-center justify-between">
                <span>View Telemetry Solutions</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================
          FINAL CALL TO ACTION BANNER
      ========================================= */}
      <section className="py-20 bg-gradient-to-b from-[#070D16] to-[#0A101A] border-t border-white/10 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold uppercase tracking-wider text-cyan-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Validated Life Sciences Engineering</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Ready to Upgrade or Validate Your Cleanroom HVAC Automation?
          </h2>

          <p className="text-base text-slate-300 font-light leading-relaxed max-w-2xl mx-auto">
            Contact our senior control systems engineers to discuss differential pressure cascade tuning, 21 CFR Part 11 EMS compliance, or turnkey AHU control panel manufacturing.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/contact/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#6DA7BF] text-[#070D16] font-bold text-sm hover:bg-[#5b95ad] transition-all shadow-xl shadow-[#6DA7BF]/25"
            >
              <span>Schedule Engineering Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+447412999343"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white/10 text-white font-semibold text-sm hover:bg-white/15 transition-all border border-white/10"
            >
              <Phone className="w-4 h-4 text-[#6DA7BF]" />
              <span>Call Lead Engineer: +44 7412 999343</span>
            </a>
          </div>

          <p className="text-xs text-slate-500 pt-2 font-mono">
            Unit 4, Enterprise Court, St Helens, WA9 5FZ • Engineering nationwide across England, Scotland &amp; Wales
          </p>
        </div>
      </section>
    </>
  );
}
