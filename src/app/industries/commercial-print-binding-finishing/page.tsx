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
  Printer,
  BookOpen,
  Scissors,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'Commercial Print & Binding Automation | MASK Controls',
  description: 'High-speed print finishing automation, electronic servo camming, PUR perfect binding, and BS EN 1010 safety systems for UK commercial printing presses.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/commercial-print-binding-finishing/',
  },
  openGraph: {
    title: 'Commercial Print & Binding Automation | MASK Controls',
    description: 'High-speed print finishing automation, electronic servo camming, PUR perfect binding, and BS EN 1010 safety systems for UK commercial printing presses.',
    url: 'https://maskcontrols.com/industries/commercial-print-binding-finishing/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/commercial-print-binding-finishing.jpg',
        width: 1200,
        height: 675,
        alt: 'High-speed commercial printing press, automated bookbinding line, and digital finishing system',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Commercial Print & Binding Automation | MASK Controls',
    description: 'High-speed print finishing automation, electronic servo camming, PUR perfect binding, and BS EN 1010 safety systems for UK commercial printing presses.',
    images: ['https://maskcontrols.com/images/commercial-print-binding-finishing.jpg'],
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
          name: 'Commercial Print, Binding & Finishing Lines',
          item: 'https://maskcontrols.com/industries/commercial-print-binding-finishing/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/commercial-print-binding-finishing/#service',
      name: 'Commercial Print, Binding & Finishing Lines Automation',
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
      serviceType: 'Printing Press Controls, Electronic Servo Camming & Bookbinding SCADA',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Commercial Print & Finishing Engineering Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Virtual Master Electronic Camming and Multi-Axis Servo Motion Synchronization',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'High-Speed Saddle Stitching, Gathering Pockets, and Feeder Timing Automation',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'PUR and Hot-Melt Adhesive Metering with Precise Closed-Loop Spine Heating',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'BS EN 1010 Compliant Printing Machinery Safety and Safe Torque Off Interlocking',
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
          name: 'How does electronic camming eliminate mechanical line shafts on modern printing and binding equipment?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Legacy presses and binders rely on continuous mechanical line shafts, bevel gearboxes, and physical cam discs that wear out, introduce backlash, and take hours of manual repositioning during format changeovers. Our automation systems deploy independent servo drives on each feeder pocket, folding roller, stitcher head, and trimmer knife, synchronized to a high-speed software "virtual master" via isochronous real-time Ethernet (PROFINET IRT / EtherCAT). Electronic camming allows on-the-fly phasing, motorized job recipe changeovers in seconds, and vibration-free operation up to 18,000 cycles per hour.',
          },
        },
        {
          '@type': 'Question',
          name: 'What safety requirements are mandated under BS EN 1010 for commercial printing and finishing machinery?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'BS EN 1010 (Parts 1 to 5) specifies rigorous safety requirements for printing and paper converting machines. Mandated safety features include perimeter interlocking guards with solenoid-guard locking, two-hand inching controls with limited movement distance (max 25 mm per pulse), audible pre-start warning horns (minimum 3 seconds), emergency trip bars along all infeed nips, and integrated Cat 4 / PLe safety PLCs that isolate high-inertia cylinder motor drives via Safe Torque Off (STO) and Safe Stop 1 (SS1).',
          },
        },
        {
          '@type': 'Question',
          name: 'How does closed-loop PUR and hot-melt adhesive control ensure perfect book spine binding?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Polyurethane (PUR) and EVA hot-melt glues require strict temperature and volumetric deposition control to prevent brittle spines, page pull-out failures, or nozzle clogging. MASK Controls integrates multi-zone PID temperature monitoring on pre-melters, heated delivery hoses, and applicator slot nozzles within ±1°C. An encoder-synchronized positive-displacement gear pump modulates glue volume in direct proportion to line speed, ensuring a uniform 0.35 mm to 0.40 mm glue film thickness regardless of production acceleration or deceleration.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do automated three-knife trimmers synchronize knife kinematics while preventing book marking?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Precision three-knife trimmers operate by clamping book piles before simultaneously engaging the front knife and side knives. We deploy high-torque servo drives with dynamic electronic s-curve motion profiles that accelerate knives through the paper stack cleanly, eliminating ragged edges, paper tear-out, and spine crushing. Infeed servo pusher belts and optical stack sensors automatically adjust book pile positioning to within ±0.05 mm of target trim dimensions based on saved digital job parameters.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do high-speed vision inspection systems detect and reject defective signatures on saddle stitchers?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'On multi-pocket gathering lines and saddle stitchers, feeding errors (misses, double sheets, or incorrect language signatures) can spoil entire print runs. We integrate ultrasonic double-sheet detectors and high-speed line-scan barcode/image recognition cameras at each feeder pocket. If an incorrect or miscollated signature is detected at 15,000 copies per hour, the system tracks the defective copy down the gathering chain and actuates a pneumatic reject gate to divert the faulty copy without stopping production flow.',
          },
        },
      ],
    },
  ],
};

