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
  Warehouse,
  Boxes,
  Maximize2,
  MoveVertical,
  ShieldCheck,
  RefreshCw,
  HardDrive,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'ASRS Automation & Stacker Crane Control Systems | MASK',
  description: 'UK ASRS automation, high-bay stacker crane controls, WMS/WCS integration, EN 528 functional safety, and optical laser positioning for distribution hubs.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/asrs-automated-storage-retrieval/',
  },
  openGraph: {
    title: 'ASRS Automation & Stacker Crane Control Systems | MASK',
    description: 'UK ASRS automation, high-bay stacker crane controls, WMS/WCS integration, EN 528 functional safety, and optical laser positioning for distribution hubs.',
    url: 'https://maskcontrols.com/industries/asrs-automated-storage-retrieval/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/asrs-automated-storage-retrieval.jpg',
        width: 1200,
        height: 630,
        alt: 'High-bay automated storage and retrieval system stacker crane with precision laser positioning and control panel',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ASRS Automation & Stacker Crane Control Systems | MASK',
    description: 'UK ASRS automation, high-bay stacker crane controls, WMS/WCS integration, EN 528 functional safety, and optical laser positioning for distribution hubs.',
    images: ['https://maskcontrols.com/images/asrs-automated-storage-retrieval.jpg'],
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
          name: 'Logistics & Warehousing',
          item: 'https://maskcontrols.com/industries/logistics-warehousing-automation-solutions/',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'ASRS Automated Storage & Retrieval',
          item: 'https://maskcontrols.com/industries/asrs-automated-storage-retrieval/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/asrs-automated-storage-retrieval/#service',
      name: 'Automated Storage & Retrieval Systems (ASRS) Controls & Integration',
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
      serviceType: 'Intralogistics Automation, Stacker Crane Controls & WMS Middleware Integration',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'ASRS Automation Engineering Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'High-Bay Stacker Crane (SRM) Dual-Axis Servo & Anti-Sway Control',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'WMS and WCS Middleware Integration Gateways (Profinet, OPC UA & REST)',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Optical Laser Distance Positioning & Barcode Rack Navigation (BS EN 528)',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Regenerative Common DC Bus Energy Recovery & Cold Store Automation (-30C)',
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
          name: 'What functional safety standards apply to automated high-bay stacker cranes?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Automated stacker cranes (Storage and Retrieval Machines or SRMs) are governed by BS EN 528 (Rail mounted storage and retrieval equipment - Safety requirements) and ISO 13849-1 / IEC 62061. MASK integrates SIL 3 / PLe fail-safe PLCs that oversee safety optical distance sensors for aisle collision zones, overtravel mechanical stops, slack cable or chain detection, fork position limits, emergency brake drop-stops, and interlocked perimeter access gates with safe key transfer systems.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does MASK connect stacker crane PLCs to our Warehouse Management System (WMS)?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We deploy robust Warehouse Control System (WCS) middleware and PLC communication gateways. Depending on enterprise architecture, we interface via industrial fieldbuses (Profinet I/O, EtherNet/IP, Modbus TCP) or higher-level IT protocols (OPC UA, MQTT, database socket telegrams, or RESTful APIs). The system dynamically receives pallet storage and retrieval mission commands, performs dynamic route optimization, and transmits real-time telemetry back to the WMS upon mission completion.',
          },
        },
        {
          '@type': 'Question',
          name: 'What positioning sensor technology achieves millimeter accuracy on high-bay cranes?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We combine long-range optical time-of-flight laser distance meters (e.g., Leuze or SICK laser measurement sensors) along the X-axis (travel) and Y-axis (hoist) with optical barcode positioning systems (BPS) mounted along the guide rails. This dual feedback architecture achieves +/-1 mm positioning accuracy at travel velocities up to 4 m/s and hoist velocities up to 2 m/s, eliminating mechanical hunting at rack pick-and-drop locations.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does regenerative braking reduce energy consumption in high-bay ASRS installations?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'High-bay stacker cranes generate significant potential energy during hoist lowering and kinetic energy during travel deceleration. Rather than dissipating this energy as waste heat through resistive braking resistors, MASK integrates regenerative active front end (AFE) VFD systems connected across a shared DC bus. The regenerated electric power is fed directly back into the facility 400V three-phase grid or shared with adjacent cranes, reducing total crane energy consumption by up to 25 to 35 percent.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can MASK engineer ASRS control panels for deep freeze cold store environments down to -30C?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. For frozen food and pharmaceutical cold storage facilities operating from -20C down to -30C, we supply specialized control panels fitted with thermostatically controlled internal strip heaters, low-temperature rated PLC modules, heated optical laser sensor lenses to prevent condensation and frost formation, and Arctic-grade flex cables on articulating energy chains.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can MASK upgrade legacy stacker crane controls without replacing physical crane mechanicals?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Stacker crane retrofits represent a major core competence. We replace obsolete PLC processors (e.g., Siemens S5, legacy Allen-Bradley PLC-5 / SLC 500, or proprietary OEM black-box controllers) with modern Siemens S7-1500F or Rockwell GuardLogix architectures, upgrade DC drives to modern AC servo or flux-vector VFDs, install optical lasers, and integrate wireless industrial Wi-Fi or slotted waveguide communications, doubling crane reliability while preserving existing mechanical assets.',
          },
        },
      ],
    },
  ],
};

