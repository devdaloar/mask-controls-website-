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
  Sliders,
  Scale,
  Hammer,
  Maximize2,
  Minimize2,
  Crosshair,
  Timer,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'Metal Stamping Automation UK | MASK Controls',
  description: 'Tonnage monitoring, servo transfer press automation, hydraulic cushion control, and BS EN 692 Cat 4 safety for UK metal stamping and pressing plants.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/metal-stamping-pressing-forming/',
  },
  openGraph: {
    title: 'Metal Stamping Automation UK | MASK Controls',
    description: 'Tonnage monitoring, servo transfer press automation, hydraulic cushion control, and BS EN 692 Cat 4 safety for UK metal stamping and pressing plants.',
    url: 'https://maskcontrols.com/industries/metal-stamping-pressing-forming/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/metal-stamping-pressing-forming.jpg',
        width: 1200,
        height: 675,
        alt: 'Heavy industrial metal stamping press line with automated servo transfer and coil feeding systems',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Metal Stamping Automation UK | MASK Controls',
    description: 'Tonnage monitoring, servo transfer press automation, hydraulic cushion control, and BS EN 692 Cat 4 safety for UK metal stamping and pressing plants.',
    images: ['https://maskcontrols.com/images/metal-stamping-pressing-forming.jpg'],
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
          name: 'Automotive Press Line Automation',
          item: 'https://maskcontrols.com/industries/automotive-press-line-automation/',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Metal Stamping, Pressing & Forming',
          item: 'https://maskcontrols.com/industries/metal-stamping-pressing-forming/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/metal-stamping-pressing-forming/#service',
      name: 'Metal Stamping, Pressing & Forming Automation',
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
      serviceType: 'Servo Transfer Press Controls, Dynamic Tonnage Monitoring & Hydraulic Cushion Systems',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Metal Pressing & Forming Engineering Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Multi-Axis Electronic Servo Transfer Die Automation & Crank Angle Synchronization',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: '4-Channel In-Die Dynamic Tonnage & Signature Curve Fault Protection',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'High-Precision Coil De-Coiling, Straightening Loop & Servo Roll Feed Controls',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Proportional Hydraulic Cushion Pressure Modulation for Wrinkle-Free Deep Drawing',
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
          name: 'How does dynamic tonnage monitoring protect press tooling and frames from overload?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We install 4-channel piezoelectric or strain-gauge load cells onto press tie-rods or pitman screws. The PLC captures real-time tonnage signature curves relative to crank angle degrees. If total tonnage, single-corner offset, or reverse snap-through shock exceeds preset envelope boundaries, the system executes an emergency clutch-brake release in milliseconds to prevent die fracture or frame fatigue.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do servo transfer systems achieve higher stroke rates than mechanical linkages?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Mechanical transfer bars are rigidly tied to crankshaft rotation, limiting pitch, clamp timing, and stroke speed. Our 3-axis electronic servo transfer systems synchronize independently via electronic cam curves tied to an absolute crank resolver. Custom motion kinematics maximize dwell time at top dead center, accelerating transfer speeds up to 80 strokes per minute while avoiding part bouncing.',
          },
        },
        {
          '@type': 'Question',
          name: 'What controls prevent blank tearing during complex deep-drawing operations?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We integrate high-response proportional hydraulic servo valves controlling the bed cushion cylinders. Instead of static pressure, our control system executes dynamic multi-step pressure profiling throughout the downstroke, matching blankholder clamping force precisely to material flow velocity and strain hardening properties.',
          },
        },
        {
          '@type': 'Question',
          name: 'How are rapid die changeovers (SMED) automated on high-tonnage stamping presses?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Our automation architecture automates die clamping, hydraulic lifters, feed line height adjustment, and servo transfer finger spacing. Upon selecting a new die recipe on the HMI, motorized slide adjustment positions shut height to within +/- 0.05 mm, reducing tool changeover times from 45 minutes to under 8 minutes.',
          },
        },
        {
          '@type': 'Question',
          name: 'What safety standards govern mechanical and hydraulic stamping press retrofits?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'All press automation adheres to BS EN 692 (Mechanical presses safety), BS EN 693 (Hydraulic presses safety), and BS EN ISO 13849-1 Cat 4 / PLe. We engineer dual-monitored clutch/brake valves, Category 4 optical safety light curtains with dynamic blanking, hydraulic pre-fill valve safety monitoring, and redundant resolver feedback for over-run protection.',
          },
        },
      ],
    },
  ],
};

