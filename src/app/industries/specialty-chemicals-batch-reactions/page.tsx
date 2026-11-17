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
  FlaskConical,
  Flame,
  ThermometerSnowflake,
  RotateCw,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'Specialty Chemical Automation | UK Batch Control',
  description: 'UK specialty chemical and batch reactor automation, ISA-88 recipe controls, ATEX Zone 1 Ex d panels, cascade jacket loops, and SIL 2/3 safety systems.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/specialty-chemicals-batch-reactions/',
  },
  openGraph: {
    title: 'Specialty Chemical Automation | UK Batch Control',
    description: 'UK specialty chemical and batch reactor automation, ISA-88 recipe controls, ATEX Zone 1 Ex d panels, cascade jacket loops, and SIL 2/3 safety systems.',
    url: 'https://maskcontrols.com/industries/specialty-chemicals-batch-reactions/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/specialty-chemicals-batch-reactions.jpg',
        width: 1200,
        height: 630,
        alt: 'ATEX Zone 1 explosion-proof chemical batch reactor control panel with intrinsic safety barriers',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Specialty Chemical Automation | UK Batch Control',
    description: 'UK specialty chemical and batch reactor automation, ISA-88 recipe controls, ATEX Zone 1 Ex d panels, cascade jacket loops, and SIL 2/3 safety systems.',
    images: ['https://maskcontrols.com/images/specialty-chemicals-batch-reactions.jpg'],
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
          name: 'Pharmaceutical & Medical',
          item: 'https://maskcontrols.com/industries/pharmaceutical-medical/',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Specialty Chemicals & Batch Reactions',
          item: 'https://maskcontrols.com/industries/specialty-chemicals-batch-reactions/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/specialty-chemicals-batch-reactions/#service',
      name: 'Specialty Chemicals & Exd Batch Reactions Automation Systems',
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
      serviceType: 'Chemical Process Automation, ATEX Zone 1 Panels & ISA-88 Batch Execution',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Specialty Chemical Automation Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'ISA-88 (S88) Modular Batch Recipe Architecture & 21 CFR Part 11 EBR',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'ATEX Zone 1 / Zone 21 Ex d, Ex p & Ex i Hazardous Area Control Panels',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Jacketed Reactor Cascade PID Temperature & Cryogenic Cooling Loops',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'SIL 2 / SIL 3 Safety Instrumented Systems (SIS) & Runaway Prevention',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Coriolis Mass Flow Stoichiometric Dosing & Solvent Recovery Distillation',
            },
          },
        ],
      },
      description: 'Turnkey chemical automation systems, ISA-88 modular batch control, ATEX Zone 1 Ex d/p panels, SIL 2/3 exothermic runaway safety systems, and cascade reactor temperature controls for UK fine chemicals and API manufacturers.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is the difference between an ISA-88 modular batch control system and conventional PLC sequencing?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Conventional PLC sequencing hardwires process steps into rigid ladder logic or sequential function charts, making recipe modifications cumbersome and requiring software re-validation. In contrast, an ISA-88 (S88) architecture separates procedural control from equipment logic into modular entities: Process Cells, Units, Equipment Modules, and Control Modules. Process engineers create, modify, and schedule master recipes via graphical interfaces without rewriting underlying safety code, with built-in audit trails and electronic batch records (EBR).',
          },
        },
        {
          '@type': 'Question',
          name: 'How does cascade PID temperature control prevent thermal overshoot in jacketed reactors?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Jacketed batch reactors have large thermal inertia, creating significant lag between jacket fluid adjustments and internal product temperature response. We deploy a dual-loop cascade control architecture: the master PID controller monitors product core temperature and sets a remote setpoint for the fast-responding slave PID loop controlling jacket fluid temperature. This eliminates thermal lag, suppresses runaway overshoot during exothermic reactions, and smoothly transitions between steam heating and chilled glycol cooling.',
          },
        },
        {
          '@type': 'Question',
          name: 'What explosion protection concepts (Ex d, Ex e, Ex p, Ex i) are used in Zone 1 chemical plants?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'For ATEX / DSEAR Zone 1 and Zone 21 hazardous gas and dust areas, we integrate certified explosion protection methods: Flameproof (Ex d) heavy-duty cast enclosures to contain internal deflagrations, Pressurized/Purged (Ex p) enclosures with continuous air/nitrogen overpressure to exclude flammable vapors, Increased Safety (Ex e) terminal compartments, and Intrinsically Safe (Ex i) galvanic isolators/Zener barriers limiting electrical energy to field instruments below ignition thresholds.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does a SIL 2 or SIL 3 Safety Instrumented System (SIS) protect against exothermic runaway?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Our safety instrumented functions (SIF) operate independently from the primary process automation controller (BPCS) in certified fail-safe safety PLCs (such as Rockwell GuardLogix or Siemens S7-1500F). They use 1oo2 or 2oo3 voting architectures across redundant reactor temperature and pressure transmitters. If reaction kinetics exceed safe limits, the SIS automatically actuates emergency solvent quench valves, dumps inhibitor charges, blankets the vessel with nitrogen, and trips heating feeds within milliseconds.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do Coriolis mass flow meters improve stoichiometric dosing accuracy?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Volumetric flow meters can introduce substantial dosing errors when chemical densities vary with temperature or fluid viscosity changes. Coriolis mass flow meters directly measure true fluid mass flow rate (kg/h), fluid density, and fluid temperature simultaneously. Closed-loop PID integration with variable-speed magnetic-drive metering pumps guarantees stoichiometric reagent ratios down to ±0.1% accuracy, optimizing reaction yields and eliminating waste.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does MASK ensure electronic batch record compliance with 21 CFR Part 11 and GAMP 5?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We engineer batch control software following GAMP 5 life-cycle validation guidelines. We implement secure role-based access control, encrypted electronic signatures for critical recipe steps, automated audit logging for every parameter change, and automated generation of tamper-evident electronic batch records (EBR) exported directly to plant MES or SQL databases.',
          },
        },
      ],
    },
  ],
};

