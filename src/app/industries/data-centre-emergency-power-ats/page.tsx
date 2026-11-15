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
  Fuel,
  RefreshCw,
  Power,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'Data Centre Emergency Power Automation | UK Systems',
  description: 'UK data centre emergency power automation, generator paralleling, closed-transition ATS, EREC G99 compliance, and EPMS power quality SCADA architectures.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/data-centre-emergency-power-ats/',
  },
  openGraph: {
    title: 'Data Centre Emergency Power Automation | UK Systems',
    description: 'UK data centre emergency power automation, generator paralleling, closed-transition ATS, EREC G99 compliance, and EPMS power quality SCADA architectures.',
    url: 'https://maskcontrols.com/industries/data-centre-emergency-power-ats/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/data-centre-emergency-power-ats.jpg',
        width: 1200,
        height: 630,
        alt: 'Data centre emergency power generator paralleling switchgear and closed-transition ATS control panels',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Data Centre Emergency Power Automation | UK Systems',
    description: 'UK data centre emergency power automation, generator paralleling, closed-transition ATS, EREC G99 compliance, and EPMS power quality SCADA architectures.',
    images: ['https://maskcontrols.com/images/data-centre-emergency-power-ats.jpg'],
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
          name: 'Data Centre Emergency Power & ATS',
          item: 'https://maskcontrols.com/industries/data-centre-emergency-power-ats/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/data-centre-emergency-power-ats/#service',
      name: 'Data Centre Emergency Power & ATS Synchronization Automation Systems',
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
      serviceType: 'Critical Power Automation, Generator Paralleling & Closed-Transition ATS Engineering',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Emergency Power Automation Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Multi-Generator Paralleling Switchgear & Isochronous Load Sharing',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Closed-Transition Automatic Transfer Switch (ATS) Controls (Make-Before-Break)',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'ENA EREC G99 / G100 Mains Protection & Grid Interconnection Automation',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Automated Priority Load Shedding, Block Loading & Tie-Breaker Sequencing',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'EPMS SCADA Integration, Sub-Cycle Waveform Disturbance Recording & Fuel Polishing',
            },
          },
        ],
      },
      description: 'Turnkey critical power switchboards, generator synchronizing panels, closed-transition ATS, ENA EREC G99 grid compliance, and EPMS power quality monitoring for UK data centres.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How does closed-transition ATS transfer differ from standard open-transition transfer?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'An open-transition transfer operates as break-before-make, momentarily disconnecting the load for 50 to 500 ms while switching between mains and standby generators. Closed-transition transfer operates as make-before-break, synchronizing the generator voltage, frequency, and phase angle with the grid before overlapping both sources for less than 100 ms. This achieves seamless, zero-disturbance load transfer during monthly routine generator testing without cycling UPS batteries or causing transformer inrush.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do your control systems prevent generator tripping during sudden block loading?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'When large data centre electrical loads are stepped onto standby generators, large transient inrushes can cause severe frequency dips below 47.5 Hz, risking generator under-frequency trips. MASK implements multi-stage block loading and priority load shedding in redundant PLCs. Non-critical mechanical infrastructure (chillers, air handlers, fuel polishers) is held off or shed dynamically, allowing critical UPS rectifiers to stabilize before secondary loads are re-introduced in timed, interlocked increments.',
          },
        },
        {
          '@type': 'Question',
          name: 'What protection relays and G99 grid compliance testing are required for mains paralleling in the UK?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Parallel operation with the UK District Network Operator (DNO) grid requires compliance with ENA EREC G99. We integrate type-tested loss of mains (LoM) protection relays providing Rate of Change of Frequency (RoCoF df/dt) and vector shift detection, over/under voltage, over/under frequency, and directional power flow relays. For export-limited sites, we engineer G100 certified reverse power limiter schemes with fail-safe trip interlocks.',
          },
        },
        {
          '@type': 'Question',
          name: 'How is dead-bus closing safely coordinated between multiple paralleled generators?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'When utility power drops out completely and the common switchgear bus is de-energized (dead bus), multiple generator sets start simultaneously. Our paralleling controllers execute deterministic first-up arbitration: the first generator to reach nominal voltage and frequency is granted a dead-bus close command. The remaining generators synchronize automatically to the live bus before closing their respective air circuit breakers (ACBs), preventing catastrophic out-of-phase cross-closure.',
          },
        },
        {
          '@type': 'Question',
          name: 'What diagnostic parameters does the EPMS SCADA track on medium- and low-voltage air circuit breakers (ACBs)?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Our Electrical Power Management System (EPMS) interfaces directly with intelligent trip units (Micrologic, Ekip, STR) and protection relays. It continuously logs contact wear percentages, operating cycle counts, charging spring status, trip coil circuit continuity, phase current harmonics up to the 63rd order, and microsecond-level time-stamped sequence of events (SOE) to diagnose trip root causes immediately.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can MASK automate fuel polishing and day-tank replenishment skids?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Stored diesel fuel degrades over time due to moisture condensation and bacterial sludge, endangering generator injectors during prolonged power outages. MASK engineers automated fuel management panels featuring duty/standby filtration pumps, 2-micron particulate filters, water coalescers, ultrasonic level sensors, magnetic float overfill cut-offs, and double-walled pipe leak detection.',
          },
        },
      ],
    },
  ],
};

