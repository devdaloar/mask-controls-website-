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
  TreePine,
  Trees,
  Thermometer,
  Droplets,
  Flame,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'Sawmill & Timber Kiln Automation | MASK Controls',
  description: 'High-yield sawmill automation, 3D laser log scanning, servo bandsaw setworks, timber drying kiln SCADA, and ATEX wood dust safety for UK timber mills.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/timber-processing-sawmills-kiln-drying/',
  },
  openGraph: {
    title: 'Sawmill & Timber Kiln Automation | MASK Controls',
    description: 'High-yield sawmill automation, 3D laser log scanning, servo bandsaw setworks, timber drying kiln SCADA, and ATEX wood dust safety for UK timber mills.',
    url: 'https://maskcontrols.com/industries/timber-processing-sawmills-kiln-drying/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/timber-processing-sawmills-kiln-drying.jpg',
        width: 1200,
        height: 675,
        alt: 'High-speed automated sawmill timber processing line and lumber drying kiln control facility',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sawmill & Timber Kiln Automation | MASK Controls',
    description: 'High-yield sawmill automation, 3D laser log scanning, servo bandsaw setworks, timber drying kiln SCADA, and ATEX wood dust safety for UK timber mills.',
    images: ['https://maskcontrols.com/images/timber-processing-sawmills-kiln-drying.jpg'],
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
          name: 'Timber Processing, Sawmills & Kiln Drying',
          item: 'https://maskcontrols.com/industries/timber-processing-sawmills-kiln-drying/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/timber-processing-sawmills-kiln-drying/#service',
      name: 'Timber Processing, Sawmills & Kiln Drying Automation',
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
      serviceType: 'Sawmill Control Systems, 3D Laser Setworks & Timber Kiln SCADA Automation',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Sawmill & Wood Processing Engineering Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Real-Time 3D Laser Log Geometry Scanning and High-Speed Cant Breakdown Optimization',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Servo-Hydraulic Bandsaw Setworks and Multi-Rip Edger Precision Positioning',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Timber Drying Kiln Equilibrium Moisture Content (EMC) and Psychrometric SCADA',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'ATEX Zone 20/21 Wood Dust Pneumatic Extraction and Optical Spark Extinguishing Systems',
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
          name: 'How does 3D laser log scanning and real-time cant breakdown increase timber recovery yields?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'As raw logs travel through the infeed line at up to 180 m/min, dual or quad multi-angle laser profile scanners capture high-density 3D geometric point clouds measuring taper, sweep, curvature, and ovality. The optimization PLC executes mathematical breakdown algorithms in under 50 ms to compute the highest-value cutting pattern (cants, sideboards, and battens). Servo-hydraulic setworks instantly reposition the bandsaw blades and chipper heads to within ±0.2 mm, boosting total volumetric timber recovery by 8% to 15%.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does equilibrium moisture content (EMC) cascade control prevent warping and case-hardening in timber kilns?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Drying timber too fast creates severe internal tensile stresses leading to surface checking, honeycomb splitting, and case-hardening; drying too slow promotes fungal staining and wastes boiler steam. Our kiln automation system continuously measures wood core moisture, wet-bulb and dry-bulb psychrometric temperatures, and wood surface equilibrium moisture content (EMC). Cascade PID algorithms modulate reversible axial circulation fans, steam heating valves, and fresh-air exhaust dampers to maintain the exact gradient between wood core and surface moisture throughout drying schedules.',
          },
        },
        {
          '@type': 'Question',
          name: 'What safety mechanisms protect high-speed sawmill equipment under BS EN 1807-1 and BS EN ISO 13849-1?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Primary breakdown bandmills, twin-shaft circular saws, and high-speed resaws involve massive kinetic energies and blade velocities exceeding 50 m/s. We engineer Cat 4 / PLe safety systems incorporating mechanical guard interlocks with solenoid-guard locking, zero-speed motion sensors that prevent guard release until saw arbors come to a complete mechanical stop, dynamic DC injection or regenerative motor braking, and integrated pull-wire emergency stops across operator walkways.',
          },
        },
        {
          '@type': 'Question',
          name: 'How are explosive wood dust hazards mitigated in compliance with ATEX and DSEAR regulations?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'High-speed saw cutting, planing, and sanding generate fine combustible wood dust classified as St 1 or St 2 explosive dusts. In accordance with ATEX Zone 20/21/22 requirements, our control systems monitor extraction duct static differential pressure and pneumatic transport air velocity (ensuring a minimum of 20 m/s to prevent dust settling). Optical infrared spark sensors detect glowing embers in ductwork, triggering microsecond high-speed water mist extinguishing nozzles and rapid abort gates before embers reach baghouse filtration units.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does in-line dielectric moisture measurement integrate with automated green and dry sorting lines?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'On the sorting line, boards pass over high-frequency dielectric or non-contact microwave moisture sensors at rates up to 200 lugs per minute. The system reads core moisture content (from 6% to over 30%) and cross-checks dimensional thickness via optical laser displacement sensors. The PLC assigns a tracking identity to each board, actuating high-speed pneumatic tipple gates to drop pieces into designated sorting bins based on structural grade (e.g., C16 vs C24), moisture tier, and cross-section dimensions.',
          },
        },
      ],
    },
  ],
};

