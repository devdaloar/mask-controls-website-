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
  Bot,
  Zap,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'Automotive Press Line Automation | UK Control Panels',
  description: 'UK automotive press line automation, BS EN ISO 16092 safety PLCs, servo feed synchronization, in-die sensing, and tonnage monitoring for Tier 2/3 suppliers.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/automotive-press-line-automation/',
  },
  openGraph: {
    title: 'Automotive Press Line Automation | UK Control Panels',
    description: 'UK automotive press line automation, BS EN ISO 16092 safety PLCs, servo feed synchronization, in-die sensing, and tonnage monitoring for Tier 2/3 suppliers.',
    url: 'https://maskcontrols.com/industries/automotive-press-line-automation/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/automotive-press-line-automation.jpg',
        width: 1200,
        height: 630,
        alt: 'Industrial automotive component stamping press line with safety control panels and servo feed',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Automotive Press Line Automation | UK Control Panels',
    description: 'UK automotive press line automation, BS EN ISO 16092 safety PLCs, servo feed synchronization, in-die sensing, and tonnage monitoring for Tier 2/3 suppliers.',
    images: ['https://maskcontrols.com/images/automotive-press-line-automation.jpg'],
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
          name: 'Automotive (Tier 2/3)',
          item: 'https://maskcontrols.com/industries/automotive-automation-for-tier-2-3-suppliers/',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Automotive Press Line Automation',
          item: 'https://maskcontrols.com/industries/automotive-press-line-automation/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/automotive-press-line-automation/#service',
      name: 'Automotive Component Press Line Automation & Control Systems',
      provider: {
        '@type': 'AutomotiveBusiness',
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
      serviceType: 'Industrial Press Automation, Safety PLC Retrofits & In-Die Monitoring',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Press Line Automation Engineering Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'BS EN ISO 16092 Press Safety Systems & Dual Valve Interlocks',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Servo Roll Feed & Electronic Rotary Cam Synchronization',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'High-Speed In-Die Sensing & Acoustic/Piezo Tonnage Monitoring',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Robotic Destacking, Transfer & Press Unloader Integration',
            },
          },
        ],
      },
      description: 'Turnkey control panels, BS EN ISO 16092 press safety integrations, Cat 4 PLe safety PLCs, servo feed synchronization, and tonnage monitoring for UK Tier 2 and Tier 3 automotive press shops.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What safety standards govern automotive mechanical and hydraulic press retrofits in the UK?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Press control upgrades in the UK are governed by BS EN ISO 16092-1 (general press safety requirements), BS EN ISO 16092-2 (mechanical presses), BS EN ISO 16092-3 (hydraulic presses), and BS EN ISO 16092-4 (pneumatic presses). All safety-related control functions (clutch/brake valves, light curtains, emergency stops, overrun cams) must meet Category 4, Performance Level e (Cat 4 / PLe) under BS EN ISO 13849-1, accompanied by comprehensive PUWER 98 compliance assessments.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does MASK handle stop-time performance testing and light curtain safety distance calculation?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We calculate optical guard standoff distances in accordance with BS EN ISO 13855: S = (K x T) + C, where K is hand approach speed (typically 1,600 mm/s or 2,000 mm/s), T is total system stopping time (valve drop-out, clutch release, mechanical brake pad engagement, and safety PLC response), and C is optical penetration depth. We perform dynamic stop-time measurements across cold and hot brake conditions with calibrated transducers before signing off commissioning files.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do in-die sensors and tonnage monitors prevent catastrophic tooling damage?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'In-die optical, inductive, and eddy-current sensors detect strip misfeed, short feeds, stripper position, pilot release, and slug stacking within 1 to 2 milliseconds. Piezoelectric strain sensors mounted on press columns evaluate tonnage signatures against dynamic upper and lower envelope curves per stroke. If a slug double-strike or hard spot is detected, the safety control system inhibits the next stroke before the die crashes, saving tens of thousands of pounds in tooling repair.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can MASK synchronize servo roll feeds with existing mechanical crank presses?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. We integrate multi-turn absolute encoders or high-resolution resolvers onto the press crank shaft, creating an electronic rotary cam within the PLC or dedicated motion controller. The servo feed starts and accelerates strictly within the programmed open-die angle window (typically 270 degrees to 90 degrees) with feed-complete interlocking, loop tension feedback, and automatic pilot-release valve synchronization.',
          },
        },
        {
          '@type': 'Question',
          name: 'What PLC platforms do you deploy for automotive press line automation?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We primarily engineer Rockwell Allen-Bradley GuardLogix (5580 / 5380) with Point Guard I/O and Kinetix 5700 servo drives, or Siemens SIMATIC S7-1500F fail-safe controllers with ET 200SP Safety I/O and Sinamics S120 drives. For dedicated, standalone mechanical press safety retrofits, we also integrate Pilz PNOZmulti 2 press control modules.',
          },
        },
        {
          '@type': 'Question',
          name: 'How is part traceability and IATF 16949 compliance recorded during stamping?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The press line control system binds each stroke tonnage peak, cushion pressure, coil batch number, and stamping timestamp to the part sequence. Downstream, laser or dot-peen markers apply 2D DataMatrix codes, which are verified by machine vision cameras. Any stroke that exceeds quality thresholds immediately triggers a scrap gate diverter to route defective parts out of the production flow.',
          },
        },
      ],
    },
  ],
};

