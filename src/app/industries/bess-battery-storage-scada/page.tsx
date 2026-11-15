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
  BatteryCharging,
  Radio,
  Power
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'BESS SCADA & Battery Storage: UK Controls',
  description: 'UK utility-scale BESS control panels, SCADA integration, G99 grid compliance, container HVAC cooling, and NFPA 855 battery fire suppression interlocks.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/bess-battery-storage-scada/',
  },
  openGraph: {
    title: 'BESS SCADA & Battery Storage: UK Controls',
    description: 'UK utility-scale BESS control panels, SCADA integration, G99 grid compliance, container HVAC cooling, and NFPA 855 battery fire suppression interlocks.',
    url: 'https://maskcontrols.com/industries/bess-battery-storage-scada/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/bess-battery-storage-scada.jpg',
        width: 1200,
        height: 630,
        alt: 'Battery Energy Storage System BESS SCADA and Control Panel Integration UK',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BESS SCADA & Battery Storage: UK Controls',
    description: 'UK utility-scale BESS control panels, SCADA integration, G99 grid compliance, container HVAC cooling, and NFPA 855 battery fire suppression interlocks.',
    images: ['https://maskcontrols.com/images/bess-battery-storage-scada.jpg'],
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
          name: 'Water & Utilities Automation',
          item: 'https://maskcontrols.com/industries/water-utilities-automation-solutions/',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'BESS Battery Storage SCADA Integration',
          item: 'https://maskcontrols.com/industries/bess-battery-storage-scada/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/bess-battery-storage-scada/#service',
      name: 'BESS Battery Energy Storage SCADA & Control Systems Engineering',
      serviceType: 'Renewable Energy Automation & Substation SCADA',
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
        { '@type': 'AdministrativeArea', name: 'Cornwall' },
        { '@type': 'AdministrativeArea', name: 'Somerset' },
        { '@type': 'AdministrativeArea', name: 'South Wales' },
        { '@type': 'AdministrativeArea', name: 'East Anglia' },
      ],
      description: 'Turnkey BESS master control panels, G99/G100 grid compliance, container liquid cooling HVAC automation, NFPA 855 fire suppression interlocks, and DNP3/IEC 61850 SCADA gateways for UK battery storage assets.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How does MASK Control Systems ensure ENA Engineering Recommendation G99 compliance for BESS assets?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We engineer dedicated G99 protection panels housing certified multi-function loss-of-mains relays (such as ComAp InteliPro or Woodward). The system continuously monitors Rate of Change of Frequency (RoCoF), vector shift, over/under frequency (47.0Hz to 52.0Hz), and over/under voltage stages. In the event of grid detachment or islanding, the controller safely trips the master 33kV/11kV circuit breaker within statutory disconnection times (< 500ms) while providing fault ride-through (FRT) voltage support during transient dips.',
          },
        },
        {
          '@type': 'Question',
          name: 'What thermal management and HVAC controls are required for containerised battery storage?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Lithium iron phosphate (LFP) and NMC battery cells require tight thermal envelopes (typically 20°C to 25°C) to prevent thermal runaway and premature capacity loss. We engineer dual-redundant HVAC and liquid chiller control panels with modulating variable-speed scroll compressors, glycol loop circulation pumps, and motorized ambient economizer dampers. The PLC dynamically balances chilling load against real-time rack thermistor telemetry, maintaining cell temperature uniformity across multi-megawatt container suites.',
          },
        },
        {
          '@type': 'Question',
          name: 'How are fire suppression systems and emergency power-off (EPO) interlocked in BESS containers?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'In accordance with NFPA 855 and UK fire authority guidelines, our control panels integrate multi-stage fire safety interlocks. Early-warning off-gas sensors (detecting hydrogen and carbon monoxide before thermal runaway) trigger local alarms and ventilation. If aerosol or clean-agent (Novec 1230 / FM-200) suppression discharges, the safety PLC initiates an immediate Emergency Power Off (EPO), tripping the DC contactors, opening the HV vacuum circuit breaker, and closing fire dampers to contain the extinguishant.',
          },
        },
        {
          '@type': 'Question',
          name: 'Which protocols are used to bridge battery management systems (BMS), inverters, and DNO SCADA?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We deploy industrial PLC gateways (Siemens S7-1500 or Rockwell ControlLogix) running multi-protocol translation. The controller polls lithium-ion BMS racks and bi-directional PCS inverters over Modbus TCP or CANbus, aggregates telemetry (cell voltages, SOC, SOH, alarms), and exposes DNP3 Outstation or IEC 61850 MMS data to the regional Distribution Network Operator (DNO) and National Grid ESO control rooms with encrypted telemetry.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can MASK Control Systems implement G100 export and import limitation schemes?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. ENA Engineering Recommendation G100 requires fail-safe export limitation when generation or storage capacity exceeds the agreed DNO grid connection capacity. We deploy fail-safe G100 compliant monitoring schemes utilizing dual-redundant class 0.5S power transducers and dedicated hardware watchdogs that automatically throttle inverter power output within 5 seconds if grid export thresholds are approached.',
          },
        },
      ],
    },
  ],
};

