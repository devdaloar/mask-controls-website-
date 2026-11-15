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
  Waves,
  Radio,
  FileCheck
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Clean Water Automation: UK Control Systems',
  description: 'UK municipal clean water control panels, WIMES 3.01 compliance, rapid gravity filter backwash automation, chemical dosing skids, and MCERTS telemetry.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/municipal-clean-water-treatment/',
  },
  openGraph: {
    title: 'Clean Water Automation: UK Control Systems',
    description: 'UK municipal clean water control panels, WIMES 3.01 compliance, rapid gravity filter backwash automation, chemical dosing skids, and MCERTS telemetry.',
    url: 'https://maskcontrols.com/industries/municipal-clean-water-treatment/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/municipal-clean-water-treatment.jpg',
        width: 1200,
        height: 630,
        alt: 'Municipal Clean Water Treatment Automation and WIMES 3.01 Control Panels UK',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Clean Water Automation: UK Control Systems',
    description: 'UK municipal clean water control panels, WIMES 3.01 compliance, rapid gravity filter backwash automation, chemical dosing skids, and MCERTS telemetry.',
    images: ['https://maskcontrols.com/images/municipal-clean-water-treatment.jpg'],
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
          name: 'Municipal Clean Water Treatment Automation',
          item: 'https://maskcontrols.com/industries/municipal-clean-water-treatment/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/municipal-clean-water-treatment/#service',
      name: 'Municipal Clean Water Treatment Automation & WIMES Control Systems',
      serviceType: 'Water Utility Automation & Switchgear Engineering',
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
        { '@type': 'AdministrativeArea', name: 'Wessex' },
        { '@type': 'AdministrativeArea', name: 'Yorkshire' },
      ],
      description: 'Custom WIMES 3.01 Form 4 Type 6/7 Motor Control Centres (MCCs), rapid gravity filter backwash sequencing, chemical dosing skids, and DWI/MCERTS telemetry for UK water utilities.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is WIMES 3.01 and why is it mandatory for UK water utility control panels?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'WIMES 3.01 (Water Industry Mechanical and Electrical Specification) is the definitive technical standard adopted by all UK water and sewerage companies for low-voltage switchgear and controlgear assemblies. It mandates strict physical compartmentalisation (typically Form 4 Type 6 or Form 4 Type 7), segregation of auxiliary wiring, fault level withstand ratings up to 50kA for 1 or 3 seconds, withdrawable functional starter units, and IP54 minimum ingress protection to guarantee operator safety during live maintenance.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does automated rapid gravity filter (RGF) backwashing operate?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Our RGF automation continuously monitors filter bed head loss, turbidity levels, and runtime hours. When backwash triggers occur, the PLC executes a deterministic sequence: closing the raw water inlet penstock, opening the dirty washwater drainage valve, activating air scour blowers to dislodge entrained solids, and staging variable-speed backwash pumps. The system then executes a filter-to-waste ripening cycle until optical turbidity falls below 0.1 NTU before reconnecting the cell to the potable supply header.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do your chemical dosing control skids prevent chlorine over-dosing?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Potable water disinfection requires fail-safe dosing controls. We deploy dual-redundant or triple-validated amperometric chlorine analyzers measuring free and total chlorine alongside high-accuracy electromagnetic flowmeters. The PLC calculates continuous chemical flow-pacing PID loops. If chlorine levels exceed upper critical limits or if sample water flow fails, the controller automatically trips the duty dosing pump, switches to standby, and isolates the chemical injection point with automated fail-closed actuated ball valves.',
          },
        },
        {
          '@type': 'Question',
          name: 'Which telemetry protocols are used to communicate with regional water company SCADA?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We integrate telemetry outstations conforming to WITS-DNP3 (Water Industry Telemetry Standards) and IEC 60870-5-104 over dual-redundant 4G/5G cellular and private radio networks. This ensures seamless bidirectional communication with regional utility SCADA masters (such as Schneider Geo SCADA Expert / ClearSCADA or Wonderware), enabling remote monitoring of service reservoirs, pump stations, and alarm dial-outs.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do you ensure Drinking Water Inspectorate (DWI) Regulation 31 compliance?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Under Regulation 31 of the Water Supply (Water Quality) Regulations, any equipment or material in contact with treated drinking water must be strictly approved to prevent toxic chemical leaching or microbial growth. We ensure all wetted sensor housings, electromagnetic flowmeter linings (e.g. hard rubber / PTFE), and sample tubing possess current DWI approval certificates and WRAS certification.',
          },
        },
      ],
    },
  ],
};