export default function MetalStampingPressingFormingPage() {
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
            src="/images/metal-stamping-pressing-forming.jpg"
            alt="Heavy industrial metal stamping press line with automated servo transfer and coil feeding systems"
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
                <Hammer className="w-3.5 h-3.5 text-blue-400" />
                <span>Heavy Press Line Automation &bull; Servo Transfer &amp; Dynamic Tonnage</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
                Metal Stamping, Pressing &amp; Forming Automation Systems
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-[#6DA7BF]" />
                  16 min read
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  BS EN 692 &amp; BS EN 693 Cat 4 / PLe
                </span>
                <span className="flex items-center gap-1.5">
                  <Scale className="w-4 h-4 text-cyan-400" />
                  4-Channel In-Die Tonnage Protection
                </span>
              </div>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
                Turnkey electrical control and safety automation for UK metal stamping and press forming facilities. High-tonnage mechanical and hydraulic press controls (100T to 2,500T), multi-axis electronic servo transfer die synchronization, coil feed line integration, active hydraulic cushion pressure modulation, and BS EN 692 Cat 4 safety retrofits.
              </p>

              {/* 4 KPI Metric Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-white tracking-tight">2,500T</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Press Capacity</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-blue-400 tracking-tight">80 spm</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Transfer Output</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-cyan-400 tracking-tight">&plusmn;0.05 mm</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Feed Accuracy</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-emerald-400 tracking-tight">Cat 4 / PLe</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Press Safety</div>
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
                    <dd className="text-white font-mono font-semibold">BS EN 692 &amp; BS EN 693</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Safety Integrity:</dt>
                    <dd className="text-emerald-400 font-mono font-semibold">SIL 3 / PLe Functional Safety</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Tonnage Range:</dt>
                    <dd className="text-white font-mono font-semibold">100 Tonne to 2,500 Tonne</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Transfer Output:</dt>
                    <dd className="text-blue-400 font-mono font-semibold">Up to 80 Strokes / Min</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Tonnage Monitoring:</dt>
                    <dd className="text-cyan-400 font-mono font-semibold">4-Channel Dynamic Load Cell</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Feed Roll Accuracy:</dt>
                    <dd className="text-white font-mono font-semibold">&plusmn;0.05 mm Servo Controlled</dd>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <dt className="text-slate-400 font-medium">Cushion Control:</dt>
                    <dd className="text-emerald-400 font-mono font-semibold">Proportional Closed-Loop</dd>
                  </div>
                </dl>

                <div className="mt-6 pt-4 border-t border-white/10 text-center">
                  <Link
                    href="/industries/automotive-press-line-automation/"
                    className="inline-flex items-center gap-1.5 text-xs text-[#6DA7BF] hover:underline font-semibold"
                  >
                    <span>Part of Automotive Press Line Automation Hub</span>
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
              Press Line Automation Engineering
            </h2>
            <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              End-to-End Controls for Mechanical, Hydraulic &amp; Servo Press Systems
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              From heavy coil uncoiling and precision servo roll feeding to dynamic in-die sensing, 3-axis electronic transfer systems, and certified Category 4 press safety retrofits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-blue-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                <Workflow className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                3-Axis Electronic Servo Transfer Die Systems
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Independent feed, clamp, and lift servo axes synchronized to press crank angle degree positions via electronic camming. Eliminates mechanical transfer linkage wear and increases operating speeds up to 80 strokes per minute with multi-station progressive stamping.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                  <span>Configurable motion profiles per die recipe</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                  <span>Part presence vacuum and optical verification</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                  <span>Anti-collision safe envelope monitoring</span>
                </li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-cyan-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
                <Scale className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                4-Channel Dynamic Tonnage &amp; Tool Protection
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                High-speed piezoelectric strain-gauge transducers mounted on press columns measuring instantaneous forming forces. Real-time curve analysis catches broken punches, slug pulling, double sheets, and severe off-center loading within milliseconds.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>Sub-millisecond clutch-brake emergency release</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>Corner-to-corner load balancing visualization</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>Reverse snap-through shock mitigation</span>
                </li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-[#6DA7BF]/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-[#6DA7BF]/10 border border-[#6DA7BF]/20 flex items-center justify-center text-[#6DA7BF] mb-6 group-hover:scale-110 transition-transform">
                <RotateCw className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Coil De-Coiler, Straightener &amp; Servo Feed
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Automated coil feed line orchestration. Ultrasonic loop sensors govern variable-speed de-coiler and precision straightener roll drives. High-torque servo roll feeds index strip material with sub-millimetre repeatability and electronic pilot pin release.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] flex-shrink-0" />
                  <span>Feed pitch accuracy within &plusmn;0.05 mm</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] flex-shrink-0" />
                  <span>Ultrasonic non-contact strip sag loop regulation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] flex-shrink-0" />
                  <span>Hydraulic coil car and mandrel auto-expansion</span>
                </li>
              </ul>
            </div>

            {/* Card 4 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-purple-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
                <Sliders className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Active Hydraulic Cushion Pressure Modulation
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Closed-loop hydraulic cushion control using high-frequency proportional servo valves and linear transducers. Modulates blankholder force dynamically throughout the stroke depth, preventing wrinkling in automotive stampings and high-strength steels.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                  <span>Multi-cylinder independent pressure profiling</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                  <span>Eliminates sheet necking, splits &amp; wall thinning</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                  <span>Pre-acceleration cushioning to soften punch impact</span>
                </li>
              </ul>
            </div>

            {/* Card 5 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-amber-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 transition-transform">
                <Timer className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Quick Die Change (SMED) Automation &amp; Recipe Control
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Automated motorized shut-height slide adjustment, hydraulic die clamping sequences, automatic die lifters, and feed line pass-line height positioning. Slashing tool changeover times from over 45 minutes down to under 8 minutes with zero operator trial-and-error.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span>Motorized shut-height positioning within &plusmn;0.05 mm</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span>Pneumatic/hydraulic die clamp status feedback</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span>Centralized die recipe storage on industrial HMI</span>
                </li>
              </ul>
            </div>

            {/* Card 6 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-red-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                BS EN 692 &amp; 693 Cat 4 / PLe Press Safety Retrofits
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Complete functional safety upgrades for mechanical and hydraulic presses under PUWER 1998 regulations. Integrating dual-monitored clutch/brake valves, dynamic optical light curtains with blanking, redundant resolver over-run cams, and hydraulic pre-fill valve safety locks.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                  <span>Dual cross-monitored clutch/brake pneumatic valves</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                  <span>Type 4 safety light curtains with muting &amp; blanking</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                  <span>Mechanical slide safety catchers &amp; hydraulic scotches</span>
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
                <span>Heavy Duty Stamping Architecture</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                Ruggedized Multi-Vendor Hardware Built for High Shock Loads
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Stamping presses generate extreme kinetic shock, continuous mechanical vibration, and heavy electrical noise from high-inertia motors and hydraulic pumping skids. We engineer Form 4 welded steel enclosures isolated with heavy-duty anti-vibration damping mounts and industrial-grade PLCs.
              </p>
              <div className="space-y-3.5 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white text-sm block">Siemens S7-1500F Fail-Safe PLCs &amp; Sinamics S120</strong>
                    <span className="text-slate-400 text-xs">Integrated machine safety and multi-axis servo positioning over Profinet IRT with sub-millisecond deterministic response.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white text-sm block">Rockwell GuardLogix 5580 &amp; Kinetix 5700 Motion</strong>
                    <span className="text-slate-400 text-xs">High-speed CIP Safety, electronic camming, and precision resolver feedback for mechanical press over-run detection.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white text-sm block">Helm Instrument &amp; Toledo In-Die Tonnage Monitors</strong>
                    <span className="text-slate-400 text-xs">Dedicated high-speed load cell processors with digital alarm envelopes integrated directly via fieldbus.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-[#0B121E] border border-white/15 rounded-2xl p-7 shadow-xl">
                <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                  <Binary className="w-4 h-4 text-[#6DA7BF]" />
                  <span>Stamping Automation Technical Specifications</span>
                </h3>
                <div className="space-y-3 text-xs">
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Safety Integrity Level</div>
                      <div className="text-slate-400 text-[11px]">Fail-safe press clutch/brake control</div>
                    </div>
                    <span className="font-mono text-emerald-400 font-medium">BS EN ISO 13849-1 Cat 4 / PLe</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Press Position Feedback</div>
                      <div className="text-slate-400 text-[11px]">Crank angle resolver resolution</div>
                    </div>
                    <span className="font-mono text-blue-400 font-medium">Dual Redundant Absolute 16-Bit</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Tonnage Sampling Rate</div>
                      <div className="text-slate-400 text-[11px]">Instantaneous peak force detection</div>
                    </div>
                    <span className="font-mono text-cyan-400 font-medium">10 kHz Per Strain Gauge Channel</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Servo Roll Feed Accuracy</div>
                      <div className="text-slate-400 text-[11px]">Strip progression repeatability</div>
                    </div>
                    <span className="font-mono text-white font-medium">&plusmn;0.05 mm Closed Loop</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Enclosure Protection</div>
                      <div className="text-slate-400 text-[11px]">Form 4 anti-vibration mounted</div>
                    </div>
                    <span className="font-mono text-blue-400 font-medium">Rittal IP55 with Air Conditioning</span>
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
              Electronic Servo Transfer vs Mechanical Transfer Linkages
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              Why leading UK automotive tier-1 and industrial metal forming suppliers are upgrading mechanical press linkages to fully programmable servo transfer automation.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/15 bg-white/[0.02]">
                  <th className="py-4 px-4 font-bold text-white uppercase tracking-wider">Operational Parameter</th>
                  <th className="py-4 px-4 font-bold text-red-400 uppercase tracking-wider">Legacy Mechanical Transfer Linkage</th>
                  <th className="py-4 px-4 font-bold text-blue-400 uppercase tracking-wider">MASK Electronic Servo Transfer System</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Maximum Stroke Output Speed</td>
                  <td className="py-4 px-4 text-slate-400">25 to 40 strokes per minute (inflexible cam paths cause part bounce)</td>
                  <td className="py-4 px-4 text-blue-300 font-semibold">Up to 80 strokes per minute (custom electronic S-curve kinematic paths)</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Die Changeover Duration</td>
                  <td className="py-4 px-4 text-slate-400">45 to 90 minutes (manual finger realignment, mechanical linkage disconnects)</td>
                  <td className="py-4 px-4 text-blue-300 font-semibold">&lt; 8 minutes (automated recipe recall, motorized slide and transfer indexing)</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Transfer Pitch &amp; Stroke Flexibility</td>
                  <td className="py-4 px-4 text-slate-400">Fixed mechanical stroke length; changing pitch requires major machining</td>
                  <td className="py-4 px-4 text-blue-300 font-semibold">Fully programmable feed, clamp, and lift strokes per individual station</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Tool &amp; Die Overload Protection</td>
                  <td className="py-4 px-4 text-slate-400">Crude shear pins or hydraulic overload cushions with slow bleed-down times</td>
                  <td className="py-4 px-4 text-blue-300 font-semibold">4-channel dynamic tonnage envelope trip within 2 milliseconds</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Mechanical Wear &amp; Maintenance</td>
                  <td className="py-4 px-4 text-slate-400">Heavy wear on connecting rods, bushings, gears, and slide guides</td>
                  <td className="py-4 px-4 text-blue-300 font-semibold">Direct-drive servo motors with linear guideways, zero backlash gearboxes</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Safety &amp; PUWER Compliance</td>
                  <td className="py-4 px-4 text-slate-400">Often failing modern PUWER periodic brake stopping performance checks</td>
                  <td className="py-4 px-4 text-blue-300 font-semibold">BS EN 692 Cat 4 / PLe certified, continuous automated brake angle monitoring</td>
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
              Metal Stamping, Pressing &amp; Forming FAQs
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              Technical answers regarding servo transfer retrofits, tonnage monitoring, hydraulic cushions, and Category 4 press safety.
            </p>
          </div>

          <div className="space-y-6">
            {/* FAQ 1 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-blue-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>How does dynamic tonnage monitoring protect press tooling and frames from overload?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                We install 4-channel piezoelectric or strain-gauge load cells onto press tie-rods or pitman screws. The PLC captures real-time tonnage signature curves relative to crank angle degrees. If total tonnage, single-corner offset, or reverse snap-through shock exceeds preset envelope boundaries, the system executes an emergency clutch-brake release in milliseconds to prevent die fracture or frame fatigue.
              </p>
            </div>

            {/* FAQ 2 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-blue-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>How do servo transfer systems achieve higher stroke rates than mechanical linkages?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Mechanical transfer bars are rigidly tied to crankshaft rotation, limiting pitch, clamp timing, and stroke speed. Our 3-axis electronic servo transfer systems synchronize independently via electronic cam curves tied to an absolute crank resolver. Custom motion kinematics maximize dwell time at top dead center, accelerating transfer speeds up to 80 strokes per minute while avoiding part bouncing.
              </p>
            </div>

            {/* FAQ 3 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-blue-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>What controls prevent blank tearing during complex deep-drawing operations?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                We integrate high-response proportional hydraulic servo valves controlling the bed cushion cylinders. Instead of static pressure, our control system executes dynamic multi-step pressure profiling throughout the downstroke, matching blankholder clamping force precisely to material flow velocity and strain hardening properties.
              </p>
            </div>

            {/* FAQ 4 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-blue-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>How are rapid die changeovers (SMED) automated on high-tonnage stamping presses?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Our automation architecture automates die clamping, hydraulic lifters, feed line height adjustment, and servo transfer finger spacing. Upon selecting a new die recipe on the HMI, motorized slide adjustment positions shut height to within +/- 0.05 mm, reducing tool changeover times from 45 minutes to under 8 minutes.
              </p>
            </div>

            {/* FAQ 5 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-blue-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>What safety standards govern mechanical and hydraulic stamping press retrofits?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                All press automation adheres to BS EN 692 (Mechanical presses safety), BS EN 693 (Hydraulic presses safety), and BS EN ISO 13849-1 Cat 4 / PLe. We engineer dual-monitored clutch/brake valves, Category 4 optical safety light curtains with dynamic blanking, hydraulic pre-fill valve safety monitoring, and redundant resolver feedback for over-run protection.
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
            Maximize Stamping Press Productivity &amp; Ensure Full PUWER Compliance
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Speak with our press automation specialists to discuss servo transfer retrofits, in-die dynamic tonnage monitoring, or certified BS EN 692 / 693 safety panel upgrades.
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
              BS EN 692 &amp; BS EN 693 Compliant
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
