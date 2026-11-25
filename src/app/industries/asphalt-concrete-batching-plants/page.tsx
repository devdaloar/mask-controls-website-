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
  Truck,
  Droplets,
  Flame,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'Asphalt & Concrete Batching Automation | MASK Controls',
  description: 'High-precision aggregate weighing, twin-shaft mixer control, BS EN 206/13108 compliance, and batch ticketing SCADA for UK concrete and asphalt plants.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/asphalt-concrete-batching-plants/',
  },
  openGraph: {
    title: 'Asphalt & Concrete Batching Automation | MASK Controls',
    description: 'High-precision aggregate weighing, twin-shaft mixer control, BS EN 206/13108 compliance, and batch ticketing SCADA for UK concrete and asphalt plants.',
    url: 'https://maskcontrols.com/industries/asphalt-concrete-batching-plants/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/asphalt-concrete-batching-plants.jpg',
        width: 1200,
        height: 675,
        alt: 'Industrial concrete batching plant and asphalt continuous mixing tower automation system',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Asphalt & Concrete Batching Automation | MASK Controls',
    description: 'High-precision aggregate weighing, twin-shaft mixer control, BS EN 206/13108 compliance, and batch ticketing SCADA for UK concrete and asphalt plants.',
    images: ['https://maskcontrols.com/images/asphalt-concrete-batching-plants.jpg'],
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
          name: 'Asphalt & Concrete Batching Plants',
          item: 'https://maskcontrols.com/industries/asphalt-concrete-batching-plants/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/asphalt-concrete-batching-plants/#service',
      name: 'Asphalt & Concrete Batching Plant Automation',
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
      serviceType: 'Gravimetric Batching Controls, Mixer Sequencing & Automated Plant SCADA',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Concrete & Asphalt Processing Engineering Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'High-Speed Gravimetric Aggregate, Cement, and Liquid Admixture Dosing Systems',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Twin-Shaft Compulsory and Planetary Pan Mixer Sequence Interlocking',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Rotary Asphalt Drying Drum Burner Control and Bitumen Temperature Management',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'BS EN 206 and BS EN 13108 Compliant Automated Batch Ticketing and ERP SCADA',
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
          name: 'How does automatic aggregate moisture compensation maintain target water-cement (W/C) ratios in concrete batching?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Fluctuations in aggregate sand moisture dramatically alter batch consistency and slump. Our batching automation integrates digital microwave moisture sensors installed directly inside aggregate weigh hoppers or under-bin feeder gates, measuring moisture percentage at 25 readings per second. The PLC dynamically recalculates the exact dry aggregate target and automatically subtracts the surface water weight from the batched mixing water in real time, guaranteeing exact compliance with BS EN 206 water-cement (W/C) ratio specifications.',
          },
        },
        {
          '@type': 'Question',
          name: 'What weighing tolerances are mandated under BS EN 206 and BS EN 13108, and how are they achieved?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'British and European standards require tight gravimetric weighing tolerances: typically ±2% for total aggregates and ±1% for cementitious binders, water, and chemical admixtures. MASK Controls achieves this by deploying OIML R60 certified hermetically sealed stainless load cells paired with high-speed 24-bit delta-sigma weight transmitters. Intelligent self-learning inflight compensation algorithms predict and adjust for material falling in suspension between feeder shutoff and scale settling, eliminating over-dosing.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does rotary dryer drum burner automation optimize asphalt aggregate temperature and fuel consumption?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'In asphalt plants, aggregates must be dried and heated to between 140°C and 180°C without burning bitumen or wasting fuel oil/gas. Our control system monitors aggregate exit temperature via infrared pyrometers and exhaust baghouse gas temperatures with dual thermocouples. A cascade PID loop modulates the multi-fuel burner firing rate and exhaust draft damper in direct response to aggregate tonnage feed rates, preventing temperature overshoot, reducing thermal baghouse filter degradation, and saving up to 15% in fuel costs.',
          },
        },
        {
          '@type': 'Question',
          name: 'How are twin-shaft compulsory mixers interlocked for optimal homogenization and fast batch cycle times?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Twin-shaft paddle mixers require synchronized sequential charging to achieve rapid homogenization in under 30 seconds without motor overload. The PLC coordinates the sequential discharge of aggregates, pressurized water injection sprays, cement screws, and liquid chemical admixture dispensers. Motor current draw and hydraulic discharge door position feedback are monitored at 10 ms intervals, preventing discharge gate jamming and ensuring zero residual material buildup between consecutive batches.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does automated batch ticketing SCADA integrate with plant ERP and dispatch logistics systems?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Modern batching facilities cannot rely on manual paper delivery notes. Our SCADA architecture automatically records every component weight, moisture correction, mixing duration, batch timestamp, and truck fleet RFID ID into an immutable SQL database. Delivery tickets conforming to BS EN 206 / BS EN 13108 and Highways England MCHW specifications are printed automatically at the driver kiosk and synchronized via API with enterprise ERP, logistics, and quality assurance platforms.',
          },
        },
      ],
    },
  ],
};

