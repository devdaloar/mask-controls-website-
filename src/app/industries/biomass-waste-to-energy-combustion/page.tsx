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
  Flame,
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
  ThermometerSnowflake,
  Wind,
  Timer,
  Droplets,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'Biomass & EfW Automation UK | MASK Controls',
  description: 'Moving grate boiler controls, FGR combustion optimization, flue gas cleaning, and BS EN 12952 safety SCADA for UK biomass and waste-to-energy plants.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/biomass-waste-to-energy-combustion/',
  },
  openGraph: {
    title: 'Biomass & EfW Automation UK | MASK Controls',
    description: 'Moving grate boiler controls, FGR combustion optimization, flue gas cleaning, and BS EN 12952 safety SCADA for UK biomass and waste-to-energy plants.',
    url: 'https://maskcontrols.com/industries/biomass-waste-to-energy-combustion/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/biomass-waste-to-energy-combustion.jpg',
        width: 1200,
        height: 675,
        alt: 'Industrial biomass boiler combustion floor with automated moving grate and flue gas treatment systems',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Biomass & EfW Automation UK | MASK Controls',
    description: 'Moving grate boiler controls, FGR combustion optimization, flue gas cleaning, and BS EN 12952 safety SCADA for UK biomass and waste-to-energy plants.',
    images: ['https://maskcontrols.com/images/biomass-waste-to-energy-combustion.jpg'],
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
          name: 'Water & Utilities Automation',
          item: 'https://maskcontrols.com/industries/water-utilities-automation-solutions/',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Biomass & Waste-to-Energy Combustion',
          item: 'https://maskcontrols.com/industries/biomass-waste-to-energy-combustion/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/biomass-waste-to-energy-combustion/#service',
      name: 'Biomass & Waste-to-Energy Combustion Automation',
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
      serviceType: 'Moving Grate Boiler Controls, Flue Gas Recirculation & CEMS Environmental Telemetry',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Biomass & EfW Combustion Engineering Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Multi-Zone Moving Grate Hydraulic Stoker & Fuel Feed Modulation Controls',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Primary, Secondary & Flue Gas Recirculation (FGR) Air Optimization',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'High-Integrity Three-Element Boiler Steam Drum Level PID Regulation',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Flue Gas Cleaning (SNCR, Lime/PAC Injection) & MCERTS CEMS Telemetry',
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
          name: 'How does multi-zone moving grate automation adapt to variable biomass moisture content?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Biomass feedstocks such as wood chips, forestry residues, and Refuse-Derived Fuel (RDF) exhibit wide moisture fluctuations from 20% to over 55%. Our supervisory combustion control algorithms monitor furnace thermal imaging cameras, bed thermocouple arrays, and steam production rates in real time. The PLC dynamically modulates individual hydraulic grate zone stroke frequencies (drying, primary combustion, burnout) and stoker ram speeds to maintain a stable flame front without unburned carbon loss or bed quenching.',
          },
        },
        {
          '@type': 'Question',
          name: 'What role does Flue Gas Recirculation (FGR) play in thermal NOx suppression and efficiency?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'By extracting a portion of cleaned, cooled flue gas from the economiser outlet and re-injecting it into the primary and secondary combustion zones, the system reduces peak combustion flame temperatures below 1,300 degrees Celsius where thermal NOx formation spikes. Simultaneously, it maintains high furnace gas mass flow rates for optimal convective heat transfer across superheater banks while trimming excess oxygen down to 3.5% to 4.5% O2.',
          },
        },
        {
          '@type': 'Question',
          name: 'Why is three-element steam drum level control essential for high-pressure water-tube boilers?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'During sudden factory steam demand spikes, water-tube boilers experience swell and shrink phenomena caused by changing steam bubble volume in the riser tubes. Single-element control based solely on level would wrongly close the feed valve during a pressure drop swell. Our three-element control loop measures steam mass flow, feedwater mass flow, and pressure-compensated drum level, instantaneously balancing mass in against mass out to hold drum level within +/- 5 mm.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does automated Selective Non-Catalytic Reduction (SNCR) comply with IED Chapter IV limits?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Under the Industrial Emissions Directive (IED Chapter IV), Energy-from-Waste plants must meet strict Daily Average NOx emission limits (120 to 180 mg/Nm3). We implement multi-level acoustic pyrometry or pyrometric camera feedback to identify the optimum chemical reaction temperature window (850 degrees Celsius to 1,050 degrees Celsius). Multi-tier atomizing spray lances modulate aqueous urea or ammonia reagent injection precisely into active gas pockets, maximizing NOx conversion while preventing ammonia slip.',
          },
        },
        {
          '@type': 'Question',
          name: 'What functional safety standards govern biomass boiler burner management and trips?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'All boiler safety panels comply strictly with BS EN 12952-7 (Water-tube boilers safety requirements for firing systems), BS EN 50156 (Electrical equipment for furnaces), and BS EN ISO 13849-1 / IEC 61508 SIL 3. We integrate dual-redundant fail-safe safety PLCs governing self-checking ultraviolet/infrared flame scanners, independent low-water level trip electrodes, furnace over-pressure burst discs, and automated emergency induced-draft trip interlocks.',
          },
        },
      ],
    },
  ],
};

