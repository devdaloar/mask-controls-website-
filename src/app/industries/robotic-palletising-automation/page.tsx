import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { 
  ArrowRight, 
  Check, 
  Cpu, 
  Settings2, 
  Activity, 
  Layers, 
  Phone, 
  ChevronRight, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  Wrench, 
  Factory, 
  Workflow, 
  FileCheck2, 
  Gauge, 
  CheckCircle2, 
  AlertTriangle, 
  Zap, 
  Boxes, 
  HelpCircle, 
  Scale, 
  Droplets, 
  Package, 
  Flame,
  Thermometer,
  Shield,
  RotateCcw,
  SlidersHorizontal,
  Server,
  Box,
  Bot,
  Truck
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Robotic Palletising Automation: UK Controls',
  description: 'Bespoke UK robotic palletising control panels, 6-axis robot cell safety, automated stretch wrapper integration, and EN ISO 10218-1/2 Cat 4 compliance.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/robotic-palletising-automation/',
  },
  openGraph: {
    title: 'Robotic Palletising Automation: UK Controls',
    description: 'Bespoke UK robotic palletising control panels, 6-axis robot cell safety, automated stretch wrapper integration, and EN ISO 10218-1/2 Cat 4 compliance.',
    url: 'https://maskcontrols.com/industries/robotic-palletising-automation/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/robotic-palletising-automation.jpg',
        width: 1200,
        height: 630,
        alt: 'Industrial Robotic Palletising Cell and End of Line Control Panel System UK',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Robotic Palletising Automation: UK Controls',
    description: 'Bespoke UK robotic palletising control panels, 6-axis robot cell safety, automated stretch wrapper integration, and EN ISO 10218-1/2 Cat 4 compliance.',
    images: ['https://maskcontrols.com/images/robotic-palletising-automation.jpg'],
  },
};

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
          name: 'Food & FMCG Automation',
          item: 'https://maskcontrols.com/industries/food-fmcg-automation/',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'End-of-Line Robotic Palletising Automation',
          item: 'https://maskcontrols.com/industries/robotic-palletising-automation/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/robotic-palletising-automation/#service',
      name: 'End-of-Line Robotic Palletising Automation & Control Panels',
      serviceType: 'Industrial Automation & Robotics Engineering',
      provider: {
        '@type': 'Organization',
        name: 'MASK Control Systems Limited',
        url: 'https://maskcontrols.com/',
        telephone: '+44 7412 999343',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Unit 11, Simmonds Place',
          addressLocality: 'Cullompton',
          addressRegion: 'Devon',
          postalCode: 'EX15 1BS',
          addressCountry: 'GB',
        },
      },
      areaServed: [
        { '@type': 'Country', name: 'United Kingdom' },
        { '@type': 'AdministrativeArea', name: 'Devon' },
        { '@type': 'AdministrativeArea', name: 'Somerset' },
        { '@type': 'AdministrativeArea', name: 'Gloucestershire' },
        { '@type': 'AdministrativeArea', name: 'Warwickshire' },
        { '@type': 'AdministrativeArea', name: 'West Midlands' },
      ],
      description: 'Turnkey control panels, 6-axis industrial robot cell integration, automated stretch wrapper handshakes, pallet dispenser sequencing, and EN ISO 10218-1/2 Cat 4 safety for UK production plants.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How do optical safety light curtains distinguish between a loaded pallet and a human worker?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We engineer sequential optical muting using cross-beam photoelectric sensors or time-difference evaluation algorithms connected to our safety PLC. When a loaded pallet exits on the roller conveyor, it interrupts the muting sensors in a deterministic sequence and speed window, temporarily suspending light curtain tripping for that pallet. If an operator walks through or interrupts the beams out of sequence, the safety controller instantly initiates an emergency Category 0 stop to robot kinematics.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can a single robotic palletising cell handle multiple production lines simultaneously?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Our multi-infeed robotic palletising cells can service 2 to 4 separate production lines concurrently. The 6-axis robot utilizes a custom multi-zone vacuum or servo-clamp End-of-Arm Tool (EOAT) to pick products from distinct infeed accumulation lanes and deposit them onto corresponding pallet build stations, each executing independent layer pattern recipes, slip-sheet placement, and stretch wrapper dispatching.',
          },
        },
        {
          '@type': 'Question',
          name: 'What safety standards govern robotic palletising workcells in the UK?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'UK robotic cells are governed by BS EN ISO 10218-1 (robot safety requirements), BS EN ISO 10218-2 (robot systems and integration), and BS EN ISO 13849-1 (functional safety). All perimeter guarding, interlocked safety gates, emergency stops, and light curtains are engineered to Category 4 / PLe, incorporating trapped-key access locks and safe robot software zone monitoring (such as ABB SafeMove, KUKA SafeOperation, or FANUC DCS).',
          },
        },
        {
          '@type': 'Question',
          name: 'How are new pallet layer patterns created and loaded into the robot?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Rather than requiring a robotics engineer to reprogram coordinate waypoints manually, our control systems feature a graphical 3D Pallet Pattern Builder on the touchscreen HMI. Operators simply enter carton dimensions, select pallet type (UK standard 1200x1000mm or Euro 1200x800mm), and drag-and-drop layer patterns visually. The PLC automatically calculates robot pick coordinates, slip-sheet intervals, and tie-sheet placement.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can the palletising system interface directly with automated guided vehicles (AGVs) or AMRs?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. We program deterministic digital handshakes over industrial Wi-Fi or Industrial Ethernet (PROFINET / EtherNet/IP) between the pallet discharge outfeed conveyor and your plant AGV or autonomous mobile robot (AMR) fleet manager. The PLC communicates pallet readiness, verifies vehicle positioning, confirms optical safety interlocks, and signals safe departure with automated SSCC barcode transfer.',
          },
        },
      ],
    },
  ],
};

export default function RoboticPalletisingAutomationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="min-h-screen bg-[#070D16] text-slate-100 selection:bg-[#6DA7BF] selection:text-[#070D16]">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="border-b border-white/10 bg-[#0C121C]/60 backdrop-blur-md sticky top-0 z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-xs text-slate-400">
            <Link href="/" className="hover:text-[#6DA7BF] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <Link href="/industries/" className="hover:text-[#6DA7BF] transition-colors">Industries</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <Link href="/industries/food-fmcg-automation/" className="hover:text-[#6DA7BF] transition-colors">Food &amp; FMCG</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-white font-medium truncate">Robotic Palletising Automation</span>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative pt-12 pb-16 md:pt-16 md:pb-20 border-b border-white/10 bg-gradient-to-b from-[#0C121C] via-[#070D16] to-[#070D16] overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#6DA7BF]/5 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#6DA7BF]/15 text-[#6DA7BF] border border-[#6DA7BF]/30 flex items-center gap-1.5">
                <Bot className="w-3.5 h-3.5 text-[#6DA7BF]" />
                End-of-Line Robotics
              </span>
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                EN ISO 10218-1/2 &amp; Cat 4 Safety
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.15]">
                  End-of-Line Robotic Palletising Automation: 6-Axis Palletisers, Stretch Wrapper Interlocks &amp; Category 4 Safety Systems
                </h1>

                <p className="text-lg sm:text-xl text-slate-300 font-light leading-relaxed">
                  Engineered for UK food processors, chemical plants, and high-volume FMCG warehouses. MASK Control Systems Ltd delivers turnkey robotic palletising control panels, 6-axis articulated robot kinematics, automated stretch wrapper interlocks, empty pallet magazine sequencing, and Category 4 / PLe safeguarding that eliminate manual handling injuries and maximize throughput.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href="/contact/"
                    className="px-6 py-3.5 rounded-xl bg-[#6DA7BF] text-slate-950 font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all text-center shadow-lg flex items-center gap-2"
                  >
                    <span>Request Palletising Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href="tel:+447412999343"
                    className="px-6 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-bold text-xs uppercase tracking-wider hover:bg-white/10 transition-all text-center flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-[#6DA7BF]" />
                    <span>+44 7412 999343</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-[#0C121C]">
                  <Image
                    src="/images/robotic-palletising-automation.jpg"
                    alt="Industrial Robotic Palletising Cell and End of Line Control Panel System UK"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 500px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070D16]/90 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10">
                    <p className="text-xs text-slate-300 font-light flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Custom robotic palletising control panels engineered in Cullompton, Devon.</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Engineering Benchmarks Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/10 not-prose">
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/5">
                <div className="text-2xl font-bold text-[#6DA7BF]">Up to 4 Lines</div>
                <div className="text-xs text-slate-400 mt-1">Multi-Infeed Robotic Cells</div>
              </div>
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/5">
                <div className="text-2xl font-bold text-emerald-400">100% Zero Manual</div>
                <div className="text-xs text-slate-400 mt-1">Lifting &amp; Heavy Bag Handling</div>
              </div>
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/5">
                <div className="text-2xl font-bold text-amber-400">Cat 4 / PLe</div>
                <div className="text-xs text-slate-400 mt-1">EN ISO 13849 Cell Safeguarding</div>
              </div>
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/5">
                <div className="text-2xl font-bold text-white">GS1-128</div>
                <div className="text-xs text-slate-400 mt-1">Automated SSCC Pallet Label Handshake</div>
              </div>
            </div>

          </div>
        </section>

        {/* Executive Engineering Overview */}
        <section className="py-14 border-b border-white/10 bg-[#070D16]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#0C121C] to-[#0A1628] border border-[#6DA7BF]/30 shadow-xl relative overflow-hidden">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#6DA7BF]/10 text-[#6DA7BF] border border-[#6DA7BF]/20 shrink-0">
                  <Factory className="w-6 h-6" />
                </div>
                <div className="space-y-3">
                  <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    Transforming End-of-Line Bottlenecks into Autonomous Pallet Operations
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                    Manual palletising is among the most frequent causes of repetitive strain injuries, absenteeism, and production bottlenecks across UK factories. Relying on operators to manually stack 25kg bags, cases of canned goods, or delicate beverage packs at high line rates inevitably leads to fatigue, dropped cartons, and unstable pallet stacks that collapse during road transport.
                  </p>
                  <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                    Headquartered in Cullompton, Devon, MASK Control Systems Ltd engineers turnkey robotic palletising automation that operates continuously 24/7. We integrate multi-vendor articulated robots (ABB, KUKA, Fanuc, Yaskawa), design bespoke vacuum and mechanical End-of-Arm Tooling (EOAT), automate pallet magazines and stretch wrappers, and program safety-rated PLC architectures that protect plant personnel while maintaining peak OEE.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Robotic Palletising Capabilities */}
        <section className="py-16 border-b border-white/10 bg-[#0C121C]/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6DA7BF]">Robotics Capabilities</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-2">
                Turnkey End-of-Line Automation Disciplines
              </h2>
              <p className="text-sm sm:text-base text-slate-400 font-light mt-3 leading-relaxed">
                From case infeed collation to stretch-wrapped pallet dispatch, our control engineers build deterministic, low-maintenance robotic automation:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Feature 1 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#6DA7BF]/10 border border-[#6DA7BF]/20 flex items-center justify-center text-[#6DA7BF]">
                  <Bot className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">6-Axis &amp; Gantry Robot Kinematics</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Articulated arm and high-payload linear gantry palletisers. Features multi-infeed case collation, high-speed case turning orientors, and deterministic trajectory pathing handling up to 1,200kg full layer pallet loads with smooth acceleration curves.
                </p>
                <div className="pt-2 text-xs text-[#6DA7BF] font-semibold flex items-center gap-1">
                  <span>High-Payload 6-Axis Motion &amp; Gantry Sizing</span>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
                  <Box className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Bespoke Vacuum &amp; Mechanical EOAT</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Custom End-of-Arm Tooling designed in CAD. Integrates multi-chamber vacuum foam pads (Piab/Schmalz) for corrugated boxes, servo-driven bottom-support forks for 25kg flour sacks, and secondary suction cups for automatic slip-sheet placement.
                </p>
                <div className="pt-2 text-xs text-teal-400 font-semibold flex items-center gap-1">
                  <span>Multi-Chamber Vacuum &amp; Servo Fork Grippers</span>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  <Layers className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Pallet Magazines &amp; Auto Dispensers</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Hydraulic and pneumatic empty pallet de-stackers holding 15 to 20 wooden or plastic pallets. Integrates optical pallet damage inspection sensors, automated pallet centering stops, and heavy-duty triple-strand chain conveyor transfers.
                </p>
                <div className="pt-2 text-xs text-blue-400 font-semibold flex items-center gap-1">
                  <span>Automated Pallet Inspection &amp; Chain Transfers</span>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                  <RotateCcw className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Rotary Arm &amp; Turntable Stretch Wrappers</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Direct digital integration with automatic stretch wrappers. Features power pre-stretch film tensioning (up to 300%), automated film clamps, hot-wire film cut-and-seal assemblies, top sheet cover dispensers, and recipe-based wrap cycle profiles.
                </p>
                <div className="pt-2 text-xs text-purple-400 font-semibold flex items-center gap-1">
                  <span>300% Pre-Stretch Film Savings &amp; Auto Cut/Seal</span>
                </div>
              </div>

              {/* Feature 5 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                  <Truck className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">GS1 Pallet Labelling &amp; AGV Dispatch</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Corner-wrap and two-side automated print-and-apply labelling machines applying GS1-128 Serial Shipping Container Code (SSCC) labels. Communicates with plant AGV / AMR vehicle fleets over industrial wireless for autonomous pallet dispatch to dispatch docks.
                </p>
                <div className="pt-2 text-xs text-amber-400 font-semibold flex items-center gap-1">
                  <span>SSCC Barcode Verification &amp; AGV Handshakes</span>
                </div>
              </div>

              {/* Feature 6 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <SlidersHorizontal className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Touchscreen 3D Pallet Pattern Builder</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Eliminate reliance on robot programmers for new product introductions. Our HMI software features an intuitive drag-and-drop 3D pallet layer builder where operators set box dimensions, interlock styles, slip-sheet intervals, and tie-sheet placement in seconds.
                </p>
                <div className="pt-2 text-xs text-emerald-400 font-semibold flex items-center gap-1">
                  <span>Touchscreen Graphical Layer Pattern Generation</span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Safety & Standards Engineering */}
        <section className="py-16 border-b border-white/10 bg-[#070D16]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              <div className="lg:col-span-6 space-y-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#6DA7BF]">Functional Safety</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  EN ISO 10218-1/2 &amp; Category 4 / PLe Safety Architectures
                </h2>
                <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  Industrial palletising robots move heavy payloads at velocities exceeding 2 metres per second. Inadequate perimeter safeguarding, faulty muting logic, or unmonitored safety doors present extreme hazards to plant personnel.
                </p>
                <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  MASK Control Systems designs safety systems compliant with the latest UK and European machinery safety mandates:
                </p>

                <ul className="space-y-3 text-sm text-slate-300 font-light">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Optical Safety Light Curtains with Muting:</strong> Entry and exit conveyor tunnels feature cross-beam sequential muting sensors, allowing full pallets to pass while maintaining an immediate emergency stop if personnel cross the beam.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Trapped-Key Interlocks &amp; Safe Access:</strong> Fortress / Castell interlock key exchanges ensure that robot power is fully isolated and mechanical axis brakes are locked before operators can enter cell gates for cleaning.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Safe Robot Zone Monitoring:</strong> Integrated software safety zones (KUKA SafeOperation, ABB SafeMove, Fanuc DCS) that electronically enforce geometric keep-out envelopes, preventing the arm from exceeding safe boundaries.</span>
                  </li>
                </ul>

                <div className="pt-2">
                  <Link 
                    href="/safety-plc-vs-safety-relay-iso-13849-guide/"
                    className="text-xs font-semibold text-[#6DA7BF] hover:underline flex items-center gap-1"
                  >
                    Read our technical guide on Safety PLC vs Safety Relay architectures <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="p-6 sm:p-8 rounded-2xl bg-[#0C121C] border border-white/10 space-y-6">
                  <h3 className="text-lg font-bold text-white border-b border-white/10 pb-4 flex items-center justify-between">
                    <span>Robotic Compliance &amp; Standards Matrix</span>
                    <Shield className="w-5 h-5 text-[#6DA7BF]" />
                  </h3>

                  <div className="space-y-4 text-xs sm:text-sm">
                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-semibold text-white flex items-center justify-between">
                        <span>BS EN ISO 10218-1/2 Robotics Safety</span>
                        <span className="text-emerald-400 font-mono text-xs">Standard Aligned</span>
                      </div>
                      <p className="text-slate-400 font-light">Mandatory design rules for industrial robot integration, perimeter guarding, and speed monitoring.</p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-semibold text-white flex items-center justify-between">
                        <span>BS EN ISO 13849-1 (Cat 4 / PLe)</span>
                        <span className="text-teal-400 font-mono text-xs">Fail-Safe Circuits</span>
                      </div>
                      <p className="text-slate-400 font-light">Dual-channel safety PLC hardware managing light curtains, E-stops, and safe torque off (STO).</p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-semibold text-white flex items-center justify-between">
                        <span>BS EN 619 Continuous Handling Safety</span>
                        <span className="text-blue-400 font-mono text-xs">Conveyor Systems</span>
                      </div>
                      <p className="text-slate-400 font-light">Safeguards against nip and pinch points on heavy roller, belt, and chain pallet transfer conveyors.</p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-semibold text-white flex items-center justify-between">
                        <span>PUWER 1998 Provision &amp; Use Regulations</span>
                        <span className="text-purple-400 font-mono text-xs">UK Workplace Law</span>
                      </div>
                      <p className="text-slate-400 font-light">Ensures all automated machinery provided to UK factory workers meets statutory safety regulations.</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Multi-Vendor Robot & PLC Integration */}
        <section className="py-16 border-b border-white/10 bg-[#0C121C]/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6DA7BF]">Control Architecture</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-2">
                Multi-Vendor Robot, Safety PLC &amp; ERP Integration
              </h2>
              <p className="text-sm sm:text-base text-slate-400 font-light mt-3 leading-relaxed">
                We engineer vendor-independent control panels communicating seamlessly with any major industrial robot brand:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 not-prose">
              
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-teal-500/20 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-base">Siemens SIMATIC S7-1500F</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-teal-500/20 text-teal-300">Fail-Safe PLC</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Controls pallet infeed lines, dispenser motors, and communicates safety logic over PROFIsafe to KUKA or ABB robot controllers, eliminating redundant hardwired safety relays.
                </p>
                <div className="pt-2">
                  <Link href="/siemens-plc/" className="text-xs font-semibold text-[#6DA7BF] hover:underline flex items-center gap-1">
                    Explore Siemens capabilities <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-blue-500/20 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-base">Rockwell GuardLogix 5580</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-500/20 text-blue-300">CIP Safety</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Dual-core safety processor managing high-density POINT Guard I/O and CIP Safety over EtherNet/IP directly to Fanuc or Yaskawa robots, Kinetix servo drives, and stretch wrappers.
                </p>
                <div className="pt-2">
                  <Link href="/allen-bradley-plc/" className="text-xs font-semibold text-[#6DA7BF] hover:underline flex items-center gap-1">
                    Explore Rockwell capabilities <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-purple-500/20 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-base">WMS &amp; ERP Integration</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-purple-500/20 text-purple-300">OPC UA / MQTT</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Automated bidirectional data exchange with SAP, Microsoft Dynamics, or warehouse management systems. Automatically logs completed pallet serials, confirms SKU destination, and commands AGVs.
                </p>
                <div className="pt-2">
                  <Link href="/systems-integration/" className="text-xs font-semibold text-[#6DA7BF] hover:underline flex items-center gap-1">
                    Explore SCADA integration <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section className="py-16 border-b border-white/10 bg-[#070D16]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6DA7BF]">Technical Guidance</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-2">
                Frequently Asked Questions: Palletising Automation
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 font-light mt-2">
                Key questions asked by UK logistics managers, operations directors, and plant engineers:
              </p>
            </div>

            <div className="space-y-4 not-prose">
              
              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    How do optical safety light curtains distinguish between a loaded pallet and a human worker?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  We engineer sequential optical muting using cross-beam photoelectric sensors or time-difference evaluation algorithms connected to our safety PLC. When a loaded pallet exits on the roller conveyor, it interrupts the muting sensors in a deterministic sequence and speed window, temporarily suspending light curtain tripping for that pallet. If an operator walks through or interrupts the beams out of sequence, the safety controller instantly initiates an emergency Category 0 stop to robot kinematics.
                </div>
              </details>

              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    Can a single robotic palletising cell handle multiple production lines simultaneously?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  Yes. Our multi-infeed robotic palletising cells can service 2 to 4 separate production lines concurrently. The 6-axis robot utilizes a custom multi-zone vacuum or servo-clamp End-of-Arm Tool (EOAT) to pick products from distinct infeed accumulation lanes and deposit them onto corresponding pallet build stations, each executing independent layer pattern recipes, slip-sheet placement, and stretch wrapper dispatching.
                </div>
              </details>

              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    What safety standards govern robotic palletising workcells in the UK?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  UK robotic cells are governed by BS EN ISO 10218-1 (robot safety requirements), BS EN ISO 10218-2 (robot systems and integration), and BS EN ISO 13849-1 (functional safety). All perimeter guarding, interlocked safety gates, emergency stops, and light curtains are engineered to Category 4 / PLe, incorporating trapped-key access locks and safe robot software zone monitoring (such as ABB SafeMove, KUKA SafeOperation, or FANUC DCS).
                </div>
              </details>

              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    How are new pallet layer patterns created and loaded into the robot?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  Rather than requiring a robotics engineer to reprogram coordinate waypoints manually, our control systems feature a graphical 3D Pallet Pattern Builder on the touchscreen HMI. Operators simply enter carton dimensions, select pallet type (UK standard 1200x1000mm or Euro 1200x800mm), and drag-and-drop layer patterns visually. The PLC automatically calculates robot pick coordinates, slip-sheet intervals, and tie-sheet placement.
                </div>
              </details>

              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    Can the palletising system interface directly with automated guided vehicles (AGVs) or AMRs?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  Yes. We program deterministic digital handshakes over industrial Wi-Fi or Industrial Ethernet (PROFINET / EtherNet/IP) between the pallet discharge outfeed conveyor and your plant AGV or autonomous mobile robot (AMR) fleet manager. The PLC communicates pallet readiness, verifies vehicle positioning, confirms optical safety interlocks, and signals safe departure with automated SSCC barcode transfer.
                </div>
              </details>

            </div>
          </div>
        </section>

        {/* High-Converting CTA Box */}
        <section className="py-16 bg-[#070D16]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0C121C] via-[#0A1628] to-[#070D16] border border-[#6DA7BF]/40 shadow-2xl relative overflow-hidden not-prose">
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#6DA7BF]/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="space-y-4 max-w-3xl">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#6DA7BF]/10 text-[#6DA7BF] border border-[#6DA7BF]/30">
                    End-of-Line Robotics Engineering
                  </span>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                    Eliminate Manual Palletising &amp; Boost End-of-Line Reliability
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                    Discuss your robotic palletising workcell, multi-line collation, stretch wrapper upgrade, or Category 4 safety requirements with our senior automation engineers. We deliver bespoke electrical designs, proven robot software, and seamless on-site commissioning across the UK.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 shrink-0">
                  <Link
                    href="/contact/"
                    className="px-8 py-4 rounded-xl bg-[#6DA7BF] text-slate-950 font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all text-center shadow-lg flex items-center justify-center gap-2"
                  >
                    <span>Request Palletising Proposal</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href="tel:+447412999343"
                    className="px-8 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-bold text-xs uppercase tracking-wider hover:bg-white/10 transition-all text-center flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-[#6DA7BF]" />
                    <span>+44 7412 999343</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}
