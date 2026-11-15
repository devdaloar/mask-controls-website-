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
  Eye,
  Bot
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Packaging & Cartoning Automation: UK Controls',
  description: 'Bespoke UK packaging automation, delta robot pick-and-place control panels, automated case erectors, vision inspection, and PackML line synchronization.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/commercial-packaging-cartoning/',
  },
  openGraph: {
    title: 'Packaging & Cartoning Automation: UK Controls',
    description: 'Bespoke UK packaging automation, delta robot pick-and-place control panels, automated case erectors, vision inspection, and PackML line synchronization.',
    url: 'https://maskcontrols.com/industries/commercial-packaging-cartoning/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/commercial-packaging-cartoning.jpg',
        width: 1200,
        height: 630,
        alt: 'High Speed Commercial Packaging and Cartoning Automation Control Systems UK',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Packaging & Cartoning Automation: UK Controls',
    description: 'Bespoke UK packaging automation, delta robot pick-and-place control panels, automated case erectors, vision inspection, and PackML line synchronization.',
    images: ['https://maskcontrols.com/images/commercial-packaging-cartoning.jpg'],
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
          name: 'Commercial Packaging & Cartoning Automation',
          item: 'https://maskcontrols.com/industries/commercial-packaging-cartoning/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/commercial-packaging-cartoning/#service',
      name: 'Commercial Packaging & Cartoning Automation Systems',
      serviceType: 'Industrial Automation & Control Systems Engineering',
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
        { '@type': 'AdministrativeArea', name: 'West Midlands' },
        { '@type': 'AdministrativeArea', name: 'Yorkshire' },
        { '@type': 'AdministrativeArea', name: 'Manchester' },
      ],
      description: 'Turnkey control panels, high-speed delta robot pick-and-place synchronization, automated case erectors, machine vision inspection, and PackML line integration for UK packaging lines.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How does conveyor belt tracking work with delta robot pick-and-place cells?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Conveyor tracking utilizes high-resolution quadrature optical encoders mounted on the infeed and outfeed belts coupled directly to motion controller hardware interrupts. Upstream industrial 2D/3D vision cameras capture product coordinates and orientation at a known belt trigger position. The PLC calculates continuous position vectors for each moving item, allowing the delta robot to synchronize its tool center point (TCP) with moving targets at speeds up to 180 picks per minute without requiring the belt to stop.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is PackML and how does it prevent line blockages across packaging machinery?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'PackML (Packaging Machine Language, defined by OMAC and ISA-TR88.00.02) provides a standardized state model (Clearing, Stopped, Starting, Execute, Holding, Suspended, Aborting) and common tag naming structure across machines from different manufacturers. By implementing standard upstream starvation and downstream blockage handshakes, our control system balances line speeds dynamically, preventing conveyor jams and eliminating machine buffer overflows.',
          },
        },
        {
          '@type': 'Question',
          name: 'What safety level is required for robotic cartoning and automated case erecting cells?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Robotic packaging cells with open infeed/discharge tunnels require functional safety engineered to ISO 13849-1 Category 4 / PLe or IEC 62061 SIL 3. We implement safety-rated PLC controllers, dual-channel monitored interlock switches on maintenance access doors, and type 4 optical safety light curtains with muting logic that allows cartons to pass while halting robot kinematics if human limbs enter the hazard zone.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can your vision systems perform barcode grading and optical character verification (OCV)?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. We integrate Cognex and Keyence industrial vision systems to verify 1D barcodes, 2D DataMatrix codes, and expiration/batch inkjet date codes at line speeds exceeding 600 packs per minute. The system grades print quality against ISO/IEC 15415 standards, automatically triggers high-speed pneumatic reject pushers for unreadable or incorrect packs, and logs serialization data for audit traceability.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do you handle rapid SKU recipe changeovers on automated cartoning lines?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Our cartoner automation utilizes multi-axis electronic camming and servo-driven adjustment points. Rather than requiring mechanical hand-crank adjustments, selecting a new SKU recipe on the touchscreen HMI commands servos to automatically reposition carton guide rails, adjust vacuum pick heads, set flight lug spacing, and upload matching vision inspection templates in less than two minutes.',
          },
        },
      ],
    },
  ],
};