export default function AsrsAutomatedStorageRetrievalPage() {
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
            src="/images/asrs-automated-storage-retrieval.jpg"
            alt="High-bay automated storage and retrieval system stacker crane with precision laser positioning and control panel"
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
                <Link href="/industries/logistics-warehousing-automation-solutions/" className="hover:text-white transition-colors">
                  Logistics &amp; Warehousing
                </Link>
              </li>
              <li className="text-slate-600">/</li>
              <li className="text-[#6DA7BF] font-medium">ASRS Automated Storage &amp; Retrieval</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-xs font-semibold uppercase tracking-wider text-blue-300">
                <Warehouse className="w-3.5 h-3.5" />
                <span>Intralogistics Automation &amp; High-Bay Storage Controls</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
                Automated Storage &amp; Retrieval Systems (ASRS) Controls &amp; Integration
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-[#6DA7BF]" />
                  16 min read
                </span>
                <span className="text-slate-600">•</span>
                <span className="flex items-center gap-1.5 text-blue-300">
                  <CheckCircle2 className="w-4 h-4" />
                  BS EN 528 &amp; SIL 3 PLe
                </span>
                <span className="text-slate-600">•</span>
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <ShieldCheck className="w-4 h-4" />
                  WMS / WCS Gateway Ready
                </span>
              </div>

              <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed max-w-3xl">
                Turnkey high-bay stacker crane control panels, multi-tier shuttle vehicle coordination, optical laser distance positioning, regenerative energy braking, and bidirectional WMS/WCS middleware integration engineered for UK distribution centres, cold stores, and e-commerce fulfillment hubs.
              </p>

              {/* Technical Capability Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
                  <span className="block text-xl font-bold text-blue-400 font-mono">±1 mm</span>
                  <span className="text-[11px] text-slate-400">Laser Positioning</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
                  <span className="block text-xl font-bold text-white font-mono">Up to 4 m/s</span>
                  <span className="text-[11px] text-slate-400">Travel Speed</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
                  <span className="block text-xl font-bold text-emerald-400 font-mono">35%</span>
                  <span className="text-[11px] text-slate-400">Energy Regeneration</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
                  <span className="block text-xl font-bold text-[#6DA7BF] font-mono">-30°C</span>
                  <span className="text-[11px] text-slate-400">Deep Freeze Rating</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  href="/contact/"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#6DA7BF] text-[#070D16] font-bold text-sm hover:bg-[#5b95ad] transition-all shadow-lg shadow-[#6DA7BF]/20"
                >
                  <span>Request ASRS Technical Consultation</span>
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
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-blue-500/30 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl" />
                <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                  <Gauge className="w-5 h-5 text-blue-400" />
                  Engineering Specifications
                </h3>
                <ul className="space-y-3 text-xs text-slate-300">
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Safety Standard:</span>
                    <span className="font-semibold text-white">BS EN 528 / ISO 13849-1</span>
                  </li>
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Safety Integrity:</span>
                    <span className="font-semibold text-emerald-400">SIL 3 / PLe Functional Safety</span>
                  </li>
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Positioning Tech:</span>
                    <span className="font-semibold text-blue-300">Optical Laser + Barcode Rail</span>
                  </li>
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Throughput Target:</span>
                    <span className="font-semibold text-white">60 to 120 Pallets / Hr / Aisle</span>
                  </li>
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Drive Topology:</span>
                    <span className="font-semibold text-white">Shared DC Bus Regenerative VFD</span>
                  </li>
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">WMS Protocol:</span>
                    <span className="font-semibold text-white">Profinet, OPC UA, MQTT, REST</span>
                  </li>
                  <li className="flex justify-between py-1.5">
                    <span className="text-slate-400">Operating Temp:</span>
                    <span className="font-semibold text-white">-30°C to +45°C Rated</span>
                  </li>
                </ul>

                <div className="mt-6 pt-4 border-t border-white/10 text-center">
                  <Link
                    href="/industries/logistics-warehousing-automation-solutions/"
                    className="text-xs font-semibold text-[#6DA7BF] hover:text-white inline-flex items-center gap-1 transition-colors"
                  >
                    <span>Part of Logistics &amp; Warehousing Hub</span>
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
          <div className="p-8 rounded-2xl bg-gradient-to-r from-blue-950/30 to-[#070D16] border border-blue-500/20">
            <div className="flex flex-col lg:flex-row gap-8 items-start justify-between">
              <div className="space-y-4 max-w-4xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-mono font-semibold">
                  <Warehouse className="w-3.5 h-3.5" />
                  EXECUTIVE ENGINEERING SUMMARY
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Maximizing High-Bay Storage Density &amp; Dynamic Pallet Throughput
                </h2>
                <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  In modern distribution hubs, land scarcity and surging omnichannel fulfillment demands make automated high-bay racking systems indispensable. Automated Storage and Retrieval Systems (ASRS) operating at heights exceeding 35 meters demand millisecond synchronization between travel, hoist, and telescopic fork servo axes to achieve peak cycle times without mechanical wear or mast oscillation.
                </p>
                <p className="text-sm text-slate-400 font-light leading-relaxed">
                  MASK Control Systems engineers complete control architectures for new-build and retrofit ASRS installations. From on-crane fail-safe PLC control cabinets and optical laser distance navigation to high-speed WCS middleware gateways and regenerative braking busbars, we deliver ultra-reliable pallet and tote handling solutions that eliminate fulfillment bottlenecks while cutting utility power costs.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-auto shrink-0">
                <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center">
                  <span className="block text-2xl font-bold text-blue-400 font-mono">99.8%</span>
                  <span className="text-xs text-slate-300">Crane Availability</span>
                </div>
                <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center">
                  <span className="block text-2xl font-bold text-emerald-400 font-mono">Zero</span>
                  <span className="text-xs text-slate-300">Position Hunting</span>
                </div>
                <Link
                  href="/contact/"
                  className="px-5 py-3 rounded-xl bg-[#6DA7BF] hover:bg-[#5b95ad] text-[#070D16] font-bold text-xs text-center transition-all"
                >
                  Book Crane Survey
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 1: HIGH-BAY STACKER CRANE ARCHITECTURES
      ========================================= */}
      <section className="py-20 bg-[#070D16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              Stacker Crane Engineering
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
              High-Bay SRM Dynamics &amp; Multi-Axis Servo Control
            </h2>
            <p className="text-slate-400 text-sm mt-3 font-light">
              Coordinating travel, hoist, and telescopic fork movements with advanced anti-sway algorithms to achieve rapid cycle times and eliminate mast flexure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-blue-500/40 transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <MoveVertical className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">
                Dual-Axis Servo Synchronization
              </h3>
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                Stacker cranes travel horizontally along floor rails while simultaneously hoisting the carriage vertically. We program continuous S-curve motion profiles that calculate jerk limits, synchronizing both axes to reach target rack coordinates simultaneously, minimizing transit time and motor strain.
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 pt-2 border-t border-white/5">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                  <span>Jerk-Limited S-Curve Profiles</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                  <span>Simultaneous X/Y Axis Target Landing</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                  <span>Mast Vibration Damping Algorithms</span>
                </li>
              </ul>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-blue-500/40 transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Boxes className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">
                Telescopic Fork &amp; Shuttle Attachments
              </h3>
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                Whether deploying single-deep or double-deep telescopic forks, multi-tote grippers, or onboard satellite shuttles, our PLC sequences handle precise load centering, profile verification sensors, pallet overhang checks, and torque limits to protect rack structures from mispicks.
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 pt-2 border-t border-white/5">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Single / Double Deep Fork Actuation</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Pallet Dimension &amp; Weight Profile Interlocks</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Autonomous Radio Shuttle Docking Control</span>
                </li>
              </ul>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-blue-500/40 transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">
                Regenerative DC Bus &amp; Energy Efficiency
              </h3>
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                When a loaded pallet is lowered 30 meters or a heavy crane decelerates from 4 m/s, massive kinetic energy is recaptured. By linking drive inverters across a common DC bus with an active regenerative unit, this power is fed back into the facility network, reducing grid draw by up to 35%.
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 pt-2 border-t border-white/5">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Active Front End (AFE) Clean Power Feedback</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Lowering &amp; Braking Energy Harvesting</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Thermal Load Reduction in Racking Aisle</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 2: POSITIONING & WMS/WCS INTEGRATION
      ========================================= */}
      <section className="py-20 bg-[#0A101A] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 border border-blue-500/30 px-3 py-1 rounded-full">
                Positioning &amp; Enterprise Middleware
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                Optical Laser Navigation &amp; Seamless WMS / WCS Gateway Architecture
              </h2>

              <p className="text-sm text-slate-300 font-light leading-relaxed">
                At high operational velocities, mechanical wheel slippage makes rotary encoders alone inadequate for positioning. MASK integrates absolute optical distance lasers combined with continuous barcode tape along guide rails, providing absolute millimetric feedback to the crane motion controller.
              </p>

              <div className="space-y-4 pt-2">
                <div className="p-4 rounded-xl bg-[#0C121C] border border-white/10 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/15 flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Time-of-Flight Optical Distance Lasers</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      High-precision laser rangefinders (e.g., SICK DL100 or Leuze AMS 300i) measure absolute position up to 300 meters with +/-1 mm repeatability regardless of ambient temperature or lighting.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#0C121C] border border-white/10 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/15 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">
                    <Binary className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Bidirectional WMS / WCS Handshakes</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Real-time telegram protocol exchange coordinating storage slots, picking queues, pallet barcode verification, and exception handling via Profinet, OPC UA, or RESTful web services.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#0C121C] border border-white/10 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                    <HardDrive className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Slotted Waveguide &amp; Industrial Wi-Fi</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Interference-free crane-to-ground data transmission using leaky coaxial cable (slotted microwave waveguide) or industrial 5GHz Wi-Fi (IWLAN) with deterministic packet delivery.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="p-8 rounded-2xl bg-[#0C121C] border border-white/10 space-y-6">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Workflow className="w-5 h-5 text-[#6DA7BF]" />
                  ASRS Real-Time Mission Lifecycle
                </h3>

                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-1.5">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-mono text-blue-400 font-bold">STAGE 01</span>
                      <span className="text-[10px] text-slate-400">Infeed Conveyor</span>
                    </div>
                    <div className="text-sm font-bold text-white">Pallet Profile &amp; Weight Validation</div>
                    <p className="text-xs text-slate-400">
                      Light grids verify height/width overhang, load cells verify weight limits, and omnidirectional barcode scanners verify pallet LPN before clearing crane pickup.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-1.5">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-mono text-cyan-400 font-bold">STAGE 02</span>
                      <span className="text-[10px] text-slate-400">WCS Telegram Handshake</span>
                    </div>
                    <div className="text-sm font-bold text-white">Dynamic Mission Assignment</div>
                    <p className="text-xs text-slate-400">
                      WCS middleware dispatches target aisle, tier, and depth coordinates to crane safety PLC with cryptographic CRC telegram verification.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-1.5">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-mono text-emerald-400 font-bold">STAGE 03</span>
                      <span className="text-[10px] text-slate-400">Precision Transit</span>
                    </div>
                    <div className="text-sm font-bold text-white">Laser Flight &amp; Telescopic Drop</div>
                    <p className="text-xs text-slate-400">
                      Travel and hoist servos accelerate smoothly to max speed, optical laser guidance decelerates smoothly to +/-1 mm, and forks deposit pallet into target rack slot.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-1.5">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-mono text-[#6DA7BF] font-bold">STAGE 04</span>
                      <span className="text-[10px] text-slate-400">Telemetry Confirmation</span>
                    </div>
                    <div className="text-sm font-bold text-white">Mission Acknowledgment &amp; Next Task</div>
                    <p className="text-xs text-slate-400">
                      Crane PLC confirms pallet safely seated, photo-eyes confirm fork home, and WMS inventory database immediately increments available stock.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 3: FUNCTIONAL SAFETY (EN 528 / SIL 3)
      ========================================= */}
      <section className="py-20 bg-[#070D16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full">
              EN 528 Functional Safety
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
              Aisle Anti-Collision, Fall Arrest &amp; Machine Safety
            </h2>
            <p className="text-slate-400 text-sm mt-3 font-light">
              High-bay crane safety is governed by strict European standards. Our SIL 3 / PLe safety PLC architectures protect personnel, equipment, and structural racking.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">
                Multi-Zone Laser Anti-Collision
              </h3>
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                Optical safety laser scanners mounted front and rear on the crane chassis establish dynamic slowdown and emergency stop protection zones based on vehicle speed. In multi-crane aisles, optical distance radars prevent inter-crane impacts.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">
                Hoist Slack Cable &amp; Fall Arrest Clutches
              </h3>
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                Dual slack rope/chain monitoring switches instantly detect carriage obstruction during lowering, removing drive power within milliseconds. Mechanical safety drop-arrest wedges clamp onto mast guide rails in the event of hoist cable failure.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">
                Trapped-Key Perimeter Interlocking
              </h3>
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                High-bay racking aisles are enclosed with full-height perimeter guarding and optical light curtains. Personnel entry requires trapped-key safety gate interlocks that switch the crane from fully automatic into Safe Speed Mode (SLS &lt;0.3 m/s) or complete Safe Torque Off (STO).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 4: COLD STORE AUTOMATION (-30C)
      ========================================= */}
      <section className="py-20 bg-[#0A101A] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 rounded-2xl bg-[#0C121C] border border-cyan-500/20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-mono font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  SUB-ZERO WAREHOUSE SPECIALIZATION
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Engineered for Deep Freeze Cold Stores Down to -30°C
                </h2>
                <p className="text-sm text-slate-300 font-light leading-relaxed">
                  Sub-zero frozen food distribution hubs and cold chain pharmaceutical warehouses present brutal challenges for standard electronics: condensation, grease embrittlement, optical lens fogging, and cable brittleness.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-xs">
                    <span className="font-bold text-cyan-300 block mb-1">Heated Optics</span>
                    <span className="text-slate-400">Thermostatically controlled heating elements on laser distance lenses prevent frost and condensation.</span>
                  </div>
                  <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-xs">
                    <span className="font-bold text-cyan-300 block mb-1">Heated Control Enclosures</span>
                    <span className="text-slate-400">Positive pressure heated electrical cabinets maintain PLC and drive components at stable operating temperatures.</span>
                  </div>
                  <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-xs">
                    <span className="font-bold text-cyan-300 block mb-1">Arctic-Grade Flex Cables</span>
                    <span className="text-slate-400">PUR jacketed continuous-flex cables tested for multi-million cycle flexure down to -40°C on energy chains.</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3">
                <div className="p-4 rounded-xl bg-black/50 border border-white/10 text-center">
                  <span className="block text-2xl font-bold text-cyan-400 font-mono">-30°C</span>
                  <span className="text-xs text-slate-300">Continuous Operating Temp</span>
                </div>
                <Link
                  href="/contact/"
                  className="px-5 py-3 rounded-xl bg-[#6DA7BF] hover:bg-[#5b95ad] text-[#070D16] font-bold text-xs text-center transition-all"
                >
                  Consult Cold Store Specialist
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 5: HARDWARE & RETROFIT CAPABILITIES
      ========================================= */}
      <section className="py-20 bg-[#070D16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              Legacy Modernization
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
              Turnkey Stacker Crane Retrofits &amp; Modern Hardware Platforms
            </h2>
            <p className="text-slate-400 text-sm mt-3 font-light">
              Upgrading obsolete crane controllers, DC drives, and aging fieldbuses to modern industry standards without costly mechanical crane replacement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF] transition-all space-y-3">
              <span className="text-xs font-mono text-blue-400 font-semibold">SIEMENS</span>
              <h3 className="text-base font-bold text-white">S7-1500F &amp; Sinamics S120</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Siemens fail-safe S7-1500F PLCs with Sinamics S120 multi-axis drive systems and Technology Objects for precision positioning and synchronism.
              </p>
              <Link href="/siemens-plc/" className="text-xs text-[#6DA7BF] font-semibold hover:underline inline-flex items-center gap-1 pt-2">
                Siemens Expertise <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF] transition-all space-y-3">
              <span className="text-xs font-mono text-blue-400 font-semibold">ROCKWELL</span>
              <h3 className="text-base font-bold text-white">GuardLogix &amp; Kinetix 5700</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Allen-Bradley GuardLogix 5580 safety controllers, Kinetix 5700 multi-axis servo drives, and CIP Safety over EtherNet/IP for unified control.
              </p>
              <Link href="/allen-bradley-plc/" className="text-xs text-[#6DA7BF] font-semibold hover:underline inline-flex items-center gap-1 pt-2">
                Rockwell Services <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF] transition-all space-y-3">
              <span className="text-xs font-mono text-blue-400 font-semibold">SCHNEIDER</span>
              <h3 className="text-base font-bold text-white">Modicon M580 Safety</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Schneider Modicon M580 Safety ePACs with Altivar Process ATV900 regenerative drives for heavy-duty material handling applications.
              </p>
              <Link href="/schneider-electric-plc/" className="text-xs text-[#6DA7BF] font-semibold hover:underline inline-flex items-center gap-1 pt-2">
                Schneider Capabilities <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF] transition-all space-y-3">
              <span className="text-xs font-mono text-blue-400 font-semibold">RETROFIT</span>
              <h3 className="text-base font-bold text-white">Legacy Obsolescence Overhauls</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Replacing obsolete Siemens S5, Allen-Bradley SLC 500, or proprietary black-box controllers over planned weekend shutdowns.
              </p>
              <Link href="/plc-programming/" className="text-xs text-[#6DA7BF] font-semibold hover:underline inline-flex items-center gap-1 pt-2">
                PLC Modernization <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 6: FREQUENTLY ASKED QUESTIONS
      ========================================= */}
      <section className="py-20 bg-[#0A101A] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              Engineering Insights
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
              Frequently Asked Questions: ASRS Automation
            </h2>
            <p className="text-slate-400 text-sm mt-3 font-light">
              Clear technical answers regarding high-bay stacker cranes, laser positioning, functional safety, and WMS integration.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-[#6DA7BF] transition-colors">
                <span>What functional safety standards apply to automated high-bay stacker cranes?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-[#6DA7BF]" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                Automated stacker cranes (Storage and Retrieval Machines or SRMs) are governed by BS EN 528 (Rail mounted storage and retrieval equipment - Safety requirements) and ISO 13849-1 / IEC 62061. MASK integrates SIL 3 / PLe fail-safe PLCs that oversee safety optical distance sensors for aisle collision zones, overtravel mechanical stops, slack cable or chain detection, fork position limits, emergency brake drop-stops, and interlocked perimeter access gates with safe key transfer systems.
              </div>
            </details>

            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-[#6DA7BF] transition-colors">
                <span>How does MASK connect stacker crane PLCs to our Warehouse Management System (WMS)?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-[#6DA7BF]" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                We deploy robust Warehouse Control System (WCS) middleware and PLC communication gateways. Depending on enterprise architecture, we interface via industrial fieldbuses (Profinet I/O, EtherNet/IP, Modbus TCP) or higher-level IT protocols (OPC UA, MQTT, database socket telegrams, or RESTful APIs). The system dynamically receives pallet storage and retrieval mission commands, performs dynamic route optimization, and transmits real-time telemetry back to the WMS upon mission completion.
              </div>
            </details>

            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-[#6DA7BF] transition-colors">
                <span>What positioning sensor technology achieves millimeter accuracy on high-bay cranes?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-[#6DA7BF]" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                We combine long-range optical time-of-flight laser distance meters (e.g., Leuze or SICK laser measurement sensors) along the X-axis (travel) and Y-axis (hoist) with optical barcode positioning systems (BPS) mounted along the guide rails. This dual feedback architecture achieves +/-1 mm positioning accuracy at travel velocities up to 4 m/s and hoist velocities up to 2 m/s, eliminating mechanical hunting at rack pick-and-drop locations.
              </div>
            </details>

            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-[#6DA7BF] transition-colors">
                <span>How does regenerative braking reduce energy consumption in high-bay ASRS installations?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-[#6DA7BF]" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                High-bay stacker cranes generate significant potential energy during hoist lowering and kinetic energy during travel deceleration. Rather than dissipating this energy as waste heat through resistive braking resistors, MASK integrates regenerative active front end (AFE) VFD systems connected across a shared DC bus. The regenerated electric power is fed directly back into the facility 400V three-phase grid or shared with adjacent cranes, reducing total crane energy consumption by up to 25 to 35 percent.
              </div>
            </details>

            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-[#6DA7BF] transition-colors">
                <span>Can MASK engineer ASRS control panels for deep freeze cold store environments down to -30C?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-[#6DA7BF]" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                Yes. For frozen food and pharmaceutical cold storage facilities operating from -20C down to -30C, we supply specialized control panels fitted with thermostatically controlled internal strip heaters, low-temperature rated PLC modules, heated optical laser sensor lenses to prevent condensation and frost formation, and Arctic-grade flex cables on articulating energy chains.
              </div>
            </details>

            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-[#6DA7BF] transition-colors">
                <span>Can MASK upgrade legacy stacker crane controls without replacing physical crane mechanicals?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-[#6DA7BF]" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                Yes. Stacker crane retrofits represent a major core competence. We replace obsolete PLC processors (e.g., Siemens S5, legacy Allen-Bradley PLC-5 / SLC 500, or proprietary OEM black-box controllers) with modern Siemens S7-1500F or Rockwell GuardLogix architectures, upgrade DC drives to modern AC servo or flux-vector VFDs, install optical lasers, and integrate wireless industrial Wi-Fi or slotted waveguide communications, doubling crane reliability while preserving existing mechanical assets.
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 7: RELATED MICRO-VERTICALS & CTA
      ========================================= */}
      <section className="py-20 bg-[#070D16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Related Warehousing Solutions
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
                Explore More Material Handling Solutions
              </h2>
            </div>
            <Link
              href="/industries/logistics-warehousing-automation-solutions/"
              className="text-xs font-bold text-[#6DA7BF] hover:text-[#5B95AD] inline-flex items-center gap-1.5"
            >
              <span>View Logistics Hub</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              href="/industries/robotic-palletising-automation/"
              className="p-6 rounded-2xl bg-[#0C121C] border border-emerald-500/30 hover:border-emerald-400 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded">
                  Robotic Palletising
                </span>
                <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors mt-3 mb-2">
                  End-of-Line Robotic Palletising Automation
                </h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Bespoke 6-axis robot palletising cells, multi-infeed case collation, and automated stretch wrapper integration.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 text-xs font-semibold text-emerald-400 flex items-center justify-between">
                <span>View Palletising Guide</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <Link
              href="/electrical-control-panel-design/"
              className="p-6 rounded-2xl bg-[#0C121C] border border-blue-500/30 hover:border-blue-400 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-semibold bg-blue-500/20 text-blue-300 border border-blue-500/30 px-2 py-0.5 rounded">
                  BS EN 61439 Form 4
                </span>
                <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors mt-3 mb-2">
                  Material Handling Control Panels
                </h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Bespoke MCCs, high-amperage regenerative drive panels, and on-crane vibration-damped electrical cabinets.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 text-xs font-semibold text-blue-400 flex items-center justify-between">
                <span>View Panel Services</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <Link
              href="/remote-monitoring/"
              className="p-6 rounded-2xl bg-[#0C121C] border border-cyan-500/30 hover:border-cyan-400 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 px-2 py-0.5 rounded">
                  Predictive Maintenance
                </span>
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors mt-3 mb-2">
                  Remote Crane SCADA &amp; Diagnostics
                </h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Vibration monitoring on crane wheel bearings, hoist motor thermal analysis, and proactive drive fault logging.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 text-xs font-semibold text-cyan-400 flex items-center justify-between">
                <span>View Diagnostics Solutions</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================
          FINAL CALL TO ACTION BANNER
      ========================================= */}
      <section className="py-20 bg-gradient-to-b from-[#0A101A] to-[#070D16] border-t border-white/10 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-xs font-semibold uppercase tracking-wider text-blue-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Turnkey Intralogistics Engineering</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Ready to Upgrade or Commission Your ASRS High-Bay Storage?
          </h2>

          <p className="text-base text-slate-300 font-light leading-relaxed max-w-2xl mx-auto">
            Speak directly with our senior intralogistics control engineers to discuss new-build stacker crane automation, legacy control panel retrofits, or WMS gateway integration.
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