export default function BiomassWasteToEnergyCombustionPage() {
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
            src="/images/biomass-waste-to-energy-combustion.jpg"
            alt="Industrial biomass boiler combustion floor with automated moving grate and flue gas treatment systems"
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
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                <span>Thermal Energy &bull; Moving Grate Boilers &amp; EfW Combustion Automation</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
                Biomass &amp; Waste-to-Energy Combustion Automation Systems
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-[#6DA7BF]" />
                  16 min read
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  BS EN 12952 &amp; BS EN 50156 SIL 3 / PLe
                </span>
                <span className="flex items-center gap-1.5">
                  <Wind className="w-4 h-4 text-cyan-400" />
                  Zirconia O2 Trim &amp; FGR Optimization
                </span>
              </div>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
                Advanced combustion management, burner management systems (BMS), and supervisory SCADA for UK industrial biomass steam boilers and Energy-from-Waste (EfW) facilities. Multi-zone moving grate hydraulic control, Flue Gas Recirculation (FGR) balancing, 3-element drum level regulation, SNCR DeNOx injection, and MCERTS compliant CEMS emissions reporting.
              </p>

              {/* 4 KPI Metric Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-white tracking-tight">&gt; 85%</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Thermal Efficiency</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-amber-400 tracking-tight">IED Ch. IV</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Emissions Consent</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-cyan-400 tracking-tight">&plusmn;5 mm</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Drum Level Control</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-emerald-400 tracking-tight">SIL 3 / PLe</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Boiler Safety Level</div>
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
                    <dd className="text-white font-mono font-semibold">BS EN 12952 / BS EN 50156</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Safety Integrity:</dt>
                    <dd className="text-emerald-400 font-mono font-semibold">SIL 3 / PLe Functional Safety</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Grate Architecture:</dt>
                    <dd className="text-amber-400 font-mono font-semibold">Step-Grate / Traveling Grate</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Feedwater Control:</dt>
                    <dd className="text-cyan-400 font-mono font-semibold">3-Element Dynamic Steam Drum</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Combustion Trim:</dt>
                    <dd className="text-white font-mono font-semibold">In-Situ Zirconia O2 &amp; CO Trim</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">NOx Abatement:</dt>
                    <dd className="text-amber-400 font-mono font-semibold">Multi-Zone Thermal SNCR</dd>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <dt className="text-slate-400 font-medium">Emissions Standard:</dt>
                    <dd className="text-emerald-400 font-mono font-semibold">MCERTS CEMS / IED Ch. IV</dd>
                  </div>
                </dl>

                <div className="mt-6 pt-4 border-t border-white/10 text-center">
                  <Link
                    href="/industries/water-utilities-automation-solutions/"
                    className="inline-flex items-center gap-1.5 text-xs text-[#6DA7BF] hover:underline font-semibold"
                  >
                    <span>Part of Utilities &amp; Energy Automation Hub</span>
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
              Combustion &amp; Power Engineering
            </h2>
            <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              End-to-End Control Systems for Biomass Steam Boilers &amp; EfW Facilities
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              Balancing fuel bed moisture variations, steam demand swings, and relentless environmental emission limits with deterministic closed-loop combustion control.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-amber-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 transition-transform">
                <Flame className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Multi-Zone Moving Grate &amp; Hydraulic Stoker Control
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Hydraulic proportional control over reciprocating step-grates and vibrating traveling grates. Subdivides grate travel into independent drying, gasification, main combustion, and ash burnout zones to maintain constant bed thickness regardless of fuel moisture.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span>Dynamic stoker ram metering based on steam flow demand</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span>Bed temperature optical pyrometer &amp; TC array mapping</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span>Automated bottom ash water-quench extractor sequencing</span>
                </li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-cyan-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
                <Wind className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Primary, Secondary &amp; FGR Air Modulation
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Coordinated air management linking under-grate primary air zones, over-fire secondary air nozzles, and Flue Gas Recirculation (FGR) mixing dampers. Continuous zirconia O2 and CO trim loops eliminate unburned hydrocarbons while holding excess air to minimal safe levels.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>Flue Gas Recirculation trims peak flame thermal NOx</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>Variable frequency drives on primary and ID draft fans</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>Cross-limiting fuel-air ratio combustion safety</span>
                </li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-[#6DA7BF]/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-[#6DA7BF]/10 border border-[#6DA7BF]/20 flex items-center justify-center text-[#6DA7BF] mb-6 group-hover:scale-110 transition-transform">
                <Droplets className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Three-Element Boiler Steam Drum Level PID
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                High-integrity three-element drum level control balancing steam mass flow, feedwater mass flow, and density-compensated differential drum level. Completely counteracts swell and shrink effects during severe electrical turbine or factory process load steps.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] flex-shrink-0" />
                  <span>Drum level stability maintained within &plusmn;5 mm</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] flex-shrink-0" />
                  <span>VFD multi-stage feed pump pressure control</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] flex-shrink-0" />
                  <span>Automated continuous and intermittent bottom blowdown</span>
                </li>
              </ul>
            </div>

            {/* Card 4 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-purple-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                SNCR DeNOx &amp; Dry Sorbent Flue Gas Cleaning
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Selective Non-Catalytic Reduction (SNCR) aqueous urea or ammonia injection optimized across temperature windows (850 &deg;C to 1,050 &deg;C). Pneumatic injection of hydrated lime/bicarbonate and powdered activated carbon (PAC) for acid gas (HCl, SO2) and heavy metal scrubbers.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                  <span>Multi-tier injection lances switched by furnace temp profile</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                  <span>Baghouse pulse-jet differential pressure cleaning controls</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                  <span>Zero ammonia slip through closed-loop dosage regulation</span>
                </li>
              </ul>
            </div>

            {/* Card 5 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-emerald-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-110 transition-transform">
                <FileCheck2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                MCERTS CEMS Telemetry &amp; IED Chapter IV Compliance
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Continuous Emission Monitoring System (CEMS) SCADA integration adhering to Environment Agency MCERTS standards and BS EN 14181 QAL1/QAL2/QAL3 quality assurance. Automated heated sampling lines, multi-component FTIR analyzers, and real-time compliance alerting.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>Standardized normalization to 11% O2 dry reference</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>Automated daily zero/span calibration and drift logging</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>Tamper-evident legal compliance report generation</span>
                </li>
              </ul>
            </div>

            {/* Card 6 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-red-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                BS EN 12952-7 &amp; BS EN 50156 SIL 3 Burner Management
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Dedicated fail-safe safety PLCs for boiler protective trips under BS EN 12952-7 and BS EN 50156. Dual self-checking optical flame scanners, independent low-water level trip electrodes, furnace over-pressure explosion relief, and emergency nitrogen purge routines.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                  <span>SIL 3 certified emergency stop and fuel shutoff valves</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                  <span>1oo2 / 2oo3 voting architecture on critical drum level trips</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                  <span>Pre-purge and post-purge automated safety sequencing</span>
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
                <span>Mission-Critical Power Architecture</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                Fault-Tolerant Redundant DCS &amp; Safety Control Platforms
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Biomass and Energy-from-Waste plants run continuous 8,000+ hour annual campaigns. Control system failure results in catastrophic thermal quenching, refractory spalling, or unscheduled grid export downtime. We engineer dual-redundant hot-standby architectures with segregated SIL 3 safety cores.
              </p>
              <div className="space-y-3.5 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white text-sm block">Siemens S7-1500R/H &amp; PCS 7 / TIA Portal</strong>
                    <span className="text-slate-400 text-xs">Bumpless CPU failover with synchronized optical synchronization links and Profinet S2 system redundancy.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white text-sm block">Rockwell GuardLogix 5580 &amp; FactoryTalk View SE</strong>
                    <span className="text-slate-400 text-xs">High-performance CIP Safety networks linking boiler burner trips, turbine bypass, and flue gas damper interlocks.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white text-sm block">Sick &amp; ABB MCERTS Certified CEMS Analyzers</strong>
                    <span className="text-slate-400 text-xs">Multi-gas FTIR extraction analyzers integrated via Modbus TCP and OPC UA into plant DCS historians.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-[#0B121E] border border-white/15 rounded-2xl p-7 shadow-xl">
                <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                  <Binary className="w-4 h-4 text-[#6DA7BF]" />
                  <span>Combustion Automation Technical Specifications</span>
                </h3>
                <div className="space-y-3 text-xs">
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Boiler Safety Integrity</div>
                      <div className="text-slate-400 text-[11px]">Fail-safe protective burner trips</div>
                    </div>
                    <span className="font-mono text-emerald-400 font-medium">BS EN 12952-7 / IEC 61508 SIL 3</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Drum Level Control Loop</div>
                      <div className="text-slate-400 text-[11px]">Three-element dynamic compensation</div>
                    </div>
                    <span className="font-mono text-cyan-400 font-medium">&plusmn;5 mm Level Stability</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">In-Situ Oxygen Sensing</div>
                      <div className="text-slate-400 text-[11px]">Zirconia oxide probe response time</div>
                    </div>
                    <span className="font-mono text-amber-400 font-medium">&lt; 2.0 s (Yokogawa / ABB)</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">CEMS Telemetry Protocol</div>
                      <div className="text-slate-400 text-[11px]">MCERTS to EA regulatory portal</div>
                    </div>
                    <span className="font-mono text-emerald-400 font-medium">BS EN 14181 QAL1/QAL2/QAL3</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Control Panel Form Separation</div>
                      <div className="text-slate-400 text-[11px]">Switchgear and drive segregation</div>
                    </div>
                    <span className="font-mono text-white font-medium">Form 4 Type 2 / Type 6 BS EN 61439</span>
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
              Automated Closed-Loop Combustion vs Legacy Fixed-Air Controls
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              Why leading UK biomass district heating schemes, industrial wood residue plants, and municipal waste-to-energy operators are upgrading to dynamic closed-loop combustion controls.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/15 bg-white/[0.02]">
                  <th className="py-4 px-4 font-bold text-white uppercase tracking-wider">Operational Parameter</th>
                  <th className="py-4 px-4 font-bold text-red-400 uppercase tracking-wider">Legacy Fixed-Air / Manual Damper Controls</th>
                  <th className="py-4 px-4 font-bold text-amber-400 uppercase tracking-wider">MASK Closed-Loop FGR Combustion Control</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Thermal Boiler Efficiency</td>
                  <td className="py-4 px-4 text-slate-400">72% to 78% (high stack loss caused by excessive excess air and unburned CO)</td>
                  <td className="py-4 px-4 text-amber-300 font-semibold">85% to 89%+ (continuous zirconia O2/CO trim and optimized FGR heat transfer)</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Thermal NOx Formation</td>
                  <td className="py-4 px-4 text-slate-400">High (&gt;350 mg/Nm3); unmanaged hot spots trigger frequent permit breaches</td>
                  <td className="py-4 px-4 text-amber-300 font-semibold">&lt; 150 mg/Nm3 (FGR flame temperature moderation paired with automated SNCR)</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Steam Drum Level Stability</td>
                  <td className="py-4 px-4 text-slate-400">&plusmn;30 to 50 mm (single-element control induces severe swell/shrink false trips)</td>
                  <td className="py-4 px-4 text-amber-300 font-semibold">&plusmn;5 mm (dynamic three-element mass balance matching feedwater to steam flow)</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Fuel Moisture Tolerance</td>
                  <td className="py-4 px-4 text-slate-400">Poor; wet feedstock causes flame quenching, black smoke, and bed clinkering</td>
                  <td className="py-4 px-4 text-amber-300 font-semibold">High; multi-zone hydraulic grate speed modulates to accommodate 20% to 55% moisture</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">CEMS Audit Compliance</td>
                  <td className="py-4 px-4 text-slate-400">Manual spreadsheet data manipulation risking Environment Agency penalties</td>
                  <td className="py-4 px-4 text-amber-300 font-semibold">Automated MCERTS compliant 1-minute and 30-minute rolling averages with audit lock</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Functional Safety Integrity</td>
                  <td className="py-4 px-4 text-slate-400">Obsolete relay trip units with no diagnostics or verifiable proof-test records</td>
                  <td className="py-4 px-4 text-amber-300 font-semibold">BS EN 12952-7 SIL 3 fail-safe PLCs with dual self-checking optical flame monitors</td>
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
              Biomass &amp; Waste-to-Energy Combustion FAQs
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              Technical answers regarding moving grate combustion, FGR balancing, 3-element drum level, and MCERTS CEMS compliance.
            </p>
          </div>

          <div className="space-y-6">
            {/* FAQ 1 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-amber-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>How does multi-zone moving grate automation adapt to variable biomass moisture content?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Biomass feedstocks such as wood chips, forestry residues, and Refuse-Derived Fuel (RDF) exhibit wide moisture fluctuations from 20% to over 55%. Our supervisory combustion control algorithms monitor furnace thermal imaging cameras, bed thermocouple arrays, and steam production rates in real time. The PLC dynamically modulates individual hydraulic grate zone stroke frequencies (drying, primary combustion, burnout) and stoker ram speeds to maintain a stable flame front without unburned carbon loss or bed quenching.
              </p>
            </div>

            {/* FAQ 2 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-amber-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>What role does Flue Gas Recirculation (FGR) play in thermal NOx suppression and efficiency?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                By extracting a portion of cleaned, cooled flue gas from the economiser outlet and re-injecting it into the primary and secondary combustion zones, the system reduces peak combustion flame temperatures below 1,300 degrees Celsius where thermal NOx formation spikes. Simultaneously, it maintains high furnace gas mass flow rates for optimal convective heat transfer across superheater banks while trimming excess oxygen down to 3.5% to 4.5% O2.
              </p>
            </div>

            {/* FAQ 3 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-amber-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>Why is three-element steam drum level control essential for high-pressure water-tube boilers?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                During sudden factory steam demand spikes, water-tube boilers experience swell and shrink phenomena caused by changing steam bubble volume in the riser tubes. Single-element control based solely on level would wrongly close the feed valve during a pressure drop swell. Our three-element control loop measures steam mass flow, feedwater mass flow, and pressure-compensated drum level, instantaneously balancing mass in against mass out to hold drum level within +/- 5 mm.
              </p>
            </div>

            {/* FAQ 4 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-amber-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>How does automated Selective Non-Catalytic Reduction (SNCR) comply with IED Chapter IV limits?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Under the Industrial Emissions Directive (IED Chapter IV), Energy-from-Waste plants must meet strict Daily Average NOx emission limits (120 to 180 mg/Nm3). We implement multi-level acoustic pyrometry or pyrometric camera feedback to identify the optimum chemical reaction temperature window (850 degrees Celsius to 1,050 degrees Celsius). Multi-tier atomizing spray lances modulate aqueous urea or ammonia reagent injection precisely into active gas pockets, maximizing NOx conversion while preventing ammonia slip.
              </p>
            </div>

            {/* FAQ 5 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-amber-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>What functional safety standards govern biomass boiler burner management and trips?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                All boiler safety panels comply strictly with BS EN 12952-7 (Water-tube boilers safety requirements for firing systems), BS EN 50156 (Electrical equipment for furnaces), and BS EN ISO 13849-1 / IEC 61508 SIL 3. We integrate dual-redundant fail-safe safety PLCs governing self-checking ultraviolet/infrared flame scanners, independent low-water level trip electrodes, furnace over-pressure burst discs, and automated emergency induced-draft trip interlocks.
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
            Maximize Boiler Thermal Efficiency &amp; Secure 100% IED Compliance
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Consult directly with our senior power and combustion automation engineers to evaluate moving grate retrofits, FGR optimization, or certified BS EN 12952-7 burner management panels.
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
              BS EN 12952 &amp; BS EN 50156 Compliant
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