export default function AsphaltConcreteBatchingPlantsPage() {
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
            src="/images/asphalt-concrete-batching-plants.jpg"
            alt="Industrial concrete batching plant and asphalt continuous mixing tower automation system"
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
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
                <Truck className="w-3.5 h-3.5 text-cyan-400" />
                <span>ASPHALT &amp; CONCRETE BATCHING AUTOMATION</span>
              </div>

              {/* Bold H1 */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                Asphalt &amp; Concrete Batching Plant Automation
              </h1>

              {/* Technical Metadata Line */}
              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Scale className="w-4 h-4 text-[#6DA7BF]" />
                  Gravimetric Dosing within &plusmn;0.5%
                </span>
                <span className="text-slate-500">•</span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#6DA7BF]" />
                  BS EN 206 &amp; BS EN 13108 Compliant
                </span>
                <span className="text-slate-500">•</span>
                <span className="flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-[#6DA7BF]" />
                  Dryer Drum Burner SCADA
                </span>
              </div>

              {/* Rich Introductory Paragraph */}
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                MASK Controls engineers robust, high-speed automation systems for continuous asphalt mixing towers, ready-mix concrete (RMC) plants, and precast manufacturing facilities. From multi-aggregate gravimetric hopper weighing and microwave sand moisture compensation to twin-shaft mixer sequencing, asphalt dryer drum burner modulation, and automated driver-kiosk ticketing SCADA, our systems guarantee strict compliance with BS EN 206 and BS EN 13108 standards.
              </p>

              {/* 4 KPI Metric Pill Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-center">
                  <div className="text-xl sm:text-2xl font-black text-[#6DA7BF]">&plusmn;0.5%</div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">Dosing Accuracy</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-center">
                  <div className="text-xl sm:text-2xl font-black text-[#6DA7BF]">240 m&sup3;/hr</div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">Plant Output Rating</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-center">
                  <div className="text-xl sm:text-2xl font-black text-[#6DA7BF]">100%</div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">Batch Traceability</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-center">
                  <div className="text-xl sm:text-2xl font-black text-[#6DA7BF]">&lt; 30 s</div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">Mixer Batch Cycle</div>
                </div>
              </div>

              {/* 2 Action CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-[#6DA7BF] hover:bg-[#5b95ad] text-slate-900 font-bold px-6 py-3.5 rounded-lg text-sm sm:text-base transition-colors shadow-lg shadow-cyan-900/20"
                >
                  <span>Schedule Technical Batching Consultation</span>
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
                    <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                      <Scale className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-base">Batching Automation Matrix</h3>
                      <p className="text-xs text-slate-400">Process Architecture &amp; Tolerances</p>
                    </div>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                    OIML R60 CLASS III
                  </span>
                </div>

                <dl className="space-y-3.5 text-xs">
                  <div className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Plant Configurations:</dt>
                    <dd className="text-white font-semibold text-right">Batch Asphalt Towers, Ready-Mix &amp; Precast</dd>
                  </div>
                  <div className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Weighing Tolerances:</dt>
                    <dd className="text-white font-semibold text-right">Aggregates &plusmn;2%, Cement/Water &plusmn;1% (OIML R60)</dd>
                  </div>
                  <div className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Moisture Compensation:</dt>
                    <dd className="text-white font-semibold text-right">Microwave Probes with Real-Time W/C Trim</dd>
                  </div>
                  <div className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Mixer Technologies:</dt>
                    <dd className="text-white font-semibold text-right">Twin-Shaft Compulsory, Planetary &amp; Pan Mixers</dd>
                  </div>
                  <div className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Thermal Management:</dt>
                    <dd className="text-white font-semibold text-right">Modulating Dryer Drum Burner &amp; Bitumen Heating</dd>
                  </div>
                  <div className="flex justify-between items-start gap-4">
                    <dt className="text-slate-400 font-medium">Standards Compliance:</dt>
                    <dd className="text-white font-semibold text-right">BS EN 206, BS EN 13108, Highways England MCHW</dd>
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Scale className="w-3.5 h-3.5" />
              <span>CORE CAPABILITIES</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              Precision Mixing &amp; Batching for Critical Infrastructure
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              Eliminating out-of-spec batches, accelerating mixer cycle times, and integrating end-to-end quality logging across asphalt and concrete manufacturing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Capability 1 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-7 hover:border-cyan-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-5 group-hover:bg-cyan-500/20 transition-colors">
                <Scale className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                Gravimetric Aggregate &amp; Binder Dosing Accuracy
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Inconsistent dosing ruins concrete slump and asphalt stability. We deploy hermetically sealed stainless load cells paired with high-speed 24-bit weight transmitters. Automated inflight compensation algorithms predict and correct for falling material in suspension, maintaining &plusmn;0.5% batch tolerance.
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Dynamic self-learning inflight compensation eliminating overfill and underfill errors</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Microwave sand moisture sensors automatically adjusting water-cement ratio in real time</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Dual-speed coarse/fine pneumatic gate and variable frequency drive screw feeder control</span>
                </li>
              </ul>
            </div>

            {/* Capability 2 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-7 hover:border-cyan-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-5 group-hover:bg-cyan-500/20 transition-colors">
                <RotateCw className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                Twin-Shaft Compulsory Mixer &amp; Discharge Sequencing
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Rapid homogenization without motor overload requires coordinated multi-component feeding. The automation system sequences dry mixing, pressurized water spray bar injection, cement entry, and chemical admixture dosing, followed by monitored hydraulic discharge door positioning.
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Optimized 30-second mixing cycles maximizing hourly cubic meter output</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Motor kW current curve tracking detecting slump consistency before mixer gate opening</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Proportional hydraulic discharge gate control preventing wet mix spillage into truck mixers</span>
                </li>
              </ul>
            </div>

            {/* Capability 3 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-7 hover:border-cyan-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-5 group-hover:bg-cyan-500/20 transition-colors">
                <Flame className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                Rotary Asphalt Dryer Drum &amp; Bitumen Tank Management
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Asphalt quality depends on heating stone aggregates to exact recipe temperatures (140&deg;C to 180&deg;C) without overheating the bitumen binder. We automate modulating multi-fuel burners, exhaust draft baghouses, and thermal oil bitumen storage tank temperature loops.
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Infrared pyrometer cascade control modulating drum burner based on aggregate discharge temp</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Differential pressure baghouse pulse-jet cleaning and exhaust fan VFD speed optimization</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Thermal oil circulating loop and electric immersion heater controls for bitumen storage tanks</span>
                </li>
              </ul>
            </div>

            {/* Capability 4 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-7 hover:border-cyan-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-5 group-hover:bg-cyan-500/20 transition-colors">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                Automated Batch Ticketing &amp; Enterprise ERP SCADA
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Manual paperwork creates billing bottlenecks and compliance risks. Our SCADA architecture pairs automated driver self-service kiosks and vehicle RFID tags with instant batch logging into SQL databases, producing cryptographically verifiable BS EN 206 delivery tickets.
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Automated driver weighbridge and load-out kiosk ticketing without operator intervention</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Full traceability linking truck ID, customer job site, mix design, and batch weights</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Seamless bidirectional API integration with SAP, Command Alkon, and logistics software</span>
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Cpu className="w-3.5 h-3.5" />
              <span>FIELD INSTRUMENTATION</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              Batching Plant Instrumentation &amp; Control Architecture
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              Precision weighing electronics, rugged environmental sensors, and fail-safe safety interlocks designed for continuous outdoor operation in abrasive environments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400">
                    <Scale className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white text-base">Weighing &amp; Dosing Sensors</h3>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed mb-4">
                  Certified load cells and fluid flowmeters delivering repeatable gravimetric precision under high vibration.
                </p>
                <dl className="space-y-3 text-xs">
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-cyan-300 font-semibold mb-0.5">OIML R60 Shear-Beam Load Cells:</dt>
                    <dd className="text-slate-400">IP68 hermetically sealed stainless cells on aggregate, cement, and water weigh hoppers.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-cyan-300 font-semibold mb-0.5">Microwave Moisture Transducers:</dt>
                    <dd className="text-slate-400">High-frequency digital sensors measuring aggregate sand surface water content at 25 Hz.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-cyan-300 font-semibold mb-0.5">Electromagnetic Water Flowmeters:</dt>
                    <dd className="text-slate-400">High-accuracy magnetic flowmeters measuring batch wash and mixing water with pulsed PLC inputs.</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400">
                    <Flame className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white text-base">Thermal &amp; Burner Telemetry</h3>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed mb-4">
                  Continuous process monitoring for asphalt drying drums, bitumen tanks, and baghouse filters.
                </p>
                <dl className="space-y-3 text-xs">
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-cyan-300 font-semibold mb-0.5">Non-Contact Infrared Pyrometers:</dt>
                    <dd className="text-slate-400">High-speed optical pyrometers tracking aggregate discharge temperatures from 50&deg;C to 250&deg;C.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-cyan-300 font-semibold mb-0.5">Baghouse Differential Transmitters:</dt>
                    <dd className="text-slate-400">Monitoring filter fabric pressure drop (Pa) to schedule compressed air reverse-pulse blowdown.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-cyan-300 font-semibold mb-0.5">Bitumen Radar Level &amp; Temp:</dt>
                    <dd className="text-slate-400">High-temperature radar level gauges and multi-point RTDs preventing tank overfill and binder burning.</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400">
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white text-base">Silo Safety &amp; Interlocking</h3>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed mb-4">
                  Safeguarding against dangerous silo over-pressurization, filter blinding, and conveyor pinch points.
                </p>
                <dl className="space-y-3 text-xs">
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-cyan-300 font-semibold mb-0.5">Silo Pressure Relief Valves &amp; Switches:</dt>
                    <dd className="text-slate-400">Mechanical spring relief valves with electronic limit switches interlocking tanker fill pinch valves.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-cyan-300 font-semibold mb-0.5">Continuous Dust Top-Mount Level:</dt>
                    <dd className="text-slate-400">Acoustic wave or guided wave radar tracking cement and pulverized fuel ash (PFA) levels accurately.</dd>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded border border-white/5">
                    <dt className="text-cyan-300 font-semibold mb-0.5">Safety PLCs &amp; Pull-Wire Loops:</dt>
                    <dd className="text-slate-400">Integrated SIL 2 / PLd functional safety covering mixer lid limit switches, skip hoists, and feed conveyors.</dd>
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Scale className="w-3.5 h-3.5" />
              <span>BENCHMARK COMPARISON</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              Manual / Legacy Batching vs MASK Automated SCADA
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              Why manual or outdated batching systems result in out-of-spec rejected loads and slow truck turnaround times, and how MASK Controls delivers consistent quality.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse bg-[#0B1526] rounded-xl overflow-hidden border border-white/10">
              <thead>
                <tr className="bg-white/5 border-b border-white/10 text-xs uppercase tracking-wider">
                  <th className="py-4 px-6 font-bold text-white w-1/4">Batching Engineering Parameter</th>
                  <th className="py-4 px-6 font-bold text-slate-400 w-3/8">Manual / Legacy Batch Controllers</th>
                  <th className="py-4 px-6 font-bold text-[#6DA7BF] w-3/8">MASK Automated Batching SCADA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-xs sm:text-sm">
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white flex items-center gap-2">
                    <Scale className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    <span>Dosing Tolerance &amp; Inflight Correction</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    Fixed cutoff points with &plusmn;5% error; material falling in suspension creates heavy cement over-dosing that cuts profit margins.
                  </td>
                  <td className="py-4 px-6 text-slate-200 bg-cyan-500/[0.03]">
                    <strong className="text-white">Dynamic 24-bit delta-sigma weighing (&plusmn;0.5% tolerance)</strong> with self-learning inflight algorithms saving thousands in raw cement.
                  </td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    <span>Sand Moisture &amp; Water-Cement (W/C)</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    Visual operator judgment; rainstorms cause watery mix with low compressive strength, failing site cube crush tests.
                  </td>
                  <td className="py-4 px-6 text-slate-200 bg-cyan-500/[0.03]">
                    <strong className="text-white">Real-time digital microwave moisture compensation</strong> automatically adjusting target water volume in real time to guarantee target W/C ratio.
                  </td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white flex items-center gap-2">
                    <Flame className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    <span>Asphalt Dryer Drum Thermal Control</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    Manual high/low burner switches; overheating burns bitumen binder while underheating leads to premature road surface rutting.
                  </td>
                  <td className="py-4 px-6 text-slate-200 bg-cyan-500/[0.03]">
                    <strong className="text-white">Infrared pyrometer cascade burner PID</strong> maintaining aggregate discharge temperature within &plusmn;2&deg;C and cutting fuel use by 15%.
                  </td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white flex items-center gap-2">
                    <RotateCw className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    <span>Mixer Cycle Speed &amp; Output</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    Sluggish 60 to 90 second batch cycles; manual component addition causes mixer motor thermal trips and long truck queues.
                  </td>
                  <td className="py-4 px-6 text-slate-200 bg-cyan-500/[0.03]">
                    <strong className="text-white">Synchronized sub-30 second mixing cycles</strong> with motor current curve slump profiling and high-speed hydraulic discharge gates.
                  </td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white flex items-center gap-2">
                    <FileCheck2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    <span>Quality Compliance &amp; Ticketing</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    Handwritten or basic dot-matrix tickets; zero digital audit trail, leading to customer disputes and audit non-compliance.
                  </td>
                  <td className="py-4 px-6 text-slate-200 bg-cyan-500/[0.03]">
                    <strong className="text-white">Automated RFID self-service driver kiosk</strong> generating BS EN 206 / BS EN 13108 tickets with cloud ERP data synchronization.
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>REGULATORY COMPLIANCE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              Construction Materials Quality &amp; Safety Codes
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              Our engineering systems satisfy the demanding quality standards enforced by UK major infrastructure clients and highway authorities.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-colors">
              <div className="text-[#6DA7BF] font-black text-lg mb-2">BS EN 206</div>
              <h4 className="text-white font-bold text-sm mb-2">Concrete Specification</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Mandatory standard for ready-mix concrete production, setting legal tolerances on batch weighing, water-cement ratios, and compressive strength class conformity.
              </p>
            </div>

            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-colors">
              <div className="text-[#6DA7BF] font-black text-lg mb-2">BS EN 13108</div>
              <h4 className="text-white font-bold text-sm mb-2">Bituminous Mixtures</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                European quality standard for asphalt concrete, stone mastic asphalt, and hot rolled asphalt, specifying temperature windows and binder content limits.
              </p>
            </div>

            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-colors">
              <div className="text-[#6DA7BF] font-black text-lg mb-2">Highways MCHW</div>
              <h4 className="text-white font-bold text-sm mb-2">Manual of Contract Documents</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Adherence to Series 800 (Road Pavements) and Series 1000 (Structures) ensuring asphalt and concrete batches pass National Highways quality testing.
              </p>
            </div>

            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-colors">
              <div className="text-[#6DA7BF] font-black text-lg mb-2">DSEAR &amp; ATEX Zone 22</div>
              <h4 className="text-white font-bold text-sm mb-2">Silo Dust &amp; Bitumen Safety</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Combustible filler dust explosion prevention and bitumen vapor management, incorporating certified pressure relief, venting, and level interlocks.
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>TECHNICAL FAQS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              Detailed technical answers regarding aggregate moisture compensation, BS EN 206 weighing tolerances, and automated batch ticketing.
            </p>
          </div>

          <div className="space-y-6">
            {/* FAQ 1 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>How does automatic aggregate moisture compensation maintain target water-cement (W/C) ratios in concrete batching?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Fluctuations in aggregate sand moisture dramatically alter batch consistency and slump. Our batching automation integrates digital microwave moisture sensors installed directly inside aggregate weigh hoppers or under-bin feeder gates, measuring moisture percentage at 25 readings per second. The PLC dynamically recalculates the exact dry aggregate target and automatically subtracts the surface water weight from the batched mixing water in real time, guaranteeing exact compliance with BS EN 206 water-cement (W/C) ratio specifications.
              </p>
            </div>

            {/* FAQ 2 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>What weighing tolerances are mandated under BS EN 206 and BS EN 13108, and how are they achieved?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                British and European standards require tight gravimetric weighing tolerances: typically &plusmn;2% for total aggregates and &plusmn;1% for cementitious binders, water, and chemical admixtures. MASK Controls achieves this by deploying OIML R60 certified hermetically sealed stainless load cells paired with high-speed 24-bit delta-sigma weight transmitters. Intelligent self-learning inflight compensation algorithms predict and adjust for material falling in suspension between feeder shutoff and scale settling, eliminating over-dosing.
              </p>
            </div>

            {/* FAQ 3 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>How does rotary dryer drum burner automation optimize asphalt aggregate temperature and fuel consumption?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                In asphalt plants, aggregates must be dried and heated to between 140&deg;C and 180&deg;C without burning bitumen or wasting fuel oil/gas. Our control system monitors aggregate exit temperature via infrared pyrometers and exhaust baghouse gas temperatures with dual thermocouples. A cascade PID loop modulates the multi-fuel burner firing rate and exhaust draft damper in direct response to aggregate tonnage feed rates, preventing temperature overshoot, reducing thermal baghouse filter degradation, and saving up to 15% in fuel costs.
              </p>
            </div>

            {/* FAQ 4 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>How are twin-shaft compulsory mixers interlocked for optimal homogenization and fast batch cycle times?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Twin-shaft paddle mixers require synchronized sequential charging to achieve rapid homogenization in under 30 seconds without motor overload. The PLC coordinates the sequential discharge of aggregates, pressurized water injection sprays, cement screws, and liquid chemical admixture dispensers. Motor current draw and hydraulic discharge door position feedback are monitored at 10 ms intervals, preventing discharge gate jamming and ensuring zero residual material buildup between consecutive batches.
              </p>
            </div>

            {/* FAQ 5 */}
            <div className="bg-[#0B1526] border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>How does automated batch ticketing SCADA integrate with plant ERP and dispatch logistics systems?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Modern batching facilities cannot rely on manual paper delivery notes. Our SCADA architecture automatically records every component weight, moisture correction, mixing duration, batch timestamp, and truck fleet RFID ID into an immutable SQL database. Delivery tickets conforming to BS EN 206 / BS EN 13108 and Highways England MCHW specifications are printed automatically at the driver kiosk and synchronized via API with enterprise ERP, logistics, and quality assurance platforms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: BOTTOM ENTERPRISE CTA
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-[#0A1628] to-[#060D17] text-white border-t border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-cyan-500/5 backdrop-blur-3xl" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
            <Truck className="w-3.5 h-3.5 text-cyan-400" />
            <span>UK CONCRETE &amp; ASPHALT BATCHING ENGINEERING</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Ready to Accelerate Batch Cycles &amp; Guarantee Spec Compliance?
          </h2>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Speak directly with our senior batching plant automation engineers to discuss your ready-mix, precast, or asphalt tower upgrade. Turnkey electrical panels, load cell dosing, and SCADA ticketing.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#6DA7BF] hover:bg-[#5b95ad] text-slate-900 font-bold px-8 py-4 rounded-lg text-sm sm:text-base transition-colors shadow-lg shadow-cyan-900/30"
            >
              <span>Consult a Batching Systems Engineer</span>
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
              24/7 Batch Plant Emergency Breakdown Support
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
