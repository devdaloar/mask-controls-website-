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
  Droplets,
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
  Pipette,
  Waves,
  Timer,
  FileSpreadsheet,
} from 'lucide-react';

/* =========================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================= */
export const metadata: Metadata = {
  title: 'Industrial Wastewater Automation UK | MASK Controls',
  description: 'Automated DAF plant controls, pH neutralization, chemical dosing, sludge dewatering, and EA consent compliance SCADA for UK industrial effluent plants.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/industrial-wastewater-effluent-treatment/',
  },
  openGraph: {
    title: 'Industrial Wastewater Automation UK | MASK Controls',
    description: 'Automated DAF plant controls, pH neutralization, chemical dosing, sludge dewatering, and EA consent compliance SCADA for UK industrial effluent plants.',
    url: 'https://maskcontrols.com/industries/industrial-wastewater-effluent-treatment/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/industrial-wastewater-effluent-treatment.jpg',
        width: 1200,
        height: 675,
        alt: 'Industrial wastewater treatment plant with automated dissolved air flotation and chemical dosing systems',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Industrial Wastewater Automation UK | MASK Controls',
    description: 'Automated DAF plant controls, pH neutralization, chemical dosing, sludge dewatering, and EA consent compliance SCADA for UK industrial effluent plants.',
    images: ['https://maskcontrols.com/images/industrial-wastewater-effluent-treatment.jpg'],
  },
};

/* =========================================
   STRUCTURED DATA (JSON-LD)
   ========================================= */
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
          name: 'Water & Utilities Automation',
          item: 'https://maskcontrols.com/industries/water-utilities-automation-solutions/',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Industrial Wastewater & Effluent Treatment',
          item: 'https://maskcontrols.com/industries/industrial-wastewater-effluent-treatment/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/industrial-wastewater-effluent-treatment/#service',
      name: 'Industrial Wastewater & Effluent Treatment Automation',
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
      serviceType: 'Dissolved Air Flotation Controls, pH Neutralization Skids & MCERTS Effluent Monitoring',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Effluent Treatment Automation Engineering Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Dissolved Air Flotation (DAF) Saturator Pressure & Chemical Coagulation Automation',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Dual-Stage Non-Linear Titration pH Neutralization Skids & Reagent Dosing',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Decanter Centrifuge & Recessed Membrane Filter Press Sludge Dewatering Controls',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'MCERTS Certified Trade Effluent Outfall Telemetry & Automated Containment Divert',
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
          name: 'How does non-linear PID control handle severe industrial pH swings without overshoot?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Because the pH logarithmic titration curve is extremely steep around neutral pH 7.0, conventional linear PID controllers either oscillate wildly or react too sluggishly during high acid/alkali shock loads. We implement dual-stage neutralization tanks with variable gain scheduling algorithms. The PLC applies aggressive reagent dosing in Tank 1 to bring wild pH (pH 2 or 12) to an intermediate buffer range (pH 5 to 9), followed by fine micro-dosing in Tank 2, achieving stable discharge within +/- 0.1 pH of consent limits.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do automated DAF controls optimize chemical flocculation and reduce polymer waste?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Our automation architecture monitors raw effluent turbidity and influent flow rate via electromagnetic flow meters. Flow-paced, feed-forward ratio dosing algorithms automatically modulate coagulant (ferric/alum) and polymer dosing pumps. Closed-loop pressure regulation on the air saturator vessel maintains 5.5 to 6.0 bar dissolution pressure, generating consistent 20 to 50 micron micro-bubbles that strip 98%+ of suspended solids and fats without chemical wastage.',
          },
        },
        {
          '@type': 'Question',
          name: 'What mechanisms ensure 100% compliance with Environment Agency (EA) discharge consent limits?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We integrate MCERTS certified electromagnetic outfall flow meters, continuous optical COD/TSS spectrometers, temperature transmitters, and dual-redundant pH sensors into a tamper-evident SCADA historian. If any parameter drifts toward legal boundary limits, the PLC triggers an audible pre-alarm. If consent limits are breached, an automated fail-safe pneumatic diverter valve closes the sewer outfall in under 3 seconds, rerouting effluent to an emergency retention lagoon.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does decanter centrifuge automation maximize dry cake solids during sludge dewatering?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We deploy closed-loop differential scroll speed regulation between the centrifuge bowl and conveyor scroll. Utilizing high-torque variable frequency drive backdrive motors with regenerative torque feedback, the controller automatically adjusts scroll speed relative to sludge density and solids load, holding consistent 25% to 35% dry solids cake while minimizing polymer consumption.',
          },
        },
        {
          '@type': 'Question',
          name: 'What DSEAR and ATEX standards apply to industrial chemical dosing and biogas zones?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Chemical storage and anaerobic wastewater digester zones fall under DSEAR (Dangerous Substances and Explosive Atmospheres Regulations 2002) and ATEX Zone 1/2 directives. We engineer intrinsically safe Ex i galvanic isolator barriers, Ex d explosion-proof mixer motors, continuous gas detection (H2S and CH4) interlocking with forced ventilation, and double-walled chemical dosing lines with bund leak detection.',
          },
        },
      ],
    },
  ],
};

