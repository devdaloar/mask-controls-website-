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
  Droplets,
  Flame,
  Timer,
  Wheat,
  Wind,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'Grain Milling & Feed Automation UK | MASK Controls',
  description: 'Intake silo routing, roll stand gap control, precision micro-ingredient dosing, pellet mill load regulation, and ATEX Zone 21/22 safety for UK mills.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/grain-handling-milling-feed-processing/',
  },
  openGraph: {
    title: 'Grain Milling & Feed Automation UK | MASK Controls',
    description: 'Intake silo routing, roll stand gap control, precision micro-ingredient dosing, pellet mill load regulation, and ATEX Zone 21/22 safety for UK mills.',
    url: 'https://maskcontrols.com/industries/grain-handling-milling-feed-processing/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/grain-handling-milling-feed-processing.jpg',
        width: 1200,
        height: 675,
        alt: 'High-capacity industrial grain storage silo complex, roller mills, and automated feed pelleting plant',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Grain Milling & Feed Automation UK | MASK Controls',
    description: 'Intake silo routing, roll stand gap control, precision micro-ingredient dosing, pellet mill load regulation, and ATEX Zone 21/22 safety for UK mills.',
    images: ['https://maskcontrols.com/images/grain-handling-milling-feed-processing.jpg'],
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
          name: 'Food & FMCG Automation',
          item: 'https://maskcontrols.com/industries/food-fmcg-automation/',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Grain Handling, Milling & Feed Processing',
          item: 'https://maskcontrols.com/industries/grain-handling-milling-feed-processing/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/grain-handling-milling-feed-processing/#service',
      name: 'Grain Handling, Milling & Feed Processing Automation',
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
      serviceType: 'Silo Intake Routing, Roller Mill Automation, Micro-Dosing Skids & Pellet Mill Controls',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Grain & Feed Processing Automation Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'High-Speed Grain Intake, Aspiration Pre-Cleaning & Automated Silo Complex Routing',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Roller Mill Servomotor Roll Gap Calibration & Plansifter Sieve Automation',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'High-Precision Loss-in-Weight Micro-Ingredient Dosing & High-Speed Batch Blending',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Steam Conditioning PID Optimization, Pellet Mill Load Control & Counter-Flow Cooling',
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
          name: 'How does automated silo routing prevent cross-contamination in multi-grain storage plants?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Our automation architecture employs automated motorized distributor turn-heads, two-way diverter flap valves with magnetic position switches, and reverse-jet filter purging. The PLC enforces rigid software route interlocking: cross-conveyors, elevators, and slide gates cannot open until positive limit switch confirmation proves alignment with the target bin, eliminating wheat, barley, or GM/non-GM cross-contamination.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do servomotor roll gap controls improve flour yield and extraction efficiency?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Traditional manual roll gap adjustments drift as rolls warm up or wear, resulting in coarse grinding or damaged starch. We integrate closed-loop motorized servo adjustments with micrometer resolution (+/- 0.01 mm). The system continuously correlates roll motor amperage with incoming grain flow, disengaging rolls automatically on feed interruption to prevent roll-to-roll clashing.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does pellet mill load automation eliminate die blockages and maximize pellet quality?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We deploy adaptive variable-frequency drive feeder screw regulation governing the feed rate into the conditioner and pellet die. The PLC monitors main drive motor kilowatt/amperage draw in real time, automatically trimming feed rate if motor load approaches 90% full load torque, while modulating conditioning steam pressure to maintain starch gelatinization at 82C to 88C, achieving Pellet Durability Index (PDI) above 95%.',
          },
        },
        {
          '@type': 'Question',
          name: 'What ATEX and DSEAR safeguards are implemented against combustible grain dust explosions?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Grain and flour milling environments are designated ATEX Zone 21 and Zone 22 dust hazards under DSEAR 2002. We engineer intrinsically safe Ex i hazard monitoring systems on bucket elevators and conveyors, including inductive speed sensors, belt misalignment switches, continuous bearing RTD temperature probes, flameless explosion relief vents, and high-speed pneumatic duct isolation flap valves.',
          },
        },
        {
          '@type': 'Question',
          name: 'How is micro-ingredient traceability maintained for animal feed manufacturing audits?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Our recipe management system interfaces barcode scanners on the manual tipping station and loss-in-weight micro-dosing feeders (+/- 0.1% accuracy). Every batch logs raw material lot codes, exact weighments, mix times, and liquid addition volumes directly into an encrypted SQL database, guaranteeing full compliance with UFAS (Universal Feed Assurance Scheme) and FEMAS traceability standards.',
          },
        },
      ],
    },
  ],
};

