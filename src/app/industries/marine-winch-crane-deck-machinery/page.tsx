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
  Anchor,
  Ship,
  Compass,
  Waves,
  Radio,
  HardHat,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'Marine Winch & Crane Automation | MASK Controls',
  description: 'DNV-GL and Lloyd\'s Register certified winch, crane, and deck machinery automation with active heave compensation and marine-grade control panels.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/marine-winch-crane-deck-machinery/',
  },
  openGraph: {
    title: 'Marine Winch & Crane Automation | MASK Controls',
    description: 'DNV-GL and Lloyd\'s Register certified winch, crane, and deck machinery automation with active heave compensation and marine-grade control panels.',
    url: 'https://maskcontrols.com/industries/marine-winch-crane-deck-machinery/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/marine-winch-crane-deck-machinery.jpg',
        width: 1200,
        height: 675,
        alt: 'Offshore marine deck machinery winch and crane control console system',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Marine Winch & Crane Automation | MASK Controls',
    description: 'DNV-GL and Lloyd\'s Register certified winch, crane, and deck machinery automation with active heave compensation and marine-grade control panels.',
    images: ['https://maskcontrols.com/images/marine-winch-crane-deck-machinery.jpg'],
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
          name: 'Marine Automation Systems',
          item: 'https://maskcontrols.com/industries/marine-automation-systems/',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Marine Winch, Crane & Deck Machinery',
          item: 'https://maskcontrols.com/industries/marine-winch-crane-deck-machinery/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/marine-winch-crane-deck-machinery/#service',
      name: 'Marine Winch, Crane & Deck Machinery Automation',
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
      serviceType: 'Active Heave Compensation, Constant Tension Winches & Offshore Deck Crane Control',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Offshore Marine Deck Engineering Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Active Heave Compensation (AHC) Control Systems for Subsea Deployments',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Constant Tension (CT) Mooring and Anchor Handling Winch Automation',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Offshore Knuckle-Boom Crane LMI and Anti-Collision Control Architecture',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'DNV-GL and Lloyd\'s Register Type-Approved 316L Stainless Deck Control Consoles',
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
          name: 'How does Active Heave Compensation (AHC) decouple vessel wave motion during subsea payload deployment?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Active Heave Compensation (AHC) combines high-speed real-time motion reference units (MRU) measuring 6-degree-of-freedom vessel accelerations with high-frequency hydraulic servo-valves or regenerative electric winches. The control system calculates vessel heave position, velocity, and acceleration at millisecond cycle times, driving the winch drum in equal and opposite motion. This stabilizes subsea payloads within ±0.05 m relative to the seabed, preventing catastrophic snap loads during splash zone transit and landing.',
          },
        },
        {
          '@type': 'Question',
          name: 'What marine classification standards do MASK Controls deck machinery control systems comply with?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Our control panels and software architectures are designed and built in compliance with leading maritime classification societies including DNV-GL (DNV-ST-0378 for offshore and platform lifting appliances), Lloyd\'s Register (Code for Lifting Appliances in a Marine Environment), American Bureau of Shipping (ABS), and Bureau Veritas. Hardware enclosures meet IEC 60092-504 requirements with certified environmental shock, vibration, thermal cycle, and salt-spray testing.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does constant tension (CT) winch control protect towing cables and mooring lines?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Constant tension (CT) control continuously monitors line tension via calibrated shear-pin load cells or hydraulic pressure transducers. If sea swell or vessel drift causes line tension to exceed the preset operator limit, the winch automatically pays out cable at controlled speed; when tension drops, it smoothly hauls in cable to maintain target tension within ±2%. This prevents cable snapping, bollard overload, and slack-rope drum nesting during offshore towing and ship-to-ship transfer.',
          },
        },
        {
          '@type': 'Question',
          name: 'How are electrical drives and control panels protected against harsh North Sea marine environments?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Control panels deployed on open weather decks are manufactured from marine-grade 316L stainless steel with a minimum 2.5 mm wall thickness, finished with passivated surfaces and IP66, IP67, or IP68 ingress ratings. Enclosures feature internal thermostatically controlled anticondensation heaters, drain plugs, and EPDM dual-lip seals. Where deck machinery operates in hazardous areas (such as tanker decks or FPSOs), explosion-proof Ex d flameproof or Ex e increased safety certified assemblies are supplied with ATEX and IECEx certification.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can regenerative electric winches feed energy back into the vessel microgrid without causing harmonic distortion?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Our electric winch drive packages incorporate regenerative Active Front End (AFE) variable frequency drives with low-harmonic filter topologies that maintain total harmonic distortion (THD) below 5%, in full compliance with marine classification rules. During heavy lowering operations, regenerated kinetic energy is returned to the vessel common 690V AC bus to reduce diesel generator fuel consumption, backed by high-capacity dynamic braking resistors for emergency absorption if the grid cannot accept regenerative power.',
          },
        },
      ],
    },
  ],
};

