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
  HardHat,
  Truck,
  Weight,
  Hammer,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'Quarry & Crushing Plant Automation | MASK Controls',
  description: 'High-throughput aggregate quarry automation, jaw and cone crusher controls, overland conveyor safety, and SCADA for UK mineral processing facilities.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/aggregate-quarry-crushing-plants/',
  },
  openGraph: {
    title: 'Quarry & Crushing Plant Automation | MASK Controls',
    description: 'High-throughput aggregate quarry automation, jaw and cone crusher controls, overland conveyor safety, and SCADA for UK mineral processing facilities.',
    url: 'https://maskcontrols.com/industries/aggregate-quarry-crushing-plants/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/aggregate-quarry-crushing-plants.jpg',
        width: 1200,
        height: 675,
        alt: 'Heavy aggregate quarry crushing screening and overland conveyor processing facility',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Quarry & Crushing Plant Automation | MASK Controls',
    description: 'High-throughput aggregate quarry automation, jaw and cone crusher controls, overland conveyor safety, and SCADA for UK mineral processing facilities.',
    images: ['https://maskcontrols.com/images/aggregate-quarry-crushing-plants.jpg'],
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
          name: 'Aggregate, Quarry & Crushing Plants',
          item: 'https://maskcontrols.com/industries/aggregate-quarry-crushing-plants/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/aggregate-quarry-crushing-plants/#service',
      name: 'Aggregate, Quarry & Crushing Plant Automation',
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
      serviceType: 'Crusher Controls, Overland Conveyor Safety & Quarry SCADA Systems',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Quarry & Heavy Materials Engineering Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Primary Jaw and Secondary Cone Crusher Automated Feed Control and Choke Prevention',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'BS EN 620 Compliant Addressable Conveyor Safety Pull-Wire and Misalignment Networks',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Multi-Idler Dynamic Belt Weigher Integration and Recipe Blending SCADA',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Heavy-Inertia Motor Control Centers (MCC) with Soft Starters and Heavy-Duty VFDs',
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
          name: 'How does automated crusher feed control prevent chamber bridging and motor stall?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Automated feed control integrates ultrasonic or microwave radar chute level sensors with crusher main motor current transmitters. The PLC executes a cascade PID loop adjusting the variable speed drive (VFD) on the vibrating grizzly feeder. If the crusher chamber level exceeds 85% or motor current approaches full-load amperage (FLA), feeder speed is automatically modulated down within 100 ms, preventing chamber choke, uncrushable tramp metal jams, and thermal overload trips.',
          },
        },
        {
          '@type': 'Question',
          name: 'What conveyor safety mechanisms are mandated under BS EN 620 for quarry overland systems?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'BS EN 620 requires emergency stop pull-wire switches along both sides of accessible conveyor runs, zero-speed switches to detect belt slip or mechanical shaft failure, belt misalignment (drift) switches at head and tail pulleys, and chute blockage tilt switches. In modern quarry installations, addressable two-wire pull-wire networks pinpoint the exact location of trip activations across several kilometers of conveyors, dramatically reducing technician troubleshooting walk-times.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do dynamic belt weighers integrate with quarry SCADA for production tracking and blending?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Multi-idler belt weighers utilize high-precision hermetically sealed load cells and digital optical tachometers measuring belt speed to compute instantaneous throughput (TPH) and cumulative batch mass within ±0.5% accuracy. These values communicate with the central plant PLC via PROFINET or Ethernet/IP, enabling automated recipe blending of aggregate fractions (e.g., 20 mm, 10 mm, and dust) directly onto load-out conveyors without stopping plant flow.',
          },
        },
        {
          '@type': 'Question',
          name: 'How are high-inertia crusher motors started without destabilizing quarry power networks?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Large jaw and cone crushers feature massive flywheels requiring severe starting torque and prolonged acceleration times (up to 30 to 45 seconds). To prevent destructive voltage dips and peak demand penalty charges from the grid or site diesel generators, MASK Controls engineers heavy-duty Form 4 MCC cubicles equipped with digital soft starters featuring internal bypass contactors or dedicated heavy-overload low-voltage variable frequency drives with flux vector torque control.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do control systems manage dust suppression and environmental compliance in dry quarry operations?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Environmental dust control integrates pulse-width modulated high-pressure water misting nozzles at transfer chutes, screen decks, and crusher discharge hoods. The automation system links misting activation directly to conveyor running status and belt weigher load detection: water is only sprayed when aggregate is actively present on the belt, preventing slurry buildup, screen blinding, and water wastage while ensuring strict compliance with local Environmental Agency particulate emission limits.',
          },
        },
      ],
    },
  ],
};

