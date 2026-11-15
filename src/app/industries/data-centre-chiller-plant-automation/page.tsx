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
  Server,
  Fan,
  Droplets,
  ThermometerSnowflake,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'Data Centre Chiller Plant Automation | UK Controls',
  description: 'UK data centre chiller plant automation, CRAH unit staging, free cooling economizers, redundant hot-standby PLCs, and ASHRAE TC 9.9 thermal compliance.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/data-centre-chiller-plant-automation/',
  },
  openGraph: {
    title: 'Data Centre Chiller Plant Automation | UK Controls',
    description: 'UK data centre chiller plant automation, CRAH unit staging, free cooling economizers, redundant hot-standby PLCs, and ASHRAE TC 9.9 thermal compliance.',
    url: 'https://maskcontrols.com/industries/data-centre-chiller-plant-automation/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/data-centre-chiller-plant-automation.jpg',
        width: 1200,
        height: 630,
        alt: 'Data centre central chiller plant control panels, CRAH units and pumping automation',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Data Centre Chiller Plant Automation | UK Controls',
    description: 'UK data centre chiller plant automation, CRAH unit staging, free cooling economizers, redundant hot-standby PLCs, and ASHRAE TC 9.9 thermal compliance.',
    images: ['https://maskcontrols.com/images/data-centre-chiller-plant-automation.jpg'],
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
          name: 'Water & Utilities',
          item: 'https://maskcontrols.com/industries/water-utilities-automation-solutions/',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Data Centre Chiller Plant Automation',
          item: 'https://maskcontrols.com/industries/data-centre-chiller-plant-automation/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/data-centre-chiller-plant-automation/#service',
      name: 'Data Centre Chiller & Cooling Plant Automation Systems',
      provider: {
        '@type': 'EngineeringService',
        name: 'MASK Control Systems Ltd',
        url: 'https://maskcontrols.com/',
        telephone: '+44 7412 999343',
        email: 'info@maskcontrols.com',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Unit 4, Enterprise Court',
          addressLocality: 'St Helens',
          addressRegion: 'Merseyside',
          postalCode: 'WA9 5FZ',
          addressCountry: 'GB',
        },
      },
      serviceType: 'Critical Facilities Cooling Controls, Redundant PLC Systems & PUE Optimization',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Data Centre Cooling Automation Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Dual-Redundant Hot-Standby PLC Architectures (Bumpless Switchover)',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Chiller Plant Staging, Variable Primary Pumping & Lift Optimization',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Free Cooling Economizer & Adiabatic Cooler Modulation Controls',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'CRAH / CRAC Fan Speed Synchronization & Aisle Containment Pressure Control',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'BACnet IP, Modbus TCP & SNMP DCIM / EPMS Gateway Integration',
            },
          },
        ],
      },
      description: 'Turnkey control panels, dual-redundant hot-standby PLCs, chiller sequencing, CRAH staging, free cooling economizers, and ASHRAE TC 9.9 compliance for UK hyperscale and colocation data centres.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How do hot-standby redundant PLCs guarantee 100% cooling availability during electrical transients?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We deploy dual-redundant fault-tolerant PLC architectures (such as Rockwell ControlLogix 5580 Redundancy or Siemens S7-1500R/H) interconnected via dedicated high-speed fiber-optic cross-talk modules. The primary and secondary controllers continuously synchronize memory, timers, and I/O states every scan cycle. If a processor fault, power disruption, or firmware lockup occurs, the secondary CPU assumes primary control in under 50 milliseconds with zero bump to operating chillers, pumps, or CRAH units.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does dynamic chilled water reset lower data centre PUE without violating ASHRAE TC 9.9?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Modern IT servers adhering to ASHRAE TC 9.9 thermal guidelines operate reliably at higher supply air temperatures (18°C to 27°C). Our control algorithms dynamically elevate chilled water supply setpoints (e.g. from 7°C to 12°C or 15°C) based on real-time server rack delta-T and outdoor ambient wet-bulb temperatures. Every 1°C increase in chilled water temperature reduces chiller compressor lift and yields approximately 2% to 3% electrical energy savings, driving PUE toward sub-1.15 targets.',
          },
        },
        {
          '@type': 'Question',
          name: 'What control strategy is used to transition between free cooling economizers and mechanical chillers?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We monitor ambient dry-bulb and wet-bulb temperatures using dual-calibrated weather stations to compute outdoor air enthalpy. When ambient conditions fall below the chilled water return setpoint, modulating valves open to route water through plate-and-frame heat exchangers or adiabatic dry coolers, enabling full or partial water-side economization (free cooling). When ambient enthalpy rises, chillers sequence on smoothly with ramp-rate limiting to prevent supply temperature spikes.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do MASK control systems modulate CRAH fans in hot/cold aisle containment setups?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'In contained hot or cold aisle white spaces, Computer Room Air Handler (CRAH) EC fans are modulated via closed-loop PID control against differential pressure (dP) sensors installed between the aisle and the floor plenum or surrounding room (typically maintaining 10 Pa to 25 Pa). In accordance with the fan affinity laws, reducing fan speed by 20% slashes fan power consumption by approximately 50%, while preventing hot air recirculation into server inlets.',
          },
        },
        {
          '@type': 'Question',
          name: 'What industrial communication protocols do you integrate with DCIM and BMS suites?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Our critical cooling panels communicate natively over BACnet/IP, Modbus TCP, OPC UA, and SNMPv3. This enables comprehensive telemetry export to Data Centre Infrastructure Management (DCIM) and Electrical Power Monitoring Systems (EPMS), including real-time chiller COP, VFD running frequencies, differential pressures, loop water temperatures, PUE, and WUE metrics.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do you prevent Legionella and scaling in adiabatic cooling water loops?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Adiabatic and evaporative cooling loops require strict compliance with HSE ACoP L8 guidelines. MASK integrates automated water quality skids measuring electrical conductivity and pH. When cycles of concentration reach threshold limits, automated blowdown dump valves actuate, fresh makeup water is admitted, and proportional biocide and corrosion inhibitor pumps dose the system to prevent biofilm formation, Legionella risk, and heat exchanger scaling.',
          },
        },
      ],
    },
  ],
};

