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
  Maximize2,
  Crosshair,
  Timer,
  Scan,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'CNC & Flexible Cells Automation | MASK Controls',
  description: 'Automated pallet pool scheduling, robotic machine tending, tool life SCADA tracking, and BS EN ISO 23125 CNC cell integration for UK machine shops.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/cnc-machining-flexible-cells/',
  },
  openGraph: {
    title: 'CNC & Flexible Cells Automation | MASK Controls',
    description: 'Automated pallet pool scheduling, robotic machine tending, tool life SCADA tracking, and BS EN ISO 23125 CNC cell integration for UK machine shops.',
    url: 'https://maskcontrols.com/industries/cnc-machining-flexible-cells/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/cnc-machining-flexible-cells.jpg',
        width: 1200,
        height: 675,
        alt: 'Flexible manufacturing system cell with robotic machine tending and automated pallet pool for CNC machines',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CNC & Flexible Cells Automation | MASK Controls',
    description: 'Automated pallet pool scheduling, robotic machine tending, tool life SCADA tracking, and BS EN ISO 23125 CNC cell integration for UK machine shops.',
    images: ['https://maskcontrols.com/images/cnc-machining-flexible-cells.jpg'],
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
          name: 'Systems Integration',
          item: 'https://maskcontrols.com/systems-integration/',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'CNC Machining & Flexible Cells',
          item: 'https://maskcontrols.com/industries/cnc-machining-flexible-cells/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/cnc-machining-flexible-cells/#service',
      name: 'CNC Machining & Flexible Manufacturing Cells (FMS) Automation',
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
      serviceType: 'Flexible Manufacturing Cell Automation, Robotic CNC Tending & Pallet Pool Integration',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'CNC & FMS Automation Engineering Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Multi-Machine Pallet Pool Management & Rail-Guided Vehicle (RGV) Integration',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: '6-Axis Articulated Robotic Machine Tending & Dual-Gripper Handshake Systems',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'In-Process Laser Tool Breakage Probing & Dynamic Closed-Loop Offset Compensation',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Central High-Pressure Coolant Skids, Swarf Handling & Mist Extraction SCADA',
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
          name: 'How does an automated pallet pool increase CNC spindle utilization up to 95%?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Standalone CNC machines lose 40% to 60% of available operating hours to manual part fixture setup, clamping, and zero-point alignment while the spindle sits idle. Our FMS supervisory software pre-schedules raw billets on standardized zero-point fixtures at external loading stations. A rail-guided vehicle (RGV) or rotary pallet changer swaps completed pallets for fresh stock in under 45 seconds while machining continues uninterrupted across connected machines.',
          },
        },
        {
          '@type': 'Question',
          name: 'How is seamless handshake communication established between robots and CNC controllers?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We interface robotic tending arms directly with CNC machine controllers (such as Siemens Sinumerik 840D sl / One, Fanuc 31i-B, Heidenhain TNC, and Mazatrol) via dedicated industrial fieldbus protocols like Profinet IRT, Ethernet/IP, or Fanuc FOCAS. The automation safety PLC synchronizes automated machine door opening, pneumatic chuck clamping/unclamping, air-blast cleaning curtains, and spindle orientation interlocks with microsecond reliability.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does closed-loop in-process probing eliminate machining scrap without operator intervention?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We integrate laser tool setters and high-precision spindle touch probes. If tool wear or thermal workpiece expansion drifts critical tolerances beyond preset control limits, our supervisory software calculates the delta and updates the CNC coordinate work offset table (G54-G59) dynamically before the finish cut, guaranteeing micron-level part consistency.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can MASK integrate legacy CNC machines into a modern lights-out automated cell?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. We retrofit legacy CNC milling machines and lathes by interfacing auxiliary M-codes, pneumatic/hydraulic auto-door retrofit kits, chuck sensor feedback, and MTConnect or OPC UA edge gateways. This brings vintage CNC iron into modern lights-out manufacturing cells without replacing expensive machine tools.',
          },
        },
        {
          '@type': 'Question',
          name: 'What functional safety standards apply to robotic CNC machining cells?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'All installations comply strictly with BS EN ISO 16090-1 (Safety of machining centres), BS EN ISO 23125 (Safety of turning machines), and BS EN ISO 10218-1/2 (Robots and robotic devices) under BS EN ISO 13849-1 Cat 4 / PLe. We engineer interlocked perimeter safety fencing, solenoid-locking guard switches, optical light curtains, and Safe Torque Off (STO) motion boundaries.',
          },
        },
      ],
    },
  ],
};