export default function IndustrialWastewaterEffluentTreatmentPage() {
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
            src="/images/industrial-wastewater-effluent-treatment.jpg"
            alt="Industrial wastewater treatment plant with automated dissolved air flotation and chemical dosing systems"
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
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-xs font-semibold uppercase tracking-wider text-teal-300">
                <Waves className="w-3.5 h-3.5 text-teal-400" />
                <span>Trade Effluent Automation &bull; DAF Plants &amp; MCERTS Compliance</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
                Industrial Wastewater &amp; Effluent Treatment Automation Systems
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-[#6DA7BF]" />
                  16 min read
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  EA MCERTS &amp; Water Industry Act 1991
                </span>
                <span className="flex items-center gap-1.5">
                  <Droplets className="w-4 h-4 text-teal-400" />
                  &plusmn;0.1 pH Non-Linear Titration Control
                </span>
              </div>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
                Turnkey process automation, MCC control panels, and SCADA telemetry for UK industrial effluent plants across food and beverage, chemical, pharmaceutical, and manufacturing sectors. Automated Dissolved Air Flotation (DAF), continuous dual-stage pH neutralization, proportional chemical dosing, centrifuge sludge dewatering, and fail-safe MCERTS outfall divert protection.
              </p>

              {/* 4 KPI Metric Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-white tracking-tight">100%</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">EA Consent Rate</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-teal-400 tracking-tight">&plusmn;0.1 pH</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Titration Accuracy</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-cyan-400 tracking-tight">30%+ DS</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Dewatered Cake</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-emerald-400 tracking-tight">MCERTS</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Discharge Certified</div>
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
                <div className="flex items-center gap-2 text-teal-400 mb-4 pb-3 border-b border-white/10">
                  <Cog className="w-5 h-5" />
                  <h3 className="font-bold text-sm tracking-wide text-white uppercase">
                    Engineering Specifications
                  </h3>
                </div>

                <dl className="space-y-3.5 text-xs">
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Compliance Standard:</dt>
                    <dd className="text-white font-mono font-semibold">EA MCERTS / Water Act 1991</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Safety Integrity:</dt>
                    <dd className="text-emerald-400 font-mono font-semibold">SIL 2 / PLd Functional Safety</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Clarification Tech:</dt>
                    <dd className="text-teal-400 font-mono font-semibold">Dissolved Air Flotation (DAF)</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Neutralization Loop:</dt>
                    <dd className="text-cyan-400 font-mono font-semibold">Non-Linear Dual-Stage PID</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Sludge Dewatering:</dt>
                    <dd className="text-white font-mono font-semibold">High-G Decanter / Filter Press</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Aeration Blower VFD:</dt>
                    <dd className="text-teal-400 font-mono font-semibold">DO Closed-Loop Turboblowers</dd>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <dt className="text-slate-400 font-medium">Outfall Telemetry:</dt>
                    <dd className="text-white font-mono font-semibold">Profinet, Modbus TCP, DNP3</dd>
                  </div>
                </dl>

                <div className="mt-6 pt-4 border-t border-white/10 text-center">
                  <Link
                    href="/industries/water-utilities-automation-solutions/"
                    className="inline-flex items-center gap-1.5 text-xs text-[#6DA7BF] hover:underline font-semibold"
                  >
                    <span>Part of Water &amp; Utilities Automation Hub</span>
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
              Robust Environmental Engineering
            </h2>
            <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Complete Control Systems for Industrial Effluent Treatment &amp; Water Recovery
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              Eliminate heavy sewer surcharge penalties and trade effluent breaches while maximizing water recycling rates with automated physical, chemical, and biological effluent treatment controls.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-teal-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 mb-6 group-hover:scale-110 transition-transform">
                <Waves className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Dissolved Air Flotation (DAF) Clarification
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Automated micro-bubble saturator pressure vessels (5.5 to 6.5 bar), recycled whitewater flow modulation, continuous surface scraper blade drives, and automatic conical bottom sediment purge valves removing up to 98% of fats, oils, grease (FOG), and suspended solids.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 flex-shrink-0" />
                  <span>Saturator vessel pressure closed-loop PID control</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 flex-shrink-0" />
                  <span>Flow-paced coagulant &amp; polymer dosing skids</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 flex-shrink-0" />
                  <span>Scraper VFD speed modulation based on float blanket depth</span>
                </li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-cyan-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
                <Pipette className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Dual-Stage Non-Linear pH Neutralization
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Adaptive gain-scheduled PID titration algorithms controlling caustic soda (NaOH) and sulfuric acid (H2SO4) dosing pumps. Handles sudden acid/alkali shock loads from CIP plant washes without titration overshoot or chemical waste, holding final discharge to &plusmn;0.1 pH.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>Dual-stage coarse and fine trimming tank architecture</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>Triple-redundant glass electrode pH probe voting</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>Automatic pneumatic probe wash &amp; buffer calibration</span>
                </li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-[#6DA7BF]/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-[#6DA7BF]/10 border border-[#6DA7BF]/20 flex items-center justify-center text-[#6DA7BF] mb-6 group-hover:scale-110 transition-transform">
                <RotateCw className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Centrifuge &amp; Filter Press Sludge Dewatering
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                High-performance decanter centrifuge differential scroll speed regulation with regenerative backdrive VFDs, and automatic membrane recessed plate filter press hydraulic sequencing. Produces high-solids dry cake (&gt;30% DS) to slash commercial disposal haulage costs.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] flex-shrink-0" />
                  <span>Torque-dependent backdrive scroll speed modulation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] flex-shrink-0" />
                  <span>Automated flocculant polymer preparation and aging tanks</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] flex-shrink-0" />
                  <span>Filter press core blow and automatic plate shifting</span>
                </li>
              </ul>
            </div>

            {/* Card 4 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-purple-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
                <Droplets className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Biological MBR &amp; Aeration Blower DO Modulation
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Membrane Bioreactor (MBR) and Moving Bed Biofilm Reactor (MBBR) automation. Closed-loop Dissolved Oxygen (DO) optical sensor control regulating high-efficiency magnetic bearing turbo blowers, automated cyclic membrane relaxation, and chemical CIP wash skids.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                  <span>Dissolved Oxygen (DO) setpoint tracking minimizing kWh/m&sup3;</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                  <span>Transmembrane Pressure (TMP) fouling detection &amp; backwash</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                  <span>Automated citric acid and sodium hypochlorite clean cycles</span>
                </li>
              </ul>
            </div>

            {/* Card 5 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-emerald-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-110 transition-transform">
                <FileCheck2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                MCERTS Telemetry &amp; Fail-Safe Outfall Divert
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Continuous trade effluent outfall compliance logging adhering to Environment Agency MCERTS standards. Automated high-speed fail-safe pneumatic diverter valves instantly isolate the discharge line if COD, TSS, temperature, or pH exceeds water utility consent thresholds.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>MCERTS certified electromagnetic flow &amp; quality telemetry</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>Sub-3-second emergency actuated outfall divert valve</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>Automatic composite flow-proportional auto-sampler triggering</span>
                </li>
              </ul>
            </div>

            {/* Card 6 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-amber-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 transition-transform">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                ATEX Zone 1 / 2 &amp; DSEAR Chemical Storage Safety
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Hazardous area electrical panel design and instrumentation for chemical dosing skids, solvent recovery, and anaerobic biogas handling. Certified intrinsically safe Ex i barriers, bund overflow level alarms, and gas detection safety shutdowns under DSEAR 2002.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span>ATEX certified intrinsically safe sensor loops &amp; barriers</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span>Continuous H2S, LEL methane, and toxic gas sniffing</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span>Double-walled piping leak monitoring &amp; bund pump interlocks</span>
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
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/[0.05] border border-white/10 text-xs font-mono text-teal-400">
                <Cpu className="w-3.5 h-3.5" />
                <span>Heavy Industrial Water Infrastructure</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                Multi-Vendor Instrumentation &amp; Form 4 MCC Integration
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Industrial effluent environments are corrosive, humid, and subject to aggressive chemical vapors. We manufacture custom Form 4 Type 2 and Form 4 Type 6 stainless steel Motor Control Centres (MCCs) with compartmentalized motor starters, segregated low-voltage PLC sections, and certified water telemetry interfaces.
              </p>
              <div className="space-y-3.5 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white text-sm block">Siemens S7-1500 &amp; ET 200SP Remote I/O</strong>
                    <span className="text-slate-400 text-xs">High-availability Profinet ring networks connecting plant-wide dosing skids, DAF units, and centrifuge drives.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white text-sm block">Endress+Hauser &amp; Hach Analytical Telemetry</strong>
                    <span className="text-slate-400 text-xs">Memosens digital pH probes, Liquiline controllers, optical COD/turbidity sensors, and Promag electromagnetic flow meters.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white text-sm block">Schneider Modicon M580 &amp; Rockwell ControlLogix</strong>
                    <span className="text-slate-400 text-xs">Redundant hot-standby CPU configurations for critical municipal and chemical manufacturing continuous outfalls.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-[#0B121E] border border-white/15 rounded-2xl p-7 shadow-xl">
                <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                  <Binary className="w-4 h-4 text-[#6DA7BF]" />
                  <span>Effluent Automation Technical Specifications</span>
                </h3>
                <div className="space-y-3 text-xs">
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Effluent Outfall Compliance</div>
                      <div className="text-slate-400 text-[11px]">Discharge certification standard</div>
                    </div>
                    <span className="font-mono text-emerald-400 font-medium">EA MCERTS Class 1 Flow &amp; Quality</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">pH Titration Range</div>
                      <div className="text-slate-400 text-[11px]">Adaptive dual-stage regulation</div>
                    </div>
                    <span className="font-mono text-teal-400 font-medium">&plusmn;0.1 pH at steady state</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Emergency Divert Speed</div>
                      <div className="text-slate-400 text-[11px]">Pneumatic fail-safe outfall isolation</div>
                    </div>
                    <span className="font-mono text-cyan-400 font-medium">&lt; 3.0 Seconds Full Shutoff</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Chemical Skid Enclosure</div>
                      <div className="text-slate-400 text-[11px]">Corrosion-resistant steel housing</div>
                    </div>
                    <span className="font-mono text-white font-medium">Grade 316L Stainless Steel IP66</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">SCADA Telemetry Protocols</div>
                      <div className="text-slate-400 text-[11px]">Utility &amp; plant historian interfacing</div>
                    </div>
                    <span className="font-mono text-teal-400 font-medium">Profinet, Modbus TCP, OPC UA, DNP3</span>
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
              Automated Effluent SCADA vs Manual Grab-Sampling &amp; Fixed Dosing
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              Why leading UK manufacturing facilities, food processors, and chemical plants are moving from manual effluent management to fully closed-loop MASK automation.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/15 bg-white/[0.02]">
                  <th className="py-4 px-4 font-bold text-white uppercase tracking-wider">Operational Parameter</th>
                  <th className="py-4 px-4 font-bold text-red-400 uppercase tracking-wider">Manual Grab-Sampling &amp; Fixed Dosing</th>
                  <th className="py-4 px-4 font-bold text-teal-400 uppercase tracking-wider">MASK Automated Effluent SCADA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Consent Limit Breach Risk</td>
                  <td className="py-4 px-4 text-slate-400">High (breaches detected hours later after toxic effluent has entered public sewers)</td>
                  <td className="py-4 px-4 text-teal-300 font-semibold">Zero (automated pre-alarms and sub-3-second fail-safe divert to retention tanks)</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Chemical Reagent Consumption</td>
                  <td className="py-4 px-4 text-slate-400">Excessive; fixed-speed dosing pumps over-dose chemicals during low-flow periods</td>
                  <td className="py-4 px-4 text-teal-300 font-semibold">30% to 45% reduction (flow-paced and turbidity-ratio dynamic dosing loops)</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Sludge Haulage &amp; Disposal Costs</td>
                  <td className="py-4 px-4 text-slate-400">Expensive wet sludge (8% to 15% dry solids) hauled away in bulk tankers</td>
                  <td className="py-4 px-4 text-teal-300 font-semibold">De-watered dry cake (&gt;30% DS) slashing disposal tanker visits by up to 60%</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Mogden Formula Surcharge Charges</td>
                  <td className="py-4 px-4 text-slate-400">Punitive Mogden formula bills from water undertakers due to COD/settleable solids spikes</td>
                  <td className="py-4 px-4 text-teal-300 font-semibold">Consistently optimized discharge quality minimizing Mogden financial surcharges</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Audit Trail &amp; Regulatory Defense</td>
                  <td className="py-4 px-4 text-slate-400">Sparse manual paper logbooks vulnerable to Environment Agency prosecution</td>
                  <td className="py-4 px-4 text-teal-300 font-semibold">Tamper-proof MCERTS compliant digital audit logs with 1-second timestamped telemetry</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Operator Labor Requirement</td>
                  <td className="py-4 px-4 text-slate-400">Constant manual dip-testing, batch mixing, and manual valve handling</td>
                  <td className="py-4 px-4 text-teal-300 font-semibold">Fully unstaffed 24/7 autonomous operation with automated CIP and remote alerting</td>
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
              Industrial Wastewater &amp; Effluent Treatment FAQs
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              Technical answers regarding DAF controls, non-linear pH titration, sludge dewatering, and EA compliance telemetry.
            </p>
          </div>

          <div className="space-y-6">
            {/* FAQ 1 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-teal-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                <span>How does non-linear PID control handle severe industrial pH swings without overshoot?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Because the pH logarithmic titration curve is extremely steep around neutral pH 7.0, conventional linear PID controllers either oscillate wildly or react too sluggishly during high acid/alkali shock loads. We implement dual-stage neutralization tanks with variable gain scheduling algorithms. The PLC applies aggressive reagent dosing in Tank 1 to bring wild pH (pH 2 or 12) to an intermediate buffer range (pH 5 to 9), followed by fine micro-dosing in Tank 2, achieving stable discharge within +/- 0.1 pH of consent limits.
              </p>
            </div>

            {/* FAQ 2 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-teal-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                <span>How do automated DAF controls optimize chemical flocculation and reduce polymer waste?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Our automation architecture monitors raw effluent turbidity and influent flow rate via electromagnetic flow meters. Flow-paced, feed-forward ratio dosing algorithms automatically modulate coagulant (ferric/alum) and polymer dosing pumps. Closed-loop pressure regulation on the air saturator vessel maintains 5.5 to 6.0 bar dissolution pressure, generating consistent 20 to 50 micron micro-bubbles that strip 98%+ of suspended solids and fats without chemical wastage.
              </p>
            </div>

            {/* FAQ 3 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-teal-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                <span>What mechanisms ensure 100% compliance with Environment Agency (EA) discharge consent limits?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                We integrate MCERTS certified electromagnetic outfall flow meters, continuous optical COD/TSS spectrometers, temperature transmitters, and dual-redundant pH sensors into a tamper-evident SCADA historian. If any parameter drifts toward legal boundary limits, the PLC triggers an audible pre-alarm. If consent limits are breached, an automated fail-safe pneumatic diverter valve closes the sewer outfall in under 3 seconds, rerouting effluent to an emergency retention lagoon.
              </p>
            </div>

            {/* FAQ 4 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-teal-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                <span>How does decanter centrifuge automation maximize dry cake solids during sludge dewatering?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                We deploy closed-loop differential scroll speed regulation between the centrifuge bowl and conveyor scroll. Utilizing high-torque variable frequency drive backdrive motors with regenerative torque feedback, the controller automatically adjusts scroll speed relative to sludge density and solids load, holding consistent 25% to 35% dry solids cake while minimizing polymer consumption.
              </p>
            </div>

            {/* FAQ 5 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-teal-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                <span>What DSEAR and ATEX standards apply to industrial chemical dosing and biogas zones?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Chemical storage and anaerobic wastewater digester zones fall under DSEAR (Dangerous Substances and Explosive Atmospheres Regulations 2002) and ATEX Zone 1/2 directives. We engineer intrinsically safe Ex i galvanic isolator barriers, Ex d explosion-proof mixer motors, continuous gas detection (H2S and CH4) interlocking with forced ventilation, and double-walled chemical dosing lines with bund leak detection.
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
            Ensure 100% Effluent Compliance &amp; Eliminate Costly Mogden Surcharges
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Speak directly with our senior water and effluent process automation engineers to evaluate DAF plant upgrades, pH titration skids, or MCERTS telemetry for your site.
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
              EA MCERTS &amp; Water Industry Act Compliant
            </span>
            <span className="flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-teal-400" />
              Devon Workshop &amp; UK-Wide Field Service
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
