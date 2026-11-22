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
  ThermometerSnowflake,
  Wind,
  Timer,
  Droplets,
  Flame,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'Cold Storage Automation UK | MASK Controls',
  description: 'Ammonia NH3 & CO2 cascade refrigeration controls, defrost sequencing, compressor VFD profiling, and BS EN 378 safety SCADA for UK cold stores.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/cold-storage-industrial-refrigeration/',
  },
  openGraph: {
    title: 'Cold Storage Automation UK | MASK Controls',
    description: 'Ammonia NH3 & CO2 cascade refrigeration controls, defrost sequencing, compressor VFD profiling, and BS EN 378 safety SCADA for UK cold stores.',
    url: 'https://maskcontrols.com/industries/cold-storage-industrial-refrigeration/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/cold-storage-industrial-refrigeration.jpg',
        width: 1200,
        height: 675,
        alt: 'Industrial ammonia and CO2 cascade refrigeration compressor room and high-bay cold storage warehouse',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cold Storage Automation UK | MASK Controls',
    description: 'Ammonia NH3 & CO2 cascade refrigeration controls, defrost sequencing, compressor VFD profiling, and BS EN 378 safety SCADA for UK cold stores.',
    images: ['https://maskcontrols.com/images/cold-storage-industrial-refrigeration.jpg'],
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
          name: 'Logistics & Warehousing Automation',
          item: 'https://maskcontrols.com/industries/logistics-warehousing-automation-solutions/',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Cold Storage & Industrial Refrigeration',
          item: 'https://maskcontrols.com/industries/cold-storage-industrial-refrigeration/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/cold-storage-industrial-refrigeration/#service',
      name: 'Cold Storage & Industrial Refrigeration Automation',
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
      serviceType: 'Ammonia & CO2 Refrigeration Controls, Compressor Rack Sequencing & Cold Store SCADA',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Cold Storage & Refrigeration Engineering Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Natural Refrigerant (NH3 & CO2) Central Compressor Rack Sequencing & VFD Profiling',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Dynamic Hot Gas & Electric Evaporator Defrost Sequencing Automation',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Fast-Acting Cold Store Air-Lock Vestibule Interlocks & Sub-Floor Heater Automation',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'BS EN 378 Ammonia / CO2 Gas Detection & 2-Stage Emergency Ventilation Systems',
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
          name: 'How does dynamic floating head and suction pressure control save up to 25% energy?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Traditional refrigeration systems run on fixed head and suction setpoints configured for worst-case summer heatwaves, wasting substantial power year-round. Our supervisory algorithms dynamically float condensing pressure down to wet-bulb ambient limits while floating suction pressure upward to the maximum allowable evaporating temperature that satisfies cooling demand. Every 1 degree Celsius increase in evaporating temperature cuts compressor electrical consumption by 2% to 3%.',
          },
        },
        {
          '@type': 'Question',
          name: 'What controls prevent room temperature spikes during evaporator defrost cycles?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We engineer intelligent staggered defrost schedules across cold storage zones, ensuring adjacent evaporators never defrost simultaneously. Automated multi-step valve routines isolate liquid feed, bleed suction pressure back to the compressor, inject hot gas, and enforce a fan delay drain period following defrost termination to freeze residual water droplets onto the coil, completely eliminating room fogging, ceiling snow, and thermal spikes.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does MASK integrate BS EN 378 toxic gas safety for industrial ammonia (NH3) plants?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Our BS EN 378 compliant safety architecture links dual electrochemical and catalytic NH3 sensors to a fail-safe safety PLC. Detecting 25 to 50 PPM triggers Stage 1 mechanical purge ventilation and operator alerts. Reaching 300 PPM initiates Stage 2 emergency plant shutdown: isolating high-pressure liquid block valves, dumping electrical power to non-Ex equipment, and activating high-velocity roof extraction fans and external strobe sounders.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do air-lock vestibules and under-floor heaters protect cold store structural integrity?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'In sub-zero facilities (-25C to -30C), ground moisture can freeze and cause catastrophic floor heave, cracking concrete slabs. We automate sub-floor glycol heating grids or electric heat tracing based on multi-point sub-slab PT100 sensors. At entrances, PLC interlocks prevent inner and outer fast-action doors from opening simultaneously, while heated desiccant air curtains strip ambient moisture to prevent ice accumulation on floors and doorway thresholds.',
          },
        },
        {
          '@type': 'Question',
          name: 'What temperature logging standards govern UK food distribution and pharmaceutical cold chain?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'All data acquisition meets BS EN 12830 (Temperature recorders for the transport, storage and distribution of temperature-sensitive goods) and 21 CFR Part 11 / EU Annex 11 for pharmaceutical GDP. Temperature probes calibrated to +/- 0.3C record continuous timestamped readings into a tamper-evident database, automatically notifying duty managers via SMS, voice dialer, and email if excursion thresholds are threatened.',
          },
        },
      ],
    },
  ],
};