export default function CommercialPackagingCartoningPage() {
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
            <span className="text-white font-medium truncate">Packaging &amp; Cartoning</span>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative pt-12 pb-16 md:pt-16 md:pb-20 border-b border-white/10 bg-gradient-to-b from-[#0C121C] via-[#070D16] to-[#070D16] overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#6DA7BF]/5 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#6DA7BF]/15 text-[#6DA7BF] border border-[#6DA7BF]/30 flex items-center gap-1.5">
                <Box className="w-3.5 h-3.5 text-[#6DA7BF]" />
                Primary &amp; Secondary Packaging
              </span>
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                ISO 13849-1 PLe &amp; PackML Aligned
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.15]">
                  Commercial Packaging &amp; Cartoning Automation: Delta Robot Pick-and-Place, Case Erectors &amp; PackML Line Synchronisation
                </h1>

                <p className="text-lg sm:text-xl text-slate-300 font-light leading-relaxed">
                  Engineered for UK food processors, pharmaceutical contract packers, and FMCG manufacturers. MASK Control Systems Ltd delivers bespoke packaging control panels, high-speed multi-axis delta robot cells, automated case erectors, machine vision inspection, and deterministic PackML line balancing that eliminate end-of-line bottlenecks.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href="/contact/"
                    className="px-6 py-3.5 rounded-xl bg-[#6DA7BF] text-slate-950 font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all text-center shadow-lg flex items-center gap-2"
                  >
                    <span>Request Packaging Engineering Consultation</span>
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
                    src="/images/commercial-packaging-cartoning.jpg"
                    alt="High Speed Commercial Packaging and Cartoning Automation Control Systems UK"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 500px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070D16]/90 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10">
                    <p className="text-xs text-slate-300 font-light flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Turnkey packaging control panels engineered in Cullompton, Devon.</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Engineering Benchmarks Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/10 not-prose">
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/5">
                <div className="text-2xl font-bold text-[#6DA7BF]">180 picks/min</div>
                <div className="text-xs text-slate-400 mt-1">Conveyor Tracking Delta Kinematics</div>
              </div>
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/5">
                <div className="text-2xl font-bold text-emerald-400">&lt; 2 min</div>
                <div className="text-xs text-slate-400 mt-1">Automated Servo SKU Changeovers</div>
              </div>
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/5">
                <div className="text-2xl font-bold text-amber-400">PackML</div>
                <div className="text-xs text-slate-400 mt-1">ISA-TR88 Multi-Machine Handshake</div>
              </div>
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/5">
                <div className="text-2xl font-bold text-white">Cat 4 / PLe</div>
                <div className="text-xs text-slate-400 mt-1">ISO 13849 Light Curtain Safeguarding</div>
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
                    Eliminating Packaging Bottlenecks and Accelerating Line Throughput
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                    In modern FMCG and manufacturing facilities, the packaging hall represents the most vulnerable link in the production chain. Even if upstream cooking, baking, or assembly runs at 100% capacity, an uncoordinated cartoner, an uncalibrated optical vision sensor, or manual case packing creates severe backpressure that halts the entire plant.
                  </p>
                  <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                    Headquartered in Cullompton, Devon, MASK Control Systems Ltd bridges the gap between mechanical packaging machines and high-speed multi-axis digital control. We design, program, and commission bespoke electrical control panels for delta robot pick-and-place skids, continuous cartoning machines, automated case erectors, vision inspection tunnels, and downstream checkweighing stations across the UK.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Packaging Automation Capabilities */}
        <section className="py-16 border-b border-white/10 bg-[#0C121C]/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6DA7BF]">Packaging Capabilities</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-2">
                Turnkey Engineering for Primary, Secondary &amp; End-of-Line Packaging
              </h2>
              <p className="text-sm sm:text-base text-slate-400 font-light mt-3 leading-relaxed">
                From high-speed robotic sorting to corrugated case packing and validation, our engineering team deploys deterministic, low-maintenance automation:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Feature 1 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#6DA7BF]/10 border border-[#6DA7BF]/20 flex items-center justify-center text-[#6DA7BF]">
                  <Bot className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Delta Robot High-Speed Pick-and-Place</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Kinematic delta robot motion control with real-time conveyor tracking. Interfaces with upstream optical 2D vision cameras to pick randomly positioned pouches, bottles, or snacks from continuously moving belts at up to 180 cycles per minute into carton pockets.
                </p>
                <div className="pt-2 text-xs text-[#6DA7BF] font-semibold flex items-center gap-1">
                  <span>Moving Belt Conveyor Tracking &amp; EOAT Vacuum</span>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
                  <Box className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Continuous &amp; Intermittent Cartoning</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Electronic camming replacing complex mechanical linkages. Controls rotary carton blank extraction, barrel loader pusher synchronization, leaflet inserter interlocks, and Nordson hot-melt adhesive glue pattern verification with zero carton loss.
                </p>
                <div className="pt-2 text-xs text-teal-400 font-semibold flex items-center gap-1">
                  <span>Electronic Camming &amp; Hot-Melt Glue Verification</span>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  <Eye className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Machine Vision Inspection &amp; Reject Gates</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Cognex and Keyence high-speed line scan and area cameras. Inspects 1D/2D barcodes, expiry date OCR/OCV verification, label presence and skew, and seal integrity, triggering pneumatic reject cylinders with millisecond timing accuracy.
                </p>
                <div className="pt-2 text-xs text-blue-400 font-semibold flex items-center gap-1">
                  <span>600+ packs/min OCR &amp; Barcode Quality Grading</span>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                  <Boxes className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Automated Case Erectors &amp; Tray Formers</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Pneumatic vacuum arm blank pull-down, positive case squaring mechanisms, and bottom flap tucking. Features magazine low-blank sensors, automated tape break detectors, and high-speed servo pushers feeding case packing stations.
                </p>
                <div className="pt-2 text-xs text-purple-400 font-semibold flex items-center gap-1">
                  <span>Positive Box Squaring &amp; Tape Break Sensors</span>
                </div>
              </div>

              {/* Feature 5 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                  <Workflow className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">PackML Multi-Machine Line Balancing</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Standardized OMAC Packaging Machine Language state models across upstream flow-wrappers, cartoners, and case packers. Dynamically throttles conveyor speeds based on buffer accumulation, eliminating sudden stops and line surges.
                </p>
                <div className="pt-2 text-xs text-amber-400 font-semibold flex items-center gap-1">
                  <span>ISA-TR88 Inter-Machine State Synchronization</span>
                </div>
              </div>

              {/* Feature 6 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Scale className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Checkweighing &amp; Metal Detection Feedback</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  In-line dynamic load cell checkweighing compliant with UK Weights and Measures average weight system. Features automatic feedback loops that adjust upstream filling pistons, plus fail-safe locked reject bins for contaminated packs.
                </p>
                <div className="pt-2 text-xs text-emerald-400 font-semibold flex items-center gap-1">
                  <span>BRCGS Bin Confirmation &amp; Filler Auto-Trim</span>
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
                <span className="text-xs font-semibold uppercase tracking-wider text-[#6DA7BF]">Safety &amp; Compliance</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  ISO 13849-1 PLe Functional Safety &amp; Machine Safeguarding
                </h2>
                <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  High-speed packaging machinery combines powerful servo actuators, rapid pneumatic cylinders, and rotating carton chains. Maintaining high operational throughput requires safeguarding that protects operators without causing unnecessary line nuisance trips.
                </p>
                <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  MASK Control Systems designs safety systems conforming to the highest international machinery directives:
                </p>

                <ul className="space-y-3 text-sm text-slate-300 font-light">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Optical Safety Light Curtains with Muting:</strong> Type 4 light curtains placed at carton infeed and outfeed openings with timed sequential sensor muting, allowing boxes to pass while stopping robot kinematics if operators reach in.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Integrated Safety PLCs:</strong> GuardLogix and Siemens F-CPUs managing safety zones independently, allowing safe jam clearing on one section while adjacent machines remain in standby.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Safe Torque Off (STO) &amp; Safe Stop 1 (SS1):</strong> Direct digital safety integration to servo drives, guaranteeing torque removal in milliseconds without mechanically wear-inducing emergency brakes.</span>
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
                    <span>Packaging Compliance &amp; Standards Matrix</span>
                    <Shield className="w-5 h-5 text-[#6DA7BF]" />
                  </h3>

                  <div className="space-y-4 text-xs sm:text-sm">
                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-semibold text-white flex items-center justify-between">
                        <span>ISO 13849-1 (Cat 4 / PLe)</span>
                        <span className="text-emerald-400 font-mono text-xs">Certified Safety</span>
                      </div>
                      <p className="text-slate-400 font-light">Highest level functional safety architectures for high-speed delta robots and continuous cartoning lines.</p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-semibold text-white flex items-center justify-between">
                        <span>PackML (OMAC Guidelines)</span>
                        <span className="text-teal-400 font-mono text-xs">Line Sync</span>
                      </div>
                      <p className="text-slate-400 font-light">Uniform state models that eliminate control incompatibility across multi-vendor packaging machines.</p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-semibold text-white flex items-center justify-between">
                        <span>BS EN 60204-1 Electrical Safety</span>
                        <span className="text-blue-400 font-mono text-xs">Control Panels</span>
                      </div>
                      <p className="text-slate-400 font-light">EMC shielded servo cables, low-voltage control circuits, and vibration-resistant spring-clamp terminals.</p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-semibold text-white flex items-center justify-between">
                        <span>BRCGS Packaging &amp; Packaging Materials</span>
                        <span className="text-purple-400 font-mono text-xs">Quality Records</span>
                      </div>
                      <p className="text-slate-400 font-light">Digital audit logs, fail-safe bin status confirmation, and automated rejection records.</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Software & Motion Control Architecture */}
        <section className="py-16 border-b border-white/10 bg-[#0C121C]/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6DA7BF]">Control Architecture</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-2">
                Motion Controllers, Servo Drives &amp; OEE Dashboards
              </h2>
              <p className="text-sm sm:text-base text-slate-400 font-light mt-3 leading-relaxed">
                We engineer scalable automation platforms tailored to UK packaging lines, choosing the optimal silicon architecture for high-speed multi-axis motion:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 not-prose">
              
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-teal-500/20 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-base">Siemens SIMATIC S7-1500T</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-teal-500/20 text-teal-300">Technology CPU</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Advanced multi-axis kinematics and electronic gearing. Directly coordinates delta robot axes, rotating carton knife blades, and continuous infeed flight lugs over PROFINET IRT with sub-microsecond jitter.
                </p>
                <div className="pt-2">
                  <Link href="/siemens-plc/" className="text-xs font-semibold text-[#6DA7BF] hover:underline flex items-center gap-1">
                    Explore Siemens capabilities <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-blue-500/20 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-base">Rockwell Kinetix 5700</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-500/20 text-blue-300">CIP Motion</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  GuardLogix 5580 paired with dual-axis Kinetix servo drives. High-density shared DC bus architecture reduces cabinet heat dissipation and simplifies multi-axis carton pusher synchronization.
                </p>
                <div className="pt-2">
                  <Link href="/allen-bradley-plc/" className="text-xs font-semibold text-[#6DA7BF] hover:underline flex items-center gap-1">
                    Explore Rockwell capabilities <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-purple-500/20 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-base">Real-Time Line OEE</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-purple-500/20 text-purple-300">Ignition &amp; FT View</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Real-time touchscreen dashboards tracking cartons per minute, rejection breakdown categories (barcode failure, low weight, flap open), and automated micro-stop loss analysis.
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
                Frequently Asked Questions: Packaging Automation
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 font-light mt-2">
                Key questions asked by UK packaging operations directors, project engineers, and co-packers:
              </p>
            </div>

            <div className="space-y-4 not-prose">
              
              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    How does conveyor belt tracking work with delta robot pick-and-place cells?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  Conveyor tracking utilizes high-resolution quadrature optical encoders mounted on the infeed and outfeed belts coupled directly to motion controller hardware interrupts. Upstream industrial 2D/3D vision cameras capture product coordinates and orientation at a known belt trigger position. The PLC calculates continuous position vectors for each moving item, allowing the delta robot to synchronize its tool center point (TCP) with moving targets at speeds up to 180 picks per minute without requiring the belt to stop.
                </div>
              </details>

              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    What is PackML and how does it prevent line blockages across packaging machinery?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  PackML (Packaging Machine Language, defined by OMAC and ISA-TR88.00.02) provides a standardized state model (Clearing, Stopped, Starting, Execute, Holding, Suspended, Aborting) and common tag naming structure across machines from different manufacturers. By implementing standard upstream starvation and downstream blockage handshakes, our control system balances line speeds dynamically, preventing conveyor jams and eliminating machine buffer overflows.
                </div>
              </details>

              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    What safety level is required for robotic cartoning and automated case erecting cells?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  Robotic packaging cells with open infeed/discharge tunnels require functional safety engineered to ISO 13849-1 Category 4 / PLe or IEC 62061 SIL 3. We implement safety-rated PLC controllers, dual-channel monitored interlock switches on maintenance access doors, and type 4 optical safety light curtains with muting logic that allows cartons to pass while halting robot kinematics if human limbs enter the hazard zone.
                </div>
              </details>

              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    Can your vision systems perform barcode grading and optical character verification (OCV)?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  Yes. We integrate Cognex and Keyence industrial vision systems to verify 1D barcodes, 2D DataMatrix codes, and expiration/batch inkjet date codes at line speeds exceeding 600 packs per minute. The system grades print quality against ISO/IEC 15415 standards, automatically triggers high-speed pneumatic reject pushers for unreadable or incorrect packs, and logs serialization data for audit traceability.
                </div>
              </details>

              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    How do you handle rapid SKU recipe changeovers on automated cartoning lines?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  Our cartoner automation utilizes multi-axis electronic camming and servo-driven adjustment points. Rather than requiring mechanical hand-crank adjustments, selecting a new SKU recipe on the touchscreen HMI commands servos to automatically reposition carton guide rails, adjust vacuum pick heads, set flight lug spacing, and upload matching vision inspection templates in less than two minutes.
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
                    High-Speed Packaging Engineering
                  </span>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                    Upgrade Your Packaging Line Speed, Accuracy &amp; PackML Synchronisation
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                    Discuss your robotic pick-and-place cell, cartoning retrofit, automated case erector, or vision inspection upgrade with our senior automation engineers. We deliver bespoke electrical designs, proven PLC/motion software, and seamless on-site commissioning across the UK.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 shrink-0">
                  <Link
                    href="/contact/"
                    className="px-8 py-4 rounded-xl bg-[#6DA7BF] text-slate-950 font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all text-center shadow-lg flex items-center justify-center gap-2"
                  >
                    <span>Request Packaging Proposal</span>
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