export default function AggregateQuarryCrushingPlantsPage() {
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
            src="/images/aggregate-quarry-crushing-plants.jpg"
            alt="Heavy aggregate quarry crushing screening and overland conveyor processing facility"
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
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
                <Hammer className="w-3.5 h-3.5 text-amber-400" />
                <span>HEAVY MATERIALS &amp; MINERAL PROCESSING</span>
              </div>

              {/* Bold H1 */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                Aggregate, Quarry &amp; Crushing Plant Automation
              </h1>

              {/* Technical Metadata Line */}
              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Cog className="w-4 h-4 text-[#6DA7BF]" />
                  Primary Jaw &amp; Cone Crusher Control
                </span>
                <span className="text-slate-500">•</span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#6DA7BF]" />
                  BS EN 620 Conveyor Safety Pull-Wires
                </span>
                <span className="text-slate-500">•</span>
                <span className="flex items-center gap-1.5">
                  <Scale className="w-4 h-4 text-[#6DA7BF]" />
                  Dynamic Belt Weigher Blending
                </span>
              </div>

              {/* Rich Introductory Paragraph */}
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                MASK Controls delivers robust, heavy-duty electrical control panels and SCADA systems engineered for the punishing environments of hard rock quarries, sand and gravel pits, and aggregate processing plants. From automated crusher choke feed optimization and multi-deck screening control to kilometers of overland conveyors with addressable safety pull-wires, our systems maximize throughput, eliminate catastrophic motor stalls, and satisfy Quarries Regulations 1999 safety mandates.
              </p>

              {/* 4 KPI Metric Pill Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-center">
                  <div className="text-xl sm:text-2xl font-black text-[#6DA7BF]">2,500 TPH</div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">Plant Throughput</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-center">
                  <div className="text-xl sm:text-2xl font-black text-[#6DA7BF]">&plusmn;0.5%</div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">Belt Scale Accuracy</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-center">
                  <div className="text-xl sm:text-2xl font-black text-[#6DA7BF]">SIL 2 / PLd</div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">Conveyor Safety Loop</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-center">
                  <div className="text-xl sm:text-2xl font-black text-[#6DA7BF]">&lt; 150 ms</div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">Chute Blockage Trip</div>
                </div>
              </div>

              {/* 2 Action CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-[#6DA7BF] hover:bg-[#5b95ad] text-slate-900 font-bold px-6 py-3.5 rounded-lg text-sm sm:text-base transition-colors shadow-lg shadow-cyan-900/20"
                >
                  <span>Schedule Technical Quarry Consultation</span>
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
                    <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
                      <Factory className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-base">Quarry Automation Matrix</h3>
                      <p className="text-xs text-slate-400">Heavy Plant Architecture &amp; Ratings</p>
                    </div>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    HEAVY DUTY
                  </span>
                </div>

                <dl className="space-y-3.5 text-xs">
                  <div className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Throughput Capacity:</dt>
                    <dd className="text-white font-semibold text-right">Up to 3,000 Tonnes Per Hour (TPH)</dd>
                  </div>
                  <div className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Crusher Motor Drives:</dt>
                    <dd className="text-white font-semibold text-right">Soft Starters &amp; Heavy-Duty VFDs (up to 450 kW)</dd>
                  </div>
                  <div className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Conveyor Safety Network:</dt>
                    <dd className="text-white font-semibold text-right">BS EN 620 Addressable 2-Wire Pull-Wires &amp; Drift</dd>
                  </div>
                  <div className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Batch Mass Accuracy:</dt>
                    <dd className="text-white font-semibold text-right">&plusmn;0.5% Multi-Idler Belt Weigher Integration</dd>
                  </div>
                  <div className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Enclosure Protection:</dt>
                    <dd className="text-white font-semibold text-right">Form 4 Type 2 / Type 7 IP65 Dust-Tight Panels</dd>
                  </div>
                  <div className="flex justify-between items-start gap-4">
                    <dt className="text-slate-400 font-medium">Safety Regulations:</dt>
                    <dd className="text-white font-semibold text-right">Quarries Regs 1999, BS EN ISO 13849-1, DSEAR</dd>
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Cog className="w-3.5 h-3.5" />
              <span>CORE CAPABILITIES</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              Rugged Automation Built for Aggregate Production
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              Engineered to handle severe vibration, heavy dust ingress, abrasive rock impacts, and extreme seasonal temperature swings across outdoor quarry sites.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Capability 1 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-7 hover:border-amber-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 mb-5 group-hover:bg-amber-500/20 transition-colors">
                <Hammer className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                Primary Jaw &amp; Secondary Cone Crusher Automation
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Choke feeding maximizes rock-on-rock crushing efficiency but risks catastrophic motor stalls if overfed. Our control algorithms continuously regulate vibrating grizzly feeder speed based on crusher chamber radar level and motor kW draw, maintaining optimum throughput without overload trips.
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Closed-loop cascade PID modulating feeder speed to maintain 85% chamber choke level</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Tramp metal detector integration with high-speed automated bypass reject gates</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Lubrication oil temperature, flow, and differential pressure interlocks preventing bearing seizure</span>
                </li>
              </ul>
            </div>

            {/* Capability 2 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-7 hover:border-amber-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 mb-5 group-hover:bg-amber-500/20 transition-colors">
                <Workflow className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                Overland Conveyor Networks &amp; Addressable Safety
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Large aggregate sites operate miles of interlinked conveyors. We implement sequential start/stop interlocking (tail to head on start, head to tail on stop) with addressable pull-wire safety loops that pinpoint the exact meter of any safety trip on central SCADA monitors.
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Addressable 2-wire bus pull-wire switches compliant with BS EN 620 and SIL 2 / PLd safety</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Zero-speed slip monitoring, belt drift (misalignment) detection, and rip detector arrays</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Chute blockage tilt switches and microwave sensors triggering upstream emergency feeder cut-offs</span>
                </li>
              </ul>
            </div>

            {/* Capability 3 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-7 hover:border-amber-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 mb-5 group-hover:bg-amber-500/20 transition-colors">
                <Scale className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                Dynamic Belt Weigher &amp; Recipe Blending SCADA
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Achieving precise grading for Type 1 sub-base, concrete aggregates, and asphalt mixes requires real-time mass flow monitoring. We integrate multi-idler belt scales with VFD-driven feeder belts to execute automated recipe ratio blending directly onto outbound load-out conveyors.
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>High-precision dynamic belt weighing with &plusmn;0.5% mass flow accuracy over full operating range</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Automated multi-bin gravel and sand ratio blending with recipe storage and batch ticketing</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Integrated truck load-out automation with vehicle RFID identification and overload prevention</span>
                </li>
              </ul>
            </div>

            {/* Capability 4 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-7 hover:border-amber-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 mb-5 group-hover:bg-amber-500/20 transition-colors">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                Heavy-Inertia MCCs &amp; Environmental Dust Suppression
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Starting high-inertia flywheels and eccentric screen drives creates massive electrical surges. Our Form 4 MCCs feature heavy-duty soft starters and variable frequency drives paired with automated water-mist dust suppression systems that trigger only when aggregate is detected on belts.
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Heavy-overload rated digital soft starters and VFDs eliminating generator voltage dip trips</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Load-synchronized water-mist dust suppression reducing water consumption and preventing chute slurry</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Dust-tight Form 4 Type 2 / Type 7 enclosures with positive pressurization and vortex cabinet coolers</span>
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Cpu className="w-3.5 h-3.5" />
              <span>FIELD INSTRUMENTATION</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              Quarry Plant Instrumentation &amp; Control Architecture
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              A comprehensive view of the sensing instrumentation, power distribution switchgear, and plant-wide telemetry deployed across modern mineral processing installations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400">
                    <Activity className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white text-base">Crusher &amp; Chute Sensors</h3>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed mb-4">
                  Surviving heavy impacts, extreme dust clouds, and severe mechanical vibration to deliver reliable telemetry.
                </p>
                <dl className="space-y-3 text-xs">
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-amber-300 font-semibold mb-0.5">Microwave Radar Level Transmitters:</dt>
                    <dd className="text-slate-400">80 GHz radar penetrating dust clouds to continuously track rock levels in crusher feed chutes.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-amber-300 font-semibold mb-0.5">Chute Blockage Microwave Switches:</dt>
                    <dd className="text-slate-400">Non-contact microwave transceivers detecting chute bridging before rock backs up into crusher discharge.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-amber-300 font-semibold mb-0.5">Bearing Vibration &amp; Temp Monitors:</dt>
                    <dd className="text-slate-400">Piezoelectric accelerometers and PT100 sensors monitoring eccentric shaft and screen bearings.</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400">
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white text-base">Conveyor Safety &amp; Tracking</h3>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed mb-4">
                  Real-time mechanical protection for heavy-duty rubber belts carrying abrasive aggregate up to 4 m/s.
                </p>
                <dl className="space-y-3 text-xs">
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-amber-300 font-semibold mb-0.5">Addressable Pull-Wire Switches:</dt>
                    <dd className="text-slate-400">Dual-ended emergency trip switches with location-tagged bus communication covering up to 100 m per span.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-amber-300 font-semibold mb-0.5">Inductive Zero-Speed Switches:</dt>
                    <dd className="text-slate-400">Non-contact shaft encoders on non-driven tail pulleys detecting belt slip and broken couplings.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-amber-300 font-semibold mb-0.5">Heavy-Duty Belt Alignment Switches:</dt>
                    <dd className="text-slate-400">Cast iron roller lever switches providing 2-stage warning and emergency shutdown on belt drift.</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400">
                    <BarChart3 className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white text-base">Plant SCADA &amp; Motor Centers</h3>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed mb-4">
                  Centralized supervisory control and robust motor switchgear engineered to minimize quarry downtime.
                </p>
                <dl className="space-y-3 text-xs">
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-amber-300 font-semibold mb-0.5">Form 4 Motor Control Centers:</dt>
                    <dd className="text-slate-400">Segregated compartments with withdrawable or fixed starters protecting against arc-flash and dust ingress.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-amber-300 font-semibold mb-0.5">Central SCADA &amp; CCTV Integration:</dt>
                    <dd className="text-slate-400">High-resolution mimic screens with animated flow diagrams, silo level gauges, and trip diagnostic maps.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-amber-300 font-semibold mb-0.5">Automated Dust Suppression Valves:</dt>
                    <dd className="text-slate-400">Motorized stainless ball valves and misting solenoid manifolds synchronized with material detection.</dd>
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Scale className="w-3.5 h-3.5" />
              <span>BENCHMARK COMPARISON</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              Generic Industrial Control vs MASK Quarry Automation
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              Why standard factory automation breaks down under heavy quarry shock loads and abrasive dust, and how MASK Controls delivers heavy-duty reliability.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse bg-[#0B1526] rounded-xl overflow-hidden border border-white/10">
              <thead>
                <tr className="bg-white/5 border-b border-white/10 text-xs uppercase tracking-wider">
                  <th className="py-4 px-6 font-bold text-white w-1/4">Plant Engineering Parameter</th>
                  <th className="py-4 px-6 font-bold text-slate-400 w-3/8">Generic Industrial Control Panels</th>
                  <th className="py-4 px-6 font-bold text-[#6DA7BF] w-3/8">MASK Heavy Quarry &amp; Crushing Automation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-xs sm:text-sm">
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white flex items-center gap-2">
                    <Hammer className="w-4 h-4 text-amber-400 flex-shrink-0" />
                    <span>Crusher Feed Optimization</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    Fixed-speed feeders leading to frequent chamber choke bridging, motor thermal trips, and excessive excavator idle time.
                  </td>
                  <td className="py-4 px-6 text-slate-200 bg-amber-500/[0.03]">
                    <strong className="text-white">Closed-loop radar level &amp; kW cascade PID</strong> continuously adjusting feeder speed, maintaining 85% choke level without overfill stalls.
                  </td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-amber-400 flex-shrink-0" />
                    <span>Conveyor Safety &amp; Troubleshooting</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    Hardwired series pull-wire loops without location tagging; technicians spend hours walking kilometers of conveyors searching for tripped switches.
                  </td>
                  <td className="py-4 px-6 text-slate-200 bg-amber-500/[0.03]">
                    <strong className="text-white">Addressable 2-wire bus pull-wire network</strong> immediately displaying the exact switch number and meter location on SCADA and mobile tablets.
                  </td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white flex items-center gap-2">
                    <Scale className="w-4 h-4 text-amber-400 flex-shrink-0" />
                    <span>Dynamic Weighing &amp; Blending</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    Crude volumetric gate estimates; inaccurate mix ratios require post-production re-screening and result in customer load rejections.
                  </td>
                  <td className="py-4 px-6 text-slate-200 bg-amber-500/[0.03]">
                    <strong className="text-white">Multi-idler dynamic belt weighers (&plusmn;0.5% accuracy)</strong> with closed-loop feeder VFD ratio blending directly into trucks or wash plants.
                  </td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white flex items-center gap-2">
                    <Zap className="w-4 h-4 text-amber-400 flex-shrink-0" />
                    <span>Motor Starting &amp; Grid Impact</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    Direct-on-line (DOL) or basic Star-Delta starters causing extreme voltage drops, mechanical shock to gearboxes, and generator stall trips.
                  </td>
                  <td className="py-4 px-6 text-slate-200 bg-amber-500/[0.03]">
                    <strong className="text-white">Heavy-overload digital soft starters &amp; flux-vector VFDs</strong> with controlled torque ramps eliminating belt stretch and voltage dips.
                  </td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-amber-400 flex-shrink-0" />
                    <span>Environmental Ingress &amp; Dust</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    Standard IP54 ventilation louvers allowing fine silica and stone dust inside panels, causing contactor tracking and relay burnouts.
                  </td>
                  <td className="py-4 px-6 text-slate-200 bg-amber-500/[0.03]">
                    <strong className="text-white">Dust-tight IP65 Form 4 switchgear</strong> with sealed cable entries, vortex cabinet cooling, and positive pressurization options.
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>REGULATORY COMPLIANCE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              Quarry Safety &amp; Environmental Regulations
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              Our engineering systems are built to satisfy the stringent requirements enforced by the Health and Safety Executive (HSE) and UK Environmental Agencies.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-amber-500/30 transition-colors">
              <div className="text-[#6DA7BF] font-black text-lg mb-2">Quarries Regs 1999</div>
              <h4 className="text-white font-bold text-sm mb-2">HSE Statutory Compliance</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Adherence to the Quarries Regulations 1999 covering electrical installation integrity, emergency stops, sequential conveyor interlocks, and maintenance isolation lockouts.
              </p>
            </div>

            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-amber-500/30 transition-colors">
              <div className="text-[#6DA7BF] font-black text-lg mb-2">BS EN 620:2021</div>
              <h4 className="text-white font-bold text-sm mb-2">Continuous Handling Safety</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Rigorous safety standards for belt conveyors handling bulk materials, mandating nip guarding interlocks, zero-speed switches, and accessible pull-wire reach profiles.
              </p>
            </div>

            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-amber-500/30 transition-colors">
              <div className="text-[#6DA7BF] font-black text-lg mb-2">BS EN ISO 13849-1</div>
              <h4 className="text-white font-bold text-sm mb-2">Functional Safety Cat 3 / PLd</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Dual-channel safety circuits, monitored contactors, and Safety PLCs ensuring emergency stops and interlocks operate reliably even in single-fault hardware conditions.
              </p>
            </div>

            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-amber-500/30 transition-colors">
              <div className="text-[#6DA7BF] font-black text-lg mb-2">DSEAR &amp; ATEX Zone 22</div>
              <h4 className="text-white font-bold text-sm mb-2">Combustible Dust Mitigation</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Explosion-prevention design where fine mineral, coal, or limestone dust clouds occur, utilizing certified IP6X dust-ignition-proof enclosures and intrinsically safe barriers.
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>TECHNICAL FAQS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              Detailed technical answers regarding crusher feed optimization, conveyor safety networks, and heavy quarry MCC design.
            </p>
          </div>

          <div className="space-y-6">
            {/* FAQ 1 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-amber-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>How does automated crusher feed control prevent chamber bridging and motor stall?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Automated feed control integrates ultrasonic or microwave radar chute level sensors with crusher main motor current transmitters. The PLC executes a cascade PID loop adjusting the variable speed drive (VFD) on the vibrating grizzly feeder. If the crusher chamber level exceeds 85% or motor current approaches full-load amperage (FLA), feeder speed is automatically modulated down within 100 ms, preventing chamber choke, uncrushable tramp metal jams, and thermal overload trips.
              </p>
            </div>

            {/* FAQ 2 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-amber-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>What conveyor safety mechanisms are mandated under BS EN 620 for quarry overland systems?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                BS EN 620 requires emergency stop pull-wire switches along both sides of accessible conveyor runs, zero-speed switches to detect belt slip or mechanical shaft failure, belt misalignment (drift) switches at head and tail pulleys, and chute blockage tilt switches. In modern quarry installations, addressable two-wire pull-wire networks pinpoint the exact location of trip activations across several kilometers of conveyors, dramatically reducing technician troubleshooting walk-times.
              </p>
            </div>

            {/* FAQ 3 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-amber-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>How do dynamic belt weighers integrate with quarry SCADA for production tracking and blending?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Multi-idler belt weighers utilize high-precision hermetically sealed load cells and digital optical tachometers measuring belt speed to compute instantaneous throughput (TPH) and cumulative batch mass within &plusmn;0.5% accuracy. These values communicate with the central plant PLC via PROFINET or Ethernet/IP, enabling automated recipe blending of aggregate fractions (e.g., 20 mm, 10 mm, and dust) directly onto load-out conveyors without stopping plant flow.
              </p>
            </div>

            {/* FAQ 4 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-amber-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>How are high-inertia crusher motors started without destabilizing quarry power networks?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Large jaw and cone crushers feature massive flywheels requiring severe starting torque and prolonged acceleration times (up to 30 to 45 seconds). To prevent destructive voltage dips and peak demand penalty charges from the grid or site diesel generators, MASK Controls engineers heavy-duty Form 4 MCC cubicles equipped with digital soft starters featuring internal bypass contactors or dedicated heavy-overload low-voltage variable frequency drives with flux vector torque control.
              </p>
            </div>

            {/* FAQ 5 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-amber-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>How do control systems manage dust suppression and environmental compliance in dry quarry operations?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Environmental dust control integrates pulse-width modulated high-pressure water misting nozzles at transfer chutes, screen decks, and crusher discharge hoods. The automation system links misting activation directly to conveyor running status and belt weigher load detection: water is only sprayed when aggregate is actively present on the belt, preventing slurry buildup, screen blinding, and water wastage while ensuring strict compliance with local Environmental Agency particulate emission limits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: BOTTOM ENTERPRISE CTA
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-[#0A1628] to-[#060D17] text-white border-t border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-amber-500/5 backdrop-blur-3xl" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
            <Hammer className="w-3.5 h-3.5 text-amber-400" />
            <span>UK QUARRY &amp; MINERAL PROCESSING ENGINEERING</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Ready to Maximise Throughput &amp; Conveyor Safety in Your Quarry?
          </h2>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Speak directly with our senior heavy industry automation engineers to discuss your crushing line, conveyor safety upgrades, or Form 4 MCC specifications. From turnkey plant installations to retrofits.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#6DA7BF] hover:bg-[#5b95ad] text-slate-900 font-bold px-8 py-4 rounded-lg text-sm sm:text-base transition-colors shadow-lg shadow-cyan-900/30"
            >
              <span>Consult a Heavy Plant Systems Engineer</span>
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
              24/7 Heavy Plant Emergency Breakdown Support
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