export default function BessBatteryStorageScadaPage() {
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
            <Link href="/industries/water-utilities-automation-solutions/" className="hover:text-[#6DA7BF] transition-colors">Water &amp; Utilities</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-white font-medium truncate">BESS SCADA &amp; Battery Storage</span>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative pt-12 pb-16 md:pt-16 md:pb-20 border-b border-white/10 bg-gradient-to-b from-[#0C121C] via-[#070D16] to-[#070D16] overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#6DA7BF]/5 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#6DA7BF]/15 text-[#6DA7BF] border border-[#6DA7BF]/30 flex items-center gap-1.5">
                <BatteryCharging className="w-3.5 h-3.5 text-[#6DA7BF]" />
                Utility-Scale Energy Storage
              </span>
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                G99 Grid Code &amp; NFPA 855 Aligned
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.15]">
                  Battery Energy Storage Systems (BESS): SCADA Integration, Container HVAC &amp; G99 Grid Synchronisation
                </h1>

                <p className="text-lg sm:text-xl text-slate-300 font-light leading-relaxed">
                  Engineered for UK renewable energy developers, EPC contractors, and DNO network operators. MASK Control Systems Ltd delivers turnkey utility-scale BESS master control panels, G99/G100 grid compliance, closed-loop container liquid cooling HVAC automation, NFPA 855 fire suppression interlocks, and multi-protocol DNP3/IEC 61850 substation SCADA gateways.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href="/contact/"
                    className="px-6 py-3.5 rounded-xl bg-[#6DA7BF] text-slate-950 font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all text-center shadow-lg flex items-center gap-2"
                  >
                    <span>Request BESS Engineering Consultation</span>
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
                    src="/images/bess-battery-storage-scada.jpg"
                    alt="Battery Energy Storage System BESS SCADA and Control Panel Integration UK"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 500px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070D16]/90 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10">
                    <p className="text-xs text-slate-300 font-light flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Custom BESS master control panels engineered in Cullompton, Devon.</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Engineering Benchmarks Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/10 not-prose">
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/5">
                <div className="text-2xl font-bold text-[#6DA7BF]">ENA G99</div>
                <div className="text-xs text-slate-400 mt-1">Certified Loss-of-Mains Protection</div>
              </div>
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/5">
                <div className="text-2xl font-bold text-emerald-400">&lt; 500ms</div>
                <div className="text-xs text-slate-400 mt-1">Dynamic Frequency Response (DFR)</div>
              </div>
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/5">
                <div className="text-2xl font-bold text-amber-400">NFPA 855</div>
                <div className="text-xs text-slate-400 mt-1">Automated Fire &amp; Gas EPO Tripping</div>
              </div>
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/5">
                <div className="text-2xl font-bold text-white">DNP3 / 61850</div>
                <div className="text-xs text-slate-400 mt-1">DNO &amp; National Grid SCADA Telemetry</div>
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
                    Ensuring Grid Stability &amp; Thermal Safety for UK Energy Storage
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                    The rapid rollout of utility-scale battery energy storage systems (BESS) across the UK is critical for stabilizing a grid saturated with intermittent wind and solar generation. However, connecting multi-megawatt lithium-ion storage assets to 11kV, 33kV, or 132kV distribution networks presents extreme engineering challenges: strict ENA Engineering Recommendation G99 disconnection compliance, real-time frequency response within 500 milliseconds, and catastrophic thermal runaway prevention under NFPA 855 directives.
                  </p>
                  <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                    Headquartered in Cullompton, Devon, MASK Control Systems Ltd delivers comprehensive automation and electrical engineering for stationary energy storage. We design and manufacture bespoke BESS master plant controllers, G99 protection switchboards, liquid cooling chiller automation panels, emergency power-off (EPO) safety loops, and cyber-secure DNP3 / IEC 61850 SCADA outstations for sites across the United Kingdom.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core BESS Automation Capabilities */}
        <section className="py-16 border-b border-white/10 bg-[#0C121C]/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6DA7BF]">Technical Capabilities</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-2">
                Specialized Control &amp; SCADA Engineering for Utility BESS Sites
              </h2>
              <p className="text-sm sm:text-base text-slate-400 font-light mt-3 leading-relaxed">
                From battery container thermal regulation to grid export limitation, our systems engineers deliver deterministic, sub-second automation:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Feature 1 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#6DA7BF]/10 border border-[#6DA7BF]/20 flex items-center justify-center text-[#6DA7BF]">
                  <Power className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">ENA G99 &amp; G100 Grid Protection Panels</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Certified loss-of-mains protection relays continuously monitoring RoCoF (Rate of Change of Frequency), vector shift, and voltage stages. Integrates G100 fail-safe power transducers that throttle inverter export within 5 seconds to prevent grid overload.
                </p>
                <div className="pt-2 text-xs text-[#6DA7BF] font-semibold flex items-center gap-1">
                  <span>Certified RoCoF &amp; Export Limitation Tripping</span>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
                  <Thermometer className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Container Liquid Cooling &amp; HVAC Loops</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Precision thermal management for liquid-cooled cold plates and DX air handling units. Features modulating inverter-driven chiller compressors, glycol loop pump sequencing, and ambient economizer damper modulation maintaining cells between 20°C and 25°C.
                </p>
                <div className="pt-2 text-xs text-teal-400 font-semibold flex items-center gap-1">
                  <span>Liquid Chiller Modulation &amp; Thermal Uniformity</span>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400">
                  <Flame className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">NFPA 855 Fire &amp; Gas EPO Interlocks</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Multi-stage safety architecture integrating early-warning off-gas sensors (H2, CO, VOCs), clean-agent Novec 1230 discharge monitors, explosion relief dampers, and fail-safe Emergency Power Off (EPO) signals tripping HV vacuum circuit breakers.
                </p>
                <div className="pt-2 text-xs text-red-400 font-semibold flex items-center gap-1">
                  <span>Off-Gas Early Warning &amp; Circuit Breaker EPO</span>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  <Server className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">BMS Telemetry &amp; Inverter Integration</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Multi-protocol polling of battery management system (BMS) strings and power conversion system (PCS) inverters over Modbus TCP, CANopen, and Ethernet. Aggregates rack voltages, cell thermistors, state of charge (SOC), and state of health (SOH).
                </p>
                <div className="pt-2 text-xs text-blue-400 font-semibold flex items-center gap-1">
                  <span>Sub-Second Multi-Inverter Coordination</span>
                </div>
              </div>

              {/* Feature 5 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                  <Radio className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">DNP3 &amp; IEC 61850 DNO SCADA Outstations</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Secure RTU communications connecting the BESS plant directly to regional DNO control rooms (National Grid, UKPN, SSEN, SPEN). Supports DNP3 Outstation with secure authentication and IEC 60870-5-104 telemetry for real-time dispatch.
                </p>
                <div className="pt-2 text-xs text-purple-400 font-semibold flex items-center gap-1">
                  <span>DNO Telemetry &amp; Dynamic Frequency Response</span>
                </div>
              </div>

              {/* Feature 6 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Activity className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Sub-Millisecond Fault Sequence Recording</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  GPS-synchronized IEEE 1588 PTP or IRIG-B time-stamping capturing sub-millisecond digital events during grid transient faults. Enables definitive post-mortem root-cause analysis for insurance and National Grid compliance sign-offs.
                </p>
                <div className="pt-2 text-xs text-emerald-400 font-semibold flex items-center gap-1">
                  <span>GPS Time-Stamped Sequence of Events (SER)</span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Safety, Grid Codes & Switchgear Engineering */}
        <section className="py-16 border-b border-white/10 bg-[#070D16]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              <div className="lg:col-span-6 space-y-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#6DA7BF]">Grid &amp; Fire Safety</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Form 4b Switchboards, G99 Protection &amp; Defra Environmental Safety
                </h2>
                <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  Utility-scale BESS sites combine high-voltage AC grid connections with high-current DC battery strings capable of delivering severe prospective short-circuit fault currents (exceeding 50kA).
                </p>
                <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  MASK Control Systems designs auxiliary switchgear and control enclosures engineered for the harshest utility environments:
                </p>

                <ul className="space-y-3 text-sm text-slate-300 font-light">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>BS EN 61439-2 Form 4b Enclosures:</strong> Total physical compartmentalisation separating main copper busbars from outgoing feeder terminals, allowing safe maintenance without de-energizing adjacent battery strings.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Short-Circuit Withstand Validation:</strong> All switchboards, busbar droppers, and protection relays are calculated and sized to withstand peak prospective fault currents to BS EN 61439-1.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Dual-Redundant 110V DC UPS Battery Tripping:</strong> Fail-safe DC control power distribution ensuring that protection relays and motorized breaker trip coils remain active even during total AC blackout.</span>
                  </li>
                </ul>

                <div className="pt-2">
                  <Link 
                    href="/control-panel-sccr-fault-level-calculation-guide/"
                    className="text-xs font-semibold text-[#6DA7BF] hover:underline flex items-center gap-1"
                  >
                    Read our technical guide on SCCR and fault level calculations <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="p-6 sm:p-8 rounded-2xl bg-[#0C121C] border border-white/10 space-y-6">
                  <h3 className="text-lg font-bold text-white border-b border-white/10 pb-4 flex items-center justify-between">
                    <span>BESS Regulatory &amp; Grid Code Matrix</span>
                    <Shield className="w-5 h-5 text-[#6DA7BF]" />
                  </h3>

                  <div className="space-y-4 text-xs sm:text-sm">
                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-semibold text-white flex items-center justify-between">
                        <span>ENA Engineering Recommendation G99</span>
                        <span className="text-emerald-400 font-mono text-xs">UK Grid Code</span>
                      </div>
                      <p className="text-slate-400 font-light">Mandatory loss-of-mains RoCoF protection and frequency response for UK grid connections.</p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-semibold text-white flex items-center justify-between">
                        <span>ENA Recommendation G100</span>
                        <span className="text-teal-400 font-mono text-xs">Export Limiting</span>
                      </div>
                      <p className="text-slate-400 font-light">Fail-safe power monitoring schemes preventing battery discharge from exceeding DNO export agreements.</p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-semibold text-white flex items-center justify-between">
                        <span>NFPA 855 / IEC 62933</span>
                        <span className="text-blue-400 font-mono text-xs">Fire &amp; Battery Safety</span>
                      </div>
                      <p className="text-slate-400 font-light">Stationary battery energy storage installation, thermal runaway containment, and gas detection standards.</p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-semibold text-white flex items-center justify-between">
                        <span>IEC 61850 &amp; DNP3 Telemetry</span>
                        <span className="text-purple-400 font-mono text-xs">Substation SCADA</span>
                      </div>
                      <p className="text-slate-400 font-light">Standardized electrical substation communication protocols for automated remote dispatch.</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Master Controller & Software Architecture */}
        <section className="py-16 border-b border-white/10 bg-[#0C121C]/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6DA7BF]">Control Architecture</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-2">
                PLC Hardware, Cloud SCADA &amp; Cyber-Secure Edge Gateways
              </h2>
              <p className="text-sm sm:text-base text-slate-400 font-light mt-3 leading-relaxed">
                We engineer scalable automation architectures built for the 20-year operational lifecycle of UK utility storage assets:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 not-prose">
              
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-teal-500/20 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-base">Siemens S7-1500 &amp; SIPROTEC</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-teal-500/20 text-teal-300">Substation Tier</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Redundant S7-1500R/H hot-standby CPUs paired with SIPROTEC numerical protection relays. Executes sub-500ms dynamic frequency response (DFR), active power ramps, and PROFINET communications to container I/O islands.
                </p>
                <div className="pt-2">
                  <Link href="/siemens-plc/" className="text-xs font-semibold text-[#6DA7BF] hover:underline flex items-center gap-1">
                    Explore Siemens capabilities <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-blue-500/20 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-base">Rockwell ControlLogix 5580</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-500/20 text-blue-300">Modular Gateway</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  High-throughput chassis architecture with dedicated ProSoft DNP3 and Modbus TCP communication co-processors. Interfaces with multiple battery inverter skids and auxiliary power distribution switchgear.
                </p>
                <div className="pt-2">
                  <Link href="/allen-bradley-plc/" className="text-xs font-semibold text-[#6DA7BF] hover:underline flex items-center gap-1">
                    Explore Rockwell capabilities <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-purple-500/20 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-base">Ignition SCADA &amp; Cloud</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-purple-500/20 text-purple-300">Real-Time Telemetry</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Comprehensive HMI/SCADA platform delivering real-time single-line diagram (SLD) visualization, thermal heat maps across battery racks, revenue settlement logs, and automated alarm notification dispatch.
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
                Frequently Asked Questions: BESS Automation
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 font-light mt-2">
                Key questions asked by UK renewable energy developers, EPC contractors, and DNO engineers:
              </p>
            </div>

            <div className="space-y-4 not-prose">
              
              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    How does MASK Control Systems ensure ENA Engineering Recommendation G99 compliance for BESS assets?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  We engineer dedicated G99 protection panels housing certified multi-function loss-of-mains relays (such as ComAp InteliPro or Woodward). The system continuously monitors Rate of Change of Frequency (RoCoF), vector shift, over/under frequency (47.0Hz to 52.0Hz), and over/under voltage stages. In the event of grid detachment or islanding, the controller safely trips the master 33kV/11kV circuit breaker within statutory disconnection times (&lt; 500ms) while providing fault ride-through (FRT) voltage support during transient dips.
                </div>
              </details>

              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    What thermal management and HVAC controls are required for containerised battery storage?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  Lithium iron phosphate (LFP) and NMC battery cells require tight thermal envelopes (typically 20°C to 25°C) to prevent thermal runaway and premature capacity loss. We engineer dual-redundant HVAC and liquid chiller control panels with modulating variable-speed scroll compressors, glycol loop circulation pumps, and motorized ambient economizer dampers. The PLC dynamically balances chilling load against real-time rack thermistor telemetry, maintaining cell temperature uniformity across multi-megawatt container suites.
                </div>
              </details>

              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    How are fire suppression systems and emergency power-off (EPO) interlocked in BESS containers?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  In accordance with NFPA 855 and UK fire authority guidelines, our control panels integrate multi-stage fire safety interlocks. Early-warning off-gas sensors (detecting hydrogen and carbon monoxide before thermal runaway) trigger local alarms and ventilation. If aerosol or clean-agent (Novec 1230 / FM-200) suppression discharges, the safety PLC initiates an immediate Emergency Power Off (EPO), tripping the DC contactors, opening the HV vacuum circuit breaker, and closing fire dampers to contain the extinguishant.
                </div>
              </details>

              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    Which protocols are used to bridge battery management systems (BMS), inverters, and DNO SCADA?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  We deploy industrial PLC gateways (Siemens S7-1500 or Rockwell ControlLogix) running multi-protocol translation. The controller polls lithium-ion BMS racks and bi-directional PCS inverters over Modbus TCP or CANbus, aggregates telemetry (cell voltages, SOC, SOH, alarms), and exposes DNP3 Outstation or IEC 61850 MMS data to the regional Distribution Network Operator (DNO) and National Grid ESO control rooms with encrypted telemetry.
                </div>
              </details>

              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    Can MASK Control Systems implement G100 export and import limitation schemes?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  Yes. ENA Engineering Recommendation G100 requires fail-safe export limitation when generation or storage capacity exceeds the agreed DNO grid connection capacity. We deploy fail-safe G100 compliant monitoring schemes utilizing dual-redundant class 0.5S power transducers and dedicated hardware watchdogs that automatically throttle inverter power output within 5 seconds if grid export thresholds are approached.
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
                    Utility Energy Storage Engineering
                  </span>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                    Engineer G99 Grid Compliance &amp; SCADA Reliability for Your BESS
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                    Discuss your utility-scale battery energy storage project, G99/G100 protection panel requirements, container liquid chiller automation, or DNO SCADA gateway with our senior control engineers. We deliver bespoke electrical designs, proven PLC software, and seamless on-site commissioning across the UK.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 shrink-0">
                  <Link
                    href="/contact/"
                    className="px-8 py-4 rounded-xl bg-[#6DA7BF] text-slate-950 font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all text-center shadow-lg flex items-center justify-center gap-2"
                  >
                    <span>Request BESS Proposal</span>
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