export default function MarineWinchCraneDeckMachineryPage() {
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
            src="/images/marine-winch-crane-deck-machinery.jpg"
            alt="Offshore marine deck machinery winch and crane control console system"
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
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-semibold uppercase tracking-wider">
                <Anchor className="w-3.5 h-3.5 text-blue-400" />
                <span>OFFSHORE &amp; MARINE DECK AUTOMATION</span>
              </div>

              {/* Bold H1 */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                Marine Winch, Crane &amp; Deck Machinery Automation
              </h1>

              {/* Technical Metadata Line */}
              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Waves className="w-4 h-4 text-[#6DA7BF]" />
                  Active Heave Compensation (AHC)
                </span>
                <span className="text-slate-500">•</span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#6DA7BF]" />
                  DNV-GL &amp; Lloyd&apos;s Register Compliant
                </span>
                <span className="text-slate-500">•</span>
                <span className="flex items-center gap-1.5">
                  <HardHat className="w-4 h-4 text-[#6DA7BF]" />
                  IP67 / IP68 316L Stainless Consoles
                </span>
              </div>

              {/* Rich Introductory Paragraph */}
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                MASK Controls designs, builds, and commissions classification-certified automation systems for offshore winches, knuckle-boom cranes, capstans, and complex deck handling equipment. Engineered for harsh North Sea operating envelopes, our systems integrate Active Heave Compensation (AHC) with millisecond motion reference units, closed-loop constant tension spooling, regenerative electric active front-end drives, and failsafe dual-redundant marine PLCs meeting DNV-ST-0378 and Lloyd&apos;s Register marine rules.
              </p>

              {/* 4 KPI Metric Pill Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-center">
                  <div className="text-xl sm:text-2xl font-black text-[#6DA7BF]">&plusmn;0.05 m</div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">Heave Compensation</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-center">
                  <div className="text-xl sm:text-2xl font-black text-[#6DA7BF]">100%</div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">DNV &amp; Lloyd&apos;s Rules</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-center">
                  <div className="text-xl sm:text-2xl font-black text-[#6DA7BF]">IP67 / IP68</div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">316L Enclosures</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-center">
                  <div className="text-xl sm:text-2xl font-black text-[#6DA7BF]">&lt; 10 ms</div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">Tension Loop Cycle</div>
                </div>
              </div>

              {/* 2 Action CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-[#6DA7BF] hover:bg-[#5b95ad] text-slate-900 font-bold px-6 py-3.5 rounded-lg text-sm sm:text-base transition-colors shadow-lg shadow-cyan-900/20"
                >
                  <span>Schedule Technical Deck Consultation</span>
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
                    <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                      <Cog className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-base">Deck Machinery Specifications</h3>
                      <p className="text-xs text-slate-400">Technical Standards &amp; Architecture</p>
                    </div>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                    TYPE APPROVED
                  </span>
                </div>

                <dl className="space-y-3.5 text-xs">
                  <div className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Marine Classification:</dt>
                    <dd className="text-white font-semibold text-right">DNV-GL ST-0378, Lloyd&apos;s Register, ABS, BV</dd>
                  </div>
                  <div className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Dynamic Motion:</dt>
                    <dd className="text-white font-semibold text-right">Active Heave Compensation (AHC) &amp; CT</dd>
                  </div>
                  <div className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Control Hardware:</dt>
                    <dd className="text-white font-semibold text-right">Dual Redundant Marine PLCs (Siemens / Rockwell)</dd>
                  </div>
                  <div className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Deck Enclosures:</dt>
                    <dd className="text-white font-semibold text-right">316L Stainless, IP66 / IP67 / IP68, Ex d / Ex e</dd>
                  </div>
                  <div className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Drive Systems:</dt>
                    <dd className="text-white font-semibold text-right">Regenerative AFE VFDs &amp; Electro-Hydraulic</dd>
                  </div>
                  <div className="flex justify-between items-start gap-4">
                    <dt className="text-slate-400 font-medium">Field Marine Buses:</dt>
                    <dd className="text-white font-semibold text-right">Redundant PROFINET, CANopen Marine, Modbus TCP</dd>
                  </div>
                </dl>

                <div className="mt-6 pt-4 border-t border-white/10">
                  <Link
                    href="/industries/marine-automation-systems"
                    className="flex items-center justify-between text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors group"
                  >
                    <span>Part of our Marine Automation Systems Portfolio</span>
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Compass className="w-3.5 h-3.5" />
              <span>OFFSHORE DECK CAPABILITIES</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              Specialist Engineering for Critical Marine Handling
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              From deepwater anchor handling winches to subsea knuckle-boom cranes, MASK Controls delivers failsafe motion control that protects crew safety and mission-critical offshore assets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Capability 1 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-7 hover:border-blue-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 mb-5 group-hover:bg-blue-500/20 transition-colors">
                <Waves className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                Active Heave Compensation &amp; Subsea Motion Control
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Deploying sensitive ROVs, subsea templates, and diving bells requires decoupling vessel wave heave from the suspended load. Our systems interface directly with Motion Reference Units (MRU) via high-speed deterministic fieldbuses, calculating heave displacement, velocity, and acceleration at sub-10 ms intervals.
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Real-time MRU predictive feedforward algorithms decoupling Sea State 5+ motions</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Splash-zone wave-entry snap load damping and seabed landing position hold within &plusmn;0.05 m</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Seamless automatic transition between AHC, Constant Tension, and Manual Hoist modes</span>
                </li>
              </ul>
            </div>

            {/* Capability 2 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-7 hover:border-blue-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 mb-5 group-hover:bg-blue-500/20 transition-colors">
                <RotateCw className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                Constant Tension Winch &amp; Spooling Automation
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Offshore towing, anchor handling, and ship-to-ship transfer winches require constant line tension to prevent cable parting or slack-rope damage. We implement closed-loop tension control via dual shear-pin load cells with synchronized servo-driven diamond-screw diamond level-wind spooling gear.
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>High-speed tension feedback loops with automatic emergency pay-out under sudden peak surges</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Precision electronic diamond level-wind gearing preventing wire crossover and crush on drum layers</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Slack-rope detection and anti-nesting control algorithms for multi-layer heavy steel wire ropes</span>
                </li>
              </ul>
            </div>

            {/* Capability 3 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-7 hover:border-blue-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 mb-5 group-hover:bg-blue-500/20 transition-colors">
                <HardHat className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                Offshore Knuckle-Boom &amp; Telescopic Crane Automation
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Marine pedestal cranes operate under dynamic sea conditions requiring advanced Load Moment Indication (LMI) and automated anti-collision zoning. We automate electro-hydraulic proportional valves, luffing cylinders, slew gear, and main hoists with integrated wind derating and ship list/trim compensation.
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Dynamic Load Moment Indication (LMI) compliant with BS EN 13852-1 and DNV-ST-0378</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>3D virtual exclusion zoning preventing crane boom collision with helidecks, masts, and exhaust stacks</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Ergonomic operator consoles with redundant dual-axis joysticks and sunlight-readable IP67 HMIs</span>
                </li>
              </ul>
            </div>

            {/* Capability 4 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-7 hover:border-blue-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 mb-5 group-hover:bg-blue-500/20 transition-colors">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                Maritime Type-Approved Control Hardware &amp; Redundancy
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Offshore machinery cannot risk total power or control blackout in heavy weather. We engineer dual-redundant hot-standby PLC architectures (Siemens S7-1500R / Rockwell GuardLogix) housed within passivated 316L stainless steel enclosures rated to IP66/IP67, backed by dual 24V DC marine battery-buffered power supplies.
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Dual redundant marine optical fiber ring fieldbus with bump-free bumpless failover</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>316L stainless steel enclosures with internal anti-condensation heating and breather drain valves</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Hazardous area Ex d flameproof or Ex e increased safety certification for Zone 1/Zone 2 tanker decks</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: TECHNICAL ARCHITECTURE & INSTRUMENTATION
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-[#0A121E] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Cpu className="w-3.5 h-3.5" />
              <span>SYSTEM ARCHITECTURE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              End-to-End Marine Deck Control Architecture
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              A comprehensive view of the sensing instrumentation, power conversion drives, and failsafe PLC control layers deployed on modern offshore support vessels, drillships, and specialized workboats.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400">
                    <Activity className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white text-base">Motion &amp; Tension Sensors</h3>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed mb-4">
                  Offshore machinery requires precision telemetry that withstands extreme salt spray, sub-zero temperatures, and heavy vibrations.
                </p>
                <dl className="space-y-3 text-xs">
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-blue-300 font-semibold mb-0.5">Motion Reference Units (MRU):</dt>
                    <dd className="text-slate-400">High-rate 6-DOF accelerometers providing heave displacement and angular rates at 100 Hz.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-blue-300 font-semibold mb-0.5">Subsea Load Pins &amp; Tension Cells:</dt>
                    <dd className="text-slate-400">Dual strain-gauge shear pins with 4-20mA or CANopen output calibrated for dynamic cable loads.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-blue-300 font-semibold mb-0.5">Marine Absolute Encoders:</dt>
                    <dd className="text-slate-400">Heavy-duty stainless SSI/PROFINET multi-turn optical encoders tracking drum rotation and payout.</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400">
                    <Zap className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white text-base">Power Drives &amp; Hydraulics</h3>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed mb-4">
                  High-capacity power electronics delivering dynamic torque and regeneration while maintaining vessel grid power quality.
                </p>
                <dl className="space-y-3 text-xs">
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-blue-300 font-semibold mb-0.5">Regenerative Active Front End (AFE):</dt>
                    <dd className="text-slate-400">Low-harmonic drives feeding energy back to the ship microgrid during lowering, THD &lt; 5%.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-blue-300 font-semibold mb-0.5">Liquid-Cooled Marine Inverters:</dt>
                    <dd className="text-slate-400">Freshwater-glycol cooled drive cubes for high ambient temperatures and tight under-deck machinery spaces.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-blue-300 font-semibold mb-0.5">Electro-Hydraulic Servo Valves:</dt>
                    <dd className="text-slate-400">High-frequency proportional valves with onboard electronics for high-speed cylinder and motor positioning.</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400">
                    <Radio className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white text-base">Consoles &amp; Supervisory SCADA</h3>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed mb-4">
                  Ergonomic deck and bridge interfaces providing operators with clear real-time situational awareness in high-stress offshore operations.
                </p>
                <dl className="space-y-3 text-xs">
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-blue-300 font-semibold mb-0.5">IP67 Deck Operator Consoles:</dt>
                    <dd className="text-slate-400">316L stainless pedestals with optically bonded sunlight-readable touchscreens and tactile joysticks.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-blue-300 font-semibold mb-0.5">Wireless Belly-Pack Remotes:</dt>
                    <dd className="text-slate-400">SIL 3 / PLe certified wireless radio control with emergency stop and dual proportional paddle joysticks.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-blue-300 font-semibold mb-0.5">Bridge Marine SCADA &amp; Black Box:</dt>
                    <dd className="text-slate-400">Real-time load logging, cycle counting, and event recording for maritime insurance and class certification.</dd>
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Scale className="w-3.5 h-3.5" />
              <span>BENCHMARK COMPARISON</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              Standard Industrial Control vs MASK Marine Automation
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              Understanding why land-based industrial control systems fail in offshore environments, and how MASK Controls delivers marinised engineering built for vessel longevity.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse bg-[#0B1526] rounded-xl overflow-hidden border border-white/10">
              <thead>
                <tr className="bg-white/5 border-b border-white/10 text-xs uppercase tracking-wider">
                  <th className="py-4 px-6 font-bold text-white w-1/4">Technical Engineering Parameter</th>
                  <th className="py-4 px-6 font-bold text-slate-400 w-3/8">Standard Industrial Automation</th>
                  <th className="py-4 px-6 font-bold text-[#6DA7BF] w-3/8">MASK Marine &amp; Offshore Deck Automation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-xs sm:text-sm">
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-blue-400 flex-shrink-0" />
                    <span>Environmental Resilience &amp; Ingress</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    Painted mild steel IP54/IP55 enclosures; susceptible to rapid saline corrosion, salt-bridge tracking, and internal condensation within 12 months.
                  </td>
                  <td className="py-4 px-6 text-slate-200 bg-blue-500/[0.03]">
                    <strong className="text-white">316L passivated stainless steel IP66/IP67/IP68</strong>, internal thermostatically controlled anti-condensation heaters, and C5-M marine paint coatings.
                  </td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white flex items-center gap-2">
                    <Waves className="w-4 h-4 text-blue-400 flex-shrink-0" />
                    <span>Dynamic Motion &amp; Wave Decoupling</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    Static velocity and open-loop torque control without vessel motion telemetry; creates severe snap loads and line parting in heavy seas.
                  </td>
                  <td className="py-4 px-6 text-slate-200 bg-blue-500/[0.03]">
                    <strong className="text-white">Real-time MRU predictive feedforward AHC</strong> maintaining subsea payload position within &plusmn;0.05 m up to Sea State 5+.
                  </td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white flex items-center gap-2">
                    <RotateCw className="w-4 h-4 text-blue-400 flex-shrink-0" />
                    <span>Tension Monitoring &amp; Line Protection</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    Calculated open-loop estimation from motor current with severe mechanical friction errors; high risk of mooring line overload.
                  </td>
                  <td className="py-4 px-6 text-slate-200 bg-blue-500/[0.03]">
                    <strong className="text-white">Dual-channel calibrated shear-pin load cells</strong> with closed-loop constant tension response under 10 ms and emergency pay-out.
                  </td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white flex items-center gap-2">
                    <FileCheck2 className="w-4 h-4 text-blue-400 flex-shrink-0" />
                    <span>Classification Society Compliance</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    Land-based standards (BS EN 61439 only); lacks marine vibration, compass safe distance, and type-approval certificates, failing surveyor inspection.
                  </td>
                  <td className="py-4 px-6 text-slate-200 bg-blue-500/[0.03]">
                    <strong className="text-white">100% compliance with DNV-GL ST-0378, Lloyd&apos;s Register Code for Lifting Appliances</strong>, and IEC 60092-504 type approvals.
                  </td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white flex items-center gap-2">
                    <Zap className="w-4 h-4 text-blue-400 flex-shrink-0" />
                    <span>System Redundancy &amp; Failsafe Modes</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    Single non-redundant PLC processor; any CPU, fieldbus, or power fault causes sudden freeze of winch or suspended crane payload.
                  </td>
                  <td className="py-4 px-6 text-slate-200 bg-blue-500/[0.03]">
                    <strong className="text-white">Dual hot-standby PLC CPUs, redundant optical ring network</strong>, dual battery UPS, and manual proportional hydraulic emergency backup.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: MARINE CLASSIFICATION & SAFETY STANDARDS
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-[#0A121E] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>REGULATORY COMPLIANCE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              Classification Society &amp; Marine Regulatory Rigour
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              Our engineering procedures satisfy the demanding validation protocols mandated by global maritime classification societies and offshore operators.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-blue-500/30 transition-colors">
              <div className="text-[#6DA7BF] font-black text-lg mb-2">DNV-GL ST-0378</div>
              <h4 className="text-white font-bold text-sm mb-2">Offshore Lifting Appliances</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Complete design verification, software validation, and Factory Acceptance Testing (FAT) compliant with DNV standard for offshore and marine platform cranes and winches.
              </p>
            </div>

            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-blue-500/30 transition-colors">
              <div className="text-[#6DA7BF] font-black text-lg mb-2">Lloyd&apos;s Register</div>
              <h4 className="text-white font-bold text-sm mb-2">Marine Lifting Code</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Appraisal of electrical, control, and hydraulic systems under the Code for Lifting Appliances in a Marine Environment, covering hoist braking and emergency lowering.
              </p>
            </div>

            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-blue-500/30 transition-colors">
              <div className="text-[#6DA7BF] font-black text-lg mb-2">IEC 60092-504</div>
              <h4 className="text-white font-bold text-sm mb-2">Electrical Marine Installations</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Vibration, thermal shock, salt mist, and EMC testing certification ensuring electronic hardware survives high mechanical shock and electrical supply transients.
              </p>
            </div>

            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-blue-500/30 transition-colors">
              <div className="text-[#6DA7BF] font-black text-lg mb-2">ATEX &amp; IECEx</div>
              <h4 className="text-white font-bold text-sm mb-2">Hazardous Area Deck Panels</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Ex d flameproof and Ex e increased safety certified assemblies for gas tanker decks, offshore drill floors, and FPSO processing modules (Zone 1 and Zone 2).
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>OFFSHORE TECHNICAL FAQS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              Detailed technical answers regarding marine deck machinery control, heave compensation, and classification society approvals.
            </p>
          </div>

          <div className="space-y-6">
            {/* FAQ 1 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-blue-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>How does Active Heave Compensation (AHC) decouple vessel wave motion during subsea payload deployment?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Active Heave Compensation (AHC) combines high-speed real-time motion reference units (MRU) measuring 6-degree-of-freedom vessel accelerations with high-frequency hydraulic servo-valves or regenerative electric winches. The control system calculates vessel heave position, velocity, and acceleration at millisecond cycle times, driving the winch drum in equal and opposite motion. This stabilizes subsea payloads within &plusmn;0.05 m relative to the seabed, preventing catastrophic snap loads during splash zone transit and landing.
              </p>
            </div>

            {/* FAQ 2 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-blue-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>What marine classification standards do MASK Controls deck machinery control systems comply with?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Our control panels and software architectures are designed and built in compliance with leading maritime classification societies including DNV-GL (DNV-ST-0378 for offshore and platform lifting appliances), Lloyd&apos;s Register (Code for Lifting Appliances in a Marine Environment), American Bureau of Shipping (ABS), and Bureau Veritas. Hardware enclosures meet IEC 60092-504 requirements with certified environmental shock, vibration, thermal cycle, and salt-spray testing.
              </p>
            </div>

            {/* FAQ 3 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-blue-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>How does constant tension (CT) winch control protect towing cables and mooring lines?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Constant tension (CT) control continuously monitors line tension via calibrated shear-pin load cells or hydraulic pressure transducers. If sea swell or vessel drift causes line tension to exceed the preset operator limit, the winch automatically pays out cable at controlled speed; when tension drops, it smoothly hauls in cable to maintain target tension within &plusmn;2%. This prevents cable snapping, bollard overload, and slack-rope drum nesting during offshore towing and ship-to-ship transfer.
              </p>
            </div>

            {/* FAQ 4 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-blue-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>How are electrical drives and control panels protected against harsh North Sea marine environments?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Control panels deployed on open weather decks are manufactured from marine-grade 316L stainless steel with a minimum 2.5 mm wall thickness, finished with passivated surfaces and IP66, IP67, or IP68 ingress ratings. Enclosures feature internal thermostatically controlled anticondensation heaters, drain plugs, and EPDM dual-lip seals. Where deck machinery operates in hazardous areas (such as tanker decks or FPSOs), explosion-proof Ex d flameproof or Ex e increased safety certified assemblies are supplied with ATEX and IECEx certification.
              </p>
            </div>

            {/* FAQ 5 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-blue-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>Can regenerative electric winches feed energy back into the vessel microgrid without causing harmonic distortion?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Yes. Our electric winch drive packages incorporate regenerative Active Front End (AFE) variable frequency drives with low-harmonic filter topologies that maintain total harmonic distortion (THD) below 5%, in full compliance with marine classification rules. During heavy lowering operations, regenerated kinetic energy is returned to the vessel common 690V AC bus to reduce diesel generator fuel consumption, backed by high-capacity dynamic braking resistors for emergency absorption if the grid cannot accept regenerative power.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: BOTTOM ENTERPRISE CTA
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-[#0A1628] to-[#060D17] text-white border-t border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-500/5 backdrop-blur-3xl" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-semibold uppercase tracking-wider">
            <Anchor className="w-3.5 h-3.5 text-blue-400" />
            <span>UK &amp; GLOBAL OFFSHORE DECK ENGINEERING</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Ready to Marinise or Modernise Your Deck Machinery Control?
          </h2>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Speak directly with our senior marine automation engineers to discuss your winch, crane, or subsea deployment specifications. From DNV type-approval consultancy to full turnkey 316L control console manufacture.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#6DA7BF] hover:bg-[#5b95ad] text-slate-900 font-bold px-8 py-4 rounded-lg text-sm sm:text-base transition-colors shadow-lg shadow-cyan-900/30"
            >
              <span>Consult an Offshore Systems Engineer</span>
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
              24/7 Offshore Emergency Breakdown Support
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