export default function TimberProcessingSawmillsKilnDryingPage() {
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
            src="/images/timber-processing-sawmills-kiln-drying.jpg"
            alt="High-speed automated sawmill timber processing line and lumber drying kiln control facility"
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
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold uppercase tracking-wider">
                <TreePine className="w-3.5 h-3.5 text-emerald-400" />
                <span>SAWMILL &amp; TIMBER PROCESSING AUTOMATION</span>
              </div>

              {/* Bold H1 */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                Timber Processing, Sawmills &amp; Kiln Drying Automation
              </h1>

              {/* Technical Metadata Line */}
              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Cog className="w-4 h-4 text-[#6DA7BF]" />
                  3D Laser Scanning &amp; Servo Setworks
                </span>
                <span className="text-slate-500">•</span>
                <span className="flex items-center gap-1.5">
                  <Droplets className="w-4 h-4 text-[#6DA7BF]" />
                  Kiln EMC Moisture Cascade Control
                </span>
                <span className="text-slate-500">•</span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#6DA7BF]" />
                  ATEX Dust &amp; Spark Extinguishing
                </span>
              </div>

              {/* Rich Introductory Paragraph */}
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                MASK Controls delivers turnkey electrical control panels, motion architectures, and supervisory SCADA for primary log breakdown mills, high-speed secondary edgers, timber sorting bins, and lumber drying kilns. Built for UK forestry processors and structural timber sawmills, our systems integrate 3D geometric laser log scanning with sub-millimeter servo setworks, in-line dielectric moisture grading, psychrometric equilibrium moisture content (EMC) kiln drying schedules, and ATEX-certified combustible wood dust explosion safety.
              </p>

              {/* 4 KPI Metric Pill Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-center">
                  <div className="text-xl sm:text-2xl font-black text-[#6DA7BF]">&plusmn;0.2 mm</div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">Setwork Positioning</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-center">
                  <div className="text-xl sm:text-2xl font-black text-[#6DA7BF]">180 m/min</div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">Line Feed Rate</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-center">
                  <div className="text-xl sm:text-2xl font-black text-[#6DA7BF]">Cat 4 / PLe</div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">Machine Safety Loop</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-center">
                  <div className="text-xl sm:text-2xl font-black text-[#6DA7BF]">10-12%</div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">Target Kiln Moisture</div>
                </div>
              </div>

              {/* 2 Action CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-[#6DA7BF] hover:bg-[#5b95ad] text-slate-900 font-bold px-6 py-3.5 rounded-lg text-sm sm:text-base transition-colors shadow-lg shadow-cyan-900/20"
                >
                  <span>Schedule Technical Sawmill Consultation</span>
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
                    <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                      <Trees className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-base">Sawmill Automation Matrix</h3>
                      <p className="text-xs text-slate-400">Processing Architecture &amp; Standards</p>
                    </div>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    HIGH YIELD
                  </span>
                </div>

                <dl className="space-y-3.5 text-xs">
                  <div className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Log Breakdown Speed:</dt>
                    <dd className="text-white font-semibold text-right">Up to 180 m/min with 3D Laser Scanning</dd>
                  </div>
                  <div className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Bandsaw Positioning:</dt>
                    <dd className="text-white font-semibold text-right">Servo-Hydraulic Linear Encoders within &plusmn;0.2 mm</dd>
                  </div>
                  <div className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Kiln Drying Control:</dt>
                    <dd className="text-white font-semibold text-right">Equilibrium Moisture Content (EMC) Cascades</dd>
                  </div>
                  <div className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Wood Dust Safety:</dt>
                    <dd className="text-white font-semibold text-right">ATEX Zone 20/21 Spark Detection &amp; Extinguishing</dd>
                  </div>
                  <div className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Lumber Sorter Rates:</dt>
                    <dd className="text-white font-semibold text-right">200 Lugs/Min In-Line Dielectric Moisture Sorting</dd>
                  </div>
                  <div className="flex justify-between items-start gap-4">
                    <dt className="text-slate-400 font-medium">Safety Directives:</dt>
                    <dd className="text-white font-semibold text-right">BS EN ISO 13849-1 Cat 4 / PLe, BS EN 1807-1, DSEAR</dd>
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <TreePine className="w-3.5 h-3.5" />
              <span>CORE CAPABILITIES</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              High-Recovery Automation from Raw Log to Kiln-Dried Timber
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              Maximizing timber recovery recovery percentages, eliminating downtime on heavy saw lines, and ensuring defect-free kiln drying through closed-loop process automation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Capability 1 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-7 hover:border-emerald-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-5 group-hover:bg-emerald-500/20 transition-colors">
                <Cog className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                3D Laser Log Scanning &amp; Servo Bandmill Setworks
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Raw logs exhibit significant taper, ovality, and curvature. Our 3D laser profilers capture high-resolution cross-sections at up to 180 m/min, allowing optimization algorithms to calculate the exact cant breakdown solution in milliseconds. Servo-hydraulic linear actuators position bandsaws and chipper heads to within &plusmn;0.2 mm.
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Sub-50 ms mathematical optimization boosting timber recovery yields by 8% to 15%</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Magnetostrictive linear transducers with closed-loop servo valve positioning to &plusmn;0.2 mm</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Dynamic saw blade strain monitoring and automatic feed speed derating under knot load surges</span>
                </li>
              </ul>
            </div>

            {/* Capability 2 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-7 hover:border-emerald-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-5 group-hover:bg-emerald-500/20 transition-colors">
                <Sliders className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                High-Speed Sorting Bins &amp; In-Line Moisture Grading
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Green and dry lumber must be sorted rapidly by thickness, width, length, and moisture level. We automate lug loaders, overhead drop-sorter tipple trays, and bin lowering chains operating at up to 200 lugs per minute, integrated with non-contact dielectric moisture sensors.
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>High-speed optical laser board dimension verification and cup/bow/spring defect scanning</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Continuous in-line dielectric core moisture measurement sorting boards into drying tiers</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Automated bin package discharge to hydraulic indexing stackers and stickering systems</span>
                </li>
              </ul>
            </div>

            {/* Capability 3 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-7 hover:border-emerald-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-5 group-hover:bg-emerald-500/20 transition-colors">
                <Droplets className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                Timber Kiln EMC Cascades &amp; Psychrometric Drying SCADA
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Improper drying leads to case-hardening, surface checking, and distorted structural timbers. Our kiln automation system controls reversible circulation fans, proportional steam heating valves, spray humidifiers, and exhaust venting based on real-time Equilibrium Moisture Content (EMC) calculations.
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Dual psychrometric wet/dry bulb PT100 sensors and core electrode resistance probes</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Cascade PID schedule management preventing internal stress buildup and case-hardening</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>VFD-driven reversible fan airflow control optimizing electrical consumption and uniform drying</span>
                </li>
              </ul>
            </div>

            {/* Capability 4 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-7 hover:border-emerald-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-5 group-hover:bg-emerald-500/20 transition-colors">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                ATEX Wood Dust Safety &amp; Machine Guard Interlocking
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Sawmilling generates explosive wood dust atmospheres and high mechanical hazard risks. We integrate ATEX Zone 20/21/22 spark detection and extinguishing systems into pneumatic ductwork, paired with BS EN ISO 13849-1 Cat 4 / PLe safety PLCs and zero-speed arbor rotation interlocking.
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Optical infrared spark detectors triggering microsecond water fog extinguishing nozzles</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Pneumatic dust transport velocity monitoring ensuring minimum 20 m/s flow to prevent duct fallout</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Fail-safe solenoid guard locking with standstill motion detection compliant with BS EN 1807-1</span>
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Cpu className="w-3.5 h-3.5" />
              <span>FIELD INSTRUMENTATION</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              Sawmill Instrumentation &amp; Control Architecture
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              Deterministic servo motion, multi-spectral vision sensors, and networked PLC platforms built to withstand severe shock vibration and outdoor timber yard conditions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                    <Activity className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white text-base">Scanning &amp; Servo Feedback</h3>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed mb-4">
                  Delivering microsecond geometric telemetry and sub-millimeter positional control on heavy machinery.
                </p>
                <dl className="space-y-3 text-xs">
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-emerald-300 font-semibold mb-0.5">3D Multi-Laser Geometric Scanners:</dt>
                    <dd className="text-slate-400">High-speed triangulating lasers capturing 3D point cloud profiles at 2,000 scans per second.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-emerald-300 font-semibold mb-0.5">Magnetostrictive Linear Encoders:</dt>
                    <dd className="text-slate-400">Vibration-immune non-contact position transducers mounted inside hydraulic cylinders with 5 &mu;m resolution.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-emerald-300 font-semibold mb-0.5">Blade Strain &amp; Temp Monitors:</dt>
                    <dd className="text-slate-400">Continuous strain gauge telemetry on bandmill tensioning systems detecting thermal expansion and blade wander.</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                    <Droplets className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white text-base">Moisture &amp; Kiln Sensors</h3>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed mb-4">
                  High-precision moisture instrumentation ensuring structural compliance with BS EN 14298 drying standards.
                </p>
                <dl className="space-y-3 text-xs">
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-emerald-300 font-semibold mb-0.5">In-Line Dielectric Microwave Probes:</dt>
                    <dd className="text-slate-400">Non-contact high-frequency moisture sensors tracking core timber moisture from 6% to 35% on moving boards.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-emerald-300 font-semibold mb-0.5">Psychrometric Wet/Dry Bulb Stations:</dt>
                    <dd className="text-slate-400">Precision PT100 temperature sensors with wick water reservoirs measuring relative humidity in drying kilns.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-emerald-300 font-semibold mb-0.5">Electrode Resistance Core Sensors:</dt>
                    <dd className="text-slate-400">Stainless steel invasive pins embedded in sample timber boards providing direct internal moisture telemetry.</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white text-base">Safety &amp; ATEX Spark Systems</h3>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed mb-4">
                  Safeguarding plant personnel and preventing devastating fires in pneumatic sawdust extraction lines.
                </p>
                <dl className="space-y-3 text-xs">
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-emerald-300 font-semibold mb-0.5">Infrared Optical Spark Detectors:</dt>
                    <dd className="text-slate-400">Flush-mounted ATEX Zone 20 sensors detecting moving sparks and glowing particles within 5 milliseconds.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-emerald-300 font-semibold mb-0.5">Ultra-Fast Water Mist Deluge Valves:</dt>
                    <dd className="text-slate-400">Solenoid-actuated fog nozzles creating a dense water curtain to extinguish sparks without clogging ductwork.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-emerald-300 font-semibold mb-0.5">Safety PLCs &amp; Solenoid Trapped Keys:</dt>
                    <dd className="text-slate-400">Integrated SIL 3 / PLe controllers with zero-speed arbor interlocks preventing guard opening during blade spin-down.</dd>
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Scale className="w-3.5 h-3.5" />
              <span>BENCHMARK COMPARISON</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              Generic Sawmill Controls vs MASK High-Yield Automation
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              Why outdated sawmills suffer from low recovery yields, uneven drying degrade, and safety compliance vulnerabilities, and how MASK Controls transforms operations.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse bg-[#0B1526] rounded-xl overflow-hidden border border-white/10">
              <thead>
                <tr className="bg-white/5 border-b border-white/10 text-xs uppercase tracking-wider">
                  <th className="py-4 px-6 font-bold text-white w-1/4">Sawmill Engineering Parameter</th>
                  <th className="py-4 px-6 font-bold text-slate-400 w-3/8">Generic / Legacy Sawmill Systems</th>
                  <th className="py-4 px-6 font-bold text-[#6DA7BF] w-3/8">MASK High-Yield Timber Automation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-xs sm:text-sm">
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white flex items-center gap-2">
                    <TreePine className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Log Breakdown &amp; Recovery Yield</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    Manual operator eye estimation or basic 1D photo-eye sizing; fixed cut patterns cause massive fiber loss and sub-optimal lumber value.
                  </td>
                  <td className="py-4 px-6 text-slate-200 bg-emerald-500/[0.03]">
                    <strong className="text-white">Real-time 3D laser geometric profile optimization</strong> computing highest-value cant patterns in under 50 ms, increasing recovery by 8% to 15%.
                  </td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white flex items-center gap-2">
                    <Cog className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Bandsaw Setwork Accuracy</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    Mechanical stops and open-loop hydraulic cylinders; positional drift of &plusmn;2 mm requires excessive planing allowances.
                  </td>
                  <td className="py-4 px-6 text-slate-200 bg-emerald-500/[0.03]">
                    <strong className="text-white">Closed-loop servo-hydraulic positioning (&plusmn;0.2 mm)</strong> with magnetostrictive linear encoders and dynamic saw strain derating.
                  </td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Kiln Drying Quality &amp; Stress</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    Fixed timer-based heating cycles; boards suffer from case-hardening, surface checks, and wide moisture standard deviation (&plusmn;5%).
                  </td>
                  <td className="py-4 px-6 text-slate-200 bg-emerald-500/[0.03]">
                    <strong className="text-white">Closed-loop Equilibrium Moisture Content (EMC) cascades</strong> regulating fan speed, steam, and vents to achieve uniform 10% to 12% moisture (&plusmn;1%).
                  </td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Wood Dust Explosion Safety</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    Unmonitored dust extraction ducts; sparks from saw blade tooth impact travel directly to baghouse filters, causing catastrophic dust explosions.
                  </td>
                  <td className="py-4 px-6 text-slate-200 bg-emerald-500/[0.03]">
                    <strong className="text-white">ATEX Zone 20/21 infrared spark detection</strong> with microsecond water fog deluge extinguishing and high-speed mechanical abort gates.
                  </td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Machine Safety &amp; Guard Interlocks</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    Standard mechanical microswitches; guards can be bypassed while massive bandsaw flywheels are still coasting to a stop.
                  </td>
                  <td className="py-4 px-6 text-slate-200 bg-emerald-500/[0.03]">
                    <strong className="text-white">Cat 4 / PLe safety logic with standstill zero-speed detection</strong>, dynamic DC braking, and solenoid-guard locking compliant with BS EN 1807-1.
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>REGULATORY COMPLIANCE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              Timber Machinery Safety &amp; Environmental Codes
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              Our engineering systems are built to satisfy the stringent requirements enforced by the Health and Safety Executive (HSE) and UK timber industry standards.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-emerald-500/30 transition-colors">
              <div className="text-[#6DA7BF] font-black text-lg mb-2">BS EN 1807-1</div>
              <h4 className="text-white font-bold text-sm mb-2">Bandsaw Machinery Safety</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Specific safety mandates for woodworking bandmilling machines covering run-down braking, blade containment guards, and powered feed hold-down interlocks.
              </p>
            </div>

            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-emerald-500/30 transition-colors">
              <div className="text-[#6DA7BF] font-black text-lg mb-2">BS EN ISO 13849-1</div>
              <h4 className="text-white font-bold text-sm mb-2">Functional Safety Cat 4 / PLe</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Dual-channel cross-monitored safety relays, Safety PLCs, and fail-safe solenoid guard locking eliminating single-point failure risks on high-speed saw arbors.
              </p>
            </div>

            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-emerald-500/30 transition-colors">
              <div className="text-[#6DA7BF] font-black text-lg mb-2">DSEAR &amp; ATEX Zone 20</div>
              <h4 className="text-white font-bold text-sm mb-2">Combustible Wood Dust</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Mitigation of fine wood flour explosion hazards inside extraction ducts, cyclone separators, and baghouses through spark detection and flameless venting.
              </p>
            </div>

            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-emerald-500/30 transition-colors">
              <div className="text-[#6DA7BF] font-black text-lg mb-2">BS EN 14298</div>
              <h4 className="text-white font-bold text-sm mb-2">Drying Quality Assessment</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Strict verification of target moisture content, moisture gradient limits, and case-hardening absence required for structural C16 and C24 construction timber.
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>TECHNICAL FAQS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              Detailed technical answers regarding 3D laser log breakdown, timber kiln EMC moisture control, and ATEX wood dust protection.
            </p>
          </div>

          <div className="space-y-6">
            {/* FAQ 1 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-emerald-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>How does 3D laser log scanning and real-time cant breakdown increase timber recovery yields?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                As raw logs travel through the infeed line at up to 180 m/min, dual or quad multi-angle laser profile scanners capture high-density 3D geometric point clouds measuring taper, sweep, curvature, and ovality. The optimization PLC executes mathematical breakdown algorithms in under 50 ms to compute the highest-value cutting pattern (cants, sideboards, and battens). Servo-hydraulic setworks instantly reposition the bandsaw blades and chipper heads to within &plusmn;0.2 mm, boosting total volumetric timber recovery by 8% to 15%.
              </p>
            </div>

            {/* FAQ 2 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-emerald-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>How does equilibrium moisture content (EMC) cascade control prevent warping and case-hardening in timber kilns?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Drying timber too fast creates severe internal tensile stresses leading to surface checking, honeycomb splitting, and case-hardening; drying too slow promotes fungal staining and wastes boiler steam. Our kiln automation system continuously measures wood core moisture, wet-bulb and dry-bulb psychrometric temperatures, and wood surface equilibrium moisture content (EMC). Cascade PID algorithms modulate reversible axial circulation fans, steam heating valves, and fresh-air exhaust dampers to maintain the exact gradient between wood core and surface moisture throughout drying schedules.
              </p>
            </div>

            {/* FAQ 3 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-emerald-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>What safety mechanisms protect high-speed sawmill equipment under BS EN 1807-1 and BS EN ISO 13849-1?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Primary breakdown bandmills, twin-shaft circular saws, and high-speed resaws involve massive kinetic energies and blade velocities exceeding 50 m/s. We engineer Cat 4 / PLe safety systems incorporating mechanical guard interlocks with solenoid-guard locking, zero-speed motion sensors that prevent guard release until saw arbors come to a complete mechanical stop, dynamic DC injection or regenerative motor braking, and integrated pull-wire emergency stops across operator walkways.
              </p>
            </div>

            {/* FAQ 4 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-emerald-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>How are explosive wood dust hazards mitigated in compliance with ATEX and DSEAR regulations?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                High-speed saw cutting, planing, and sanding generate fine combustible wood dust classified as St 1 or St 2 explosive dusts. In accordance with ATEX Zone 20/21/22 requirements, our control systems monitor extraction duct static differential pressure and pneumatic transport air velocity (ensuring a minimum of 20 m/s to prevent dust settling). Optical infrared spark sensors detect glowing embers in ductwork, triggering microsecond high-speed water mist extinguishing nozzles and rapid abort gates before embers reach baghouse filtration units.
              </p>
            </div>

            {/* FAQ 5 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-emerald-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>How does in-line dielectric moisture measurement integrate with automated green and dry sorting lines?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                On the sorting line, boards pass over high-frequency dielectric or non-contact microwave moisture sensors at rates up to 200 lugs per minute. The system reads core moisture content (from 6% to over 30%) and cross-checks dimensional thickness via optical laser displacement sensors. The PLC assigns a tracking identity to each board, actuating high-speed pneumatic tipple gates to drop pieces into designated sorting bins based on structural grade (e.g., C16 vs C24), moisture tier, and cross-section dimensions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: BOTTOM ENTERPRISE CTA
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-[#0A1628] to-[#060D17] text-white border-t border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-emerald-500/5 backdrop-blur-3xl" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold uppercase tracking-wider">
            <TreePine className="w-3.5 h-3.5 text-emerald-400" />
            <span>UK SAWMILL &amp; TIMBER PROCESSING AUTOMATION</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Ready to Maximize Recovery Yields &amp; Kiln Drying Precision?
          </h2>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Speak directly with our senior sawmill and thermal automation engineers to discuss your bandsaw setworks, lumber sorting lines, or drying kiln SCADA upgrades. Turnkey electrical panels, motion control, and safety.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#6DA7BF] hover:bg-[#5b95ad] text-slate-900 font-bold px-8 py-4 rounded-lg text-sm sm:text-base transition-colors shadow-lg shadow-cyan-900/30"
            >
              <span>Consult a Sawmill Systems Engineer</span>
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
              24/7 Heavy Sawmill Emergency Breakdown Support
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