export default function CommercialPrintBindingFinishingPage() {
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
            src="/images/commercial-print-binding-finishing.jpg"
            alt="High-speed commercial printing press, automated bookbinding line, and digital finishing system"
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
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-semibold uppercase tracking-wider">
                <Printer className="w-3.5 h-3.5 text-violet-400" />
                <span>PRINTING &amp; POST-PRESS AUTOMATION</span>
              </div>

              {/* Bold H1 */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                Commercial Print, Binding &amp; Finishing Lines
              </h1>

              {/* Technical Metadata Line */}
              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Cog className="w-4 h-4 text-[#6DA7BF]" />
                  Virtual Master Electronic Camming
                </span>
                <span className="text-slate-500">•</span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#6DA7BF]" />
                  BS EN 1010 Cat 4 / PLe Safety
                </span>
                <span className="text-slate-500">•</span>
                <span className="flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-[#6DA7BF]" />
                  PUR &amp; Hot-Melt Adhesive Control
                </span>
              </div>

              {/* Rich Introductory Paragraph */}
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                MASK Controls delivers precision multi-axis motion control, electronic camming retrofits, and supervisory SCADA for commercial web offset presses, digital continuous web finishing, multi-station saddle stitchers, and PUR perfect binding lines. Replacing high-wear mechanical line shafts with deterministic servo synchronization, our systems deliver rapid job changeovers, closed-loop color register, ultrasonic double-sheet rejection, and rigorous BS EN 1010 machinery safety compliance.
              </p>

              {/* 4 KPI Metric Pill Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-center">
                  <div className="text-xl sm:text-2xl font-black text-[#6DA7BF]">18,000 cph</div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">Line Speed Capacity</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-center">
                  <div className="text-xl sm:text-2xl font-black text-[#6DA7BF]">&plusmn;0.05 mm</div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">Cut &amp; Fold Accuracy</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-center">
                  <div className="text-xl sm:text-2xl font-black text-[#6DA7BF]">Cat 4 / PLe</div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">BS EN 1010 Safety</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-center">
                  <div className="text-xl sm:text-2xl font-black text-[#6DA7BF]">&lt; 1 ms</div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">Servo Sync Cycle</div>
                </div>
              </div>

              {/* 2 Action CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-[#6DA7BF] hover:bg-[#5b95ad] text-slate-900 font-bold px-6 py-3.5 rounded-lg text-sm sm:text-base transition-colors shadow-lg shadow-cyan-900/20"
                >
                  <span>Schedule Technical Print Consultation</span>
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
                    <div className="p-2 rounded-lg bg-violet-500/10 text-violet-400">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-base">Finishing Automation Matrix</h3>
                      <p className="text-xs text-slate-400">Motion Architecture &amp; Precision</p>
                    </div>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded bg-violet-500/20 text-violet-300 border border-violet-500/30">
                    PRECISION SERVO
                  </span>
                </div>

                <dl className="space-y-3.5 text-xs">
                  <div className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Machine Types:</dt>
                    <dd className="text-white font-semibold text-right">Web Offset, Digital Finishing, Binders &amp; Stitchers</dd>
                  </div>
                  <div className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Synchronized Motion:</dt>
                    <dd className="text-white font-semibold text-right">Virtual Master Electronic Camming via PROFINET IRT</dd>
                  </div>
                  <div className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Adhesive Temperature:</dt>
                    <dd className="text-white font-semibold text-right">PUR &amp; EVA Hot-Melt Multi-Zone PID (&plusmn;1&deg;C)</dd>
                  </div>
                  <div className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Trim &amp; Fold Accuracy:</dt>
                    <dd className="text-white font-semibold text-right">&plusmn;0.05 mm Precision Servo Three-Knife Trimmers</dd>
                  </div>
                  <div className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Defect Inspection:</dt>
                    <dd className="text-white font-semibold text-right">Ultrasonic Double-Sheet &amp; Barcode Line-Scan</dd>
                  </div>
                  <div className="flex justify-between items-start gap-4">
                    <dt className="text-slate-400 font-medium">Safety Standard:</dt>
                    <dd className="text-white font-semibold text-right">BS EN 1010 Parts 1-5, BS EN ISO 13849-1 (Cat 4 / PLe)</dd>
                  </div>
                </dl>

                <div className="mt-6 pt-4 border-t border-white/10">
                  <Link
                    href="/industries"
                    className="flex items-center justify-between text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors group"
                  >
                    <span>Part of our High-Speed Converting Portfolio</span>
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Printer className="w-3.5 h-3.5" />
              <span>CORE CAPABILITIES</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              High-Speed Precision Motion for Print &amp; Finishing
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              Eliminating mechanical line shafts, minimizing make-ready setup waste, and guaranteeing microscopic print register accuracy at maximum commercial line speeds.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Capability 1 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-7 hover:border-violet-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-violet-500/10 flex items-center justify-center text-violet-400 mb-5 group-hover:bg-violet-500/20 transition-colors">
                <Cog className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                Electronic Camming &amp; Multi-Axis Servo Synchronization
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Mechanical gearboxes, line shafts, and chain drives create cumulative backlash and restrict format flexibility. Our motion control architectures replace mechanical linkages with synchronized multi-axis servo drives operating on a software virtual master clock with sub-millisecond determinism.
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Real-time virtual master electronic cam profiles with on-the-fly phasing adjustments</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Sub-millimeter web tension closed-loop dancer roll and load cell feedback</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Automated motorized format changeovers reducing make-ready times from hours to minutes</span>
                </li>
              </ul>
            </div>

            {/* Capability 2 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-7 hover:border-violet-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-violet-500/10 flex items-center justify-center text-violet-400 mb-5 group-hover:bg-violet-500/20 transition-colors">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                PUR &amp; Hot-Melt Adhesive Spine Application Control
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Perfect binding quality hinges on exact glue temperature and volumetric deposition thickness. We engineer multi-zone PID heating controls for PUR pre-melters, heated hoses, and slot nozzles, synchronized with gear pump metering to maintain a consistent 0.35 mm glue layer at any machine speed.
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Multi-zone PID nozzle and hose temperature management stable within &plusmn;1&deg;C</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Line-speed proportional positive-displacement gear pump adhesive metering</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Automated nozzle purge and dry air blanket sealing preventing premature PUR curing</span>
                </li>
              </ul>
            </div>

            {/* Capability 3 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-7 hover:border-violet-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-violet-500/10 flex items-center justify-center text-violet-400 mb-5 group-hover:bg-violet-500/20 transition-colors">
                <Scissors className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                Precision Folding, Cutting &amp; Three-Knife Trimmer Automation
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Buckle plate folders, cross-fold knives, and three-knife trimmers demand dynamic acceleration control to prevent edge curling, spine cracking, and sheet marking. We automate infeed pusher belts, clamping tables, and rotary/shear knives with electronic s-curve motion profiles.
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Precision electronic knife cutting kinematics delivering &plusmn;0.05 mm trim dimensional accuracy</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Automated motor-driven buckle plate gap and fold roller pressure adjustment</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Pneumatic air-cushion table management preventing ink scuffing on delicate gloss stock</span>
                </li>
              </ul>
            </div>

            {/* Capability 4 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-7 hover:border-violet-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-violet-500/10 flex items-center justify-center text-violet-400 mb-5 group-hover:bg-violet-500/20 transition-colors">
                <FileCheck2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                Vision Inspection, Color Register &amp; Defect Ejection
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Undetected missing signatures, misfeeds, or color misregistration can ruin entire print runs. We integrate ultrasonic double-sheet detectors and high-speed line-scan cameras that verify 1D/2D barcodes, color register marks, and collation integrity up to 18,000 copies per hour.
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>High-speed optical print mark registration correcting cylinder angular phasing in real time</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Ultrasonic double-sheet sensors immune to printed color density and transparent films</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Non-stop automated defect tracking with high-speed pneumatic divert reject gates</span>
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Cpu className="w-3.5 h-3.5" />
              <span>FIELD INSTRUMENTATION</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              Print Line Instrumentation &amp; Control Architecture
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              Deterministic servo motion drives, sub-millisecond optical sensors, and centralized supervisory SCADA built for high-throughput commercial finishing plants.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-lg bg-violet-500/10 text-violet-400">
                    <Activity className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white text-base">Motion &amp; Registration Sensors</h3>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed mb-4">
                  Delivering microsecond positional feedback for web sync, print mark alignment, and sheet detection.
                </p>
                <dl className="space-y-3 text-xs">
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-violet-300 font-semibold mb-0.5">High-Speed Optical Mark Readers:</dt>
                    <dd className="text-slate-400">RGB contrast sensors detecting micro-registration cut marks at web speeds over 15 m/s.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-violet-300 font-semibold mb-0.5">Ultrasonic Double-Sheet Detectors:</dt>
                    <dd className="text-slate-400">Non-contact acoustic transceivers detecting single, double, or missing sheets from 20 to 1,000 g/m&sup2;.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-violet-300 font-semibold mb-0.5">Absolute Multi-Turn Servo Encoders:</dt>
                    <dd className="text-slate-400">Optical Hiperface DSL / EnDat 2.2 encoders providing 24-bit single-cable servo feedback.</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-lg bg-violet-500/10 text-violet-400">
                    <Zap className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white text-base">Power Drives &amp; UV Curing</h3>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed mb-4">
                  Shared DC bus servo multi-axis systems and UV/LED curing lamp telemetry maximizing electrical efficiency.
                </p>
                <dl className="space-y-3 text-xs">
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-violet-300 font-semibold mb-0.5">Regenerative Common DC Bus Inverters:</dt>
                    <dd className="text-slate-400">Decelerating axes return energy to accelerating drives, cutting print plant power consumption by 20%.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-violet-300 font-semibold mb-0.5">Modulating UV / LED Curing Systems:</dt>
                    <dd className="text-slate-400">Electronic lamp ballasts dynamically modulating UV irradiance based on real-time web speed.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-violet-300 font-semibold mb-0.5">Gear Pump Adhesive Servos:</dt>
                    <dd className="text-slate-400">Direct-drive brushless servo motors driving positive-displacement glue applicator pumps.</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-lg bg-violet-500/10 text-violet-400">
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white text-base">Safety &amp; Supervisory SCADA</h3>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed mb-4">
                  Centralized recipe management, production reporting, and fail-safe safety interlocking across the entire press hall.
                </p>
                <dl className="space-y-3 text-xs">
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-violet-300 font-semibold mb-0.5">BS EN 1010 Safety PLC Architecture:</dt>
                    <dd className="text-slate-400">Certified Cat 4 / PLe controllers with Safe Torque Off (STO) and 25 mm limited movement inching.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-violet-300 font-semibold mb-0.5">Touchscreen Job Recipe Storage:</dt>
                    <dd className="text-slate-400">Stores thousands of book trim dimensions, fold configurations, and feeder speeds for instant recall.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-violet-300 font-semibold mb-0.5">JDF / JMF MIS Integration:</dt>
                    <dd className="text-slate-400">Bidirectional communication with plant management information systems for live OEE and waste tracking.</dd>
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Scale className="w-3.5 h-3.5" />
              <span>BENCHMARK COMPARISON</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              Mechanical Line Shafts vs MASK Electronic Servo Finishing
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              Why mechanical line shafts and physical cams limit speed, drive up make-ready waste, and create high maintenance costs, and how MASK Controls modernizes operations.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse bg-[#0B1526] rounded-xl overflow-hidden border border-white/10">
              <thead>
                <tr className="bg-white/5 border-b border-white/10 text-xs uppercase tracking-wider">
                  <th className="py-4 px-6 font-bold text-white w-1/4">Finishing Engineering Parameter</th>
                  <th className="py-4 px-6 font-bold text-slate-400 w-3/8">Legacy Mechanical Line Shafts</th>
                  <th className="py-4 px-6 font-bold text-[#6DA7BF] w-3/8">MASK Electronic Servo Finishing Automation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-xs sm:text-sm">
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white flex items-center gap-2">
                    <Cog className="w-4 h-4 text-violet-400 flex-shrink-0" />
                    <span>Drive Synchronization &amp; Backlash</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    Heavy longitudinal line shafts, universal joints, and bevel gears; gear backlash creates vibration and limits operating speeds.
                  </td>
                  <td className="py-4 px-6 text-slate-200 bg-violet-500/[0.03]">
                    <strong className="text-white">Direct-drive independent servo motors</strong> synchronized electronically via real-time Ethernet, completely eliminating mechanical backlash.
                  </td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white flex items-center gap-2">
                    <Clock className="w-4 h-4 text-violet-400 flex-shrink-0" />
                    <span>Job Changeover &amp; Make-Ready</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    Manual handwheel adjustments of cams, pocket chains, and trimmer stops taking 45 to 90 minutes per job with heavy paper waste.
                  </td>
                  <td className="py-4 px-6 text-slate-200 bg-violet-500/[0.03]">
                    <strong className="text-white">Motorized electronic recipe recall in under 2 minutes</strong>, setting all axis positions and timing angles automatically with zero setup scrap.
                  </td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-violet-400 flex-shrink-0" />
                    <span>Adhesive Temperature &amp; Thickness</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    Manual glue pot wheels with wide temperature fluctuations (&plusmn;10&deg;C); leads to uneven spine glue beads, skinning, and book failures.
                  </td>
                  <td className="py-4 px-6 text-slate-200 bg-violet-500/[0.03]">
                    <strong className="text-white">Closed-loop PUR nozzle dosing with multi-zone PID (&plusmn;1&deg;C)</strong> and line-speed proportional gear pump extrusion for uniform 0.35 mm glue films.
                  </td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white flex items-center gap-2">
                    <Scissors className="w-4 h-4 text-violet-400 flex-shrink-0" />
                    <span>Trimming &amp; Cutting Precision</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    Mechanical cam-driven knives with fixed stroke timing; knife bounce at high speeds causes ragged cuts and paper tear-out.
                  </td>
                  <td className="py-4 px-6 text-slate-200 bg-violet-500/[0.03]">
                    <strong className="text-white">Servo-driven three-knife kinematics with electronic s-curves</strong> delivering smooth cutting strokes and &plusmn;0.05 mm trim dimensional accuracy.
                  </td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-violet-400 flex-shrink-0" />
                    <span>Safety Interlocking &amp; Inching</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    Outdated relay panels; non-limited inching pushbuttons risk severe operator pinch-point injury during blanket cleaning or make-ready.
                  </td>
                  <td className="py-4 px-6 text-slate-200 bg-violet-500/[0.03]">
                    <strong className="text-white">100% BS EN 1010 Cat 4 / PLe safety logic</strong> with 25 mm limited movement inching, Safe Torque Off, and fail-safe solenoid guard interlocks.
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>REGULATORY COMPLIANCE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              Printing Machinery Safety &amp; Environmental Directives
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              Our engineering systems are built to satisfy the stringent requirements enforced by the Health and Safety Executive (HSE) and European machinery safety directives.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-violet-500/30 transition-colors">
              <div className="text-[#6DA7BF] font-black text-lg mb-2">BS EN 1010-1/2</div>
              <h4 className="text-white font-bold text-sm mb-2">Printing Machinery Safety</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Mandatory standard for printing and paper converting machines, specifying nip point guarding, limited movement inching (max 25 mm), and audible start warnings.
              </p>
            </div>

            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-violet-500/30 transition-colors">
              <div className="text-[#6DA7BF] font-black text-lg mb-2">BS EN 1010-4</div>
              <h4 className="text-white font-bold text-sm mb-2">Bookbinding &amp; Finishing</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Specific safety mandates for bookbinding, paper embossing, and folding machines covering knife drive isolation, clamp guarding, and waste trim removal.
              </p>
            </div>

            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-violet-500/30 transition-colors">
              <div className="text-[#6DA7BF] font-black text-lg mb-2">BS EN ISO 13849-1</div>
              <h4 className="text-white font-bold text-sm mb-2">Functional Safety Cat 4 / PLe</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Dual-channel cross-monitored safety PLCs with Safe Torque Off (STO) and Safe Operating Stop (SOS) preventing inadvertent cylinder and cutter movement.
              </p>
            </div>

            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-violet-500/30 transition-colors">
              <div className="text-[#6DA7BF] font-black text-lg mb-2">DSEAR &amp; ATEX Zone 22</div>
              <h4 className="text-white font-bold text-sm mb-2">Paper Dust &amp; Solvent Vapors</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Mitigation of combustible paper dust hazards around high-speed trimmers and solvent vapor extraction around web offset dryers and wash stations.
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>TECHNICAL FAQS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              Detailed technical answers regarding electronic camming, BS EN 1010 printing safety, and PUR adhesive spine binding.
            </p>
          </div>

          <div className="space-y-6">
            {/* FAQ 1 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-violet-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-violet-400 flex-shrink-0 mt-0.5" />
                <span>How does electronic camming eliminate mechanical line shafts on modern printing and binding equipment?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Legacy presses and binders rely on continuous mechanical line shafts, bevel gearboxes, and physical cam discs that wear out, introduce backlash, and take hours of manual repositioning during format changeovers. Our automation systems deploy independent servo drives on each feeder pocket, folding roller, stitcher head, and trimmer knife, synchronized to a high-speed software &quot;virtual master&quot; via isochronous real-time Ethernet (PROFINET IRT / EtherCAT). Electronic camming allows on-the-fly phasing, motorized job recipe changeovers in seconds, and vibration-free operation up to 18,000 cycles per hour.
              </p>
            </div>

            {/* FAQ 2 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-violet-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-violet-400 flex-shrink-0 mt-0.5" />
                <span>What safety requirements are mandated under BS EN 1010 for commercial printing and finishing machinery?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                BS EN 1010 (Parts 1 to 5) specifies rigorous safety requirements for printing and paper converting machines. Mandated safety features include perimeter interlocking guards with solenoid-guard locking, two-hand inching controls with limited movement distance (max 25 mm per pulse), audible pre-start warning horns (minimum 3 seconds), emergency trip bars along all infeed nips, and integrated Cat 4 / PLe safety PLCs that isolate high-inertia cylinder motor drives via Safe Torque Off (STO) and Safe Stop 1 (SS1).
              </p>
            </div>

            {/* FAQ 3 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-violet-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-violet-400 flex-shrink-0 mt-0.5" />
                <span>How does closed-loop PUR and hot-melt adhesive control ensure perfect book spine binding?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Polyurethane (PUR) and EVA hot-melt glues require strict temperature and volumetric deposition control to prevent brittle spines, page pull-out failures, or nozzle clogging. MASK Controls integrates multi-zone PID temperature monitoring on pre-melters, heated delivery hoses, and applicator slot nozzles within &plusmn;1&deg;C. An encoder-synchronized positive-displacement gear pump modulates glue volume in direct proportion to line speed, ensuring a uniform 0.35 mm to 0.40 mm glue film thickness regardless of production acceleration or deceleration.
              </p>
            </div>

            {/* FAQ 4 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-violet-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-violet-400 flex-shrink-0 mt-0.5" />
                <span>How do automated three-knife trimmers synchronize knife kinematics while preventing book marking?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Precision three-knife trimmers operate by clamping book piles before simultaneously engaging the front knife and side knives. We deploy high-torque servo drives with dynamic electronic s-curve motion profiles that accelerate knives through the paper stack cleanly, eliminating ragged edges, paper tear-out, and spine crushing. Infeed servo pusher belts and optical stack sensors automatically adjust book pile positioning to within &plusmn;0.05 mm of target trim dimensions based on saved digital job parameters.
              </p>
            </div>

            {/* FAQ 5 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-violet-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-violet-400 flex-shrink-0 mt-0.5" />
                <span>How do high-speed vision inspection systems detect and reject defective signatures on saddle stitchers?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                On multi-pocket gathering lines and saddle stitchers, feeding errors (misses, double sheets, or incorrect language signatures) can spoil entire print runs. We integrate ultrasonic double-sheet detectors and high-speed line-scan barcode/image recognition cameras at each feeder pocket. If an incorrect or miscollated signature is detected at 15,000 copies per hour, the system tracks the defective copy down the gathering chain and actuates a pneumatic reject gate to divert the faulty copy without stopping production flow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: BOTTOM ENTERPRISE CTA
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-[#0A1628] to-[#060D17] text-white border-t border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-violet-500/5 backdrop-blur-3xl" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-semibold uppercase tracking-wider">
            <Printer className="w-3.5 h-3.5 text-violet-400" />
            <span>UK COMMERCIAL PRINTING &amp; FINISHING AUTOMATION</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Ready to Modernise Your Printing Presses or Post-Press Lines?
          </h2>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Speak directly with our senior print and motion control engineers to discuss your electronic camming retrofits, saddle stitchers, perfect binders, or BS EN 1010 safety upgrades. Turnkey panels, drives, and vision.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#6DA7BF] hover:bg-[#5b95ad] text-slate-900 font-bold px-8 py-4 rounded-lg text-sm sm:text-base transition-colors shadow-lg shadow-cyan-900/30"
            >
              <span>Consult a Print Systems Engineer</span>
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
              24/7 Print Hall Emergency Breakdown Support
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