export default function MunicipalCleanWaterTreatmentPage() {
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
            <span className="text-white font-medium truncate">Municipal Clean Water Treatment</span>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative pt-12 pb-16 md:pt-16 md:pb-20 border-b border-white/10 bg-gradient-to-b from-[#0C121C] via-[#070D16] to-[#070D16] overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#6DA7BF]/5 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#6DA7BF]/15 text-[#6DA7BF] border border-[#6DA7BF]/30 flex items-center gap-1.5">
                <Waves className="w-3.5 h-3.5 text-[#6DA7BF]" />
                Municipal Water Treatment
              </span>
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                WIMES 3.01 &amp; MCERTS Compliant
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.15]">
                  Municipal Clean Water Treatment Automation: Rapid Gravity Filtration, Chemical Dosing Skids &amp; WIMES 3.01 Compliance
                </h1>

                <p className="text-lg sm:text-xl text-slate-300 font-light leading-relaxed">
                  Engineered for UK water utility frameworks, municipal water authorities, and tier-1 EC&amp;I contractors. MASK Control Systems Ltd delivers bespoke WIMES 3.01 Form 4 Type 6/7 Motor Control Centres (MCCs), automated rapid gravity filter backwash sequencing, precision chemical dosing skids, and cyber-secure WITS-DNP3 telemetry outstations.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href="/contact/"
                    className="px-6 py-3.5 rounded-xl bg-[#6DA7BF] text-slate-950 font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all text-center shadow-lg flex items-center gap-2"
                  >
                    <span>Request Water Engineering Consultation</span>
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
                    src="/images/municipal-clean-water-treatment.jpg"
                    alt="Municipal Clean Water Treatment Automation and WIMES 3.01 Control Panels UK"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 500px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070D16]/90 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10">
                    <p className="text-xs text-slate-300 font-light flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Custom WIMES Form 4 MCCs engineered in Cullompton, Devon.</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Engineering Benchmarks Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/10 not-prose">
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/5">
                <div className="text-2xl font-bold text-[#6DA7BF]">Form 4b Type 7</div>
                <div className="text-xs text-slate-400 mt-1">WIMES 3.01 Segregated Switchgear</div>
              </div>
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/5">
                <div className="text-2xl font-bold text-emerald-400">&lt; 0.1 NTU</div>
                <div className="text-xs text-slate-400 mt-1">Automated Filter Ripening Quality</div>
              </div>
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/5">
                <div className="text-2xl font-bold text-amber-400">DWI Reg 31</div>
                <div className="text-xs text-slate-400 mt-1">Potable Water Wetted Materials</div>
              </div>
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/5">
                <div className="text-2xl font-bold text-white">WITS-DNP3</div>
                <div className="text-xs text-slate-400 mt-1">Water Industry Telemetry Outstation</div>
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
                    Engineering Clean Potable Water for UK Utility Frameworks
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                    Municipal potable water treatment is a vital national infrastructure asset that operates under unrelenting regulatory oversight from the Drinking Water Inspectorate (DWI) and the Environment Agency. A momentary failure in coagulation chemical dosing, a ruptured filter bed, or an erratic chlorine residual can contaminate municipal mains supply, triggering boil-water notices and multimillion-pound statutory fines.
                  </p>
                  <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                    Headquartered in Cullompton, Devon, MASK Control Systems Ltd delivers robust, fail-safe automation across the potable water treatment cycle. We engineer WIMES 3.01 compliant Motor Control Centres, rapid gravity filter backwash sequencers, chemical dosing skids, high-lift distribution pump stations, and cyber-secure WITS-DNP3 telemetry systems trusted by UK water utility frameworks.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Clean Water Capabilities */}
        <section className="py-16 border-b border-white/10 bg-[#0C121C]/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6DA7BF]">Technical Capabilities</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-2">
                Specialized Water Treatment Process Automation Disciplines
              </h2>
              <p className="text-sm sm:text-base text-slate-400 font-light mt-3 leading-relaxed">
                From raw river abstraction through to service reservoir distribution, our engineering team deploys deterministic, low-maintenance control architectures:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Feature 1 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#6DA7BF]/10 border border-[#6DA7BF]/20 flex items-center justify-center text-[#6DA7BF]">
                  <RotateCcw className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Rapid Gravity Filter (RGF) Backwash Loops</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Automated sequencing based on differential head loss and turbidity timers. Manages raw inlet penstocks, dirty washwater valves, air scour blowers, backwash pumps, and filter-to-waste ripening loops until turbidity falls below 0.1 NTU.
                </p>
                <div className="pt-2 text-xs text-[#6DA7BF] font-semibold flex items-center gap-1">
                  <span>Sub-0.1 NTU Ripening &amp; Air Scour Sequencing</span>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
                  <Droplets className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Coagulation &amp; Chemical Dosing Skids</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Flow-proportional and streaming current detector (SCD) closed-loop dosing for coagulants (ferric/alum sulphate) and polymer coagulant aids. Features automated duty/standby peristaltic and diaphragm pump switchover with leak detection.
                </p>
                <div className="pt-2 text-xs text-teal-400 font-semibold flex items-center gap-1">
                  <span>Streaming Current &amp; Flow-Pacing Precision</span>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Chlorination &amp; Disinfection Control</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Triple-validated free chlorine and total chlorine amperometric analyzers governing sodium hypochlorite dosing and gaseous chlorination. Integrates contact tank residence time calculations and automated fail-closed isolation valves.
                </p>
                <div className="pt-2 text-xs text-blue-400 font-semibold flex items-center gap-1">
                  <span>Triple-Validated Residual &amp; Fail-Closed Valves</span>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                  <Layers className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">WIMES 3.01 Form 4 Type 6/7 MCCs</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Motor Control Centres built to British water specifications. Features fully segregated withdrawable starter buckets, isolated busbar chambers, 50kA 1-second fault withstand ratings, and integrated VFD motor protection relays.
                </p>
                <div className="pt-2 text-xs text-purple-400 font-semibold flex items-center gap-1">
                  <span>Withdrawable Buckets &amp; 50kA Withstand Ratings</span>
                </div>
              </div>

              {/* Feature 5 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                  <Gauge className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">High-Lift Distribution Pump Stations</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Multi-megawatt clean water distribution pump staging. Automates variable-speed drive sequencing based on district metered area (DMA) pressure, surge vessel pneumatic pressure regulation, and acoustic pipe burst detection algorithms.
                </p>
                <div className="pt-2 text-xs text-amber-400 font-semibold flex items-center gap-1">
                  <span>Surge Suppression &amp; DMA Pressure Modulation</span>
                </div>
              </div>

              {/* Feature 6 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Radio className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">WITS-DNP3 Unmanned Outstations</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Water Industry Telemetry Standards compliant RTU outstations. Features dual-SIM 4G/5G cellular and private UHF radio communications reporting service reservoir levels, flow totals, and water quality alerts to regional master SCADA.
                </p>
                <div className="pt-2 text-xs text-emerald-400 font-semibold flex items-center gap-1">
                  <span>WITS-DNP3 Protocols &amp; Cyber-Secure Outstations</span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Standards, Specifications & Switchgear Engineering */}
        <section className="py-16 border-b border-white/10 bg-[#070D16]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              <div className="lg:col-span-6 space-y-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#6DA7BF]">Statutory Specifications</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  WIMES 3.01, DWI Regulation 31 &amp; MCERTS Compliance
                </h2>
                <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  Engineering control systems for potable water works demands strict compliance with British water utility guidelines. Inadequate busbar segregation, non-approved sensor wetted materials, or uncalibrated flowmeters can void framework contracts and halt plant commissioning.
                </p>
                <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  MASK Control Systems ensures complete legal and framework compliance across all installations:
                </p>

                <ul className="space-y-3 text-sm text-slate-300 font-light">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>WIMES 3.01 Form 4 Type 6/7 Segregation:</strong> All motor starters, feeder compartments, and incoming circuit breakers are individually compartmentalised with dedicated integral glanding boxes.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>DWI Regulation 31 Certification:</strong> All flowmeters, pressure sensors, and analytical probes in contact with water possess valid certificates verifying zero toxicity or water leaching.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>NIS Regulations Cybersecurity:</strong> Telemetry systems and PLC hardware incorporate encrypted protocols, port lockdowns, and hardware firewalls conforming to UK Critical National Infrastructure (CNI) guidelines.</span>
                  </li>
                </ul>

                <div className="pt-2">
                  <Link 
                    href="/blog/control-panel-forms-of-separation-bs-en-61439-guide/"
                    className="text-xs font-semibold text-[#6DA7BF] hover:underline flex items-center gap-1"
                  >
                    Read our technical guide on Form 1 to Form 4 enclosure separation to BS EN 61439 <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="p-6 sm:p-8 rounded-2xl bg-[#0C121C] border border-white/10 space-y-6">
                  <h3 className="text-lg font-bold text-white border-b border-white/10 pb-4 flex items-center justify-between">
                    <span>Clean Water Compliance Matrix</span>
                    <Shield className="w-5 h-5 text-[#6DA7BF]" />
                  </h3>

                  <div className="space-y-4 text-xs sm:text-sm">
                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-semibold text-white flex items-center justify-between">
                        <span>WIMES 3.01 Issue 7 Specification</span>
                        <span className="text-emerald-400 font-mono text-xs">UK Water Standard</span>
                      </div>
                      <p className="text-slate-400 font-light">Mandatory low-voltage switchgear and controlgear assembly build rules for all UK water companies.</p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-semibold text-white flex items-center justify-between">
                        <span>DWI Regulation 31 Potable Water</span>
                        <span className="text-teal-400 font-mono text-xs">Material Approval</span>
                      </div>
                      <p className="text-slate-400 font-light">Strict statutory approval for all wetted chemicals, pipes, and sensors contacting drinking water.</p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-semibold text-white flex items-center justify-between">
                        <span>Environment Agency MCERTS</span>
                        <span className="text-blue-400 font-mono text-xs">Metering Certified</span>
                      </div>
                      <p className="text-slate-400 font-light">Certified flow abstraction measurement ensuring legal compliance with water abstraction licenses.</p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-semibold text-white flex items-center justify-between">
                        <span>WITS-DNP3 Telemetry Standard</span>
                        <span className="text-purple-400 font-mono text-xs">SCADA Protocol</span>
                      </div>
                      <p className="text-slate-400 font-light">Interoperable secure protocol standardizing telemetry outstations and master regional SCADA.</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Multi-Vendor PLC & Telemetry Architecture */}
        <section className="py-16 border-b border-white/10 bg-[#0C121C]/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6DA7BF]">Control Architecture</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-2">
                PLC Hardware, Hot-Standby Redundancy &amp; Regional SCADA
              </h2>
              <p className="text-sm sm:text-base text-slate-400 font-light mt-3 leading-relaxed">
                We engineer scalable automation platforms tailored to the approved vendor asset standards of UK water utilities:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 not-prose">
              
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-teal-500/20 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-base">Rockwell ControlLogix</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-teal-500/20 text-teal-300">Hot-Standby Redundant</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Dual-chassis 1756 ControlLogix redundant controllers with fiber optic sync modules. Delivers bumpless sub-millisecond CPU switchover for major potable water treatment works and pumping skids.
                </p>
                <div className="pt-2">
                  <Link href="/allen-bradley-plc/" className="text-xs font-semibold text-[#6DA7BF] hover:underline flex items-center gap-1">
                    Explore Rockwell capabilities <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-blue-500/20 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-base">Siemens S7-1500R/H</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-500/20 text-blue-300">High-Availability</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Redundant S7-1500H controllers paired with ET 200SP PROFINET MRP ring topology. Standardized on South West Water and Severn Trent frameworks for critical filtration and dosing assets.
                </p>
                <div className="pt-2">
                  <Link href="/siemens-plc/" className="text-xs font-semibold text-[#6DA7BF] hover:underline flex items-center gap-1">
                    Explore Siemens capabilities <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-purple-500/20 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-base">Geo SCADA &amp; WITS RTUs</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-purple-500/20 text-purple-300">ClearSCADA Outstations</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Integration with Schneider Geo SCADA Expert (ClearSCADA) and WITS-DNP3 RTU outstations. Delivers automated data logging, alarm dial-outs, and historical trending for remote service reservoirs.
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
                Frequently Asked Questions: Clean Water Automation
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 font-light mt-2">
                Key questions asked by UK water utility engineers, framework managers, and EC&amp;I contractors:
              </p>
            </div>

            <div className="space-y-4 not-prose">
              
              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    What is WIMES 3.01 and why is it mandatory for UK water utility control panels?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  WIMES 3.01 (Water Industry Mechanical and Electrical Specification) is the definitive technical standard adopted by all UK water and sewerage companies for low-voltage switchgear and controlgear assemblies. It mandates strict physical compartmentalisation (typically Form 4 Type 6 or Form 4 Type 7), segregation of auxiliary wiring, fault level withstand ratings up to 50kA for 1 or 3 seconds, withdrawable functional starter units, and IP54 minimum ingress protection to guarantee operator safety during live maintenance.
                </div>
              </details>

              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    How does automated rapid gravity filter (RGF) backwashing operate?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  Our RGF automation continuously monitors filter bed head loss, turbidity levels, and runtime hours. When backwash triggers occur, the PLC executes a deterministic sequence: closing the raw water inlet penstock, opening the dirty washwater drainage valve, activating air scour blowers to dislodge entrained solids, and staging variable-speed backwash pumps. The system then executes a filter-to-waste ripening cycle until optical turbidity falls below 0.1 NTU before reconnecting the cell to the potable supply header.
                </div>
              </details>

              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    How do your chemical dosing control skids prevent chlorine over-dosing?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  Potable water disinfection requires fail-safe dosing controls. We deploy dual-redundant or triple-validated amperometric chlorine analyzers measuring free and total chlorine alongside high-accuracy electromagnetic flowmeters. The PLC calculates continuous chemical flow-pacing PID loops. If chlorine levels exceed upper critical limits or if sample water flow fails, the controller automatically trips the duty dosing pump, switches to standby, and isolates the chemical injection point with automated fail-closed actuated ball valves.
                </div>
              </details>

              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    Which telemetry protocols are used to communicate with regional water company SCADA?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  We integrate telemetry outstations conforming to WITS-DNP3 (Water Industry Telemetry Standards) and IEC 60870-5-104 over dual-redundant 4G/5G cellular and private radio networks. This ensures seamless bidirectional communication with regional utility SCADA masters (such as Schneider Geo SCADA Expert / ClearSCADA or Wonderware), enabling remote monitoring of service reservoirs, pump stations, and alarm dial-outs.
                </div>
              </details>

              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    How do you ensure Drinking Water Inspectorate (DWI) Regulation 31 compliance?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  Under Regulation 31 of the Water Supply (Water Quality) Regulations, any equipment or material in contact with treated drinking water must be strictly approved to prevent toxic chemical leaching or microbial growth. We ensure all wetted sensor housings, electromagnetic flowmeter linings (e.g. hard rubber / PTFE), and sample tubing possess current DWI approval certificates and WRAS certification.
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
                    Municipal Water Utility Engineering
                  </span>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                    Upgrade Your Water Treatment Works with WIMES 3.01 Compliance
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                    Discuss your water treatment plant upgrade, WIMES Form 4 MCC manufacture, rapid gravity filter automation, or WITS-DNP3 telemetry with our senior EC&amp;I engineers. We deliver bespoke electrical designs, proven PLC software, and seamless on-site commissioning across the UK.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 shrink-0">
                  <Link
                    href="/contact/"
                    className="px-8 py-4 rounded-xl bg-[#6DA7BF] text-slate-950 font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all text-center shadow-lg flex items-center justify-center gap-2"
                  >
                    <span>Request Water Proposal</span>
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
