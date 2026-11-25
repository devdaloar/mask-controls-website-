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
  Flame,
  Thermometer,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'Brick & Ceramic Kiln Automation | MASK Controls',
  description: 'Tunnel and shuttle kiln automation, BS EN 746-2 burner management systems, thermal profiling to 1,250°C, and SCADA for UK brick and ceramic plants.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/brick-tile-ceramic-kiln-automation/',
  },
  openGraph: {
    title: 'Brick & Ceramic Kiln Automation | MASK Controls',
    description: 'Tunnel and shuttle kiln automation, BS EN 746-2 burner management systems, thermal profiling to 1,250°C, and SCADA for UK brick and ceramic plants.',
    url: 'https://maskcontrols.com/industries/brick-tile-ceramic-kiln-automation/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/brick-tile-ceramic-kiln-automation.jpg',
        width: 1200,
        height: 675,
        alt: 'Industrial continuous tunnel kiln and burner management automation system for brick and tile manufacturing',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Brick & Ceramic Kiln Automation | MASK Controls',
    description: 'Tunnel and shuttle kiln automation, BS EN 746-2 burner management systems, thermal profiling to 1,250°C, and SCADA for UK brick and ceramic plants.',
    images: ['https://maskcontrols.com/images/brick-tile-ceramic-kiln-automation.jpg'],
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
          name: 'Brick, Tile & Ceramic Kiln Automation',
          item: 'https://maskcontrols.com/industries/brick-tile-ceramic-kiln-automation/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/brick-tile-ceramic-kiln-automation/#service',
      name: 'Brick, Tile & Ceramic Kiln Automation',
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
      serviceType: 'Tunnel Kiln Automation, Burner Management Systems & Thermal SCADA Integration',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Industrial Kiln & Thermal Processing Engineering Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Multi-Zone Cascade Temperature and Internal Draft Pressure Kiln Control',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'BS EN 746-2 Compliant Burner Management Systems (BMS) and Gas Safety Trains',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Electronic Air-to-Fuel Ratio Control and In-Situ Zirconia Oxygen Trim Optimization',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Automated Hydraulic Kiln Car Pusher and Transfer Car Laser Positioning Systems',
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
          name: 'How does multi-zone cascade PID control achieve ±1°C accuracy across 100+ meter tunnel kilns?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'In continuous tunnel kilns, preheating, firing, and rapid/slow cooling zones interact dynamically as kiln cars advance. Our control architecture employs multi-loop cascade PID algorithms running on high-speed PLCs. Temperature setpoints in each zone modulate electronic air/gas ratio control valves while balancing draft exhaust dampers based on differential pressure (Pa). Feedforward compensation anticipates kiln car push cycles, preventing temperature drops and maintaining thermal stability within ±1°C up to 1,250°C.',
          },
        },
        {
          '@type': 'Question',
          name: 'What burner management safety protocols are required under BS EN 746-2 for ceramic kilns?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'BS EN 746-2 governs industrial thermo-processing equipment and fuel gas combustion safety. Mandatory safety requirements include fail-safe burner pre-purge timing (ensuring at least 5 chamber air volume exchanges), dual safety shut-off gas valves with automatic valve proving systems (VPS), continuous self-checking optical UV or ionization flame detectors, and hardwired or safety-PLC high/low gas pressure and combustion air flow interlocks achieving SIL 2 or SIL 3 functional safety.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does oxygen trim and electronic air-to-fuel cross-ratio control reduce natural gas consumption?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Traditional mechanical linkages wear out over time, leading to excess combustion air that wastes fuel heating unused nitrogen, or reducing atmospheres that cause defective brick black-coring. Electronic cross-ratio control couples independent high-resolution stepper actuators on gas and combustion air lines. In-situ zirconium oxide (ZrO2) oxygen analyzers in the flue stack provide real-time O2 trim feedback, maintaining optimum stoichiometric combustion (typically 1.5% to 2.5% residual O2) and delivering 10% to 25% energy savings.',
          },
        },
        {
          '@type': 'Question',
          name: 'How are kiln cars tracked and synchronized through automated hydraulic pushers and transfer cars?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Kiln cars travel through pre-dryers, setting stations, tunnel kilns, and de-hacking stations in a continuous loop. Our automation systems synchronize hydraulic pusher rams and servo-driven transfer cars using laser distance sensors and optical barcode/RFID tags on car chassis. Precision stroke control regulates continuous push speeds (e.g., 1.5 to 3.0 meters per hour) while interlocking inter-chamber guillotine airlock doors to prevent cold air ingress and preserve internal atmosphere pressure.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does SCADA thermal logging satisfy quality compliance and Environmental Agency emissions audits?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Structural brick and architectural tile manufacturers must prove vitrification temperature curves to meet BS EN 771 compressive strength and freeze-thaw durability standards. Our SCADA architecture logs high-density thermocouple data, burner firing states, draft pressures, and emissions concentrations (CO, NOx, SOx, and particulates) into a secure historical database. Automated batch certificates correlate every fired car ID with its complete time-temperature history for audit compliance.',
          },
        },
      ],
    },
  ],
};

export default function BrickTileCeramicKilnAutomationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* =========================================================================
          HERO SECTION (ENTERPRISE FULL-WIDTH DUAL-COLUMN LAYOUT)
          ========================================================================= */}
      <section className="relative bg-[#0A1628] text-white overflow-hidden py-16 sm:py-20 lg:py-24">
        {/* Full-width Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/brick-tile-ceramic-kiln-automation.jpg"
            alt="Industrial continuous tunnel kiln and burner management automation system for brick and tile manufacturing"
            fill
            priority
            className="object-cover object-center opacity-20"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628] via-[#0A1628]/90 to-[#0A1628]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Core Positioning */}
            <div className="lg:col-span-7 space-y-6">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-300 text-xs font-semibold uppercase tracking-wider">
                <Flame className="w-3.5 h-3.5 text-orange-400" />
                <span>CERAMIC &amp; STRUCTURAL CLAY KILN AUTOMATION</span>
              </div>

              {/* Bold H1 */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                Brick, Tile &amp; Ceramic Kiln Automation
              </h1>

              {/* Technical Metadata Line */}
              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Thermometer className="w-4 h-4 text-[#6DA7BF]" />
                  Multi-Zone Profiling to 1,250&deg;C
                </span>
                <span className="text-slate-500">•</span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#6DA7BF]" />
                  BS EN 746-2 SIL 3 Burner Safety
                </span>
                <span className="text-slate-500">•</span>
                <span className="flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-[#6DA7BF]" />
                  Electronic Air/Gas O2 Trim
                </span>
              </div>

              {/* Rich Introductory Paragraph */}
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                MASK Controls engineers advanced combustion control and SCADA architectures for continuous tunnel kilns, high-speed roller hearth kilns, and intermittent shuttle kilns. Built for UK brick, clay roof tile, and technical ceramic manufacturers, our systems deliver precise multi-zone thermal profiling up to 1,250&deg;C, electronic air-to-fuel ratio control with in-situ oxygen trim, automated hydraulic car handling, and failsafe Burner Management Systems (BMS) certified to BS EN 746-2.
              </p>

              {/* 4 KPI Metric Pill Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-center">
                  <div className="text-xl sm:text-2xl font-black text-[#6DA7BF]">&plusmn;1&deg;C</div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">Zone Temp Control</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-center">
                  <div className="text-xl sm:text-2xl font-black text-[#6DA7BF]">1,250&deg;C</div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">Max Operating Temp</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-center">
                  <div className="text-xl sm:text-2xl font-black text-[#6DA7BF]">SIL 3 / PLe</div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">Burner Safety Loop</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-center">
                  <div className="text-xl sm:text-2xl font-black text-[#6DA7BF]">Up to 25%</div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">Fuel Energy Saved</div>
                </div>
              </div>

              {/* 2 Action CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-[#6DA7BF] hover:bg-[#5b95ad] text-slate-900 font-bold px-6 py-3.5 rounded-lg text-sm sm:text-base transition-colors shadow-lg shadow-cyan-900/20"
                >
                  <span>Schedule Technical Kiln Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:+447412999343"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white font-semibold px-5 py-3.5 rounded-lg text-sm sm:text-base border border-white/20 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#6DA7BF]" />
                  <span>+44 7412 999343</span>
                </a>
              </div>
            </div>

            {/* Right Column: Floating Engineering Specifications Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#0B1526]/90 border border-blue-500/20 rounded-xl p-6 sm:p-7 shadow-2xl backdrop-blur-md relative">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-orange-500/10 text-orange-400">
                      <Flame className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-base">Kiln Automation Matrix</h3>
                      <p className="text-xs text-slate-400">Thermal Architecture &amp; Standards</p>
                    </div>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded bg-orange-500/20 text-orange-300 border border-orange-500/30">
                    THERMAL PROCESS
                  </span>
                </div>

                <dl className="space-y-3.5 text-xs">
                  <div className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Kiln Topologies:</dt>
                    <dd className="text-white font-semibold text-right">Tunnel Kilns, Roller Hearth &amp; Shuttle Kilns</dd>
                  </div>
                  <div className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Firing Temperature:</dt>
                    <dd className="text-white font-semibold text-right">Multi-Zone Cascade Control up to 1,250&deg;C</dd>
                  </div>
                  <div className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Burner Safety Code:</dt>
                    <dd className="text-white font-semibold text-right">BS EN 746-2, BS EN ISO 13577 (SIL 2 / SIL 3 BMS)</dd>
                  </div>
                  <div className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Atmosphere &amp; Ratio:</dt>
                    <dd className="text-white font-semibold text-right">Electronic Cross-Ratio with In-Situ ZrO2 O2 Trim</dd>
                  </div>
                  <div className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Car Handling Control:</dt>
                    <dd className="text-white font-semibold text-right">Hydraulic &amp; Servo Pushers with Laser Indexing</dd>
                  </div>
                  <div className="flex justify-between items-start gap-4">
                    <dt className="text-slate-400 font-medium">Energy Recovery:</dt>
                    <dd className="text-white font-semibold text-right">Hot Air Flue Heat Exchangers &amp; Preheater Integration</dd>
                  </div>
                </dl>

                <div className="mt-6 pt-4 border-t border-white/10">
                  <Link
                    href="/industries"
                    className="flex items-center justify-between text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors group"
                  >
                    <span>Part of our Heavy Industry Automation Portfolio</span>
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: CORE TECHNICAL CAPABILITIES
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-slate-900 text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Thermometer className="w-3.5 h-3.5" />
              <span>CORE CAPABILITIES</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              Precision Thermal Engineering for Clay &amp; Ceramics
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              Achieving uniform vitrification, zero structural deformation, and drastic energy reductions across demanding high-temperature continuous manufacturing lines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Capability 1 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-7 hover:border-orange-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-400 mb-5 group-hover:bg-orange-500/20 transition-colors">
                <Thermometer className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                Multi-Zone Thermal Profiling &amp; Internal Draft Pressure
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Achieving precise temperature ramps across preheating, quartz inversion (573&deg;C), vitrification, and rapid/slow cooling zones prevents brick cracking and bloat. Our PLCs execute multi-loop cascade PID algorithms balancing zone temperatures with variable exhaust draft dampers to maintain stable internal tunnel pressure within &plusmn;2 Pa.
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Cascade multi-burner firing control maintaining zone temperatures within &plusmn;1&deg;C up to 1,250&deg;C</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Internal kiln pressure differential regulation preventing parasitic cold air infiltration</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Type R and Type S noble metal platinum thermocouples with triple-redundant high-limit safety</span>
                </li>
              </ul>
            </div>

            {/* Capability 2 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-7 hover:border-orange-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-400 mb-5 group-hover:bg-orange-500/20 transition-colors">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                BS EN 746-2 Compliant Burner Management Systems (BMS)
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Natural gas and LPG combustion systems require certified safety sequences to prevent gas accumulation, explosion, or runaway burner firing. We engineer dedicated SIL 2 / SIL 3 Burner Management Systems compliant with BS EN 746-2, incorporating automated pre-purge cycles, valve proving systems (VPS), and continuous optical flame monitoring.
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Automated 5-volume chamber pre-purge timing and dual safety shutoff gas valve proving (VPS)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Continuous self-checking UV and infrared flame scanners on each individual burner station</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>High/low gas pressure, combustion air flow differential, and over-temperature safety interlocks</span>
                </li>
              </ul>
            </div>

            {/* Capability 3 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-7 hover:border-orange-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-400 mb-5 group-hover:bg-orange-500/20 transition-colors">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                Electronic Air-to-Fuel Ratio &amp; In-Situ O2 Trim
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Mechanical linkages drift over time, causing excess air that wastes valuable fuel or fuel-rich atmospheres that cause brick discoloration. We implement electronic cross-ratio control with independent high-precision stepper actuators on gas and combustion air lines, modulated by in-situ zirconia oxygen analyzers in the flue exhaust.
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Closed-loop zirconia (ZrO2) oxygen trim maintaining residual flue O2 between 1.5% and 2.5%</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Electronic cross-limiting ratio preventing fuel-rich mixtures during rapid firing adjustments</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Flue gas waste heat recovery integration preheating combustion air up to 250&deg;C</span>
                </li>
              </ul>
            </div>

            {/* Capability 4 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-7 hover:border-orange-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-400 mb-5 group-hover:bg-orange-500/20 transition-colors">
                <RotateCw className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                Kiln Car Pusher Handling &amp; Laser Positioning
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Kiln car advance must be rock-steady and smoothly modulated to prevent green brick stack collapse and maintain uniform heating exposure. We automate hydraulic pusher rams and electromechanical transfer cars with laser distance measurement, coordinating inter-chamber airlock guillotine doors and track indexing.
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Precision hydraulic proportional pusher control with millimeter stroke laser tracking</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Automated transfer cars and return track shuttles with RFID car identification tags</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Airlock vestibuled door sequencing preserving internal tunnel draft pressure during entry and exit</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: TECHNICAL ARCHITECTURE & FIELD INSTRUMENTATION
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-[#0A121E] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Cpu className="w-3.5 h-3.5" />
              <span>FIELD INSTRUMENTATION</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              Kiln Instrumentation &amp; Control Architecture
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              High-accuracy telemetry, robust gas train valves, and supervisory SCADA platforms engineered for continuous 24/7 industrial thermal processing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-lg bg-orange-500/10 text-orange-400">
                    <Thermometer className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white text-base">Thermal &amp; Draft Sensors</h3>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed mb-4">
                  Operating reliably in harsh oxidizing atmospheres up to 1,250&deg;C with sub-Pascal pressure resolution.
                </p>
                <dl className="space-y-3 text-xs">
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-orange-300 font-semibold mb-0.5">Type R/S Platinum Thermocouples:</dt>
                    <dd className="text-slate-400">Ceramic sheathed Pt-Rh elements measuring high-fire vitrification zones with &plusmn;0.5&deg;C precision.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-orange-300 font-semibold mb-0.5">Draft Pressure Differential Transmitters:</dt>
                    <dd className="text-slate-400">Ultra-sensitive piezoresistive transmitters measuring tunnel draft pressure in increments of 1 Pascal.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-orange-300 font-semibold mb-0.5">In-Situ Zirconia O2 Probes:</dt>
                    <dd className="text-slate-400">Direct-insertion high-temp ZrO2 sensors measuring excess oxygen without sampling lines or chilling.</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-lg bg-orange-500/10 text-orange-400">
                    <Flame className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white text-base">Gas Trains &amp; Burner Hardware</h3>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed mb-4">
                  Fully certified combustion hardware satisfying BS EN 746-2 industrial fuel gas safety mandates.
                </p>
                <dl className="space-y-3 text-xs">
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-orange-300 font-semibold mb-0.5">Dual Safety Shutoff Valves &amp; VPS:</dt>
                    <dd className="text-slate-400">Class A fast-closing pneumatic/solenoid gas valves with integrated valve proving leak test cycles.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-orange-300 font-semibold mb-0.5">Electronic Control Actuators:</dt>
                    <dd className="text-slate-400">Precision electronic servo butterfly valves on air and gas lines with 0.1-degree positioning resolution.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-orange-300 font-semibold mb-0.5">Self-Checking Optical UV Scanners:</dt>
                    <dd className="text-slate-400">Continuous shutter self-test UV detectors preventing false flame-on signals during burner firing.</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-lg bg-orange-500/10 text-orange-400">
                    <BarChart3 className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white text-base">SCADA &amp; Quality Logging</h3>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed mb-4">
                  Complete batch thermal traceability satisfying BS EN 771 brick and ceramic quality standards.
                </p>
                <dl className="space-y-3 text-xs">
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-orange-300 font-semibold mb-0.5">Kiln Mimic &amp; Temperature Profile:</dt>
                    <dd className="text-slate-400">Dynamic 2D/3D visualization of car positions, zone temperatures, draft pressures, and burner states.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-orange-300 font-semibold mb-0.5">Automated Firing Curve Certificates:</dt>
                    <dd className="text-slate-400">Cryptographically verifiable batch logs pairing each car ID with its complete time-temperature history.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-orange-300 font-semibold mb-0.5">Emissions Monitoring (CEMS):</dt>
                    <dd className="text-slate-400">Real-time logging of NOx, CO, and SOx emissions for Environment Agency permit compliance.</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: COMPARISON MATRIX TABLE
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-slate-900 text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Scale className="w-3.5 h-3.5" />
              <span>BENCHMARK COMPARISON</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              Legacy Kiln Control vs MASK Advanced Ceramic Automation
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              Why legacy relay panels and mechanical cam linkages result in wasted gas and high scrap rates, and how MASK Controls modernizes thermal operations.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse bg-[#0B1526] rounded-xl overflow-hidden border border-white/10">
              <thead>
                <tr className="bg-white/5 border-b border-white/10 text-xs uppercase tracking-wider">
                  <th className="py-4 px-6 font-bold text-white w-1/4">Thermal Engineering Parameter</th>
                  <th className="py-4 px-6 font-bold text-slate-400 w-3/8">Legacy Kiln Control Systems</th>
                  <th className="py-4 px-6 font-bold text-[#6DA7BF] w-3/8">MASK Advanced Ceramic Kiln Automation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-xs sm:text-sm">
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white flex items-center gap-2">
                    <Thermometer className="w-4 h-4 text-orange-400 flex-shrink-0" />
                    <span>Zone Temperature Stability</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    Standalone analog PID loop controllers with &plusmn;10&deg;C drift; thermal spikes cause warped pavers, black coring, and high crack rates.
                  </td>
                  <td className="py-4 px-6 text-slate-200 bg-orange-500/[0.03]">
                    <strong className="text-white">Multi-zone cascade PLC algorithms</strong> maintaining thermal profiles within &plusmn;1&deg;C with feedforward pusher compensation.
                  </td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-orange-400 flex-shrink-0" />
                    <span>Burner Management Safety</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    Outdated electromechanical relays lacking valve leak tests; vulnerable to unburned gas buildup and failing modern insurance audits.
                  </td>
                  <td className="py-4 px-6 text-slate-200 bg-orange-500/[0.03]">
                    <strong className="text-white">100% BS EN 746-2 SIL 3 Burner Management Systems</strong> with automated VPS leak tests, optical UV flame scanning, and fast shutoff.
                  </td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white flex items-center gap-2">
                    <Zap className="w-4 h-4 text-orange-400 flex-shrink-0" />
                    <span>Air-to-Fuel Ratio &amp; Energy</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    Mechanical cam linkages that slip over time; typical excess air &gt; 30% wastes huge quantities of natural gas heating ambient air.
                  </td>
                  <td className="py-4 px-6 text-slate-200 bg-orange-500/[0.03]">
                    <strong className="text-white">Electronic cross-ratio stepper control with in-situ ZrO2 O2 trim</strong>, maintaining 1.5% to 2.5% residual O2 and saving 10% to 25% fuel.
                  </td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white flex items-center gap-2">
                    <RotateCw className="w-4 h-4 text-orange-400 flex-shrink-0" />
                    <span>Car Pusher Synchronization</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    Manual timer-driven hydraulic valves; jerking pusher movement causes green brick stack toppling inside the high-heat zone.
                  </td>
                  <td className="py-4 px-6 text-slate-200 bg-orange-500/[0.03]">
                    <strong className="text-white">Proportional hydraulic servo pushers with millimeter laser positioning</strong> and synchronized vestibule airlock door control.
                  </td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white flex items-center gap-2">
                    <FileCheck2 className="w-4 h-4 text-orange-400 flex-shrink-0" />
                    <span>Quality Compliance &amp; Traceability</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    Paper chart recorders that fail or smudge; zero digital linkage between specific brick batches and their firing curve history.
                  </td>
                  <td className="py-4 px-6 text-slate-200 bg-orange-500/[0.03]">
                    <strong className="text-white">High-resolution SCADA historical database</strong> with automated BS EN 771 batch firing certificates and integrated CEMS reporting.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: REGULATORY & SAFETY STANDARDS
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-[#0A121E] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>REGULATORY COMPLIANCE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              Combustion Safety &amp; Environmental Compliance
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              Our thermal processing installations adhere strictly to UK gas safety legislation, functional safety directives, and environmental permit emissions limits.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-orange-500/30 transition-colors">
              <div className="text-[#6DA7BF] font-black text-lg mb-2">BS EN 746-2</div>
              <h4 className="text-white font-bold text-sm mb-2">Industrial Thermoprocessing</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Mandatory standard for fuel gas combustion systems covering pre-purging, automatic valve proving (VPS), flame supervision, and safety shutoff interlocks.
              </p>
            </div>

            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-orange-500/30 transition-colors">
              <div className="text-[#6DA7BF] font-black text-lg mb-2">BS EN ISO 13577</div>
              <h4 className="text-white font-bold text-sm mb-2">Industrial Furnaces Safety</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Functional safety requirements for industrial furnaces and protective atmosphere control systems, integrating SIL 2 / SIL 3 certified safety logic controllers.
              </p>
            </div>

            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-orange-500/30 transition-colors">
              <div className="text-[#6DA7BF] font-black text-lg mb-2">BS EN 771 Standards</div>
              <h4 className="text-white font-bold text-sm mb-2">Clay Masonry Vitrification</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Ensuring temperature profile adherence required for structural clay brick compressive strength, water absorption, and frost resistance classification.
              </p>
            </div>

            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-orange-500/30 transition-colors">
              <div className="text-[#6DA7BF] font-black text-lg mb-2">IED Chapter II</div>
              <h4 className="text-white font-bold text-sm mb-2">Industrial Emissions Directive</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Staged combustion and low-NOx burner control meeting UK Environment Agency BAT (Best Available Techniques) limits for ceramic and brick manufacturing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: FREQUENTLY ASKED QUESTIONS (FAQS)
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-slate-900 text-white border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>TECHNICAL FAQS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              Detailed technical answers regarding tunnel kiln multi-zone control, BS EN 746-2 burner safety, and oxygen trim energy savings.
            </p>
          </div>

          <div className="space-y-6">
            {/* FAQ 1 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-orange-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                <span>How does multi-zone cascade PID control achieve &plusmn;1&deg;C accuracy across 100+ meter tunnel kilns?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                In continuous tunnel kilns, preheating, firing, and rapid/slow cooling zones interact dynamically as kiln cars advance. Our control architecture employs multi-loop cascade PID algorithms running on high-speed PLCs. Temperature setpoints in each zone modulate electronic air/gas ratio control valves while balancing draft exhaust dampers based on differential pressure (Pa). Feedforward compensation anticipates kiln car push cycles, preventing temperature drops and maintaining thermal stability within &plusmn;1&deg;C up to 1,250&deg;C.
              </p>
            </div>

            {/* FAQ 2 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-orange-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                <span>What burner management safety protocols are required under BS EN 746-2 for ceramic kilns?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                BS EN 746-2 governs industrial thermo-processing equipment and fuel gas combustion safety. Mandatory safety requirements include fail-safe burner pre-purge timing (ensuring at least 5 chamber air volume exchanges), dual safety shut-off gas valves with automatic valve proving systems (VPS), continuous self-checking optical UV or ionization flame detectors, and hardwired or safety-PLC high/low gas pressure and combustion air flow interlocks achieving SIL 2 or SIL 3 functional safety.
              </p>
            </div>

            {/* FAQ 3 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-orange-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                <span>How does oxygen trim and electronic air-to-fuel cross-ratio control reduce natural gas consumption?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Traditional mechanical linkages wear out over time, leading to excess combustion air that wastes fuel heating unused nitrogen, or reducing atmospheres that cause defective brick black-coring. Electronic cross-ratio control couples independent high-resolution stepper actuators on gas and combustion air lines. In-situ zirconium oxide (ZrO2) oxygen analyzers in the flue stack provide real-time O2 trim feedback, maintaining optimum stoichiometric combustion (typically 1.5% to 2.5% residual O2) and delivering 10% to 25% energy savings.
              </p>
            </div>

            {/* FAQ 4 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-orange-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                <span>How are kiln cars tracked and synchronized through automated hydraulic pushers and transfer cars?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Kiln cars travel through pre-dryers, setting stations, tunnel kilns, and de-hacking stations in a continuous loop. Our automation systems synchronize hydraulic pusher rams and servo-driven transfer cars using laser distance sensors and optical barcode/RFID tags on car chassis. Precision stroke control regulates continuous push speeds (e.g., 1.5 to 3.0 meters per hour) while interlocking inter-chamber guillotine airlock doors to prevent cold air ingress and preserve internal atmosphere pressure.
              </p>
            </div>

            {/* FAQ 5 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-orange-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                <span>How does SCADA thermal logging satisfy quality compliance and Environmental Agency emissions audits?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Structural brick and architectural tile manufacturers must prove vitrification temperature curves to meet BS EN 771 compressive strength and freeze-thaw durability standards. Our SCADA architecture logs high-density thermocouple data, burner firing states, draft pressures, and emissions concentrations (CO, NOx, SOx, and particulates) into a secure historical database. Automated batch certificates correlate every fired car ID with its complete time-temperature history for audit compliance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: BOTTOM ENTERPRISE CTA
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-[#0A1628] to-[#060D17] text-white border-t border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-orange-500/5 backdrop-blur-3xl" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-300 text-xs font-semibold uppercase tracking-wider">
            <Flame className="w-3.5 h-3.5 text-orange-400" />
            <span>UK BRICK, TILE &amp; CERAMIC THERMAL ENGINEERING</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Ready to Cut Energy &amp; Optimize Thermal Precision in Your Kilns?
          </h2>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Speak directly with our senior combustion and automation engineers to discuss your tunnel kiln, shuttle furnace, or BS EN 746-2 burner management upgrade. Turnkey electrical panels, gas trains, and SCADA.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#6DA7BF] hover:bg-[#5b95ad] text-slate-900 font-bold px-8 py-4 rounded-lg text-sm sm:text-base transition-colors shadow-lg shadow-cyan-900/30"
            >
              <span>Consult a Kiln Systems Engineer</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+447412999343"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white font-semibold px-6 py-4 rounded-lg text-sm sm:text-base border border-white/20 transition-colors"
            >
              <Phone className="w-5 h-5 text-[#6DA7BF]" />
              <span>+44 7412 999343</span>
            </a>
          </div>

          <div className="pt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#6DA7BF]" />
              24/7 Combustion Emergency Breakdown Support
            </span>
            <span className="text-slate-600">•</span>
            <span className="flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-blue-400" />
              Devon &amp; Bedfordshire Panel Manufacturing Facilities
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