export default function SpecialtyChemicalsBatchReactionsPage() {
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
            <Link href="/industries/pharmaceutical-medical/" className="hover:text-white transition-colors">
              Pharmaceutical &amp; Medical
            </Link>
            <span>/</span>
            <span className="text-[#6DA7BF] font-medium truncate">Specialty Chemicals &amp; Batch Reactions</span>
          </div>
        </nav>

        {/* =========================================================================
            1. HERO SECTION (Living Island Card)
            ========================================================================= */}
        <section className="px-3 sm:px-6 lg:px-8 pt-6 pb-12">
          <div className="max-w-7xl mx-auto rounded-[32px] border border-white/10 bg-[#0C121C] shadow-[0_30px_90px_rgba(0,0,0,0.65)] relative overflow-hidden p-6 sm:p-10 lg:p-14">
            {/* Background Glow */}
            <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#6DA7BF]/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
              <div className="lg:col-span-7 space-y-6">
                {/* Badges */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#6DA7BF]/20 text-[#6DA7BF] border border-[#6DA7BF]/30">
                    ISA-88 Batch / ATEX Zone 1
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/5 text-slate-300 border border-white/10">
                    SIL 2 / SIL 3 Safety Instrumented
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    16 min read
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.15]">
                  Specialty Chemicals &amp; Batch Reactor Automation: ISA-88 Batch Control, ATEX Zone 1 Panels &amp; SIL 2/3 SIS
                </h1>

                <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-light">
                  Turnkey process automation architectures engineered for UK specialty chemical, active pharmaceutical ingredient (API), and fine chemical synthesis facilities. MASK designs and commissions modular ISA-88 recipe execution systems, ATEX Zone 1/21 explosion-proof control panels, dual-loop cascade reactor temperature regulation, and SIL 2/3 exothermic runaway prevention systems.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                  <Link
                    href="/contact/"
                    className="px-6 py-3.5 rounded-xl bg-[#6DA7BF] text-[#070D16] font-bold text-xs uppercase tracking-wider hover:bg-[#8ec2d8] transition-all text-center flex items-center justify-center gap-2 shadow-lg shadow-[#6DA7BF]/20"
                  >
                    <span>Request Chemical Automation Survey</span>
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
                    src="/images/specialty-chemicals-batch-reactions.jpg"
                    alt="ATEX Zone 1 certified chemical reactor control panels with intrinsically safe galvanic isolators"
                    width={700}
                    height={500}
                    className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070D16] via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#0C121C]/90 backdrop-blur-md border border-white/10">
                    <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">
                      Hazardous Area Batch Synthesis
                    </div>
                    <div className="text-sm font-semibold text-white mt-1">
                      ISA-88 Architecture | Ex d / Ex p Enclosures | Zero Thermal Overshoot
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Specs Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 pt-8 border-t border-white/10">
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="text-xs font-mono text-slate-400">BATCH FRAMEWORK</div>
                <div className="text-xl sm:text-2xl font-bold text-white mt-1">ISA-88 / S88</div>
                <div className="text-xs text-[#6DA7BF] mt-0.5">Modular Procedural State Logic</div>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="text-xs font-mono text-slate-400">HAZARDOUS RATING</div>
                <div className="text-xl sm:text-2xl font-bold text-white mt-1">ATEX Zone 1 / 21</div>
                <div className="text-xs text-[#6DA7BF] mt-0.5">Ex d, Ex p &amp; Ex i Certified</div>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="text-xs font-mono text-slate-400">SAFETY INTEGRITY</div>
                <div className="text-xl sm:text-2xl font-bold text-white mt-1">SIL 2 / SIL 3</div>
                <div className="text-xs text-[#6DA7BF] mt-0.5">BS EN 61508 / 61511 SIS</div>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="text-xs font-mono text-slate-400">DOSING ACCURACY</div>
                <div className="text-xl sm:text-2xl font-bold text-white mt-1">±0.1% Mass</div>
                <div className="text-xs text-[#6DA7BF] mt-0.5">Coriolis Meter Closed Loop</div>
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
                <span className="text-slate-200">ISA-88 / IEC 61512 (Batch Control)</span>
                <span className="text-slate-200">DSEAR 2002 / ATEX Directive 2014/34/EU</span>
                <span className="text-slate-200">BS EN 60079-0/1/2/11 (Explosive Atmospheres)</span>
                <span className="text-slate-200">BS EN 61511 / IEC 61508 (Functional Safety SIS)</span>
                <span className="text-slate-200">21 CFR Part 11 / GAMP 5 Electronic Records</span>
                <span className="text-slate-200">Rockwell FactoryTalk Batch / Siemens SIMATIC BATCH</span>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            3. THE OPERATIONAL REALITY OF UK SPECIALTY CHEMICAL OPERATIONS
            ========================================================================= */}
        <section className="py-20 bg-[#070D16]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Process Safety &amp; Yield
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Volatile Reagents, Exothermic Runaways &amp; Batch-to-Batch Variance
              </h2>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-light">
                Batch synthesis plants operate under intense chemical kinetics and hazardous atmospheres. Highly exothermic polymerisations, nitrations, alkylations, and active pharmaceutical ingredient (API) syntheses involve flammable solvents, toxic intermediates, and high-pressure reactions. A single thermal runaway can destroy equipment or cause catastrophic vapor cloud releases. Operators require deterministic automation that protects personnel while ensuring strict batch consistency.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-rose-500/30 hover:border-rose-500/60 transition-all">
                <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 mb-4">
                  <Flame className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Exothermic Runaway Catastrophes</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  When heat generation from reaction kinetics outpaces jacket cooling capacity, vessel temperatures and pressures escalate exponentially within seconds. Without an autonomous, SIL-rated safety instrumented system to inject quench chemicals or dump feeds, reactor rupture is imminent.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-amber-500/30 hover:border-amber-500/60 transition-all">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-4">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">ATEX Non-Compliance &amp; Spark Ignition</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Processing volatile solvents (toluene, acetone, methanol) creates hazardous Zone 1 / Zone 21 explosive atmospheres. Inadequately sealed control panels, improper cable glands, or unisolated instrumentation risk catastrophic spark ignition, triggering severe HSE DSEAR prohibition notices.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-blue-500/30 hover:border-blue-500/60 transition-all">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-4">
                  <FlaskConical className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Off-Spec Batches &amp; Yield Losses</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Manual chemical addition, erratic jacket heating transitions, and operator timing errors cause wide batch-to-batch yield variations and high impurity profiles. In high-value specialty synthesis, discarding a single ruined 5,000-litre batch can cost £50,000 to £250,000 in raw material losses.
                </p>
              </div>
            </div>

            {/* Architecture Comparison Table */}
            <div className="mt-14 rounded-2xl bg-[#0C121C] border border-white/10 overflow-hidden">
              <div className="p-6 bg-white/[0.02] border-b border-white/10">
                <h3 className="text-lg font-bold text-white">
                  Manual / Hardwired Skid Setup vs MASK Engineered ISA-88 Batch Architecture
                </h3>
                <p className="text-xs text-slate-400 font-light mt-1">
                  Comparing outdated manual reactor operations with our automated ISA-88 modular batch control platform.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-[#070D16] text-slate-400 font-mono uppercase tracking-wider text-[11px] border-b border-white/10">
                    <tr>
                      <th className="py-4 px-6">System Characteristic</th>
                      <th className="py-4 px-6">Legacy / Manual Chemical Reactor</th>
                      <th className="py-4 px-6 text-[#6DA7BF]">MASK Engineered ISA-88 Batch Architecture</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Recipe Execution</td>
                      <td className="py-4 px-6 text-slate-400">Operators manually open valves following paper batch sheets. High human error.</td>
                      <td className="py-4 px-6 text-emerald-300">Standardized ISA-88 modular procedural states (Charge, Heat, React, Cool, Transfer) with automated phase logic.</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Hazardous Area Design</td>
                      <td className="py-4 px-6 text-rose-300">Standard industrial panels placed in hazardous areas with uncertified glands.</td>
                      <td className="py-4 px-6 text-emerald-300">Certified ATEX Zone 1/21 Ex d flameproof, Ex p purge, and Ex i galvanic isolation to BS EN 60079.</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Reactor Temperature Loop</td>
                      <td className="py-4 px-6 text-slate-400">Single-loop manual PID. Massive thermal lag and dangerous overshoot spikes.</td>
                      <td className="py-4 px-6 text-white">Dual-loop cascade PID (product master / jacket slave) with dynamic anti-windup and split-range heating/cooling.</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Runaway Safeguarding</td>
                      <td className="py-4 px-6 text-rose-300">Operator manual e-stop button and mechanical burst disc only. Sluggish response.</td>
                      <td className="py-4 px-6 text-emerald-300">Independent SIL 2 / SIL 3 Safety Instrumented System (SIS) with automated quench and nitrogen blanketing.</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Chemical Feed Accuracy</td>
                      <td className="py-4 px-6 text-slate-400">Sight glass estimations or simple magnetic flow meters. ±3% to ±5% error.</td>
                      <td className="py-4 px-6 text-white">Closed-loop Coriolis mass flow metering with variable-speed metering pumps (±0.1% stoichiometric accuracy).</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Audit Trail &amp; Traceability</td>
                      <td className="py-4 px-6 text-slate-400">Paper logbooks prone to missing signatures and incomplete temperature charts.</td>
                      <td className="py-4 px-6 text-white">21 CFR Part 11 compliant Electronic Batch Records (EBR), encrypted digital signatures, and GAMP 5 audit logs.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            4. FIVE ENGINEERING PILLARS OF MASK CHEMICAL AUTOMATION
            ========================================================================= */}
        <section className="py-20 bg-[#0A101A] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-16">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Core Engineering Capabilities
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Five Engineering Pillars of Batch Reactor &amp; Chemical Automation
              </h2>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-light">
                From high-accuracy stoichiometric reactant dosing to SIL 3 safety instrumented functions and hazardous area control panels, our systems guarantee process precision and regulatory compliance:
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
                      ISA-88 (S88) Modular Batch Recipe Architecture &amp; Electronic Batch Records
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    We structure chemical process control strictly to the ANSI/ISA-88 standard (IEC 61512), decoupling the physical equipment hierarchy from procedural batch logic. Process engineers can configure Master Recipes, unit procedures, and phases (Charge, Heat, Hold, Reflux, Distil, Cool, Transfer, CIP) via graphical recipe authoring suites. Built-in electronic batch records (EBR), audit trails, and electronic signatures comply fully with 21 CFR Part 11 and GAMP 5.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Modular S88 Physical &amp; Procedural Model Execution</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Graphical Master Recipe Authoring &amp; Campaign Scheduling</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>21 CFR Part 11 Electronic Signatures &amp; Encrypted Audit Logs</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Automated Clean-in-Place (CIP) &amp; Sterilization Routines</span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Link
                      href="/industries/pharmaceutical-medical/"
                      className="text-xs font-semibold text-[#6DA7BF] hover:underline inline-flex items-center gap-1.5"
                    >
                      Explore our Pharmaceutical &amp; Medical Manufacturing Capabilities <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">BATCH ARCHITECTURE</div>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Framework</span>
                      <span className="font-bold text-emerald-400">ANSI / ISA-88 Compliant</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Data Integrity</span>
                      <span className="font-bold text-white">21 CFR Part 11 / GAMP 5</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Recipe Memory</span>
                      <span className="font-bold text-white">Up to 1,000 Master Recipes</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">MES Connectivity</span>
                      <span className="font-bold text-white">OPC UA / SQL / REST API</span>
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
                      ATEX Zone 1 &amp; Zone 21 Ex d, Ex p &amp; Ex i Hazardous Area Control Panels
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Operating in flammable solvent and combustible powder environments mandates compliance with DSEAR and the ATEX Directive. MASK designs, fabricates, and certifies bespoke control panels utilizing Flameproof (Ex d) cast enclosures, Pressurized/Purged (Ex p) continuous inert gas overpressure systems, and Intrinsically Safe (Ex i) galvanic isolators for field sensors and 4-20mA HART valve positioners in Zone 0/1/20/21.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>ATEX / DSEAR Zone 1 &amp; Zone 21 Certified Assemblies</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Ex d Flameproof Heavy-Duty Cast Enclosure Builds</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Ex p Pressurized Nitrogen Purge Panels with Auto-Interlocks</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Ex i Galvanic Isolation Barriers &amp; Zener Diode Systems</span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Link
                      href="/blog/atex-dsear-hazardous-area-control-panel-design-guide/"
                      className="text-xs font-semibold text-[#6DA7BF] hover:underline inline-flex items-center gap-1.5"
                    >
                      Read our comprehensive guide to ATEX &amp; DSEAR Hazardous Area Panel Design <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">EXPLOSION SAFETY STATS</div>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Gas Group</span>
                      <span className="font-bold text-white">IIA, IIB, IIC Certified</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Temperature Class</span>
                      <span className="font-bold text-emerald-400">T4 / T6 Safe Surface</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Purge Controller</span>
                      <span className="font-bold text-white">Continuous Flow Ex p</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Dust Zone Rating</span>
                      <span className="font-bold text-white">Zone 21 / 22 Combustible</span>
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
                      Jacketed Reactor Cascade PID Temperature &amp; Cryogenic Cooling Loops
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Reactor core temperature stability is critical for selectivity and yield. MASK implements dual-loop cascade control architectures where the product temperature PID controller dynamically recalculates the setpoint for the fast-acting jacket fluid temperature loop. Our systems smoothly coordinate high-pressure steam, tempered hot water, chilled glycol (-20°C), and cryogenic liquid nitrogen (-80°C) with split-range valve throttling and anti-windup protection.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Product Master / Jacket Slave Cascade PID Control</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Smooth Steam / Tempered Water / Glycol Split-Ranging</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Sub-Zero Cryogenic Cooling Integration (-80°C to +200°C)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Feedforward Agitator Speed &amp; Heat of Reaction Compensation</span>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">THERMAL CONTROL STATS</div>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Temperature Stability</span>
                      <span className="font-bold text-emerald-400">±0.2°C at Setpoint</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Thermal Shock Guard</span>
                      <span className="font-bold text-white">Delta-T Limiting Delta</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Response Speed</span>
                      <span className="font-bold text-white">Zero Overshoot Tuning</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Thermal Fluid Types</span>
                      <span className="font-bold text-white">Thermal Oil, Glycol, Steam</span>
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
                      SIL 2 / SIL 3 Safety Instrumented Systems (SIS) &amp; Exothermic Runaway Safeguards
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Protecting process vessels from catastrophic thermal runaway requires safety controls that operate independently of the basic process control system (BPCS). We design and validate certified Safety Instrumented Functions (SIF) to BS EN 61508 and BS EN 61511. Utilizing 1oo2 or 2oo3 voting across dual/triple redundant temperature and pressure sensors, the SIS executes automated solvent quench dumps, nitrogen inerting, and reactant feed cut-offs.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Dedicated Fail-Safe Safety PLCs (SIL 2 / SIL 3 Certified)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>2oo3 Voting on Temperature &amp; Pressure Sensors</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Automated Emergency Cold Quench &amp; Nitrogen Blanketing</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Rupture Disc Burst Indication &amp; Flare Header Interlocks</span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Link
                      href="/blog/safety-plc-vs-safety-relay-iso-13849-guide/"
                      className="text-xs font-semibold text-[#6DA7BF] hover:underline inline-flex items-center gap-1.5"
                    >
                      Read our guide on Functional Safety &amp; Fail-Safe PLC Architectures <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">SAFETY INTEGRITY STATS</div>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Safety Target</span>
                      <span className="font-bold text-emerald-400">SIL 2 / SIL 3 (IEC 61511)</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Sensor Architecture</span>
                      <span className="font-bold text-white">2oo3 Triple Redundant</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Quench Valve Time</span>
                      <span className="font-bold text-white">&lt; 200 ms Fast-Act</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Proof Test Interval</span>
                      <span className="font-bold text-white">Annual SIF Verification</span>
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
                      Coriolis Mass Flow Dosing &amp; Solvent Recovery Distillation Skids
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Maximising chemical conversion efficiency requires precision reactant stoichiometry and efficient downstream solvent purification. MASK integrates high-accuracy Coriolis mass flow meters, variable-speed magnetic-drive dosing pumps, and automated vacuum distillation columns. Our control algorithms calculate real-time reflux ratios, column differential pressures, and condensation temperatures to recover valuable solvents up to 99% purity.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Coriolis Mass Flow Dosing (True Fluid Mass &amp; Density)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Automated Vacuum Distillation &amp; Reflux Ratio Control</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Condenser Subcooling &amp; VOC Scrubbing Interlocks</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>High-Purity Solvent Recycling Loops (&gt; 98% Recovery)</span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Link
                      href="/industries/brewing-distilling-automation/"
                      className="text-xs font-semibold text-[#6DA7BF] hover:underline inline-flex items-center gap-1.5"
                    >
                      Read our guide on Automated Distillation &amp; Solvent Reflux Control <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">DOSING &amp; RECOVERY STATS</div>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Mass Flow Accuracy</span>
                      <span className="font-bold text-emerald-400">±0.1% Mass Rate</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Solvent Recovery</span>
                      <span className="font-bold text-white">Up to 99% Purity</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Vacuum Control</span>
                      <span className="font-bold text-white">±1 mbar Closed Loop</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Emissions Interlock</span>
                      <span className="font-bold text-white">VOC Scrubber Monitored</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            5. TECHNICAL COMPARISON: BATCH REACTOR AUTOMATION TIERS
            ========================================================================= */}
        <section className="py-20 bg-[#070D16]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Process Maturity Comparison
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Manual Skid vs Semiautomated PLC vs Fully Integrated ISA-88 SIS
              </h2>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-light">
                Evaluating the progression from basic relay-based manual reactor vessels to an enterprise-integrated ISA-88 automated synthesis facility:
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0C121C]">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-[#070D16] text-slate-400 font-mono uppercase tracking-wider text-[11px] border-b border-white/10">
                  <tr>
                    <th className="py-4 px-6">Specification Parameter</th>
                    <th className="py-4 px-6 text-white">Manual Chemical Skid</th>
                    <th className="py-4 px-6 text-white">Semiautomated Packaged PLC</th>
                    <th className="py-4 px-6 text-[#6DA7BF]">MASK Full ISA-88 + SIL 2/3 SIS Architecture</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Recipe Execution Flexibility</td>
                    <td className="py-4 px-6">Paper batch sheets; manual operator valve positioning</td>
                    <td className="py-4 px-6">Hardcoded step sequences; requires PLC reprogramming to adjust</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">Modular S88 recipe authoring; dynamic phase parameter adjustment without revalidation</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Hazardous Area Safety</td>
                    <td className="py-4 px-6">Non-certified equipment with remote pushbuttons</td>
                    <td className="py-4 px-6">Standard Ex d enclosure with limited local display instrumentation</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">Full Zone 1/21 Ex d/p panels, intrinsically safe Ex i barriers, ATEX touchscreen HMIs</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Thermal Runaway Safeguard</td>
                    <td className="py-4 px-6">Rupture disc burst relief and manual operator fire hose quench</td>
                    <td className="py-4 px-6">Single software alarm on high temperature; no independent shutdown</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">Independent SIL 2 / SIL 3 Safety Instrumented System (SIS) with automated cold solvent dump</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Reactant Addition Control</td>
                    <td className="py-4 px-6">Drum tipping or manual pump timing; high variance</td>
                    <td className="py-4 px-6">Totalizing magnetic flow meter with manual valve stop</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">Closed-loop Coriolis mass flow metering with variable-speed metering pumps (±0.1% accuracy)</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Regulatory Data Integrity</td>
                    <td className="py-4 px-6">Handwritten paper logbooks; vulnerable to audit findings</td>
                    <td className="py-4 px-6">Local HMI alarm history; manual CSV exports</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">21 CFR Part 11 Electronic Batch Records (EBR), encrypted digital signatures, GAMP 5 logs</td>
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
                Tier 1 Process Platforms
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Engineered with Industry-Standard Chemical Automation Systems
              </h2>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-light">
                We engineer control systems complying with BS EN 60079 and BS EN 61511, deployed on the hardware platforms specified by global chemical and pharmaceutical producers:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/50 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-semibold bg-[#6DA7BF]/20 text-[#6DA7BF] border border-[#6DA7BF]/30">
                    BATCH &amp; SAFETY INTEGRATED
                  </span>
                  <Cpu className="w-5 h-5 text-[#6DA7BF]" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Rockwell FactoryTalk Batch</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed mb-4">
                  GuardLogix 5580 safety controllers paired with FactoryTalk Batch, Point Guard I/O, and intrinsically safe 1734-IB8S modules for SIL 2/3 reaction safeguarding.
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
                    EUROPEAN PROCESS GIANT
                  </span>
                  <Cpu className="w-5 h-5 text-emerald-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Siemens SIMATIC BATCH &amp; PCS 7</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed mb-4">
                  S7-1500F fail-safe CPUs or PCS 7 / PCS neo systems with ET 200SP HA intrinsically safe Ex i I/O modules, PROFINET redundancy, and SIMATIC BATCH recipe control.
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
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                    PROCESS DCS &amp; SIS
                  </span>
                  <Workflow className="w-5 h-5 text-purple-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Emerson DeltaV &amp; SIS</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed mb-4">
                  DeltaV Batch execution with integrated Electronic Marshalling (CHARMs), SIL 3 safety instrumented systems, and HART-enabled diagnostic valve positioners.
                </p>
                <Link
                  href="/systems-integration/"
                  className="text-xs font-semibold text-purple-400 hover:underline inline-flex items-center gap-1.5"
                >
                  Systems Integration Services <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            7. 5-STAGE CHEMICAL AUTOMATION COMMISSIONING WORKFLOW
            ========================================================================= */}
        <section className="py-20 bg-[#070D16]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-16">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Turnkey Project Delivery
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Our 5-Stage Chemical Process Engineering Methodology
              </h2>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-light">
                Commissioning hazardous chemical reaction facilities requires strict adherence to functional safety and validation standards:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 relative">
                <div className="text-2xl font-mono font-bold text-[#6DA7BF] mb-2">01</div>
                <h3 className="text-base font-bold text-white mb-1">HAZOP &amp; LOPA Safety Review</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Hazard and Operability (HAZOP) analysis, Layer of Protection Analysis (LOPA) to assign SIL targets, and DSEAR hazardous area zoning.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 relative">
                <div className="text-2xl font-mono font-bold text-[#6DA7BF] mb-2">02</div>
                <h3 className="text-base font-bold text-white mb-1">ATEX Panel Build &amp; FAT</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  In-house manufacture of Ex d, Ex p, or Ex i control panels to BS EN 60079, complete with pressure decay testing and factory acceptance testing.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 relative">
                <div className="text-2xl font-mono font-bold text-[#6DA7BF] mb-2">03</div>
                <h3 className="text-base font-bold text-white mb-1">ISA-88 Batch Software Coding</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Modular phase logic development, cascade PID thermal modeling, 21 CFR Part 11 audit logging, and SIL-rated emergency shutdown logic.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 relative">
                <div className="text-2xl font-mono font-bold text-[#6DA7BF] mb-2">04</div>
                <h3 className="text-base font-bold text-white mb-1">Loop Checks &amp; Water Batches</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  On-site IS barrier inspection, Coriolis mass meter calibration, cascade PID thermal tuning with safe solvent/water batches, and SIF trip validation.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 relative">
                <div className="text-2xl font-mono font-bold text-[#6DA7BF] mb-2">05</div>
                <h3 className="text-base font-bold text-white mb-1">Live Chemical Start-Up &amp; Handover</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Live chemical reaction introduction, stoichiometric verification, solvent recovery optimization, GAMP 5 documentation, and final sign-off.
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
                Chemical Batch Reactor Automation Questions Answered
              </h2>
              <p className="text-slate-400 text-sm mt-3 font-light">
                Detailed technical guidance on ISA-88 modular batch control, cascade reactor loops, and ATEX explosion protection.
              </p>
            </div>

            <div className="space-y-4">
              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>What is the difference between an ISA-88 modular batch control system and conventional PLC sequencing?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Conventional PLC sequencing hardwires process steps into rigid ladder logic or sequential function charts, making recipe modifications cumbersome and requiring software re-validation. In contrast, an ISA-88 (S88) architecture separates procedural control from equipment logic into modular entities: Process Cells, Units, Equipment Modules, and Control Modules. Process engineers create, modify, and schedule master recipes via graphical interfaces without rewriting underlying safety code, with built-in audit trails and electronic batch records (EBR).
                </div>
              </details>

              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>How does cascade PID temperature control prevent thermal overshoot in jacketed reactors?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Jacketed batch reactors have large thermal inertia, creating significant lag between jacket fluid adjustments and internal product temperature response. We deploy a dual-loop cascade control architecture: the master PID controller monitors product core temperature and sets a remote setpoint for the fast-responding slave PID loop controlling jacket fluid temperature. This eliminates thermal lag, suppresses runaway overshoot during exothermic reactions, and smoothly transitions between steam heating and chilled glycol cooling.
                </div>
              </details>

              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>What explosion protection concepts (Ex d, Ex e, Ex p, Ex i) are used in Zone 1 chemical plants?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  For ATEX / DSEAR Zone 1 and Zone 21 hazardous gas and dust areas, we integrate certified explosion protection methods: Flameproof (Ex d) heavy-duty cast enclosures to contain internal deflagrations, Pressurized/Purged (Ex p) enclosures with continuous air/nitrogen overpressure to exclude flammable vapors, Increased Safety (Ex e) terminal compartments, and Intrinsically Safe (Ex i) galvanic isolators/Zener barriers limiting electrical energy to field instruments below ignition thresholds.
                </div>
              </details>

              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>How does a SIL 2 or SIL 3 Safety Instrumented System (SIS) protect against exothermic runaway?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Our safety instrumented functions (SIF) operate independently from the primary process automation controller (BPCS) in certified fail-safe safety PLCs (such as Rockwell GuardLogix or Siemens S7-1500F). They use 1oo2 or 2oo3 voting architectures across redundant reactor temperature and pressure transmitters. If reaction kinetics exceed safe limits, the SIS automatically actuates emergency solvent quench valves, dumps inhibitor charges, blankets the vessel with nitrogen, and trips heating feeds within milliseconds.
                </div>
              </details>

              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>How do Coriolis mass flow meters improve stoichiometric dosing accuracy?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Volumetric flow meters can introduce substantial dosing errors when chemical densities vary with temperature or fluid viscosity changes. Coriolis mass flow meters directly measure true fluid mass flow rate (kg/h), fluid density, and fluid temperature simultaneously. Closed-loop PID integration with variable-speed magnetic-drive metering pumps guarantees stoichiometric reagent ratios down to ±0.1% accuracy, optimizing reaction yields and eliminating waste.
                </div>
              </details>

              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>How does MASK ensure electronic batch record compliance with 21 CFR Part 11 and GAMP 5?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  We engineer batch control software following GAMP 5 life-cycle validation guidelines. We implement secure role-based access control, encrypted electronic signatures for critical recipe steps, automated audit logging for every parameter change, and automated generation of tamper-evident electronic batch records (EBR) exported directly to plant MES or SQL databases.
                </div>
              </details>
            </div>
          </div>
        </section>

        {/* =========================================================================
            9. EXPLORE RELATED PHARMACEUTICAL & PROCESS SOLUTIONS
            ========================================================================= */}
        <section className="py-20 bg-[#070D16] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Connected Verticals
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Explore More Life Sciences &amp; Hazardous Process Solutions
              </h2>
              <p className="text-slate-400 text-sm mt-3 font-light">
                Discover our specialized control architectures across pharmaceutical cleanrooms, hazardous areas, and hygienic distillation:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <Link
                href="/industries/pharmaceutical-medical/"
                className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/60 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono text-[#6DA7BF] mb-2">PARENT SECTOR HUB</div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#6DA7BF] transition-colors mb-2">
                    Pharmaceutical &amp; Medical
                  </h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    GMP-compliant PLC programming, cleanroom HVAC controls, 21 CFR Part 11 audit trails, and validation support.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 text-xs font-semibold text-[#6DA7BF] flex items-center justify-between">
                  <span>View Hub Overview</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              <Link
                href="/blog/atex-dsear-hazardous-area-control-panel-design-guide/"
                className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/60 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono text-[#6DA7BF] mb-2">TECHNICAL GUIDE</div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#6DA7BF] transition-colors mb-2">
                    ATEX &amp; DSEAR Panel Guide
                  </h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    Comprehensive design principles for Ex d flameproof, Ex p purge, and Ex i intrinsic safety in Zone 1/21 environments.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 text-xs font-semibold text-[#6DA7BF] flex items-center justify-between">
                  <span>Read ATEX Guide</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              <Link
                href="/industries/brewing-distilling-automation/"
                className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/60 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono text-[#6DA7BF] mb-2">BATCH DISTILLATION</div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#6DA7BF] transition-colors mb-2">
                    Craft Brewing &amp; Distilling
                  </h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    Reflux column automation, spirit cuts, fermentation cellar temperature regulation, and clean-in-place skids.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 text-xs font-semibold text-[#6DA7BF] flex items-center justify-between">
                  <span>Explore Distilling</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              <Link
                href="/industries/paints-inks-industrial-coatings/"
                className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/60 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono text-[#6DA7BF] mb-2">ATEX ZONE 1 PROCESS</div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#6DA7BF] transition-colors mb-2">
                    Paints, Resins &amp; Coatings
                  </h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    Automated solvent batching, high-shear disperser VFD control, pigging systems, and DSEAR 2002 compliant panels.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 text-xs font-semibold text-[#6DA7BF] flex items-center justify-between">
                  <span>Explore Coatings</span>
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
                  Modernise Your Chemical Synthesis with Modular ISA-88 Automation
                </h2>
                <p className="text-slate-300 text-sm sm:text-base mt-4 font-light leading-relaxed">
                  Whether designing a new ATEX Zone 1 jacketed batch reactor suite, upgrading legacy controllers to ISA-88 modular batch recipes, or validating a SIL 2/3 exothermic runaway safety system, MASK delivers process automation backed by over 20 years of UK industrial experience.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-8">
                  <Link
                    href="/contact/"
                    className="px-8 py-4 rounded-xl bg-[#6DA7BF] text-[#070D16] font-bold text-xs uppercase tracking-wider hover:bg-[#8ec2d8] transition-all text-center flex items-center justify-center gap-2 shadow-lg shadow-[#6DA7BF]/20"
                  >
                    <span>Request Chemical Automation Survey</span>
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
                    <span>Full ATEX Zone 1 &amp; DSEAR certification</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    <span>21 CFR Part 11 &amp; GAMP 5 compliance</span>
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