export default function DataCentreChillerPlantAutomationPage() {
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
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/industries/" className="hover:text-white transition-colors">Industries</Link>
            <span>/</span>
            <Link href="/industries/water-utilities-automation-solutions/" className="hover:text-white transition-colors">
              Water &amp; Utilities
            </Link>
            <span>/</span>
            <span className="text-[#6DA7BF] font-medium truncate">Data Centre Chiller Plant Automation</span>
          </div>
        </nav>

        {/* =========================================================================
            1. HERO SECTION (Living Island Card)
            ========================================================================= */}
        <section className="px-3 sm:px-6 lg:px-8 pt-6 pb-12">
          <div className="max-w-7xl mx-auto rounded-[32px] border border-white/10 bg-[#0C121C] shadow-[0_30px_90px_rgba(0,0,0,0.65)] relative overflow-hidden p-6 sm:p-10 lg:p-14">
            {/* Background Glow */}
            <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#6DA7BF]/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
              <div className="lg:col-span-7 space-y-6">
                {/* Badges */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#6DA7BF]/20 text-[#6DA7BF] border border-[#6DA7BF]/30">
                    Tier III / Tier IV Critical Facility
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/5 text-slate-300 border border-white/10">
                    ASHRAE TC 9.9 Compliance
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    16 min read
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.15]">
                  Data Centre Chiller &amp; Cooling Plant Automation: Redundant PLCs, Free Cooling &amp; ASHRAE TC 9.9 Compliance
                </h1>

                <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-light">
                  Mission-critical cooling plant automation engineered for UK hyperscale, enterprise, and colocation data centres. MASK designs and commissions dual-redundant hot-standby PLC systems (bumpless switchover under 50 ms), variable primary chiller sequencing, water-side free cooling economizers, CRAH fan differential pressure synchronization, and BACnet/IP DCIM telemetry integration.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                  <Link
                    href="/contact/"
                    className="px-6 py-3.5 rounded-xl bg-[#6DA7BF] text-[#070D16] font-bold text-xs uppercase tracking-wider hover:bg-[#8ec2d8] transition-all text-center flex items-center justify-center gap-2 shadow-lg shadow-[#6DA7BF]/20"
                  >
                    <span>Request Critical Plant Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <a
                    href="tel:+447412999343"
                    className="px-6 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-bold text-xs uppercase tracking-wider hover:bg-white/10 transition-all text-center flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-[#6DA7BF]" />
                    <span>Speak with Mike: +44 7412 999343</span>
                  </a>
                </div>
              </div>

              {/* Hero Image Card */}
              <div className="lg:col-span-5 relative">
                <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-[#070D16] group">
                  <Image
                    src="/images/data-centre-chiller-plant-automation.jpg"
                    alt="Data centre central cooling control panels, chillers and thermal management instrumentation"
                    width={700}
                    height={500}
                    className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070D16] via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#0C121C]/90 backdrop-blur-md border border-white/10">
                    <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">
                      Critical Facilities Infrastructure
                    </div>
                    <div className="text-sm font-semibold text-white mt-1">
                      2N Hot-Standby PLCs | Sub-1.15 PUE Optimization | Zero Thermal Runaway
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Specs Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 pt-8 border-t border-white/10">
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="text-xs font-mono text-slate-400">PLC REDUNDANCY</div>
                <div className="text-xl sm:text-2xl font-bold text-white mt-1">&lt; 50 ms</div>
                <div className="text-xs text-[#6DA7BF] mt-0.5">Bumpless Hot-Standby Transfer</div>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="text-xs font-mono text-slate-400">THERMAL GUIDELINE</div>
                <div className="text-xl sm:text-2xl font-bold text-white mt-1">ASHRAE TC 9.9</div>
                <div className="text-xs text-[#6DA7BF] mt-0.5">Class A1 Continuous Window</div>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="text-xs font-mono text-slate-400">PUE EFFICIENCY</div>
                <div className="text-xl sm:text-2xl font-bold text-white mt-1">&lt; 1.15 PUE</div>
                <div className="text-xs text-[#6DA7BF] mt-0.5">Free Cooling Economizers</div>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="text-xs font-mono text-slate-400">PROTOCOL INTEGRATION</div>
                <div className="text-xl sm:text-2xl font-bold text-white mt-1">BACnet / SNMP</div>
                <div className="text-xs text-[#6DA7BF] mt-0.5">Modbus TCP &amp; OPC UA DCIM</div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            2. STANDARDS & FRAMEWORKS TRUST BAR
            ========================================================================= */}
        <section className="py-6 bg-[#0C121C] border-y border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-6 text-xs text-slate-400">
              <div className="flex items-center gap-2 font-mono text-slate-300">
                <ShieldAlert className="w-4 h-4 text-[#6DA7BF]" />
                <span>STANDARDS &amp; FRAMEWORKS:</span>
              </div>
              <div className="flex flex-wrap items-center gap-6 sm:gap-8 font-semibold">
                <span className="text-slate-200">ASHRAE TC 9.9 (Thermal Guidelines for Data Processing)</span>
                <span className="text-slate-200">Uptime Institute Tier III / IV Concurrent Maintainability</span>
                <span className="text-slate-200">BS EN 50600 (Data Centre Facilities &amp; Infrastructure)</span>
                <span className="text-slate-200">BS EN 61439-2 (Form 4 Type 6/7 Separation)</span>
                <span className="text-slate-200">HSE ACoP L8 (Legionella &amp; Water Systems Safety)</span>
                <span className="text-slate-200">Rockwell ControlLogix / Siemens S7-1500R/H</span>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            3. THE CRITICAL HIGH-STAKES OF DATA CENTRE COOLING
            ========================================================================= */}
        <section className="py-20 bg-[#070D16]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Critical Facilities Challenges
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                High Heat Densities, PUE Scrutiny &amp; Zero-Tolerance Downtime
              </h2>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-light">
                Modern high-density data centres running AI inference, high-performance computing (HPC), and cloud workloads consume megawatts of power per hall, with server rack densities pushing beyond 30 kW to 80 kW per cabinet. At this thermal density, a total loss of chilled water circulation can result in white space thermal runaway in less than 90 seconds. Operators require fault-tolerant automation that balances continuous cooling reliability with aggressive PUE reduction.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-rose-500/30 hover:border-rose-500/60 transition-all">
                <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 mb-4">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Thermal Runaway &amp; Server Throttling</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  If chiller staging lags or a single control processor hangs during an electrical bus transfer, supply air temperatures spike immediately. Servers throttle CPU clock rates or initiate thermal emergency shutdowns, breaching tenant SLAs and causing millions in contractual penalties.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-amber-500/30 hover:border-amber-500/60 transition-all">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-4">
                  <Zap className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Escalating Energy Costs &amp; PUE Penalties</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Cooling infrastructure accounts for up to 40% of total data centre facility electrical demand. Static chilled water setpoints, uncontrolled bypass valves, and unoptimized CRAH fan speeds inflate Power Usage Effectiveness (PUE) to 1.4 or higher, violating corporate ESG mandates.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-blue-500/30 hover:border-blue-500/60 transition-all">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-4">
                  <Droplets className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Water Scarcity &amp; Legionella Compliance</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Evaporative cooling towers and adiabatic dry coolers face rigorous Water Usage Effectiveness (WUE) scrutiny and strict HSE ACoP L8 Legionella monitoring. Manual blowdown or faulty conductivity sensors risk severe bacterial growth or excessive municipal water waste.
                </p>
              </div>
            </div>

            {/* Architecture Comparison Table */}
            <div className="mt-14 rounded-2xl bg-[#0C121C] border border-white/10 overflow-hidden">
              <div className="p-6 bg-white/[0.02] border-b border-white/10">
                <h3 className="text-lg font-bold text-white">
                  Conventional Commercial BMS vs MASK Industrial Critical Facilities Automation
                </h3>
                <p className="text-xs text-slate-400 font-light mt-1">
                  Why commercial building management systems (BMS) fail in mission-critical Tier III/IV data centre environments.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-[#070D16] text-slate-400 font-mono uppercase tracking-wider text-[11px] border-b border-white/10">
                    <tr>
                      <th className="py-4 px-6">System Characteristic</th>
                      <th className="py-4 px-6">Commercial Building BMS (Standard HVAC)</th>
                      <th className="py-4 px-6 text-[#6DA7BF]">MASK Critical Facilities Automation Architecture</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Controller Architecture</td>
                      <td className="py-4 px-6 text-rose-300">Single DDC controller per plant. Processor crash halts entire cooling plant.</td>
                      <td className="py-4 px-6 text-emerald-300">Dual-Redundant Hot-Standby PLCs with bumpless fiber cross-talk switchover (&lt;50ms).</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Scan Time &amp; Execution</td>
                      <td className="py-4 px-6 text-slate-400">1,000 ms to 3,000 ms polling loops. Sluggish valve response during load steps.</td>
                      <td className="py-4 px-6 text-white">Deterministic 10 ms to 50 ms PLC execution; rapid hydraulic balance stabilization.</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Electrical Transient Survival</td>
                      <td className="py-4 px-6 text-rose-300">DDC controllers re-boot during ATS mains-to-generator transfer (3-5 min outage).</td>
                      <td className="py-4 px-6 text-emerald-300">Dual 24V DC battery-buffered UPS supplies keep PLC, network switches, and I/O online 100%.</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Chiller Plant Optimization</td>
                      <td className="py-4 px-6 text-slate-400">Fixed chilled water setpoints (e.g. 6°C constant) with static staging thresholds.</td>
                      <td className="py-4 px-6 text-white">Dynamic CHWST reset to 12°C-18°C, lift minimization, and COP-based chiller sequencing.</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Aisle Containment Pressure</td>
                      <td className="py-4 px-6 text-slate-400">Constant volume fan operation or manual technician speed balancing. High fan power.</td>
                      <td className="py-4 px-6 text-white">Closed-loop differential pressure (dP) modulation to fan affinity laws; 50% fan energy cut.</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">DCIM Telemetry Integration</td>
                      <td className="py-4 px-6 text-slate-400">Proprietary protocols or slow serial bridges with frequent polling dropped packets.</td>
                      <td className="py-4 px-6 text-white">Native BACnet/IP, Modbus TCP, SNMPv3, and OPC UA uplinks with sub-second DCIM updates.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            4. FIVE ENGINEERING PILLARS OF MASK COOLING PLANT AUTOMATION
            ========================================================================= */}
        <section className="py-20 bg-[#0A101A] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-16">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Core Engineering Capabilities
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Five Engineering Pillars of Data Centre Cooling Automation
              </h2>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-light">
                From high-capacity variable primary chiller staging to hot-aisle differential pressure synchronization, our automation architectures guarantee concurrent maintainability and thermal stability:
              </p>
            </div>

            <div className="space-y-12">
              {/* Pillar 1 */}
              <div className="p-8 rounded-3xl bg-[#0C121C] border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#6DA7BF]/20 text-[#6DA7BF] font-mono text-sm font-bold flex items-center justify-center border border-[#6DA7BF]/30">
                      01
                    </span>
                    <h3 className="text-xl font-bold text-white">
                      Fault-Tolerant Dual-Redundant Hot-Standby PLC Architectures
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Under Uptime Institute Tier III and Tier IV guidelines, cooling systems must feature concurrent maintainability. MASK engineers dual-redundant hot-standby PLCs (Rockwell ControlLogix 5580 Redundancy or Siemens S7-1500R/H) connected via dedicated high-speed fiber-optic synchronization links. The secondary controller tracks the primary in real time, guaranteeing bumpless failover under 50 milliseconds with zero interruption to chiller compressors, primary pumps, or CRAH units.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Bumpless Processor Failover Under 50 Milliseconds</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Device Level Ring (DLR) &amp; MRP Fault-Tolerant Networks</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Dual 24V DC Battery-Buffered UPS Power Supplies</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Form 4 Type 6/7 Segregated Control Panel Builds</span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Link
                      href="/blog/control-panel-forms-of-separation-bs-en-61439-guide/"
                      className="text-xs font-semibold text-[#6DA7BF] hover:underline inline-flex items-center gap-1.5"
                    >
                      Read our guide on Form 1 to Form 4 Enclosure Separation to BS EN 61439 <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">REDUNDANCY METRICS</div>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Switchover Time</span>
                      <span className="font-bold text-emerald-400">&lt; 50 ms Bumpless</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Sync Medium</span>
                      <span className="font-bold text-white">Dedicated Fiber Pair</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Topology</span>
                      <span className="font-bold text-white">Ring (DLR / MRP)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Availability Rating</span>
                      <span className="font-bold text-white">99.999% (Five Nines)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pillar 2 */}
              <div className="p-8 rounded-3xl bg-[#0C121C] border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#6DA7BF]/20 text-[#6DA7BF] font-mono text-sm font-bold flex items-center justify-center border border-[#6DA7BF]/30">
                      02
                    </span>
                    <h3 className="text-xl font-bold text-white">
                      Chiller Plant Sequencing, Lift Minimization &amp; Variable Primary Pumping
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Fixed chiller staging based purely on return water temperature wastes substantial energy during low-load intervals. MASK engineers advanced variable primary flow (VPF) and primary-secondary decoupler control. Our PLC algorithms calculate real-time thermal load (kW / tons of refrigeration) and compressor lift, staging centrifugal, screw, or magnetic-bearing chillers at their optimal Coefficient of Performance (COP) sweet spot while enforcing minimum evaporator flow limits.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Real-Time Chiller COP &amp; Lift Calculation Algorithms</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Variable Primary Flow Modulation &amp; Low-dP Bypass Control</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Dynamic Chilled Water Temperature Reset (7°C to 15°C)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Lead/Lag Equipment Equal-Run-Time Rotation Logic</span>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">CHILLER EFFICIENCY</div>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">COP Target</span>
                      <span className="font-bold text-emerald-400">&gt; 6.5 Peak Load</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Energy Reduction</span>
                      <span className="font-bold text-white">2-3% per °C Reset</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Bypass Control</span>
                      <span className="font-bold text-white">Fast Modulating Fast-Act</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Evaporator Safety</span>
                      <span className="font-bold text-white">Ultrasonic Flow Guard</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pillar 3 */}
              <div className="p-8 rounded-3xl bg-[#0C121C] border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#6DA7BF]/20 text-[#6DA7BF] font-mono text-sm font-bold flex items-center justify-center border border-[#6DA7BF]/30">
                      03
                    </span>
                    <h3 className="text-xl font-bold text-white">
                      Free Cooling Economizers &amp; Adiabatic Cooler Modulation Controls
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Taking full advantage of the UK climate allows data centres to operate in 100% free cooling mode for up to 6,000 hours per year. MASK integrates dual-redundant weather stations measuring ambient dry-bulb and wet-bulb temperatures. When ambient enthalpy permits, modulating control valves transition chilled water through plate-and-frame heat exchangers or adiabatic dry coolers, shutting down mechanical compressors and driving facility PUE below 1.15.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Enthalpy-Based Free Cooling Changeover Logic</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Adiabatic Water Spray Modulation &amp; Low-Water Mode</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Automated Conductivity Blowdown &amp; Biocide Skids</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>HSE ACoP L8 Legionella Risk Prevention Protocols</span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Link
                      href="/industries/municipal-clean-water-treatment/"
                      className="text-xs font-semibold text-[#6DA7BF] hover:underline inline-flex items-center gap-1.5"
                    >
                      Explore our Municipal &amp; Utility Water Treatment Control Capabilities <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">FREE COOLING STATS</div>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">UK Free Cool Hours</span>
                      <span className="font-bold text-emerald-400">Up to 6,000 hrs/yr</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">WUE Conservation</span>
                      <span className="font-bold text-white">Dry / Adiabatic Hybrid</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Changeover Spike</span>
                      <span className="font-bold text-white">&lt; 0.5°C Loop Transient</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Water Treatment</span>
                      <span className="font-bold text-white">Automated Auto-Flush</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pillar 4 */}
              <div className="p-8 rounded-3xl bg-[#0C121C] border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#6DA7BF]/20 text-[#6DA7BF] font-mono text-sm font-bold flex items-center justify-center border border-[#6DA7BF]/30">
                      04
                    </span>
                    <h3 className="text-xl font-bold text-white">
                      CRAH Fan Differential Pressure Synchronization &amp; ASHRAE TC 9.9
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Computer Room Air Handler (CRAH) and CRAC units must respond instantly to IT load variations without generating acoustic resonance or air starved zones. MASK modulates EC fan speeds based on hot aisle / cold aisle differential pressure (dP) sensors (typically maintaining 10 Pa to 25 Pa). In accordance with the fan affinity laws, dropping fan speed by 20% reduces fan electrical power by ~50%, while keeping white space supply air precisely within ASHRAE TC 9.9 recommended envelopes (18°C to 27°C).
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Closed-Loop Cold/Hot Aisle dP Tracking (10 Pa to 25 Pa)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>ASHRAE TC 9.9 Class A1 Envelope Enforcement</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Fan Affinity Law Power Optimization (~50% Energy Cut)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Anti-Hunting Fan Staging &amp; Resonant Avoidance Zones</span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Link
                      href="/blog/control-panel-thermal-management-cooling-guide/"
                      className="text-xs font-semibold text-[#6DA7BF] hover:underline inline-flex items-center gap-1.5"
                    >
                      Read our guide on Thermal Management &amp; Cooling Calculations <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">WHITE SPACE CONTROL</div>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Target Supply Temp</span>
                      <span className="font-bold text-white">22°C ± 1°C Stable</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Aisle Pressure (dP)</span>
                      <span className="font-bold text-emerald-400">15 Pa ± 2 Pa</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Fan Energy Cut</span>
                      <span className="font-bold text-white">~50% at 80% Speed</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Failure Response</span>
                      <span className="font-bold text-white">Auto-Boost Adjacent Units</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pillar 5 */}
              <div className="p-8 rounded-3xl bg-[#0C121C] border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#6DA7BF]/20 text-[#6DA7BF] font-mono text-sm font-bold flex items-center justify-center border border-[#6DA7BF]/30">
                      05
                    </span>
                    <h3 className="text-xl font-bold text-white">
                      DCIM, EPMS &amp; Multi-Protocol Integration (BACnet, Modbus, SNMP)
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Data centre operations require seamless visibility across IT, thermal, and electrical domains. MASK builds control panels with native multi-protocol gateways supporting BACnet/IP, Modbus TCP/RTU, SNMPv3, and OPC UA. Real-time cooling data (valve percentages, return temperatures, chiller kW, fan speeds, flow rates, and PUE/WUE metrics) streams continuously to DCIM and SCADA suites without polling bottlenecks.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>BACnet/IP B-BC (Building Controller) Profile Compliance</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Modbus TCP &amp; SNMPv3 Encrypted Network Telemetry</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Automated Real-Time PUE and WUE Calculation Logic</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Sub-Second Alarm Annunciation &amp; Sequence of Events</span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Link
                      href="/blog/multi-vendor-plc-integration-profinet-ethernet-ip-guide/"
                      className="text-xs font-semibold text-[#6DA7BF] hover:underline inline-flex items-center gap-1.5"
                    >
                      Read our guide on Multi-Vendor PLC Integration &amp; Industrial Gateways <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">DCIM GATEWAYS</div>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Supported Protocols</span>
                      <span className="font-bold text-white">BACnet, Modbus, SNMP</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Data Latency</span>
                      <span className="font-bold text-emerald-400">&lt; 100 ms Local</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Security Standard</span>
                      <span className="font-bold text-white">IEC 62443 Cyber Ready</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">DCIM Export</span>
                      <span className="font-bold text-white">OPC UA / REST API</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            5. TECHNICAL COMPARISON: CHILLED WATER VS DIRECT EXPANSION VS LIQUID COOLING
            ========================================================================= */}
        <section className="py-20 bg-[#070D16]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Thermal Architecture Evaluation
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Chilled Water (CHW) vs Direct Expansion (DX) vs Direct Liquid-to-Chip (DLC)
              </h2>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-light">
                Depending on rack kilowatt density and enterprise scale, data centres deploy diverse cooling topologies. MASK configures bespoke automation architectures across all three core models:
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0C121C]">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-[#070D16] text-slate-400 font-mono uppercase tracking-wider text-[11px] border-b border-white/10">
                  <tr>
                    <th className="py-4 px-6">Specification Parameter</th>
                    <th className="py-4 px-6 text-[#6DA7BF]">Central Chilled Water (CHW) Plant</th>
                    <th className="py-4 px-6 text-white">Direct Expansion (DX) Air-Cooled</th>
                    <th className="py-4 px-6 text-white">Direct Liquid-to-Chip (DLC) / CDU</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Typical Rack Density Range</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">5 kW to 30 kW per Rack (Medium/High)</td>
                    <td className="py-4 px-6">2 kW to 10 kW per Rack (Edge/Low)</td>
                    <td className="py-4 px-6">30 kW to 100 kW+ per Rack (AI/HPC)</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Free Cooling Potential</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">High: Water-side economizers yield 4,000 to 6,000 hrs/yr in UK</td>
                    <td className="py-4 px-6">Moderate: Air-side economizers limited by ambient filtration/humidity</td>
                    <td className="py-4 px-6">Maximum: Warm water cooling (32°C to 45°C) enables 100% year-round dry cooling</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Redundancy Mechanism</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">N+1 / 2N Chillers &amp; Variable Pumps with dual hot-standby PLCs</td>
                    <td className="py-4 px-6">Independent refrigerant circuits with standalone packaged controls</td>
                    <td className="py-4 px-6">N+1 Coolant Distribution Units (CDUs) with secondary loop pressure regulation</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Primary Control Variable</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">Chilled water loop differential pressure &amp; supply air temperature</td>
                    <td className="py-4 px-6">Refrigerant suction/discharge pressure and expansion valve superheat</td>
                    <td className="py-4 px-6">Secondary loop supply temperature (dew point safety) &amp; manifold dP</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Standard MASK Architecture</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">Rockwell ControlLogix Redundant / Siemens S7-1500R + Danfoss VFDs</td>
                    <td className="py-4 px-6">Siemens S7-1200 / Schneider Modicon with Carel/Dixell OEM gateways</td>
                    <td className="py-4 px-6">Siemens S7-1500F Redundant + Bronkhorst Coriolis flow metering + leak detection</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* =========================================================================
            6. CRITICAL HARDWARE & PLC PLATFORM EXPERTISE
            ========================================================================= */}
        <section className="py-20 bg-[#0A101A] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Tier 1 Critical Hardware
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Engineered with Industry-Standard Critical Facility Platforms
              </h2>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-light">
                We engineer control systems complying with BS EN 61439 Form 4 Type 6/7, deployed on the hardware platforms specified by leading hyperscale and colocation operators:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/50 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-semibold bg-[#6DA7BF]/20 text-[#6DA7BF] border border-[#6DA7BF]/30">
                    CRITICAL HOT-STANDBY
                  </span>
                  <Cpu className="w-5 h-5 text-[#6DA7BF]" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Rockwell ControlLogix Redundancy</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed mb-4">
                  ControlLogix 5580 redundant processor pairs with dedicated 1756-RM2 fiber modules, Device Level Ring (DLR) I/O, and PowerFlex 755 VFD chiller pump integration.
                </p>
                <Link
                  href="/allen-bradley-plc/"
                  className="text-xs font-semibold text-[#6DA7BF] hover:underline inline-flex items-center gap-1.5"
                >
                  Explore Allen-Bradley Services <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/50 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    HIGH-AVAILABILITY REDUNDANT
                  </span>
                  <Cpu className="w-5 h-5 text-emerald-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Siemens SIMATIC S7-1500R/H</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed mb-4">
                  S7-1500R/H fault-tolerant redundant controllers with PROFINET MRP ring architecture, ET 200SP I/O, and Sinamics G120P specialized HVAC/chiller drives.
                </p>
                <Link
                  href="/siemens-plc/"
                  className="text-xs font-semibold text-emerald-400 hover:underline inline-flex items-center gap-1.5"
                >
                  Explore Siemens Services <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/50 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-semibold bg-sky-500/20 text-sky-300 border border-sky-500/30">
                    OPEN DCIM INTEGRATION
                  </span>
                  <Workflow className="w-5 h-5 text-sky-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Schneider EcoStruxure &amp; Modicon</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed mb-4">
                  Modicon M580 ePAC high-availability systems with native Ethernet backplanes, BACnet IP gateways, and integrated StruxureWare DCIM protocol uplinks.
                </p>
                <Link
                  href="/schneider-electric-plc/"
                  className="text-xs font-semibold text-sky-400 hover:underline inline-flex items-center gap-1.5"
                >
                  Explore Schneider Services <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            7. 5-STAGE COMMISSIONING & IST (INTEGRATED SYSTEM TESTING)
            ========================================================================= */}
        <section className="py-20 bg-[#070D16]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-16">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Commissioning Rigour
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Our 5-Stage Cooling Automation &amp; IST Methodology
              </h2>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-light">
                Data centre critical facilities demand exhaustive Integrated System Testing (IST) before receiving live IT payloads. MASK executes every project through formal Level 1 to Level 5 commissioning:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 relative">
                <div className="text-2xl font-mono font-bold text-[#6DA7BF] mb-2">01</div>
                <h3 className="text-base font-bold text-white mb-1">Thermal Simulation &amp; FDS</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Computational fluid dynamics (CFD) review, hydraulic circuit analysis, functional design specification (FDS), and sequence of operations (SOO) sign-off.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 relative">
                <div className="text-2xl font-mono font-bold text-[#6DA7BF] mb-2">02</div>
                <h3 className="text-base font-bold text-white mb-1">Form 4 Panel Build &amp; FAT</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Bespoke Form 4 Type 6/7 segregated enclosures built to BS EN 61439, complete with simulated hot-standby PLC failover factory acceptance testing (FAT).
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 relative">
                <div className="text-2xl font-mono font-bold text-[#6DA7BF] mb-2">03</div>
                <h3 className="text-base font-bold text-white mb-1">Loop Checks &amp; SAT (Level 3)</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  On-site calibration of temperature wells, electromagnetic flow meters, differential pressure sensors, and modulating actuator stroke limits.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 relative">
                <div className="text-2xl font-mono font-bold text-[#6DA7BF] mb-2">04</div>
                <h3 className="text-base font-bold text-white mb-1">Functional Testing (Level 4)</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Individual chiller ramp-up, variable primary pump VFD PID loop tuning, free cooling changeover verification, and CRAH aisle dP synchronization.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 relative">
                <div className="text-2xl font-mono font-bold text-[#6DA7BF] mb-2">05</div>
                <h3 className="text-base font-bold text-white mb-1">Integrated System Test (Level 5)</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Full electrical power failure simulation (Black Building Test), ATS transfer survival, chiller ride-through validation, and final handover sign-off.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            8. FREQUENTLY ASKED QUESTIONS (COLLAPSIBLE ACCORDION)
            ========================================================================= */}
        <section className="py-20 bg-[#0A101A] border-t border-white/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Engineering FAQ
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Data Centre Cooling Automation Questions Answered
              </h2>
              <p className="text-slate-400 text-sm mt-3 font-light">
                Technical answers on redundant PLC failover, PUE optimization, and free cooling changeover dynamics.
              </p>
            </div>

            <div className="space-y-4">
              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>How do hot-standby redundant PLCs guarantee 100% cooling availability during electrical transients?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  We deploy dual-redundant fault-tolerant PLC architectures (such as Rockwell ControlLogix 5580 Redundancy or Siemens S7-1500R/H) interconnected via dedicated high-speed fiber-optic cross-talk modules. The primary and secondary controllers continuously synchronize memory, timers, and I/O states every scan cycle. If a processor fault, power disruption, or firmware lockup occurs, the secondary CPU assumes primary control in under 50 milliseconds with zero bump to operating chillers, pumps, or CRAH units.
                </div>
              </details>

              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>How does dynamic chilled water reset lower data centre PUE without violating ASHRAE TC 9.9?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Modern IT servers adhering to ASHRAE TC 9.9 thermal guidelines operate reliably at higher supply air temperatures (18°C to 27°C). Our control algorithms dynamically elevate chilled water supply setpoints (e.g. from 7°C to 12°C or 15°C) based on real-time server rack delta-T and outdoor ambient wet-bulb temperatures. Every 1°C increase in chilled water temperature reduces chiller compressor lift and yields approximately 2% to 3% electrical energy savings, driving PUE toward sub-1.15 targets.
                </div>
              </details>

              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>What control strategy is used to transition between free cooling economizers and mechanical chillers?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  We monitor ambient dry-bulb and wet-bulb temperatures using dual-calibrated weather stations to compute outdoor air enthalpy. When ambient conditions fall below the chilled water return setpoint, modulating valves open to route water through plate-and-frame heat exchangers or adiabatic dry coolers, enabling full or partial water-side economization (free cooling). When ambient enthalpy rises, chillers sequence on smoothly with ramp-rate limiting to prevent supply temperature spikes.
                </div>
              </details>

              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>How do MASK control systems modulate CRAH fans in hot/cold aisle containment setups?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  In contained hot or cold aisle white spaces, Computer Room Air Handler (CRAH) EC fans are modulated via closed-loop PID control against differential pressure (dP) sensors installed between the aisle and the floor plenum or surrounding room (typically maintaining 10 Pa to 25 Pa). In accordance with the fan affinity laws, reducing fan speed by 20% slashes fan power consumption by approximately 50%, while preventing hot air recirculation into server inlets.
                </div>
              </details>

              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>What industrial communication protocols do you integrate with DCIM and BMS suites?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Our critical cooling panels communicate natively over BACnet/IP, Modbus TCP, OPC UA, and SNMPv3. This enables comprehensive telemetry export to Data Centre Infrastructure Management (DCIM) and Electrical Power Monitoring Systems (EPMS), including real-time chiller COP, VFD running frequencies, differential pressures, loop water temperatures, PUE, and WUE metrics.
                </div>
              </details>

              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>How do you prevent Legionella and scaling in adiabatic cooling water loops?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Adiabatic and evaporative cooling loops require strict compliance with HSE ACoP L8 guidelines. MASK integrates automated water quality skids measuring electrical conductivity and pH. When cycles of concentration reach threshold limits, automated blowdown dump valves actuate, fresh makeup water is admitted, and proportional biocide and corrosion inhibitor pumps dose the system to prevent biofilm formation, Legionella risk, and heat exchanger scaling.
                </div>
              </details>
            </div>
          </div>
        </section>

        {/* =========================================================================
            9. EXPLORE RELATED UTILITY & COOLING SOLUTIONS
            ========================================================================= */}
        <section className="py-20 bg-[#070D16] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Related Critical Verticals
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Explore More Critical Utilities &amp; Infrastructure
              </h2>
              <p className="text-slate-400 text-sm mt-3 font-light">
                Discover our specialized control architectures across water utilities, energy storage, and industrial cooling:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <Link
                href="/industries/water-utilities-automation-solutions/"
                className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/60 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono text-[#6DA7BF] mb-2">PARENT SECTOR HUB</div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#6DA7BF] transition-colors mb-2">
                    Water &amp; Utilities Automation
                  </h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    WIMES 3.01 Form 4 MCCs, telemetry RTUs, pumping stations, and critical process water automation architectures.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 text-xs font-semibold text-[#6DA7BF] flex items-center justify-between">
                  <span>View Hub Overview</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              <Link
                href="/industries/bess-battery-storage-scada/"
                className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/60 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono text-[#6DA7BF] mb-2">ENERGY STORAGE</div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#6DA7BF] transition-colors mb-2">
                    BESS Battery Storage SCADA
                  </h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    Turnkey BESS master control panels, G99 grid compliance, container liquid chiller loops, and DNP3/IEC 61850 substation gateways.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 text-xs font-semibold text-[#6DA7BF] flex items-center justify-between">
                  <span>Explore BESS SCADA</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              <Link
                href="/industries/municipal-clean-water-treatment/"
                className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/60 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono text-[#6DA7BF] mb-2">WATER TREATMENT</div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#6DA7BF] transition-colors mb-2">
                    Clean Water Treatment
                  </h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    Rapid gravity filtration (RGF) backwashing, DWI Reg 31 chemical dosing skids, and MCERTS telemetry for water networks.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 text-xs font-semibold text-[#6DA7BF] flex items-center justify-between">
                  <span>Explore Clean Water</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              <Link
                href="/blog/control-panel-thermal-management-cooling-guide/"
                className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/60 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono text-[#6DA7BF] mb-2">TECHNICAL GUIDE</div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#6DA7BF] transition-colors mb-2">
                    Thermal Management Guide
                  </h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    Comprehensive formulas for cabinet heat dissipation, CFM airflow sizing, air conditioner BTUs, and filter fan selection.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 text-xs font-semibold text-[#6DA7BF] flex items-center justify-between">
                  <span>Read Thermal Guide</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* =========================================================================
            10. FINAL CONVERSION CTA SECTION
            ========================================================================= */}
        <section className="py-20 bg-gradient-to-b from-[#0A101A] to-[#070D16] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-[32px] bg-[#0C121C] border border-white/10 p-8 sm:p-12 lg:p-16 overflow-hidden shadow-2xl">
              <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#6DA7BF]/20 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 max-w-3xl">
                <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                  Speak Directly With Mike
                </span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mt-4 tracking-tight leading-tight">
                  Protect Critical Uptime with Redundant Data Centre Cooling Automation
                </h2>
                <p className="text-slate-300 text-sm sm:text-base mt-4 font-light leading-relaxed">
                  Whether designing a new hyperscale cooling plant, upgrading obsolete DDC controllers to hot-standby PLCs, or executing Level 5 Integrated System Testing (IST), MASK delivers mission-critical industrial engineering backed by over 20 years of UK control systems experience.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-8">
                  <Link
                    href="/contact/"
                    className="px-8 py-4 rounded-xl bg-[#6DA7BF] text-[#070D16] font-bold text-xs uppercase tracking-wider hover:bg-[#8ec2d8] transition-all text-center flex items-center justify-center gap-2 shadow-lg shadow-[#6DA7BF]/20"
                  >
                    <span>Request Critical Plant Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <a
                    href="tel:+447412999343"
                    className="px-8 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-bold text-xs uppercase tracking-wider hover:bg-white/10 transition-all text-center flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-[#6DA7BF]" />
                    <span>Call Direct: +44 7412 999343</span>
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10 pt-8 border-t border-white/10 text-xs text-slate-400">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    <span>Direct engineering consultation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    <span>Dual hot-standby bumpless failover</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    <span>Full Level 1 to 5 IST commissioning</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