export default function GrainHandlingMillingFeedProcessingPage() {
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
            src="/images/grain-handling-milling-feed-processing.jpg"
            alt="High-capacity industrial grain storage silo complex, roller mills, and automated feed pelleting plant"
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
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs font-semibold uppercase tracking-wider text-amber-300">
                <Wheat className="w-3.5 h-3.5 text-amber-400" />
                <span>Bulk Solids &bull; Grain Silo Complexes, Flour Mills &amp; Feed Pelleting</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
                Grain Handling, Milling &amp; Feed Processing Automation Systems
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-[#6DA7BF]" />
                  15 min read
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  ATEX Zone 21/22 &amp; DSEAR 2002
                </span>
                <span className="flex items-center gap-1.5">
                  <Scale className="w-4 h-4 text-amber-400" />
                  &plusmn;0.1% Micro-Dosing Batching
                </span>
              </div>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
                Turnkey process automation, MCC switchgear, and supervisory SCADA for UK commercial grain storage terminals, flour mills, and animal feed compounders. High-capacity intake pit conveying, automated silo routing, servomotor roll gap calibration, precision micro-ingredient dosing, steam conditioning, pellet mill load optimization, and ATEX dust explosion safety.
              </p>

              {/* 4 KPI Metric Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-white tracking-tight">300 t/h</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Intake Throughput</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-amber-400 tracking-tight">&plusmn;0.1%</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Batching Accuracy</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-cyan-400 tracking-tight">&gt; 95% PDI</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Pellet Durability</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-emerald-400 tracking-tight">Zone 21/22</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">ATEX Dust Rating</div>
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
                <div className="flex items-center gap-2 text-amber-400 mb-4 pb-3 border-b border-white/10">
                  <Cog className="w-5 h-5" />
                  <h3 className="font-bold text-sm tracking-wide text-white uppercase">
                    Engineering Specifications
                  </h3>
                </div>

                <dl className="space-y-3.5 text-xs">
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Safety Standard:</dt>
                    <dd className="text-white font-mono font-semibold">ATEX 2014/34/EU &amp; DSEAR</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Safety Integrity:</dt>
                    <dd className="text-emerald-400 font-mono font-semibold">SIL 2 / PLd to SIL 3 / PLe</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Intake Capacity:</dt>
                    <dd className="text-white font-mono font-semibold">Up to 300 Tonnes / Hour</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Roll Gap Calibration:</dt>
                    <dd className="text-cyan-400 font-mono font-semibold">Servo Micrometer &plusmn;0.01 mm</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Batching Accuracy:</dt>
                    <dd className="text-amber-400 font-mono font-semibold">&plusmn;0.1% Loss-in-Weight</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Thermal Conditioning:</dt>
                    <dd className="text-white font-mono font-semibold">Steam Modulation 80&deg;C - 95&deg;C</dd>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <dt className="text-slate-400 font-medium">Hazard Monitoring:</dt>
                    <dd className="text-emerald-400 font-mono font-semibold">Belt Alignment &amp; Bearing RTD</dd>
                  </div>
                </dl>

                <div className="mt-6 pt-4 border-t border-white/10 text-center">
                  <Link
                    href="/industries/food-fmcg-automation/"
                    className="inline-flex items-center gap-1.5 text-xs text-[#6DA7BF] hover:underline font-semibold"
                  >
                    <span>Part of Food &amp; FMCG Automation Hub</span>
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
              Bulk Solids Process Intelligence
            </h2>
            <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              End-to-End Control Systems for Grain Silos, Flour Mills &amp; Feed Plants
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              Eliminate mechanical grain blockages, recipe batching errors, and explosive dust hazards while maximizing flour extraction yields and pellet durability index.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-amber-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 transition-transform">
                <Boxes className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Grain Intake, Pre-Cleaning &amp; Silo Complex Routing
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Automated intake pit conveyors, high-capacity drum pre-cleaners, aspiration channels, destoners, and multi-point distributor turn-heads. Positive feedback limit switches eliminate route misalignment, while radar level transmitters and temperature cables detect spoilage hotspots.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span>Conveying throughputs up to 300 tonnes per hour</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span>Positive route locking eliminates grain cross-contamination</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span>Multi-drop temperature sensing cables for biological hot spots</span>
                </li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-cyan-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
                <RotateCw className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Roller Mill Automation &amp; Servo Gap Calibration
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                High-precision four-roll and eight-roll mill automation. Servomotor-driven roll gap adjustment calibrated to &plusmn;0.01 mm, variable speed feed rolls matching incoming grain flow, and pneumatic roll disengagement systems that instantly separate rolls on product starved states.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>Recipe-driven digital roll gap setting on touchscreen HMI</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>Motor current load feedback prevents roll clash and wear</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>Plansifter sieve flow and choked-spout monitoring</span>
                </li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-[#6DA7BF]/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-[#6DA7BF]/10 border border-[#6DA7BF]/20 flex items-center justify-center text-[#6DA7BF] mb-6 group-hover:scale-110 transition-transform">
                <Scale className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Precision Micro-Ingredient Dosing &amp; Batch Mixing
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Multi-scale batching systems with gain-in-weight major ingredient hoppers and loss-in-weight micro-ingredient carousels (vitamins, minerals, medications). Dual-speed dosing augers achieve &plusmn;0.1% accuracy, coupled with high-speed twin-shaft paddle mixer timing.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] flex-shrink-0" />
                  <span>Barcoded hand-add tipping station validation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] flex-shrink-0" />
                  <span>Automated liquid fat, molasses, and acid spray dosing</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] flex-shrink-0" />
                  <span>Homogeneous mixing with coefficient of variation CV &lt; 5%</span>
                </li>
              </ul>
            </div>

            {/* Card 4 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-amber-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 transition-transform">
                <Flame className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Steam Conditioning &amp; Pellet Mill Load Control
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Differential steam pressure regulation in double and triple-pass conditioners, holding mash temperatures at 80 &deg;C to 95 &deg;C for starch gelatinization and Salmonella eradication. Pellet mill feeder screw VFD modulations balance main motor load, eliminating die choke.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span>Closed-loop conditioning temperature PID regulation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span>Pellet mill main drive load protection prevents die stalls</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span>Achieves Pellet Durability Index (PDI) above 95%</span>
                </li>
              </ul>
            </div>

            {/* Card 5 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-teal-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 mb-6 group-hover:scale-110 transition-transform">
                <Wind className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Counter-Flow Pellet Cooling &amp; Crumbler Sifting
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Counter-flow cooling tower automation with capacitive bed level sensors regulating variable-speed discharge grids. Cools pellets to within 3 &deg;C to 5 &deg;C of ambient air, followed by automated roll crumbler spacing and multi-deck rotary sifter grading.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 flex-shrink-0" />
                  <span>Even residence time preventing thermal condensation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 flex-shrink-0" />
                  <span>Automated crumbler bypass gates based on finished SKU</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 flex-shrink-0" />
                  <span>Fines recycle vacuum return flumes</span>
                </li>
              </ul>
            </div>

            {/* Card 6 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-red-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 mb-6 group-hover:scale-110 transition-transform">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                ATEX Zone 21 / 22 Dust Explosion Protection
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Hazardous area safety instrumentation under DSEAR 2002. Intrinsically safe Ex i sensor loops on bucket elevators and enclosed drag conveyors monitoring belt alignment, underspeed slip, and bearing temperatures. Fast-acting isolation blast valves prevent explosion propagation.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                  <span>Bucket elevator rubbing and belt misalignment trip switches</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                  <span>Continuous bearing RTD temperature monitoring</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                  <span>Flameless explosion venting and rapid chemical suppression</span>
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
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/[0.05] border border-white/10 text-xs font-mono text-amber-400">
                <Cpu className="w-3.5 h-3.5" />
                <span>Heavy Dust &amp; Vibrational Environment Architecture</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                Ruggedized Multi-Vendor Hardware Built for Grain Mills
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Milling and grain processing facilities generate immense mechanical vibration, electrical transients from heavy crusher motors, and pervasive airborne flour dust. We engineer custom Form 4 Type 2 motor control centres isolated in pressurized switchrooms, paired with ATEX-certified field enclosures.
              </p>
              <div className="space-y-3.5 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white text-sm block">Siemens S7-1500 &amp; TIA Portal Openness</strong>
                    <span className="text-slate-400 text-xs">High-speed Profinet ring architecture coordinating plant-wide routing gates, pneumatic blowers, and roller mills.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white text-sm block">Mettler Toledo &amp; Avery Weigh-Tronix Batching</strong>
                    <span className="text-slate-400 text-xs">High-resolution load cell transmitters communicating via fieldbus with sub-millisecond digital weight filtering.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white text-sm block">4B Braime Hazard Monitoring Network</strong>
                    <span className="text-slate-400 text-xs">ATEX Zone 21/22 certified elevator belt alignment, speed, and bearing temperature sensors integrated directly via Profinet.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-[#0B121E] border border-white/15 rounded-2xl p-7 shadow-xl">
                <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                  <Binary className="w-4 h-4 text-[#6DA7BF]" />
                  <span>Milling Automation Technical Specifications</span>
                </h3>
                <div className="space-y-3 text-xs">
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Combustible Dust Safety</div>
                      <div className="text-slate-400 text-[11px]">Grain &amp; flour explosive atmosphere</div>
                    </div>
                    <span className="font-mono text-emerald-400 font-medium">ATEX Zone 21/22 &amp; DSEAR 2002</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Batch Weighing Accuracy</div>
                      <div className="text-slate-400 text-[11px]">Loss-in-weight micro-ingredient scale</div>
                    </div>
                    <span className="font-mono text-amber-400 font-medium">&plusmn;0.1% Verified Calibration</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Roll Gap Positioning</div>
                      <div className="text-slate-400 text-[11px]">Servomotor micrometer calibration</div>
                    </div>
                    <span className="font-mono text-cyan-400 font-medium">&plusmn;0.01 mm Closed Loop</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Feed Quality Standard</div>
                      <div className="text-slate-400 text-[11px]">Animal feed traceability scheme</div>
                    </div>
                    <span className="font-mono text-emerald-400 font-medium">UFAS &amp; FEMAS Compliant SQL</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Pellet Durability Target</div>
                      <div className="text-slate-400 text-[11px]">Conditioner starch gelatinization</div>
                    </div>
                    <span className="font-mono text-white font-medium">&gt; 95% Holmen PDI Index</span>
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
              Automated Smart Milling vs Legacy Manual Route Selection
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              Why commercial grain terminals, flour millers, and compound animal feed producers throughout the UK are modernizing legacy operations with MASK automated control platforms.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/15 bg-white/[0.02]">
                  <th className="py-4 px-4 font-bold text-white uppercase tracking-wider">Operational Parameter</th>
                  <th className="py-4 px-4 font-bold text-red-400 uppercase tracking-wider">Legacy Manual Route Selection</th>
                  <th className="py-4 px-4 font-bold text-amber-400 uppercase tracking-wider">MASK Automated Milling &amp; Silo SCADA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Silo Cross-Contamination Risk</td>
                  <td className="py-4 px-4 text-slate-400">High (manual hand-operated diverters and unconfirmed slide gate positions)</td>
                  <td className="py-4 px-4 text-amber-300 font-semibold">Zero (software route interlocks with positive magnetic position verification)</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Flour Extraction Yield</td>
                  <td className="py-4 px-4 text-slate-400">Sub-optimal (manual feeler gauge gap checks drift with thermal expansion)</td>
                  <td className="py-4 px-4 text-amber-300 font-semibold">Maximized (continuous servomotor roll gap calibration within &plusmn;0.01 mm)</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Pellet Mill Choke Downtime</td>
                  <td className="py-4 px-4 text-slate-400">Frequent (operator unable to catch sudden motor overload before die blockage)</td>
                  <td className="py-4 px-4 text-amber-300 font-semibold">Eliminated (fast adaptive VFD feeder throttling based on kilowatt load draw)</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Micro-Ingredient Traceability</td>
                  <td className="py-4 px-4 text-slate-400">Manual paper logbooks with unverified manual bag tipping</td>
                  <td className="py-4 px-4 text-amber-300 font-semibold">Barcoded ingredient validation with 100% automated UFAS/FEMAS audit logs</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">ATEX Dust Explosion Safeguards</td>
                  <td className="py-4 px-4 text-slate-400">Outdated mechanical slip clutches prone to friction overheating</td>
                  <td className="py-4 px-4 text-amber-300 font-semibold">ATEX Zone 21/22 4B Braime speed, alignment, and bearing temperature interlocks</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Plant Energy Consumption</td>
                  <td className="py-4 px-4 text-slate-400">Blowers and conveyors running continuously during idle unladen periods</td>
                  <td className="py-4 px-4 text-amber-300 font-semibold">Automated auto-stop/standby sequencing cutting idle electricity draw by 25%</td>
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
              Grain Handling, Milling &amp; Feed Processing FAQs
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              Technical answers regarding silo routing, roll gap control, pellet mill load optimization, and ATEX dust protection.
            </p>
          </div>

          <div className="space-y-6">
            {/* FAQ 1 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-amber-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>How does automated silo routing prevent cross-contamination in multi-grain storage plants?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Our automation architecture employs automated motorized distributor turn-heads, two-way diverter flap valves with magnetic position switches, and reverse-jet filter purging. The PLC enforces rigid software route interlocking: cross-conveyors, elevators, and slide gates cannot open until positive limit switch confirmation proves alignment with the target bin, eliminating wheat, barley, or GM/non-GM cross-contamination.
              </p>
            </div>

            {/* FAQ 2 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-amber-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>How do servomotor roll gap controls improve flour yield and extraction efficiency?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Traditional manual roll gap adjustments drift as rolls warm up or wear, resulting in coarse grinding or damaged starch. We integrate closed-loop motorized servo adjustments with micrometer resolution (+/- 0.01 mm). The system continuously correlates roll motor amperage with incoming grain flow, disengaging rolls automatically on feed interruption to prevent roll-to-roll clashing.
              </p>
            </div>

            {/* FAQ 3 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-amber-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>How does pellet mill load automation eliminate die blockages and maximize pellet quality?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                We deploy adaptive variable-frequency drive feeder screw regulation governing the feed rate into the conditioner and pellet die. The PLC monitors main drive motor kilowatt/amperage draw in real time, automatically trimming feed rate if motor load approaches 90% full load torque, while modulating conditioning steam pressure to maintain starch gelatinization at 82C to 88C, achieving Pellet Durability Index (PDI) above 95%.
              </p>
            </div>

            {/* FAQ 4 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-amber-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>What ATEX and DSEAR safeguards are implemented against combustible grain dust explosions?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Grain and flour milling environments are designated ATEX Zone 21 and Zone 22 dust hazards under DSEAR 2002. We engineer intrinsically safe Ex i hazard monitoring systems on bucket elevators and conveyors, including inductive speed sensors, belt misalignment switches, continuous bearing RTD temperature probes, flameless explosion relief vents, and high-speed pneumatic duct isolation flap valves.
              </p>
            </div>

            {/* FAQ 5 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-amber-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>How is micro-ingredient traceability maintained for animal feed manufacturing audits?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Our recipe management system interfaces barcode scanners on the manual tipping station and loss-in-weight micro-dosing feeders (+/- 0.1% accuracy). Every batch logs raw material lot codes, exact weighments, mix times, and liquid addition volumes directly into an encrypted SQL database, guaranteeing full compliance with UFAS (Universal Feed Assurance Scheme) and FEMAS traceability standards.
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
            Upgrade Your Grain Terminal or Mill to Precision Automation
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Speak directly with our senior bulk solids and grain milling automation engineers to evaluate silo routing retrofits, micro-ingredient dosing, or ATEX dust hazard upgrades.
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
              ATEX Zone 21/22 &amp; DSEAR Compliant
            </span>
            <span className="flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-amber-400" />
              Devon Workshop &amp; UK-Wide Field Service
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