export default function ColdStorageIndustrialRefrigerationPage() {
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
            src="/images/cold-storage-industrial-refrigeration.jpg"
            alt="Industrial ammonia and CO2 cascade refrigeration compressor room and high-bay cold storage warehouse"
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
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                <ThermometerSnowflake className="w-3.5 h-3.5 text-cyan-400" />
                <span>Cold Chain Infrastructure &bull; Natural Refrigerants &amp; Energy Optimization</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
                Cold Storage &amp; Industrial Refrigeration Automation Systems
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-[#6DA7BF]" />
                  15 min read
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  BS EN 378 &amp; BS EN 12830 Certified
                </span>
                <span className="flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-cyan-400" />
                  25%+ Compressor Energy Savings
                </span>
              </div>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
                Turnkey electrical control panels, compressor sequencing, and supervisory SCADA for UK commercial cold stores, temperature-controlled distribution centres (RDCs), and food processing freezers. Natural refrigerant central plants (NH3 ammonia and transcritical CO2), floating head/suction optimization, intelligent defrost sequencing, and BS EN 378 gas safety systems.
              </p>

              {/* 4 KPI Metric Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-white tracking-tight">-30&deg;C to +4&deg;C</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Control Range</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-cyan-400 tracking-tight">&plusmn;0.3 &deg;C</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Room Stability</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-emerald-400 tracking-tight">25%+ Save</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Compressor Power</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-[#6DA7BF] tracking-tight">BS EN 378</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Safety Compliance</div>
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
                <div className="flex items-center gap-2 text-cyan-400 mb-4 pb-3 border-b border-white/10">
                  <Cog className="w-5 h-5" />
                  <h3 className="font-bold text-sm tracking-wide text-white uppercase">
                    Engineering Specifications
                  </h3>
                </div>

                <dl className="space-y-3.5 text-xs">
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Safety Standard:</dt>
                    <dd className="text-white font-mono font-semibold">BS EN 378 / ISO 5149</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Safety Integrity:</dt>
                    <dd className="text-emerald-400 font-mono font-semibold">SIL 2 / PLd Functional Safety</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Refrigerants:</dt>
                    <dd className="text-cyan-400 font-mono font-semibold">NH3 (Ammonia), Transcritical CO2</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Operating Temp:</dt>
                    <dd className="text-white font-mono font-semibold">-30&deg;C Freezer to +12&deg;C Chilled</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Thermal Telemetry:</dt>
                    <dd className="text-white font-mono font-semibold">BS EN 12830 Class 1 PT100</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Compressor Control:</dt>
                    <dd className="text-cyan-400 font-mono font-semibold">Screw / Recip VFD Profiling</dd>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <dt className="text-slate-400 font-medium">Gas Leak Safeguards:</dt>
                    <dd className="text-emerald-400 font-mono font-semibold">2-Stage NH3 &amp; CO2 Ventilation</dd>
                  </div>
                </dl>

                <div className="mt-6 pt-4 border-t border-white/10 text-center">
                  <Link
                    href="/industries/logistics-warehousing-automation-solutions/"
                    className="inline-flex items-center gap-1.5 text-xs text-[#6DA7BF] hover:underline font-semibold"
                  >
                    <span>Part of Logistics &amp; Warehousing Hub</span>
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
              Precision Refrigeration Engineering
            </h2>
            <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              End-to-End Control Systems for Commercial Cold Storage Facilities
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              Guaranteed food safety and pharmaceutical cold chain compliance while slashing refrigeration plant electricity consumption with dynamic floating pressure control.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-cyan-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Natural Refrigerant Compressor Rack Automation
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Centralized compressor sequencing for Ammonia (NH3), Transcritical CO2, and low-GWP refrigerants. Variable frequency drive profiling over Bitzer, Frick, and Mycom screw/reciprocating compressors dynamically matches variable refrigeration capacity to real-time warehouse load.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>Dynamic floating head &amp; floating suction pressure loops</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>Compressor run-hour balancing and lubrication tracking</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>Evaporative condenser wet-bulb fan &amp; pump staging</span>
                </li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-blue-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                <RotateCw className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Intelligent Evaporator Defrost Sequencing
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Automated multi-step hot gas, electric, or water defrost valve routines. Staggered defrost timing schedules prevent thermal room spikes and avoid simultaneous high-pressure drawdowns, while post-defrost fan delays eliminate airborne snow and fogging.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                  <span>Demand-based defrost initiation via optical frost sensors</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                  <span>Pressure-controlled hot gas condensate relief</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                  <span>EC fan speed modulation preventing air velocity drafts</span>
                </li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-[#6DA7BF]/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-[#6DA7BF]/10 border border-[#6DA7BF]/20 flex items-center justify-center text-[#6DA7BF] mb-6 group-hover:scale-110 transition-transform">
                <Wind className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Fast-Action Air-Locks &amp; Sub-Floor Frost Heave Control
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Interlocked high-speed fabric freezer doors with heated desiccant air curtains, preventing ambient humidity infiltration. Multi-channel sub-floor glycol or electric heating loops regulated by PT100 sensors to eliminate sub-zero ground freezing and slab buckling.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] flex-shrink-0" />
                  <span>Air-lock vestibule dual-door anti-bypass interlocking</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] flex-shrink-0" />
                  <span>Door threshold heated track &amp; seal element regulation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] flex-shrink-0" />
                  <span>Sub-slab ground temperature monitoring preventing frost heave</span>
                </li>
              </ul>
            </div>

            {/* Card 4 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-emerald-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-110 transition-transform">
                <FileCheck2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                BS EN 12830 &amp; GDP Thermal Telemetry SCADA
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Class 1 multi-point temperature data logging complying with BS EN 12830 and Good Distribution Practice (GDP / 21 CFR Part 11). High-precision PT100 probes log continuous thermal records with multi-channel SMS and automated voice excursion alerts.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>Thermal stratification mapping across high-bay racking</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>Automated Mean Kinetic Temperature (MKT) calculations</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>Tamper-evident audit trails for BRCGS &amp; MHRA inspections</span>
                </li>
              </ul>
            </div>

            {/* Card 5 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-red-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 mb-6 group-hover:scale-110 transition-transform">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                BS EN 378 Ammonia (NH3) &amp; CO2 Gas Safety Systems
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Life-safety gas detection and ventilation interlocking complying with BS EN 378 and DSEAR. Two-stage toxic/asphyxiation alarms automatically trigger machinery room emergency ventilation, isolate liquid refrigerant solenoids, and activate audio-visual beacons.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                  <span>Stage 1 (25-50 PPM) and Stage 2 (300 PPM) NH3 trip thresholds</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                  <span>NDIR optical CO2 leak sensing in walk-in cold rooms</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                  <span>Fail-safe emergency exhaust fan starters &amp; dump dampers</span>
                </li>
              </ul>
            </div>

            {/* Card 6 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-purple-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Trapped Personnel Alarms &amp; Emergency Safety
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Emergency entrapment protection for walk-in cold stores and sub-zero freezers. Luminescent internal emergency stop pushbuttons with battery backup, heated beacon strobes, external siren horns, and automatic fast-action door mechanical unlatching.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                  <span>Heated internal mushroom pushbuttons rated to -35 &deg;C</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                  <span>Uninterruptible power supply (UPS) backed alarm sirens</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                  <span>Direct telemetry alert dispatch to security control desks</span>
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
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/[0.05] border border-white/10 text-xs font-mono text-cyan-400">
                <Cpu className="w-3.5 h-3.5" />
                <span>Sub-Zero &amp; Hazardous Plant Architecture</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                Multi-Vendor Control &amp; Refrigeration Supervisory SCADA
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Refrigeration control panels require absolute reliability in harsh machinery rooms subject to ammonia vapors, high electrical power switching, and remote sub-zero I/O nodes. We build Form 4 motor control centres with integrated safety relays, UPS battery backup, and open fieldbus integration.
              </p>
              <div className="space-y-3.5 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white text-sm block">Siemens S7-1500 &amp; WinCC Professional SCADA</strong>
                    <span className="text-slate-400 text-xs">High-availability Profinet networks linking compressor racks, condenser fans, and remote evaporator valve stations.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white text-sm block">Danfoss MCX / AK-PC &amp; Carel pCO Platforms</strong>
                    <span className="text-slate-400 text-xs">Specialized refrigeration controllers managing transcritical CO2 high-pressure gas bypass and electronic expansion valves (EEV).</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white text-sm block">Draeger &amp; Murco Gas Detection Networks</strong>
                    <span className="text-slate-400 text-xs">Certified electrochemical and catalytic NH3/CO2 gas monitoring stations communicating via Modbus TCP and hardwired SIL trips.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-[#0B121E] border border-white/15 rounded-2xl p-7 shadow-xl">
                <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                  <Binary className="w-4 h-4 text-[#6DA7BF]" />
                  <span>Refrigeration Technical Specifications</span>
                </h3>
                <div className="space-y-3 text-xs">
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Refrigeration Safety Code</div>
                      <div className="text-slate-400 text-[11px]">Industrial ammonia &amp; CO2 safety</div>
                    </div>
                    <span className="font-mono text-emerald-400 font-medium">BS EN 378 / ISO 5149 SIL 2</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Room Temperature Stability</div>
                      <div className="text-slate-400 text-[11px]">Sub-zero cold store regulation</div>
                    </div>
                    <span className="font-mono text-cyan-400 font-medium">&plusmn;0.3 &deg;C PT100 Calibrated</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Compressor Energy Saving</div>
                      <div className="text-slate-400 text-[11px]">Floating head/suction algorithms</div>
                    </div>
                    <span className="font-mono text-emerald-400 font-medium">20% to 28% kWh Reduction</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Cold Chain Compliance</div>
                      <div className="text-slate-400 text-[11px]">Food &amp; pharmaceutical audit log</div>
                    </div>
                    <span className="font-mono text-white font-medium">BS EN 12830 / 21 CFR Part 11</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Gas Detection Response</div>
                      <div className="text-slate-400 text-[11px]">NH3 Stage 2 emergency trip speed</div>
                    </div>
                    <span className="font-mono text-cyan-400 font-medium">&lt; 3.0 Seconds Solenoid Trip</span>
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
              Dynamic Floating Pressure SCADA vs Traditional Fixed-Pressure Systems
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              Why leading UK temperature-controlled logistics operators, supermarket distribution centres, and cold storage providers are upgrading to dynamic closed-loop MASK refrigeration controls.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/15 bg-white/[0.02]">
                  <th className="py-4 px-4 font-bold text-white uppercase tracking-wider">Operational Parameter</th>
                  <th className="py-4 px-4 font-bold text-red-400 uppercase tracking-wider">Traditional Fixed-Pressure System</th>
                  <th className="py-4 px-4 font-bold text-cyan-400 uppercase tracking-wider">MASK Dynamic Floating Pressure SCADA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Compressor Electrical Consumption</td>
                  <td className="py-4 px-4 text-slate-400">Locked to worst-case high head pressure year-round, resulting in severe energy waste</td>
                  <td className="py-4 px-4 text-cyan-300 font-semibold">20% to 28% annual energy savings via dynamic floating suction and wet-bulb head trim</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Defrost Cycle Management</td>
                  <td className="py-4 px-4 text-slate-400">Fixed time-clock schedules initiating defrost regardless of actual coil frost buildup</td>
                  <td className="py-4 px-4 text-cyan-300 font-semibold">Demand-based optical sensing and staggered zone interlocking eliminating room spikes</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Doorway Moisture &amp; Frost Heave</td>
                  <td className="py-4 px-4 text-slate-400">Frequent doorway icing, ceiling snow, and risk of unmonitored sub-slab floor heave</td>
                  <td className="py-4 px-4 text-cyan-300 font-semibold">Interlocked air-locks with heated desiccant air curtains and PT100 sub-floor regulation</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Temperature Compliance Auditing</td>
                  <td className="py-4 px-4 text-slate-400">Manual probe readings or disconnected chart recorders risking BRCGS non-conformance</td>
                  <td className="py-4 px-4 text-cyan-300 font-semibold">Automated BS EN 12830 Class 1 encrypted database with live Mean Kinetic Temperature (MKT)</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Gas Leak &amp; Life Safety Response</td>
                  <td className="py-4 px-4 text-slate-400">Standalone buzzer with manual ventilation switching and delayed technician notification</td>
                  <td className="py-4 px-4 text-cyan-300 font-semibold">BS EN 378 two-stage automated purge, emergency solenoid shutoff, and instant SMS alerts</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Entrapment Protection</td>
                  <td className="py-4 px-4 text-slate-400">Basic mechanical push-rod easily frozen stuck in sub-zero freezer environments</td>
                  <td className="py-4 px-4 text-cyan-300 font-semibold">Heated internal mushroom emergency stop pushbuttons with UPS backup and siren beacons</td>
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
              Cold Storage &amp; Industrial Refrigeration FAQs
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              Technical answers regarding floating pressure control, defrost optimization, BS EN 378 ammonia safety, and sub-floor heating.
            </p>
          </div>

          <div className="space-y-6">
            {/* FAQ 1 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>How does dynamic floating head and suction pressure control save up to 25% energy?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Traditional refrigeration systems run on fixed head and suction setpoints configured for worst-case summer heatwaves, wasting substantial power year-round. Our supervisory algorithms dynamically float condensing pressure down to wet-bulb ambient limits while floating suction pressure upward to the maximum allowable evaporating temperature that satisfies cooling demand. Every 1 degree Celsius increase in evaporating temperature cuts compressor electrical consumption by 2% to 3%.
              </p>
            </div>

            {/* FAQ 2 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>What controls prevent room temperature spikes during evaporator defrost cycles?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                We engineer intelligent staggered defrost schedules across cold storage zones, ensuring adjacent evaporators never defrost simultaneously. Automated multi-step valve routines isolate liquid feed, bleed suction pressure back to the compressor, inject hot gas, and enforce a fan delay drain period following defrost termination to freeze residual water droplets onto the coil, completely eliminating room fogging, ceiling snow, and thermal spikes.
              </p>
            </div>

            {/* FAQ 3 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>How does MASK integrate BS EN 378 toxic gas safety for industrial ammonia (NH3) plants?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Our BS EN 378 compliant safety architecture links dual electrochemical and catalytic NH3 sensors to a fail-safe safety PLC. Detecting 25 to 50 PPM triggers Stage 1 mechanical purge ventilation and operator alerts. Reaching 300 PPM initiates Stage 2 emergency plant shutdown: isolating high-pressure liquid block valves, dumping electrical power to non-Ex equipment, and activating high-velocity roof extraction fans and external strobe sounders.
              </p>
            </div>

            {/* FAQ 4 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>How do air-lock vestibules and under-floor heaters protect cold store structural integrity?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                In sub-zero facilities (-25C to -30C), ground moisture can freeze and cause catastrophic floor heave, cracking concrete slabs. We automate sub-floor glycol heating grids or electric heat tracing based on multi-point sub-slab PT100 sensors. At entrances, PLC interlocks prevent inner and outer fast-action doors from opening simultaneously, while heated desiccant air curtains strip ambient moisture to prevent ice accumulation on floors and doorway thresholds.
              </p>
            </div>

            {/* FAQ 5 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>What temperature logging standards govern UK food distribution and pharmaceutical cold chain?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                All data acquisition meets BS EN 12830 (Temperature recorders for the transport, storage and distribution of temperature-sensitive goods) and 21 CFR Part 11 / EU Annex 11 for pharmaceutical GDP. Temperature probes calibrated to +/- 0.3C record continuous timestamped readings into a tamper-evident database, automatically notifying duty managers via SMS, voice dialer, and email if excursion thresholds are threatened.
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
            Optimize Your Cold Storage Facility for Maximum Efficiency &amp; Safety
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Speak directly with our senior industrial refrigeration and cold store automation engineers to review compressor rack upgrades, floating pressure optimization, or BS EN 378 safety panels.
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
              BS EN 378 &amp; BS EN 12830 Compliant
            </span>
            <span className="flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-cyan-400" />
              Devon Workshop &amp; UK-Wide Field Service
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