export default function CncMachiningFlexibleCellsPage() {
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
            src="/images/cnc-machining-flexible-cells.jpg"
            alt="Flexible manufacturing system cell with robotic machine tending and automated pallet pool for CNC machines"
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
                <Cog className="w-3.5 h-3.5 text-blue-400" />
                <span>Precision Manufacturing &bull; Flexible Manufacturing Cells &amp; Robotic Tending</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
                CNC Machining &amp; Flexible Manufacturing Cells (FMS) Automation Systems
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-[#6DA7BF]" />
                  15 min read
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  BS EN ISO 16090-1 &amp; ISO 10218 Cat 4 / PLe
                </span>
                <span className="flex items-center gap-1.5">
                  <Binary className="w-4 h-4 text-cyan-400" />
                  Profinet, Ethernet/IP, FOCAS &amp; MTConnect
                </span>
              </div>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
                Turnkey automation for high-precision CNC machine shops and precision subcontract engineering facilities throughout the UK. Multi-machine pallet pool scheduling, articulated 6-axis robotic machine tending, closed-loop in-process laser probing, centralized high-pressure coolant filtration, and lights-out FMS cell supervision.
              </p>

              {/* 4 KPI Metric Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-white tracking-tight">95%+ OEE</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Spindle Utilization</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-blue-400 tracking-tight">&plusmn;2 &mu;m</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Zero-Point Clamping</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-cyan-400 tracking-tight">&lt; 45 sec</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Robot Part Swap</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-emerald-400 tracking-tight">Cat 4 / PLe</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Cell Safety Standard</div>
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
                    <dt className="text-slate-400 font-medium">Safety Standard:</dt>
                    <dd className="text-white font-mono font-semibold">BS EN ISO 16090-1 / ISO 23125</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Safety Integrity:</dt>
                    <dd className="text-emerald-400 font-mono font-semibold">SIL 3 / PLe Functional Safety</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">CNC Interfacing:</dt>
                    <dd className="text-cyan-400 font-mono font-semibold">Profinet, Ethernet/IP, FOCAS</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Spindle Utilization:</dt>
                    <dd className="text-white font-mono font-semibold">Up to 95% Continuous Uptime</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Clamping Repeatability:</dt>
                    <dd className="text-blue-400 font-mono font-semibold">Zero-Point Fixture &plusmn;0.002 mm</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Robot Tending Cycle:</dt>
                    <dd className="text-white font-mono font-semibold">Dual Gripper &lt; 45 Seconds</dd>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <dt className="text-slate-400 font-medium">Tool Life Management:</dt>
                    <dd className="text-cyan-400 font-mono font-semibold">Laser Setter &amp; Dynamic Offset</dd>
                  </div>
                </dl>

                <div className="mt-6 pt-4 border-t border-white/10 text-center">
                  <Link
                    href="/systems-integration/"
                    className="inline-flex items-center gap-1.5 text-xs text-[#6DA7BF] hover:underline font-semibold"
                  >
                    <span>Part of Systems Integration Hub</span>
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
              Automated Machining Intelligence
            </h2>
            <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Complete Control Integration for High-Precision CNC &amp; FMS Facilities
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              Transforming standalone CNC milling machines and lathes into unified, lights-out automated production cells operating with maximum spindle uptime and zero part scrap.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-blue-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                <Boxes className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Multi-Machine Pallet Pool &amp; RGV Intralogistics
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Automated multi-tier pallet storage racks with high-speed Rail-Guided Vehicles (RGV) feeding multiple 4-axis and 5-axis machining centres. Dynamic scheduling allocates jobs based on CNC capability, fixture availability, and verified tool readiness.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                  <span>Sub-45-second pallet exchange into machine enclosures</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                  <span>Zero-point clamping with &plusmn;0.002 mm repeatability</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                  <span>External setup stations with pneumatic index locking</span>
                </li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-cyan-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
                <Workflow className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                6-Axis Articulated Robotic Machine Tending
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Dual-gripper articulated industrial robots automating raw billet loading, finished component removal, air-blast fixture de-swarfing, and auto-door interlocks. Microsecond handshake protocols with CNC controllers eliminate dry-cycle delays.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>Dual pneumatic/servo grippers for instant part swaps</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>Synchronized air curtain and fixture chip flushing</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>M-code and fieldbus deterministic door interlocks</span>
                </li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-[#6DA7BF]/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-[#6DA7BF]/10 border border-[#6DA7BF]/20 flex items-center justify-center text-[#6DA7BF] mb-6 group-hover:scale-110 transition-transform">
                <Crosshair className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                In-Process Laser Probing &amp; Dynamic Offset Compensation
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Closed-loop in-machine laser tool setters and radio spindle probes. Real-time tool wear compensation algorithms write dynamic delta values directly to CNC tool offset registers (G54-G59 / geometry tables) to eliminate thermal drift before out-of-tolerance parts occur.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] flex-shrink-0" />
                  <span>Automatic sister tool swapping upon breakage/wear limit</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] flex-shrink-0" />
                  <span>Sub-micron feature gauging between roughing &amp; finishing</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] flex-shrink-0" />
                  <span>Automated workpiece datum alignment and verification</span>
                </li>
              </ul>
            </div>

            {/* Card 4 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-purple-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
                <Gauge className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Central High-Pressure Coolant &amp; Swarf Extraction
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Cellular coolant management skids delivering high-pressure through-spindle coolant (TSC up to 70 bar). Automated drag-chain swarf conveyors, auto-reversing jam detection, tramp oil skimmers, and continuous refractometer coolant concentration regulation.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                  <span>Duplex automatic backwashing bag &amp; cyclonic filters</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                  <span>Auto-reversing torque monitoring prevents swarf jams</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                  <span>Oil mist extraction interlocked with machine cycle states</span>
                </li>
              </ul>
            </div>

            {/* Card 5 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-emerald-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-110 transition-transform">
                <Scan className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Post-Process CMM &amp; Optical Vision Inspection
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Automated post-machining dimensional verification. Tending robots transfer finished parts to coordinate measuring machines (CMM) or multi-camera telecentric vision gauges. Defect data maps directly back to the origin spindle with automatic non-conforming part segregation.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>100% automated critical dimension inspection</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>Automatic pneumatic pass/fail sorting chutes</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>Direct Statistical Process Control (SPC) cloud database logging</span>
                </li>
              </ul>
            </div>

            {/* Card 6 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-red-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                BS EN ISO 16090-1 &amp; ISO 10218 Cat 4 / PLe Safety
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Comprehensive machine tool and robotic cell functional safety. Perimeter acoustic safety guarding, solenoid-locking interlock switches, optical light curtains, and certified Safe Operation Stop (SOS) for safe operator intervention during workpiece loading.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                  <span>Safe Torque Off (STO) &amp; Safe Limited Speed (SLS) modes</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                  <span>Solenoid guard locks prevent entry during high-speed rotation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                  <span>Full PUWER 1998 machinery safety compliance documentation</span>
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
                <span>Deterministic CNC &amp; Robotic Interfacing</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                Multi-Protocol Integration Across Diverse CNC Architectures
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Modern machine shops frequently operate heterogeneous CNC machinery from various manufacturers. We design open, vendor-neutral supervisory control architectures that bridge disparate CNC control brands into a unified, high-efficiency manufacturing cell.
              </p>
              <div className="space-y-3.5 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white text-sm block">Siemens Sinumerik 840D sl / One &amp; S7-1500F</strong>
                    <span className="text-slate-400 text-xs">Direct NCK/PLC memory handshake via Profinet IRT with integrated Safety Integrated functions.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white text-sm block">Fanuc 31i-B / 0i-MF &amp; FOCAS Open Architecture</strong>
                    <span className="text-slate-400 text-xs">Direct high-speed Ethernet FOCAS library communication for tool life tracking and coordinate offset injection.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white text-sm block">Heidenhain TNC 640 &amp; OPC UA / MTConnect Standards</strong>
                    <span className="text-slate-400 text-xs">Open communication with connected MES/ERP platforms for automated job scheduling and live OEE telemetry.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-[#0B121E] border border-white/15 rounded-2xl p-7 shadow-xl">
                <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                  <Binary className="w-4 h-4 text-[#6DA7BF]" />
                  <span>FMS Cell Technical Specifications</span>
                </h3>
                <div className="space-y-3 text-xs">
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Supervisory Cell Controller</div>
                      <div className="text-slate-400 text-[11px]">Dynamic scheduling &amp; routing engine</div>
                    </div>
                    <span className="font-mono text-blue-400 font-medium">Siemens S7-1516F / Beckhoff TwinCAT 3</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Robotic Tending Platform</div>
                      <div className="text-slate-400 text-[11px]">Payload 20 kg to 250 kg articulated arm</div>
                    </div>
                    <span className="font-mono text-cyan-400 font-medium">Fanuc M-20iD / ABB IRB 4600 / KUKA</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Zero-Point Clamping Accuracy</div>
                      <div className="text-slate-400 text-[11px]">Pneumatic/hydraulic seating confirmation</div>
                    </div>
                    <span className="font-mono text-emerald-400 font-medium">&plusmn;0.002 mm Repeatability</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">In-Process Tool Inspection</div>
                      <div className="text-slate-400 text-[11px]">Laser broken tool &amp; wear detection</div>
                    </div>
                    <span className="font-mono text-white font-medium">Renishaw TRS2 / Blum Laser Micro Compact</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Machinery Safety Standard</div>
                      <div className="text-slate-400 text-[11px]">Machining centres &amp; robots safety</div>
                    </div>
                    <span className="font-mono text-emerald-400 font-medium">BS EN ISO 16090-1 / ISO 10218 PLe</span>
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
              Automated Flexible Cell (FMS) vs Standalone Manual CNC Machining
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              Why high-precision UK aerospace, automotive, and medical component manufacturers are transitioning from manual batch setups to lights-out automated machining cells.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/15 bg-white/[0.02]">
                  <th className="py-4 px-4 font-bold text-white uppercase tracking-wider">Operational Parameter</th>
                  <th className="py-4 px-4 font-bold text-red-400 uppercase tracking-wider">Standalone Manual CNC Operation</th>
                  <th className="py-4 px-4 font-bold text-blue-400 uppercase tracking-wider">MASK Automated FMS Cell</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Spindle Utilization (OEE)</td>
                  <td className="py-4 px-4 text-slate-400">35% to 55% (spindle stops during manual loading, cleaning, setup)</td>
                  <td className="py-4 px-4 text-blue-300 font-semibold">85% to 95%+ (continuous cutting with automated pallet/robot swaps)</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Part Loading / Setup Time</td>
                  <td className="py-4 px-4 text-slate-400">10 to 30 minutes inside machine enclosure while idle</td>
                  <td className="py-4 px-4 text-blue-300 font-semibold">&lt; 45 seconds automated robotic swap or external pallet pre-load</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Lights-Out Unattended Production</td>
                  <td className="py-4 px-4 text-slate-400">Zero; machine stops the moment the operator leaves at end of shift</td>
                  <td className="py-4 px-4 text-blue-300 font-semibold">Complete overnight &amp; weekend unstaffed production with auto fault recovery</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Tool Wear &amp; Scrap Mitigation</td>
                  <td className="py-4 px-4 text-slate-400">Periodic manual micrometer checks; parts scrapped after tool fractures</td>
                  <td className="py-4 px-4 text-blue-300 font-semibold">Dynamic closed-loop laser tool verification and sister tool auto-swaps</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Operator Safety &amp; Ergonomics</td>
                  <td className="py-4 px-4 text-slate-400">Repetitive manual lifting of heavy raw billets into awkward enclosures</td>
                  <td className="py-4 px-4 text-blue-300 font-semibold">BS EN ISO 16090-1 Cat 4 / PLe certified perimeter safety and ergonomic loading</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Production Tracking &amp; Traceability</td>
                  <td className="py-4 px-4 text-slate-400">Paper traveler sheets with delayed manual ERP data entry</td>
                  <td className="py-4 px-4 text-blue-300 font-semibold">Live OPC UA / MTConnect SCADA logging of every serial number and dimension</td>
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
              CNC Machining &amp; Flexible Cells Automation FAQs
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              Technical answers regarding pallet pool scheduling, robotic machine tending, closed-loop probing, and cell safety.
            </p>
          </div>

          <div className="space-y-6">
            {/* FAQ 1 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-blue-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>How does an automated pallet pool increase CNC spindle utilization up to 95%?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Standalone CNC machines lose 40% to 60% of available operating hours to manual part fixture setup, clamping, and zero-point alignment while the spindle sits idle. Our FMS supervisory software pre-schedules raw billets on standardized zero-point fixtures at external loading stations. A rail-guided vehicle (RGV) or rotary pallet changer swaps completed pallets for fresh stock in under 45 seconds while machining continues uninterrupted across connected machines.
              </p>
            </div>

            {/* FAQ 2 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-blue-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>How is seamless handshake communication established between robots and CNC controllers?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                We interface robotic tending arms directly with CNC machine controllers (such as Siemens Sinumerik 840D sl / One, Fanuc 31i-B, Heidenhain TNC, and Mazatrol) via dedicated industrial fieldbus protocols like Profinet IRT, Ethernet/IP, or Fanuc FOCAS. The automation safety PLC synchronizes automated machine door opening, pneumatic chuck clamping/unclamping, air-blast cleaning curtains, and spindle orientation interlocks with microsecond reliability.
              </p>
            </div>

            {/* FAQ 3 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-blue-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>How does closed-loop in-process probing eliminate machining scrap without operator intervention?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                We integrate laser tool setters and high-precision spindle touch probes. If tool wear or thermal workpiece expansion drifts critical tolerances beyond preset control limits, our supervisory software calculates the delta and updates the CNC coordinate work offset table (G54-G59) dynamically before the finish cut, guaranteeing micron-level part consistency.
              </p>
            </div>

            {/* FAQ 4 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-blue-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>Can MASK integrate legacy CNC machines into a modern lights-out automated cell?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Yes. We retrofit legacy CNC milling machines and lathes by interfacing auxiliary M-codes, pneumatic/hydraulic auto-door retrofit kits, chuck sensor feedback, and MTConnect or OPC UA edge gateways. This brings vintage CNC iron into modern lights-out manufacturing cells without replacing expensive machine tools.
              </p>
            </div>

            {/* FAQ 5 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-blue-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>What functional safety standards apply to robotic CNC machining cells?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                All installations comply strictly with BS EN ISO 16090-1 (Safety of machining centres), BS EN ISO 23125 (Safety of turning machines), and BS EN ISO 10218-1/2 (Robots and robotic devices) under BS EN ISO 13849-1 Cat 4 / PLe. We engineer interlocked perimeter safety fencing, solenoid-locking guard switches, optical light curtains, and Safe Torque Off (STO) motion boundaries.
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
            Unlock 24/7 Lights-Out Machining Productivity in Your Facility
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Speak directly with our senior robotics and CNC automation engineers to evaluate pallet pool scheduling, robotic machine tending, or in-process probing integration for your machine shop.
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
              BS EN ISO 16090-1 &amp; ISO 10218 Compliant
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