export default function DataCentreEmergencyPowerATSPage() {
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
            <span className="text-[#6DA7BF] font-medium truncate">Data Centre Emergency Power &amp; ATS</span>
          </div>
        </nav>

        {/* =========================================================================
            1. HERO SECTION (Living Island Card)
            ========================================================================= */}
        <section className="px-3 sm:px-6 lg:px-8 pt-6 pb-12">
          <div className="max-w-7xl mx-auto rounded-[32px] border border-white/10 bg-[#0C121C] shadow-[0_30px_90px_rgba(0,0,0,0.65)] relative overflow-hidden p-6 sm:p-10 lg:p-14">
            {/* Background Glow */}
            <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#6DA7BF]/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
              <div className="lg:col-span-7 space-y-6">
                {/* Badges */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#6DA7BF]/20 text-[#6DA7BF] border border-[#6DA7BF]/30">
                    Tier III / Tier IV Emergency Power
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/5 text-slate-300 border border-white/10">
                    ENA EREC G99 / G100 Compliant
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    16 min read
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.15]">
                  Data Centre Emergency Power &amp; ATS Synchronization Automation: Generator Paralleling, G99 &amp; EPMS Systems
                </h1>

                <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-light">
                  Mission-critical emergency power automation engineered for UK hyperscale, colocation, and enterprise data centres. MASK designs and commissions multi-generator paralleling switchgear, closed-transition automatic transfer switches (ATS make-before-break), ENA EREC G99 grid-tie synchronization, automated block load shedding, and sub-cycle EPMS disturbance recording.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                  <Link
                    href="/contact/"
                    className="px-6 py-3.5 rounded-xl bg-[#6DA7BF] text-[#070D16] font-bold text-xs uppercase tracking-wider hover:bg-[#8ec2d8] transition-all text-center flex items-center justify-center gap-2 shadow-lg shadow-[#6DA7BF]/20"
                  >
                    <span>Request Power System Review</span>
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
                    src="/images/data-centre-emergency-power-ats.jpg"
                    alt="Data centre generator paralleling switchgear, Form 4 busbars and ATS control instrumentation"
                    width={700}
                    height={500}
                    className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070D16] via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#0C121C]/90 backdrop-blur-md border border-white/10">
                    <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">
                      Critical Standby Generation Switchgear
                    </div>
                    <div className="text-sm font-semibold text-white mt-1">
                      Multi-Gen Paralleling | Closed-Transition ATS | Zero Inrush Drops
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Specs Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 pt-8 border-t border-white/10">
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="text-xs font-mono text-slate-400">BLACK-START TIME</div>
                <div className="text-xl sm:text-2xl font-bold text-white mt-1">&lt; 12 sec</div>
                <div className="text-xs text-[#6DA7BF] mt-0.5">Auto-Sync to Common Bus</div>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="text-xs font-mono text-slate-400">ATS OVERLAP TIME</div>
                <div className="text-xl sm:text-2xl font-bold text-white mt-1">&lt; 100 ms</div>
                <div className="text-xs text-[#6DA7BF] mt-0.5">Closed-Transition Soft Load</div>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="text-xs font-mono text-slate-400">GRID COMPLIANCE</div>
                <div className="text-xl sm:text-2xl font-bold text-white mt-1">EREC G99</div>
                <div className="text-xs text-[#6DA7BF] mt-0.5">RoCoF &amp; Vector Shift Protection</div>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="text-xs font-mono text-slate-400">FAULT RATING</div>
                <div className="text-xl sm:text-2xl font-bold text-white mt-1">65kA to 100kA</div>
                <div className="text-xs text-[#6DA7BF] mt-0.5">BS EN 61439 Form 4 Type 7</div>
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
                <span className="text-slate-200">ENA EREC G99 &amp; G100 (UK Grid Code)</span>
                <span className="text-slate-200">BS EN 61439-2 (Form 4 Type 6/7 Switchgear)</span>
                <span className="text-slate-200">Uptime Institute Tier III / IV Concurrent Maintainability</span>
                <span className="text-slate-200">BS 7671 18th Edition (IET Wiring Regulations)</span>
                <span className="text-slate-200">ISO 8528-5 (AC Generating Sets)</span>
                <span className="text-slate-200">Woodward Easygen / ComAp / Deif Controllers</span>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            3. CRITICAL POWER BOTTLENECKS IN HYPERSCALE & COLO FACILITIES
            ========================================================================= */}
        <section className="py-20 bg-[#070D16]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Power Continuity Challenges
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Grid Vulnerability, Block Load Stalls &amp; Transfer Transient Risks
              </h2>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-light">
                When a utility grid outage strikes a 20 MW to 100 MW data centre campus, the electrical switchgear must react instantly. Standby generator sets must start, synchronize to the common bus, and take over the building load within seconds without frequency dips, reverse power trips, or out-of-phase breaker closures. A split-second failure during transfer compromises downstream UPS batteries, trips chiller plant compressors, and exposes IT workloads to catastrophic dropouts.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-rose-500/30 hover:border-rose-500/60 transition-all">
                <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 mb-4">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Block Load Frequency Stalls</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Stepping full chiller and UPS rectifier loads onto cold engines in a single step causes severe turbocharger lag and engine speed drops below 47.5 Hz. Under-frequency relays trip the generator offline, causing cascading power failure across the entire critical bus.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-amber-500/30 hover:border-amber-500/60 transition-all">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-4">
                  <Zap className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Open-Transition Voltage Sags &amp; Inrush</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Conventional break-before-make ATS switches disconnect inductive loads for hundreds of milliseconds. When power is reconnected, out-of-phase residual magnetic fields generate destructive inrush currents up to 20x nominal, tripping upstream breakers and degrading transformers.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-blue-500/30 hover:border-blue-500/60 transition-all">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-4">
                  <Fuel className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Degraded Diesel Fuel &amp; Day Tank Failures</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Generators sitting idle for months accumulate microbial growth, water condensation, and asphaltene sludge in bulk fuel tanks. When an extended outage demands 24-hour continuous running, fuel injectors foul or transfer pumps fail, stalling generators under peak IT load.
                </p>
              </div>
            </div>

            {/* Architecture Comparison Table */}
            <div className="mt-14 rounded-2xl bg-[#0C121C] border border-white/10 overflow-hidden">
              <div className="p-6 bg-white/[0.02] border-b border-white/10">
                <h3 className="text-lg font-bold text-white">
                  Basic Standalone Packaged Generator Controls vs MASK Engineered Paralleling Architecture
                </h3>
                <p className="text-xs text-slate-400 font-light mt-1">
                  How our integrated industrial switchgear automation delivers Tier III / IV concurrent maintainability.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-[#070D16] text-slate-400 font-mono uppercase tracking-wider text-[11px] border-b border-white/10">
                    <tr>
                      <th className="py-4 px-6">System Characteristic</th>
                      <th className="py-4 px-6">Basic OEM Packaged Generator Panel</th>
                      <th className="py-4 px-6 text-[#6DA7BF]">MASK Engineered Paralleling Switchgear Architecture</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Paralleling &amp; Synchronization</td>
                      <td className="py-4 px-6 text-slate-400">Single generator per ATS. No bus paralleling or N+1 capacity sharing.</td>
                      <td className="py-4 px-6 text-emerald-300">Multi-generator digital load controllers (Woodward/ComAp/Deif) with active kW/kVAR sharing.</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Transfer Mode to Grid</td>
                      <td className="py-4 px-6 text-rose-300">Open-transition (break-before-make). Power interruption cycles UPS batteries during tests.</td>
                      <td className="py-4 px-6 text-emerald-300">Closed-transition (make-before-break, &lt;100ms overlap). Seamless monthly testing with zero disruption.</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Dead-Bus Closing Interlock</td>
                      <td className="py-4 px-6 text-rose-300">Hardwired timer relays prone to welded contacts and out-of-phase bus closing.</td>
                      <td className="py-4 px-6 text-white">Deterministic first-up digital arbitration logic with hardware and software synch-check cross-checks.</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Load Shedding / Step Loading</td>
                      <td className="py-4 px-6 text-slate-400">All loads connected at once. High risk of generator stall during cold block loads.</td>
                      <td className="py-4 px-6 text-white">Programmable multi-stage priority shedding via redundant PLCs; mechanical loads staged safely.</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">UK Grid Compliance</td>
                      <td className="py-4 px-6 text-slate-400">Basic over-current relays. Non-compliant with DNO parallel operation rules.</td>
                      <td className="py-4 px-6 text-white">Full ENA EREC G99 / G100 certified loss-of-mains (RoCoF df/dt, vector shift) and export limiting.</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Power Quality &amp; Diagnostics</td>
                      <td className="py-4 px-6 text-slate-400">Basic analog volt/frequency gauges. No historical fault waveform capture.</td>
                      <td className="py-4 px-6 text-white">EPMS SCADA with 1024 samples/cycle transient waveform capture, trip coil health, and SOE logs.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            4. FIVE ENGINEERING PILLARS OF MASK EMERGENCY POWER AUTOMATION
            ========================================================================= */}
        <section className="py-20 bg-[#0A101A] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-16">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Core Engineering Capabilities
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Five Technical Pillars of Data Centre Standby Power Automation
              </h2>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-light">
                From high-speed generator paralleling switchgear to closed-transition transfer schemes and G99 grid interconnects, our engineering ensures fault-tolerant operation under extreme utility grid contingencies:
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
                      Multi-Generator Paralleling Switchgear &amp; Isochronous Load Sharing
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Paralleling multiple 2 MVA to 3.5 MVA generator sets requires sub-cycle synchronization and active load balancing. MASK integrates multi-unit digital paralleling controllers (Woodward Easygen, ComAp InteliGen, or Deif AGC-4) coordinated with fail-safe PLC switchgear. Generators execute deterministic dead-bus arbitration, synchronizing and sharing real (kW) and reactive (kVAR) load isochronously without hunting or circulating currents.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Deterministic Dead-Bus First-Up Arbitration Logic</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Active Isochronous kW and kVAR Load Sharing Lines</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Form 4 Type 6/7 Busbar Segregation (65kA to 100kA 1-sec)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Multi-Engine Black Start Synchronization Under 12 Seconds</span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Link
                      href="/blog/control-panel-sccr-fault-level-calculation-guide/"
                      className="text-xs font-semibold text-[#6DA7BF] hover:underline inline-flex items-center gap-1.5"
                    >
                      Read our guide on Control Panel Short Circuit Fault Ratings (BS EN 61439-1) <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">PARALLELING STATS</div>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Total Sync Window</span>
                      <span className="font-bold text-emerald-400">&lt; 12 Seconds Cold</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">kW Load Sharing</span>
                      <span className="font-bold text-white">±2% Balance Accuracy</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Bus Short Circuit</span>
                      <span className="font-bold text-white">Up to 100kA Icw</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Redundancy Scheme</span>
                      <span className="font-bold text-white">N+1 / 2N Paralleled</span>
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
                      Closed-Transition Automatic Transfer Switches (Make-Before-Break)
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Executing monthly emergency generator runs on open-transition switches forces the entire data centre onto battery power twice per test, increasing battery degradation and risking dropped loads. MASK engineers closed-transition ATS controls that synchronize generator output with the live utility supply. Sources overlap for under 100 milliseconds with soft power ramping, ensuring transparent load transfer with zero electrical disturbance.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Make-Before-Break Closed Transition (&lt;100 ms Overlap)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Synchronizing Check Relays (Voltage, Frequency, Phase Angle)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Dual Mechanical and Electrical Interlocking to BS 7671</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Zero Battery Cycling During Routine Maintenance Testing</span>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">TRANSFER PERFORMANCE</div>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Overlap Duration</span>
                      <span className="font-bold text-emerald-400">&lt; 100 ms Maximum</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Voltage Sag</span>
                      <span className="font-bold text-white">0% Transient Sag</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Phase Window</span>
                      <span className="font-bold text-white">±5° Synch Acceptance</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Fail-Safe Fallback</span>
                      <span className="font-bold text-white">In-Phase Open Transition</span>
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
                      ENA EREC G99 / G100 Mains Protection &amp; Grid Interconnection Automation
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Operating standby generation in parallel with the UK electrical network (for test runs, peak lopping, or Demand Side Response) mandates full compliance with Energy Networks Association (ENA) EREC G99 and G100 regulations. MASK engineers G99 protection cubicles equipped with multi-function loss-of-mains (RoCoF df/dt and vector shift) relays, reverse power monitoring, and DNO-witnessed commissioning documentation.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>ENA EREC G99 Type Tested Protection Panels</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>RoCoF (df/dt) &amp; Vector Shift Loss of Mains Protection</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>G100 Export Limitation Schemes with Hardwired Intertrips</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>DNO Witness Testing Support (UKPN, National Grid, SSEN)</span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Link
                      href="/industries/bess-battery-storage-scada/"
                      className="text-xs font-semibold text-[#6DA7BF] hover:underline inline-flex items-center gap-1.5"
                    >
                      Explore our BESS SCADA &amp; G99 Grid Compliance Systems <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">GRID COMPLIANCE</div>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">UK Standard</span>
                      <span className="font-bold text-white">ENA EREC G99 / G100</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">RoCoF Threshold</span>
                      <span className="font-bold text-emerald-400">1.0 Hz/s with 500ms Delay</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Export Limiting</span>
                      <span className="font-bold text-white">G100 Certified Multi-Stage</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Relay Manufacturers</span>
                      <span className="font-bold text-white">ComAp, Woodward, SEL</span>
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
                      Priority Load Shedding, Block Loading &amp; Tie-Breaker Sequencing
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Cold generator engines cannot accept 100% building load in a single step without severe frequency instability. MASK programs intelligent load-shedding and step-loading routines inside redundant PLCs. Non-critical mechanical infrastructure (chiller plants, office HVAC, battery chargers) is shed automatically, allowing essential UPS rectifiers to stabilize on generator power before mechanical stages are sequentially restored.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Multi-Stage Priority Block Loading Sequencing Logic</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Automatic Under-Frequency Load Shedding (UFLS)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Air Circuit Breaker (ACB) Bus-Tie Interlock Coordination</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>UPS Maintenance Bypass Trapped-Key Interlock Schemes</span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Link
                      href="/industries/data-centre-chiller-plant-automation/"
                      className="text-xs font-semibold text-[#6DA7BF] hover:underline inline-flex items-center gap-1.5"
                    >
                      Read how our Chiller Plant Automation handles mechanical ride-through <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">LOAD MANAGEMENT</div>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Initial Block Load</span>
                      <span className="font-bold text-white">Up to 60% Rating</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Shedding Response</span>
                      <span className="font-bold text-emerald-400">&lt; 30 ms High Speed</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Step Timers</span>
                      <span className="font-bold text-white">Configurable 5s to 30s</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Tie-Breaker Trip</span>
                      <span className="font-bold text-white">Zone Selective Interlocked</span>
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
                      EPMS SCADA Integration, Waveform Disturbance &amp; Fuel Polishing
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Electrical Power Management Systems (EPMS) provide real-time visibility into switchgear status and power quality. MASK deploys high-speed power quality meters capturing voltage transients up to 1024 samples per cycle, logging breaker operating times, trip coil continuity, and harmonic distortion. Concurrently, automated fuel management panels control day-tank polishing skids and transfer pumps, preventing injector fouling.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>1024 Samples/Cycle Sub-Cycle Waveform Disturbance Capture</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Automated 2-Micron Diesel Fuel Polishing &amp; Water Separation</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Breaker Contact Wear &amp; Trip Coil Health Telemetry</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Redundant Modbus TCP, IEC 61850 &amp; BACnet IP Gateways</span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Link
                      href="/blog/multi-vendor-plc-integration-profinet-ethernet-ip-guide/"
                      className="text-xs font-semibold text-[#6DA7BF] hover:underline inline-flex items-center gap-1.5"
                    >
                      Read our guide on Multi-Vendor PLC &amp; Substation Gateway Integration <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">EPMS &amp; FUEL STATS</div>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Waveform Resolution</span>
                      <span className="font-bold text-white">1024 Samples / Cycle</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Fuel Filtration</span>
                      <span className="font-bold text-emerald-400">2-Micron + Coalescing</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">SOE Time-Stamping</span>
                      <span className="font-bold text-white">&lt; 1 Millisecond GPS Sync</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Network Protocols</span>
                      <span className="font-bold text-white">IEC 61850 / Modbus TCP</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            5. TECHNICAL COMPARISON: EMERGENCY POWER ARCHITECTURES
            ========================================================================= */}
        <section className="py-20 bg-[#070D16]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Power Topology Comparison
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Isolated Standby vs Paralleled Multi-Gen vs Grid-Interactive DSR
              </h2>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-light">
                Depending on mission criticality, facility megawatt scale, and utility grid constraints, data centres implement distinct standby architectures. Here is how MASK engineers automation across all three configurations:
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0C121C]">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-[#070D16] text-slate-400 font-mono uppercase tracking-wider text-[11px] border-b border-white/10">
                  <tr>
                    <th className="py-4 px-6">Specification Parameter</th>
                    <th className="py-4 px-6 text-white">Isolated Standby Generation</th>
                    <th className="py-4 px-6 text-[#6DA7BF]">Paralleled Multi-Gen Switchgear</th>
                    <th className="py-4 px-6 text-white">Grid-Interactive DSR / Peak Lopping</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Start &amp; Synchronization Time</td>
                    <td className="py-4 px-6">10 to 15 seconds to single load bus</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">10 to 12 seconds; all sets paralleled to common bus</td>
                    <td className="py-4 px-6">Scheduled ramp-up; 30 to 60 seconds soft synch to live grid</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Mains Transition Mode</td>
                    <td className="py-4 px-6">Open-transition (break-before-make); 50-500 ms outage</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">Closed-transition (make-before-break); &lt;100 ms zero-dropout overlap</td>
                    <td className="py-4 px-6">Continuous parallel operation; base-load export or zero-export limit</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Grid Compliance Standard</td>
                    <td className="py-4 px-6">Basic connection agreement; no parallel feed</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">ENA EREC G99 (Short-Term Parallel for Testing)</td>
                    <td className="py-4 px-6">Full ENA EREC G99 / G100 Export Limitation Scheme with DNO witnessed tests</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Load Shedding Capability</td>
                    <td className="py-4 px-6">Single-stage emergency trip via shunt trip breaker</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">Multi-stage block loading and dynamic under-frequency priority shed</td>
                    <td className="py-4 px-6">Automated capacity market dispatch with target import/export kW regulation</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Typical MASK Platform</td>
                    <td className="py-4 px-6">ComAp InteliLite + Schneider Compact NSX circuit breakers</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">Woodward Easygen 3500XT + Rockwell GuardLogix PLC + Masterpact MTZ ACBs</td>
                    <td className="py-4 px-6">Deif AGC-4 / Woodward + Siemens S7-1500R Redundant PLC + SEL-751 relays</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* =========================================================================
            6. INDUSTRIAL HARDWARE & PLC PLATFORM EXPERTISE
            ========================================================================= */}
        <section className="py-20 bg-[#0A101A] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Tier 1 Critical Hardware
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Engineered with Industry-Standard Emergency Power Platforms
              </h2>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-light">
                We engineer control systems complying with BS EN 61439 Form 4 Type 6/7, deployed on the hardware platforms specified by leading hyperscale and colocation operators:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/50 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-semibold bg-[#6DA7BF]/20 text-[#6DA7BF] border border-[#6DA7BF]/30">
                    PARALLELING CONTROLLERS
                  </span>
                  <Cpu className="w-5 h-5 text-[#6DA7BF]" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Woodward &amp; ComAp Gen Controls</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed mb-4">
                  Woodward Easygen 3500XT and ComAp InteliGen controllers with isochronous kW/kVAR load sharing lines, dead-bus arbitration, and G99 loss-of-mains protection.
                </p>
                <Link
                  href="/electrical-control-panel-design/"
                  className="text-xs font-semibold text-[#6DA7BF] hover:underline inline-flex items-center gap-1.5"
                >
                  Explore Control Panel Design <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/50 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    REDUNDANT SWITCHGEAR PLC
                  </span>
                  <Cpu className="w-5 h-5 text-emerald-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Rockwell ControlLogix Redundancy</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed mb-4">
                  ControlLogix 5580 redundant processor pairs with Device Level Ring (DLR) I/O, automated load shedding logic, and Masterpact MTZ air circuit breaker coordination.
                </p>
                <Link
                  href="/allen-bradley-plc/"
                  className="text-xs font-semibold text-emerald-400 hover:underline inline-flex items-center gap-1.5"
                >
                  Explore Allen-Bradley Services <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/50 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    HIGH-AVAILABILITY &amp; G99
                  </span>
                  <Workflow className="w-5 h-5 text-amber-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Siemens S7-1500R &amp; SIPROTEC</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed mb-4">
                  SIMATIC S7-1500R redundant controllers integrated with SIPROTEC 5 protection relays via IEC 61850 for ultra-fast busbar differential and reverse power tripping.
                </p>
                <Link
                  href="/siemens-plc/"
                  className="text-xs font-semibold text-amber-400 hover:underline inline-flex items-center gap-1.5"
                >
                  Explore Siemens Services <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            7. 5-STAGE POWER AUTOMATION COMMISSIONING WORKFLOW
            ========================================================================= */}
        <section className="py-20 bg-[#070D16]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-16">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Turnkey Project Delivery
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Our 5-Stage Emergency Power Commissioning Methodology
              </h2>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-light">
                Commissioning emergency power systems for mission-critical facilities requires rigorous stage-gate progression:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 relative">
                <div className="text-2xl font-mono font-bold text-[#6DA7BF] mb-2">01</div>
                <h3 className="text-base font-bold text-white mb-1">Protection Coordination Study</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Short-circuit calculations, grading curves, breaker trip settings to BS EN 61439, and ENA EREC G99 loss-of-mains study.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 relative">
                <div className="text-2xl font-mono font-bold text-[#6DA7BF] mb-2">02</div>
                <h3 className="text-base font-bold text-white mb-1">Form 4 Switchboard Build</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Bespoke Form 4 Type 6/7 segregated enclosures, copper busbars up to 100kA, and in-house FAT staging with simulated load controllers.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 relative">
                <div className="text-2xl font-mono font-bold text-[#6DA7BF] mb-2">03</div>
                <h3 className="text-base font-bold text-white mb-1">Cold Wiring &amp; Point-to-Point</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  On-site secondary injection testing, CT/VT polarity checks, breaker auxiliary contact wiring, and fiber network ring continuity.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 relative">
                <div className="text-2xl font-mono font-bold text-[#6DA7BF] mb-2">04</div>
                <h3 className="text-base font-bold text-white mb-1">Load Bank Step Testing</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Resistive/reactive load bank testing from 25% to 110% load, turbo transient response checks, and automated block loading tuning.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 relative">
                <div className="text-2xl font-mono font-bold text-[#6DA7BF] mb-2">05</div>
                <h3 className="text-base font-bold text-white mb-1">Black Building Test &amp; Handover</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Full utility power cut simulation, closed-transition ATS return, DNO G99 witness testing sign-off, and final O&amp;M manuals handover.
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
                Emergency Power Automation Questions Answered
              </h2>
              <p className="text-slate-400 text-sm mt-3 font-light">
                Technical guidance on closed-transition ATS, multi-generator paralleling, and ENA G99 grid compliance.
              </p>
            </div>

            <div className="space-y-4">
              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>How does closed-transition ATS transfer differ from standard open-transition transfer?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  An open-transition transfer operates as break-before-make, momentarily disconnecting the load for 50 to 500 ms while switching between mains and standby generators. Closed-transition transfer operates as make-before-break, synchronizing the generator voltage, frequency, and phase angle with the grid before overlapping both sources for less than 100 ms. This achieves seamless, zero-disturbance load transfer during monthly routine generator testing without cycling UPS batteries or causing transformer inrush.
                </div>
              </details>

              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>How do your control systems prevent generator tripping during sudden block loading?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  When large data centre electrical loads are stepped onto standby generators, large transient inrushes can cause severe frequency dips below 47.5 Hz, risking generator under-frequency trips. MASK implements multi-stage block loading and priority load shedding in redundant PLCs. Non-critical mechanical infrastructure (chillers, air handlers, fuel polishers) is held off or shed dynamically, allowing critical UPS rectifiers to stabilize before secondary loads are re-introduced in timed, interlocked increments.
                </div>
              </details>

              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>What protection relays and G99 grid compliance testing are required for mains paralleling in the UK?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Parallel operation with the UK District Network Operator (DNO) grid requires compliance with ENA EREC G99. We integrate type-tested loss of mains (LoM) protection relays providing Rate of Change of Frequency (RoCoF df/dt) and vector shift detection, over/under voltage, over/under frequency, and directional power flow relays. For export-limited sites, we engineer G100 certified reverse power limiter schemes with fail-safe trip interlocks.
                </div>
              </details>

              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>How is dead-bus closing safely coordinated between multiple paralleled generators?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  When utility power drops out completely and the common switchgear bus is de-energized (dead bus), multiple generator sets start simultaneously. Our paralleling controllers execute deterministic first-up arbitration: the first generator to reach nominal voltage and frequency is granted a dead-bus close command. The remaining generators synchronize automatically to the live bus before closing their respective air circuit breakers (ACBs), preventing catastrophic out-of-phase cross-closure.
                </div>
              </details>

              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>What diagnostic parameters does the EPMS SCADA track on medium- and low-voltage air circuit breakers (ACBs)?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Our Electrical Power Management System (EPMS) interfaces directly with intelligent trip units (Micrologic, Ekip, STR) and protection relays. It continuously logs contact wear percentages, operating cycle counts, charging spring status, trip coil circuit continuity, phase current harmonics up to the 63rd order, and microsecond-level time-stamped sequence of events (SOE) to diagnose trip root causes immediately.
                </div>
              </details>

              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>Can MASK automate fuel polishing and day-tank replenishment skids?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Yes. Stored diesel fuel degrades over time due to moisture condensation and bacterial sludge, endangering generator injectors during prolonged power outages. MASK engineers automated fuel management panels featuring duty/standby filtration pumps, 2-micron particulate filters, water coalescers, ultrasonic level sensors, magnetic float overfill cut-offs, and double-walled pipe leak detection.
                </div>
              </details>
            </div>
          </div>
        </section>

        {/* =========================================================================
            9. EXPLORE RELATED UTILITY & POWER SOLUTIONS
            ========================================================================= */}
        <section className="py-20 bg-[#070D16] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Connected Infrastructure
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
                href="/industries/data-centre-chiller-plant-automation/"
                className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/60 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono text-[#6DA7BF] mb-2">CRITICAL COOLING</div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#6DA7BF] transition-colors mb-2">
                    Data Centre Chiller Plants
                  </h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    Dual-redundant hot-standby PLCs, variable primary chiller sequencing, water-side free cooling economizers, and CRAH controls.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 text-xs font-semibold text-[#6DA7BF] flex items-center justify-between">
                  <span>Explore Chiller Plants</span>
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
                href="/blog/control-panel-sccr-fault-level-calculation-guide/"
                className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/60 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono text-[#6DA7BF] mb-2">TECHNICAL GUIDE</div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#6DA7BF] transition-colors mb-2">
                    SCCR Fault Level Guide
                  </h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    Short-circuit current rating (SCCR) calculations, busbar withstand ratings, and protective device coordination to BS EN 61439.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 text-xs font-semibold text-[#6DA7BF] flex items-center justify-between">
                  <span>Read SCCR Guide</span>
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
                  Protect Critical Uptime with Turnkey Standby Power Switchgear Automation
                </h2>
                <p className="text-slate-300 text-sm sm:text-base mt-4 font-light leading-relaxed">
                  Whether designing a new hyperscale generator paralleling scheme, upgrading legacy open-transition ATS panels to closed-transition soft loading, or achieving ENA EREC G99 grid compliance, MASK delivers mission-critical electrical engineering backed by over 20 years of UK control systems experience.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-8">
                  <Link
                    href="/contact/"
                    className="px-8 py-4 rounded-xl bg-[#6DA7BF] text-[#070D16] font-bold text-xs uppercase tracking-wider hover:bg-[#8ec2d8] transition-all text-center flex items-center justify-center gap-2 shadow-lg shadow-[#6DA7BF]/20"
                  >
                    <span>Request Power System Review</span>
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
                    <span>Closed-transition make-before-break</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    <span>Full DNO G99 witness testing sign-off</span>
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