export default function AutomotivePressLineAutomationPage() {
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
            <Link href="/industries/automotive-automation-for-tier-2-3-suppliers/" className="hover:text-white transition-colors">
              Automotive (Tier 2/3)
            </Link>
            <span>/</span>
            <span className="text-[#6DA7BF] font-medium truncate">Automotive Press Line Automation</span>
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
                    BS EN ISO 16092 / Cat 4 PLe
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/5 text-slate-300 border border-white/10">
                    Tier 2/3 Automotive Specialism
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    16 min read
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.15]">
                  Automotive Component Press Line Automation: BS EN ISO 16092 Safety, Servo Feeds &amp; Tonnage Monitoring
                </h1>

                <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-light">
                  Turnkey mechanical, hydraulic, and servo press line automation engineered specifically for UK Tier 2 and Tier 3 automotive component suppliers. MASK integrates dual-monitored clutch/brake safety valve blocks, Cat 4 PLe safety PLCs, synchronized high-speed servo roll feeds, electronic rotary camming, in-die crash protection, and stroke-by-stroke piezoelectric tonnage monitoring.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                  <Link
                    href="/contact/"
                    className="px-6 py-3.5 rounded-xl bg-[#6DA7BF] text-[#070D16] font-bold text-xs uppercase tracking-wider hover:bg-[#8ec2d8] transition-all text-center flex items-center justify-center gap-2 shadow-lg shadow-[#6DA7BF]/20"
                  >
                    <span>Request Press Line Survey</span>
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
                    src="/images/automotive-press-line-automation.jpg"
                    alt="Industrial stamping press line with safety control panels and synchronized automation"
                    width={700}
                    height={500}
                    className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070D16] via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#0C121C]/90 backdrop-blur-md border border-white/10">
                    <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">
                      Turnkey Press Safety &amp; Motion Control
                    </div>
                    <div className="text-sm font-semibold text-white mt-1">
                      Cat 4 PLe Architecture | Dynamic Overrun Monitoring | Zero Die Crashes
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Specs Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 pt-8 border-t border-white/10">
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="text-xs font-mono text-slate-400">SAFETY RATING</div>
                <div className="text-xl sm:text-2xl font-bold text-white mt-1">Cat 4 / PLe</div>
                <div className="text-xs text-[#6DA7BF] mt-0.5">BS EN ISO 16092 &amp; 13849-1</div>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="text-xs font-mono text-slate-400">STOPPING TIME</div>
                <div className="text-xl sm:text-2xl font-bold text-white mt-1">&lt; 35 ms</div>
                <div className="text-xs text-[#6DA7BF] mt-0.5">Dual Monitored Valve Blocks</div>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="text-xs font-mono text-slate-400">FEED PITCH ACCURACY</div>
                <div className="text-xl sm:text-2xl font-bold text-white mt-1">±0.02 mm</div>
                <div className="text-xs text-[#6DA7BF] mt-0.5">Servo Roll Cam Synchronization</div>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="text-xs font-mono text-slate-400">TOOLING PROTECTION</div>
                <div className="text-xl sm:text-2xl font-bold text-white mt-1">100% Stroke</div>
                <div className="text-xs text-[#6DA7BF] mt-0.5">In-Die Sensing &amp; Tonnage Curves</div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            2. AUTOMOTIVE STANDARDS TRUST BAR
            ========================================================================= */}
        <section className="py-6 bg-[#0C121C] border-y border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-6 text-xs text-slate-400">
              <div className="flex items-center gap-2 font-mono text-slate-300">
                <ShieldAlert className="w-4 h-4 text-[#6DA7BF]" />
                <span>STANDARDS &amp; FRAMEWORKS:</span>
              </div>
              <div className="flex flex-wrap items-center gap-6 sm:gap-8 font-semibold">
                <span className="text-slate-200">BS EN ISO 16092-1/2/3 (Press Safety)</span>
                <span className="text-slate-200">BS EN ISO 13849-1 (Cat 4 PLe)</span>
                <span className="text-slate-200">BS EN ISO 13855 (Safety Distance)</span>
                <span className="text-slate-200">PUWER 1998 Regulation 19</span>
                <span className="text-slate-200">IATF 16949 / PPAP Traceability</span>
                <span className="text-slate-200">Rockwell GuardLogix / Siemens F-CPU</span>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            3. THE OPERATIONAL REALITY OF UK TIER 2/3 PRESS SHOPS
            ========================================================================= */}
        <section className="py-20 bg-[#070D16]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Press Shop Modernization
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                The High-Stakes Demands on UK Automotive Stamping &amp; Press Lines
              </h2>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-light">
                For Tier 2 and Tier 3 automotive press shops producing structural brackets, deep drawn enclosures, and chassis stampings, equipment downtime is catastrophic. When an OEM or Tier 1 assembly plant runs Just-in-Time (JIT) schedules, an unplanned line stoppage carries thousands of pounds per minute in penalties. Yet, hundreds of UK press shops still run mechanical presses with obsolete electro-mechanical cam switches, worn clutch valves, and zero digital stroke trace data.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-rose-500/30 hover:border-rose-500/60 transition-all">
                <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 mb-4">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Die Crashes &amp; Massive Tooling Cost</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  A misfed blank, broken slug, or jammed stripper plate that is not caught within a single stroke will crush hardened progressive dies. Repairing or rebuilding multi-stage tooling costs between £30,000 and £150,000, while idling the press line for weeks.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-amber-500/30 hover:border-amber-500/60 transition-all">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-4">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">HSE PUWER &amp; ISO 16092 Non-Compliance</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Mechanical and hydraulic presses represent the highest mechanical hazard in automotive manufacturing. Aging relay-based safety circuits, single-channel pneumatic valves, and unmonitored clutch overrun cams risk severe HSE prohibition notices and catastrophic operator injury.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-blue-500/30 hover:border-blue-500/60 transition-all">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-4">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Scrap Bursts &amp; Lack of IATF Traceability</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Material thickness variations, improper coil lubrication, or burrs can result in thousands of out-of-tolerance stampings before manual spot checks catch the fault. Automotive OEMs require automated stroke-by-stroke tonnage curves and serialised part verification.
                </p>
              </div>
            </div>

            {/* Architecture Comparison Table */}
            <div className="mt-14 rounded-2xl bg-[#0C121C] border border-white/10 overflow-hidden">
              <div className="p-6 bg-white/[0.02] border-b border-white/10">
                <h3 className="text-lg font-bold text-white">
                  Legacy Relay / Mechanical Cam Setup vs MASK Modern Integrated Press Architecture
                </h3>
                <p className="text-xs text-slate-400 font-light mt-1">
                  Comparing outdated press electrical controls with our engineered Cat 4 PLe servo-synchronized platform.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-[#070D16] text-slate-400 font-mono uppercase tracking-wider text-[11px] border-b border-white/10">
                    <tr>
                      <th className="py-4 px-6">System Component</th>
                      <th className="py-4 px-6">Legacy Press Setup (Pre-2005)</th>
                      <th className="py-4 px-6 text-[#6DA7BF]">MASK Press Automation Architecture</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Press Safety System</td>
                      <td className="py-4 px-6 text-rose-300">Hardwired relays, single clutch valve, mechanical limit switches. High failure rate.</td>
                      <td className="py-4 px-6 text-emerald-300">Fail-safe GuardLogix / S7-1500F PLC, dual monitored valve blocks to BS EN ISO 16092 Cat 4 PLe.</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Crank Angle &amp; Timing</td>
                      <td className="py-4 px-6 text-slate-400">Mechanical rotary cam box with microswitches. Difficult setup, drift over time.</td>
                      <td className="py-4 px-6 text-white">Dual redundant absolute multi-turn encoders with digital dynamic overrun angle tracking at TDC.</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Coil Feeding Method</td>
                      <td className="py-4 px-6 text-slate-400">Mechanical gripper feeds or pneumatic hitch feeds. Inflexible pitch and high strip marking.</td>
                      <td className="py-4 px-6 text-white">Synchronized servo roll feed, electronic camming profile, laser loop control, ±0.02 mm repeatability.</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Tooling Protection</td>
                      <td className="py-4 px-6 text-rose-300">Operator visual checks or basic microswitches. No automated crash prevention.</td>
                      <td className="py-4 px-6 text-emerald-300">High-speed optical/inductive in-die sensors (&lt;2ms response) + 4-channel piezo tonnage curve monitoring.</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Die Recipe Management</td>
                      <td className="py-4 px-6 text-slate-400">Manual adjustments of shut height, stroke speed, cam angles, and feed length (1-2 hours).</td>
                      <td className="py-4 px-6 text-white">Touchscreen HMI recipe recall in seconds: automated shut height, servo pitch, lubrication, cam limits.</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Quality &amp; Traceability</td>
                      <td className="py-4 px-6 text-slate-400">Manual paper inspection sheets. Defect batches discovered after downstream assembly.</td>
                      <td className="py-4 px-6 text-white">100% stroke data logging, 2D DataMatrix vision verification, automatic scrap gate diverter interlock.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            4. FIVE ENGINEERING PILLARS OF MASK PRESS LINE AUTOMATION
            ========================================================================= */}
        <section className="py-20 bg-[#0A101A] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-16">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Core Engineering Capabilities
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Five Technical Pillars of Automotive Press Line Automation
              </h2>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-light">
                Whether retrofitting a 500-tonne mechanical eccentric press or commissioning a fully automated 5-press tandem transfer line, our systems integrate rigorous safety standards, high-speed motion control, and automotive IATF 16949 traceability.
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
                      BS EN ISO 16092 &amp; BS EN ISO 13849-1 Cat 4 PLe Press Safety Architecture
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Under BS EN ISO 16092 (Parts 1, 2, and 3), press control systems must guarantee that no single electrical, hydraulic, or pneumatic fault leads to an unintended stroke. We design and install dual-channel monitored clutch/brake valves (Ross, Herion, Festo) equipped with dynamic spool position switches cross-monitored by fail-safe safety PLCs on every cycle.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Dynamic Overrun Angle Monitoring at TDC</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Dual Redundant Monitored Valve Spools</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Optical Guard Muting / Blanking to ISO 13855</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Flywheel Brake &amp; Hydraulic Dump Interlocks</span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Link
                      href="/blog/safety-plc-vs-safety-relay-iso-13849-guide/"
                      className="text-xs font-semibold text-[#6DA7BF] hover:underline inline-flex items-center gap-1.5"
                    >
                      Read our technical comparison of Safety PLCs vs Safety Relays <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">SAFETY CRITICAL METRICS</div>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Valve Cross-Monitor</span>
                      <span className="font-bold text-white">Every Stroke (&lt;10ms)</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Stop Time Transducer</span>
                      <span className="font-bold text-white">Calibrated ISO 13855</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Clutch Overrun Cam</span>
                      <span className="font-bold text-white">Redundant Resolvers</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Safety Category</span>
                      <span className="font-bold text-emerald-400">Cat 4 / PLe (SIL 3)</span>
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
                      Servo Coil Feed Synchronization &amp; Electronic Rotary Camming
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Maximising strokes per minute (SPM) without tearing coil strip or inducing pitch drift requires precision electronic camming. We synchronize servo roll feeds with the crank shaft angle using dynamic motion profiles. Feeding accelerates, stabilises, and decelerates precisely inside the safe die opening angle (e.g., 270 degrees to 90 degrees), with automatic pilot-pin release actuation.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Electronic Rotary Cam (Programmable Degrees)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>High-Speed Servo Feed (Pitch ±0.02 mm)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Ultrasonic / Laser Non-Contact Loop Control</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Decoiler &amp; Straightener VFD Master Interlocking</span>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">MOTION PERFORMANCE</div>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Position Loop Refresh</span>
                      <span className="font-bold text-white">500 microseconds</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Feeding Window</span>
                      <span className="font-bold text-white">Recipe Programmable</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Pilot Release</span>
                      <span className="font-bold text-white">Pneumatic / Servo High Speed</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Strip Thickness</span>
                      <span className="font-bold text-white">0.3 mm to 6.0 mm Auto</span>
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
                      In-Die Sensing &amp; Sub-Millisecond Catastrophic Tooling Protection
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Tooling protection is the front line of press shop profitability. MASK designs dedicated high-speed sensor junction boxes and fail-safe PLC logic that monitor optical part pass sensors, inductive stripper position detectors, feed-to-end-stop lasers, and scrap chute photocells. If a part fails to eject or a slug accumulates, the press clutch drops out instantly before bottom dead centre (BDC).
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Optical Blank Ejection &amp; Part Fall Detection</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>In-Die Stripper &amp; Guide Pin Micro-Positioning</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>End-of-Strip &amp; Feed Progression Proximity Logic</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Quick-Disconnect Harting In-Die Tooling Harnesses</span>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">TOOLING DEFENCE STATS</div>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Sensor Interrupt Speed</span>
                      <span className="font-bold text-emerald-400">&lt; 1 millisecond</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Sensor Channels</span>
                      <span className="font-bold text-white">Up to 32 per Die</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Harness Style</span>
                      <span className="font-bold text-white">Heavy-Duty IP67 Harting</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Tool Protection ROI</span>
                      <span className="font-bold text-white">Single Saved Crash (£50k+)</span>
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
                      Acoustic &amp; Piezoelectric Tonnage Monitoring with Envelope Alarms
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Piezoelectric strain gauge sensors bonded to the press columns measure real-time tonnage distribution across 2 or 4 points (front-left, front-right, rear-left, rear-right). The system captures signature force-displacement curves for each stroke, checking against dynamic upper and lower limits. Hard spots, double blanks, worn punches, and snap-through reverse loads are instantly identified.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>4-Point Corner Tonnage Balancing &amp; Off-Centre Alarms</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Reverse Load (Snap-Through) Protection</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Dynamic Curve Envelope Windows per Die Recipe</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Automatic Scrap Diverter Gate Interlocking</span>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">TONNAGE INTEGRATION</div>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Sensor Type</span>
                      <span className="font-bold text-white">Piezoelectric / Strain Gauge</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Sampling Rate</span>
                      <span className="font-bold text-white">10 kHz Stroke Capture</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Snap-Through Cutoff</span>
                      <span className="font-bold text-white">Instant Safety Trip</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Trend Logging</span>
                      <span className="font-bold text-emerald-400">100% Stroke History</span>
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
                      Robotic Destack, Press-to-Press Transfer &amp; Traceability Interfacing
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Automating tandem press lines requires tight coordination between press automation and multi-axis robotics (Fanuc, ABB, KUKA, Yaskawa). We engineer safety handshakes to EUROMAP 67 and ISO 13849, blank sheet de-oiling/centering tables, double-blank thickness detectors, robotic press loaders/unloaders, scrap shaker conveyors, and automated laser marking stations.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>EUROMAP / Profisafe Robot Press Safety Handshakes</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Double Blank Ultrasonic &amp; Magnetic Thickness Check</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>2D DataMatrix Laser Marking &amp; Vision Verification</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>MES / Q-DAS Export for IATF 16949 PPAP Records</span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Link
                      href="/blog/multi-vendor-plc-integration-profinet-ethernet-ip-guide/"
                      className="text-xs font-semibold text-[#6DA7BF] hover:underline inline-flex items-center gap-1.5"
                    >
                      Read our guide on Multi-Vendor PLC Integration (Profinet &amp; EtherNet/IP) <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">ROBOTIC INTERFACE</div>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Safety Protocol</span>
                      <span className="font-bold text-white">CIP Safety / Profisafe</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Transfer Robot Types</span>
                      <span className="font-bold text-white">6-Axis / 3-Axis Cartesian</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Scrap Conveyors</span>
                      <span className="font-bold text-white">Under-Bed Interlocked</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Traceability Export</span>
                      <span className="font-bold text-emerald-400">OPC UA / CSV / SQL</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            5. TECHNICAL COMPARISON: MECHANICAL VS HYDRAULIC VS SERVO PRESSES
            ========================================================================= */}
        <section className="py-20 bg-[#070D16]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Press Architecture Selection
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Mechanical vs Hydraulic vs Servo Press Control Requirements
              </h2>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-light">
                Each press classification presents unique kinetic, thermal, and hydraulic safety challenges. Here is how MASK configures control architectures across all three core press types:
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0C121C]">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-[#070D16] text-slate-400 font-mono uppercase tracking-wider text-[11px] border-b border-white/10">
                  <tr>
                    <th className="py-4 px-6">Specification Parameter</th>
                    <th className="py-4 px-6 text-white">Mechanical Stamping Press</th>
                    <th className="py-4 px-6 text-white">Hydraulic Deep-Draw Press</th>
                    <th className="py-4 px-6 text-[#6DA7BF]">Servo Direct-Drive Press</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Applicable Safety Standard</td>
                    <td className="py-4 px-6">BS EN ISO 16092-2 (Mechanical)</td>
                    <td className="py-4 px-6">BS EN ISO 16092-3 (Hydraulic)</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">BS EN ISO 16092-1 / 16092-2 (Servo Drive)</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Primary Braking / Stopping</td>
                    <td className="py-4 px-6">Pneumatic/hydraulic friction clutch-brake with dual monitored valves</td>
                    <td className="py-4 px-6">Dual monitored hydraulic restraint valves and safety shut-off blocks</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">Regenerative electronic servo braking + fail-safe mechanical holding caliper</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Ram Motion Flexibility</td>
                    <td className="py-4 px-6">Fixed sinusoidal eccentric curve determined by crankshaft geometry</td>
                    <td className="py-4 px-6">Variable velocity and pressure control across entire stroke profile</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">Fully programmable motion profiles: pendulum, dwell, coining, and slow-touch</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Die Cushion Control</td>
                    <td className="py-4 px-6">Pneumatic manifold or self-contained hydraulic cushion with relief valves</td>
                    <td className="py-4 px-6">Proportional hydraulic servo valve closed-loop force/displacement regulation</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">Synchronized multi-axis servo electric or electro-hydraulic CNC cushion</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Tonnage Monitoring Dynamics</td>
                    <td className="py-4 px-6">Peak force spikes near BDC; high risk of reverse snap-through shock</td>
                    <td className="py-4 px-6">Continuous hydraulic pressure vs ram displacement monitoring across draw</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">Torque feedback combined with column strain gauges for 100% stroke envelope</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Typical MASK Platform</td>
                    <td className="py-4 px-6">Rockwell Compact GuardLogix + Ross dual valve + Kinetix roll feed</td>
                    <td className="py-4 px-6">Siemens S7-1500F + Moog/Rexroth proportional valve amplifier + WinCC HMI</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">Siemens Simatic Press Line Suite + Sinamics S120 multi-axis servo drives</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* =========================================================================
            6. HARDWARE & PLC PLATFORM EXPERTISE
            ========================================================================= */}
        <section className="py-20 bg-[#0A101A] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Tier 1 Approved Hardware
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Engineered with Industry-Standard Press Automation Platforms
              </h2>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-light">
                We design and build bespoke control panels adhering to BS EN 60204-1 and BS EN 61439, utilizing the exact hardware architectures mandated by leading automotive OEMs (JLR, BMW, Nissan, Aston Martin, Bentley):
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/50 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-semibold bg-[#6DA7BF]/20 text-[#6DA7BF] border border-[#6DA7BF]/30">
                    AUTOMOTIVE STANDARD
                  </span>
                  <Cpu className="w-5 h-5 text-[#6DA7BF]" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Rockwell Allen-Bradley GuardLogix</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed mb-4">
                  GuardLogix 5580 and Compact GuardLogix 5380 safety controllers with CIP Safety over EtherNet/IP, Point Guard I/O, and Kinetix 5700 high-speed servo feed synchronization.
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
                    EUROPEAN TIER 1
                  </span>
                  <Cpu className="w-5 h-5 text-emerald-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Siemens SIMATIC S7-1500F Safety</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed mb-4">
                  S7-1500F fail-safe CPUs with ET 200SP Safety I/O, Sinamics S120 multi-axis drive systems, PROFIsafe, and Siemens Simatic Press Line Suite for dynamic camming and recipe storage.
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
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    PRESS SAFETY DEDICATED
                  </span>
                  <ShieldAlert className="w-5 h-5 text-amber-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Pilz PNOZmulti 2 Press Safety</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed mb-4">
                  Dedicated Pilz PNOZmulti 2 configurable press safety controllers with dual rotary encoder interfaces, dynamic muting, overrun monitoring, and direct dual valve block control.
                </p>
                <Link
                  href="/electrical-control-panel-design/"
                  className="text-xs font-semibold text-amber-400 hover:underline inline-flex items-center gap-1.5"
                >
                  Control Panel Design Services <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            7. 5-STAGE PRESS LINE RETROFIT WORKFLOW
            ========================================================================= */}
        <section className="py-20 bg-[#070D16]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-16">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Turnkey Execution
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Our 5-Stage Press Modernisation &amp; Retrofit Methodology
              </h2>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-light">
                Upgrading safety-critical press machinery requires meticulous engineering to avoid production disruptions. MASK executes retrofits during planned holiday shutdowns or weekend windows:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 relative">
                <div className="text-2xl font-mono font-bold text-[#6DA7BF] mb-2">01</div>
                <h3 className="text-base font-bold text-white mb-1">PUWER &amp; Safety Audit</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  On-site mechanical stop-time measurement, valve response profiling, risk assessment to BS EN ISO 16092, and optical safety distance recalculation.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 relative">
                <div className="text-2xl font-mono font-bold text-[#6DA7BF] mb-2">02</div>
                <h3 className="text-base font-bold text-white mb-1">EPLAN Schematics &amp; Build</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Full CAD electrical schematics to BS EN 60204-1, panel layout, Form 2/4 separation, and in-house workshop assembly with factory acceptance testing (FAT).
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 relative">
                <div className="text-2xl font-mono font-bold text-[#6DA7BF] mb-2">03</div>
                <h3 className="text-base font-bold text-white mb-1">Fail-Safe Software Design</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Safety PLC logic programming, electronic cam profiling, touchscreen recipe systems, and sub-millisecond in-die protection interrupt routines.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 relative">
                <div className="text-2xl font-mono font-bold text-[#6DA7BF] mb-2">04</div>
                <h3 className="text-base font-bold text-white mb-1">On-Site Turnkey Installation</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Old panel strip-out, rewiring, installation of dual monitored valve blocks, resolver mounting, and optical light curtain rigging during planned plant windows.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 relative">
                <div className="text-2xl font-mono font-bold text-[#6DA7BF] mb-2">05</div>
                <h3 className="text-base font-bold text-white mb-1">Die Tryout &amp; Sign-Off</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Dynamic stroke stop-time verification, tonnage calibration, live die tryout with production coils, operator training, and CE/UKCA technical file sign-off.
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
                Automotive Press Automation Questions Answered
              </h2>
              <p className="text-slate-400 text-sm mt-3 font-light">
                Detailed technical guidance on press safety upgrades, stop-time calculations, and tooling protection for UK automotive suppliers.
              </p>
            </div>

            <div className="space-y-4">
              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>What safety standards govern automotive mechanical and hydraulic press retrofits in the UK?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Press control upgrades in the UK are governed by BS EN ISO 16092-1 (general press safety requirements), BS EN ISO 16092-2 (mechanical presses), BS EN ISO 16092-3 (hydraulic presses), and BS EN ISO 16092-4 (pneumatic presses). All safety-related control functions (clutch/brake valves, light curtains, emergency stops, overrun cams) must meet Category 4, Performance Level e (Cat 4 / PLe) under BS EN ISO 13849-1, accompanied by comprehensive PUWER 98 compliance assessments.
                </div>
              </details>

              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>How does MASK handle stop-time performance testing and light curtain safety distance calculation?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  We calculate optical guard standoff distances in accordance with BS EN ISO 13855: S = (K x T) + C, where K is hand approach speed (typically 1,600 mm/s or 2,000 mm/s), T is total system stopping time (valve drop-out, clutch release, mechanical brake pad engagement, and safety PLC response), and C is optical penetration depth. We perform dynamic stop-time measurements across cold and hot brake conditions with calibrated transducers before signing off commissioning files.
                </div>
              </details>

              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>How do in-die sensors and tonnage monitors prevent catastrophic tooling damage?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  In-die optical, inductive, and eddy-current sensors detect strip misfeed, short feeds, stripper position, pilot release, and slug stacking within 1 to 2 milliseconds. Piezoelectric strain sensors mounted on press columns evaluate tonnage signatures against dynamic upper and lower envelope curves per stroke. If a slug double-strike or hard spot is detected, the safety control system inhibits the next stroke before the die crashes, saving tens of thousands of pounds in tooling repair.
                </div>
              </details>

              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>Can MASK synchronize servo roll feeds with existing mechanical crank presses?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Yes. We integrate multi-turn absolute encoders or high-resolution resolvers onto the press crank shaft, creating an electronic rotary cam within the PLC or dedicated motion controller. The servo feed starts and accelerates strictly within the programmed open-die angle window (typically 270 degrees to 90 degrees) with feed-complete interlocking, loop tension feedback, and automatic pilot-release valve synchronization.
                </div>
              </details>

              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>What PLC platforms do you deploy for automotive press line automation?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  We primarily engineer Rockwell Allen-Bradley GuardLogix (5580 / 5380) with Point Guard I/O and Kinetix 5700 servo drives, or Siemens SIMATIC S7-1500F fail-safe controllers with ET 200SP Safety I/O and Sinamics S120 drives. For dedicated, standalone mechanical press safety retrofits, we also integrate Pilz PNOZmulti 2 press control modules.
                </div>
              </details>

              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>How is part traceability and IATF 16949 compliance recorded during stamping?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  The press line control system binds each stroke tonnage peak, cushion pressure, coil batch number, and stamping timestamp to the part sequence. Downstream, laser or dot-peen markers apply 2D DataMatrix codes, which are verified by machine vision cameras. Any stroke that exceeds quality thresholds immediately triggers a scrap gate diverter to route defective parts out of the production flow.
                </div>
              </details>
            </div>
          </div>
        </section>

        {/* =========================================================================
            9. EXPLORE RELATED AUTOMOTIVE & PLC SERVICES
            ========================================================================= */}
        <section className="py-20 bg-[#070D16] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Related Automation Solutions
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Explore More Automotive &amp; Control Solutions
              </h2>
              <p className="text-slate-400 text-sm mt-3 font-light">
                Discover how MASK delivers turnkey automation, robotics, and safety compliance across the UK manufacturing sector:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <Link
                href="/industries/automotive-automation-for-tier-2-3-suppliers/"
                className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/60 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono text-[#6DA7BF] mb-2">PARENT SECTOR HUB</div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#6DA7BF] transition-colors mb-2">
                    Automotive Tier 2/3 Automation
                  </h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    Robotic welding cells, automated assembly fixtures, and vision inspection systems for UK automotive component suppliers.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 text-xs font-semibold text-[#6DA7BF] flex items-center justify-between">
                  <span>View Hub Overview</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              <Link
                href="/allen-bradley-plc/"
                className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/60 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono text-[#6DA7BF] mb-2">PLC PLATFORM</div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#6DA7BF] transition-colors mb-2">
                    Allen-Bradley GuardLogix
                  </h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    Studio 5000 safety logic, CIP Safety motion control, and Kinetix servo integration for high-speed press automation.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 text-xs font-semibold text-[#6DA7BF] flex items-center justify-between">
                  <span>Explore GuardLogix</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              <Link
                href="/siemens-plc/"
                className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/60 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono text-[#6DA7BF] mb-2">PLC PLATFORM</div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#6DA7BF] transition-colors mb-2">
                    Siemens S7-1500F Safety
                  </h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    TIA Portal fail-safe programming, PROFIsafe distributed I/O, and Sinamics multi-axis servo press synchronisation.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 text-xs font-semibold text-[#6DA7BF] flex items-center justify-between">
                  <span>Explore Siemens</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              <Link
                href="/blog/safety-plc-vs-safety-relay-iso-13849-guide/"
                className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/60 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono text-[#6DA7BF] mb-2">TECHNICAL GUIDE</div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#6DA7BF] transition-colors mb-2">
                    Safety PLC vs Safety Relay
                  </h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    In-depth guide to BS EN ISO 13849-1 Cat 4 PLe safety architecture selection for industrial machinery and press brakes.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 text-xs font-semibold text-[#6DA7BF] flex items-center justify-between">
                  <span>Read Safety Guide</span>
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
                  Modernise Your Automotive Press Line Without Disrupting Production
                </h2>
                <p className="text-slate-300 text-sm sm:text-base mt-4 font-light leading-relaxed">
                  Whether you need a dynamic stop-time assessment to BS EN ISO 13855, a complete Cat 4 PLe safety PLC retrofit, or high-speed servo feed synchronization, MASK delivers turnkey engineering backed by over 20 years of UK manufacturing experience.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-8">
                  <Link
                    href="/contact/"
                    className="px-8 py-4 rounded-xl bg-[#6DA7BF] text-[#070D16] font-bold text-xs uppercase tracking-wider hover:bg-[#8ec2d8] transition-all text-center flex items-center justify-center gap-2 shadow-lg shadow-[#6DA7BF]/20"
                  >
                    <span>Request Technical Survey</span>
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
                    <span>Minimal shutdown installation windows</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    <span>Full CE / UKCA technical documentation</span>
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
