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
  Sliders,
  Scale,
  ThermometerSnowflake,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'Polymer Extrusion Automation | UK Control Panels',
  description: 'UK plastics and polymer extrusion automation, multi-zone barrel PID loops, melt pressure interlocks, gravimetric dosing, and synchronized winder controls.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/plastics-polymer-extrusion-lines/',
  },
  openGraph: {
    title: 'Polymer Extrusion Automation | UK Control Panels',
    description: 'UK plastics and polymer extrusion automation, multi-zone barrel PID loops, melt pressure interlocks, gravimetric dosing, and synchronized winder controls.',
    url: 'https://maskcontrols.com/industries/plastics-polymer-extrusion-lines/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/plastics-polymer-extrusion-lines.jpg',
        width: 1200,
        height: 630,
        alt: 'Industrial polymer extrusion line control panels, barrel heating zones and synchronized winder drives',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Polymer Extrusion Automation | UK Control Panels',
    description: 'UK plastics and polymer extrusion automation, multi-zone barrel PID loops, melt pressure interlocks, gravimetric dosing, and synchronized winder controls.',
    images: ['https://maskcontrols.com/images/plastics-polymer-extrusion-lines.jpg'],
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
          name: 'Food & FMCG Automation',
          item: 'https://maskcontrols.com/industries/food-fmcg-automation/',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Plastics & Polymer Extrusion Lines',
          item: 'https://maskcontrols.com/industries/plastics-polymer-extrusion-lines/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/plastics-polymer-extrusion-lines/#service',
      name: 'Plastics & Polymer Extrusion Lines Automation Systems',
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
      serviceType: 'Polymer Extrusion Controls, Temperature Regulation & High-Speed Winder Synchronization',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Extrusion Automation Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Multi-Zone Barrel & Die Temperature PID Heat/Cool Controls',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'High-Temperature Melt Pressure Transducer & Rupture Interlocks',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Continuous Gravimetric Loss-in-Weight Blending & Yield Control',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Electronic Line Shaft Synchronization (Haul-Off & Turret Winders)',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Traversing Beta/X-Ray Gauge Profile & Auto-Die Gap Closed Loop',
            },
          },
        ],
      },
      description: 'Turnkey control panels, multi-zone barrel PID regulation, melt pressure safety interlocks, gravimetric dosing, and synchronized winder automation for UK plastics, blown film, and pipe extrusion lines.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How do dual-output heat/cool PID algorithms control extruder barrel zones accurately?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Extruder barrel zones experience both electrical heating (via ceramic band heaters with SSRs) and internal shear heat generation from the rotating screw. Standard single-output PID controllers cause severe thermal overshoot. We implement dual-output split-range PID algorithms with separate proportional, integral, and derivative gains for heating and cooling. When polymer shear causes temperature to rise above setpoint, the controller smoothly modulates forced-air blowers or liquid cooling circuits without thermal cycling.',
          },
        },
        {
          '@type': 'Question',
          name: 'What safety interlocks protect the extruder barrel and screw from cold-start damage?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Attempting to rotate an extruder screw while polymer resin is un-melted generates extreme torsional shear that can snap hardened steel screws or strip drive gearboxes. MASK programs multi-level cold-start interlocks: all barrel zones, adapter clamps, and die heads must reach programmed melt temperatures and satisfy a continuous thermal soak timer (typically 15 to 30 minutes) before the main drive run permissive is released.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do melt pressure transducers prevent catastrophic blowouts at the breaker plate?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Contaminated resin, cold polymer slugs, or clogged screen packs can cause barrel pressure to surge beyond 400 bar within seconds. We install high-temperature diaphragm melt pressure transducers (Dynisco, Gefran, Terwin) before and after the screen changer. The safety PLC continuously monitors pressure differential and absolute levels; if high alarm limits are exceeded, the screw drive folds back torque instantly or executes an emergency stop before mechanical rupture discs burst.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the benefit of gravimetric loss-in-weight dosing over volumetric feeders?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Volumetric screw feeders introduce significant dosing errors when polymer bulk density fluctuates between virgin pellets, regrind flake, and masterbatch colorants. Continuous gravimetric loss-in-weight blenders use high-speed load cells to measure true mass discharge per second. The PLC adjusts feeder screw speeds in real time and synchronizes extruder throughput (kg/h) with haul-off line speed, maintaining target film weight (g/m²) within ±0.5% tolerance.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do MASK control systems prevent web tension spikes during high-speed turret winder transfers?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'During roll changeovers at line speeds exceeding 200 m/min, indexing the turret winder and firing the flying knife can create severe tension spikes that cause film necking, wrinkling, or web breaks. We synchronize winder servo drives using electronic camming and dancer roll position feedback. The incoming core is pre-accelerated to match precise web surface speed before knife actuation, ensuring bumpless roll transfers.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can MASK integrate automated die bolt thermal profiling (Auto-Die) for thickness control?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. We interface traversing nuclear beta, X-ray, or non-contact optical gauge scanners with the primary line controller. The system maps cross-direction (CD) thickness variations across 30 to 120 thermal bolt zones. Micro-adjustments to individual bolt heater cartridges or piezoelectric actuators expand or contract the die lip locally, flattening gauge profiles to within ±1% across the entire web width.',
          },
        },
      ],
    },
  ],
};

export default function PlasticsPolymerExtrusionLinesPage() {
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
            <Link href="/industries/food-fmcg-automation/" className="hover:text-white transition-colors">
              Food &amp; FMCG Automation
            </Link>
            <span>/</span>
            <span className="text-[#6DA7BF] font-medium truncate">Plastics &amp; Polymer Extrusion Lines</span>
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
                    Precision Extrusion Controls
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/5 text-slate-300 border border-white/10">
                    Euromap 27/84 Compliant
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    16 min read
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.15]">
                  Plastics &amp; Polymer Extrusion Lines Automation: Multi-Zone Barrel PID, Melt Pressure &amp; Winder Synchronization
                </h1>

                <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-light">
                  Turnkey automation architectures for blown film, sheet, pipe, profile, and compounding extrusion lines. MASK designs and commissions multi-zone barrel heat/cool PID regulation, high-temperature melt pressure safety interlocks, continuous gravimetric loss-in-weight blending, electronic line shaft haul-off synchronization, and automated dual-turret winder tension controls.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                  <Link
                    href="/contact/"
                    className="px-6 py-3.5 rounded-xl bg-[#6DA7BF] text-[#070D16] font-bold text-xs uppercase tracking-wider hover:bg-[#8ec2d8] transition-all text-center flex items-center justify-center gap-2 shadow-lg shadow-[#6DA7BF]/20"
                  >
                    <span>Request Extrusion Line Survey</span>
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
                    src="/images/plastics-polymer-extrusion-lines.jpg"
                    alt="Plastics extrusion line control panels with multi-zone heating and synchronized puller drives"
                    width={700}
                    height={500}
                    className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070D16] via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#0C121C]/90 backdrop-blur-md border border-white/10">
                    <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">
                      Polymer Extrusion Line Controls
                    </div>
                    <div className="text-sm font-semibold text-white mt-1">
                      Multi-Zone Barrel PID | Melt Pressure Interlocks | Tension Synchronization
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Specs Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 pt-8 border-t border-white/10">
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="text-xs font-mono text-slate-400">BARREL ACCURACY</div>
                <div className="text-xl sm:text-2xl font-bold text-white mt-1">±0.5°C Loop</div>
                <div className="text-xs text-[#6DA7BF] mt-0.5">Dual Heat/Cool PID with SSRs</div>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="text-xs font-mono text-slate-400">PRESSURE SAFETY</div>
                <div className="text-xl sm:text-2xl font-bold text-white mt-1">&lt; 10 ms Trip</div>
                <div className="text-xs text-[#6DA7BF] mt-0.5">500 Bar Melt Diaphragm Sensor</div>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="text-xs font-mono text-slate-400">DOSING CONTROL</div>
                <div className="text-xl sm:text-2xl font-bold text-white mt-1">±0.5% Yield</div>
                <div className="text-xs text-[#6DA7BF] mt-0.5">Continuous Loss-in-Weight Blending</div>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="text-xs font-mono text-slate-400">LINE SPEED SYNC</div>
                <div className="text-xl sm:text-2xl font-bold text-white mt-1">300+ m/min</div>
                <div className="text-xs text-[#6DA7BF] mt-0.5">Turret Winder Flying Cutoff</div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            2. EXTRUSION STANDARDS TRUST BAR
            ========================================================================= */}
        <section className="py-6 bg-[#0C121C] border-y border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-6 text-xs text-slate-400">
              <div className="flex items-center gap-2 font-mono text-slate-300">
                <ShieldAlert className="w-4 h-4 text-[#6DA7BF]" />
                <span>STANDARDS &amp; FRAMEWORKS:</span>
              </div>
              <div className="flex flex-wrap items-center gap-6 sm:gap-8 font-semibold">
                <span className="text-slate-200">BS EN 1114-1 (Safety of Extruders &amp; Extrusion Lines)</span>
                <span className="text-slate-200">Euromap 27 / 84 (Extrusion Line Data Exchange)</span>
                <span className="text-slate-200">BS EN ISO 13849-1 (Cat 4 PLe Interlocks)</span>
                <span className="text-slate-200">BS EN 60204-1 (Machinery Electrical Safety)</span>
                <span className="text-slate-200">Rockwell GuardLogix / Siemens S7-1500F</span>
                <span className="text-slate-200">Dynisco / Gefran Melt Pressure Monitoring</span>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            3. THE OPERATIONAL REALITY OF UK EXTRUSION PLANTS
            ========================================================================= */}
        <section className="py-20 bg-[#070D16]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Extrusion Economics &amp; Quality
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Thermal Degradation, Web Wrinkles &amp; Over-Pressure Risks
              </h2>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-light">
                Extrusion is a continuous, high-volume manufacturing process where machine downtime and scrap generation are exceptionally costly. Running high-speed lines with polymer resins (PE, PP, PET, PA, EVOH barrier films) requires millisecond-level drive coordination and sub-degree temperature stability. Inconsistent barrel heating, unmonitored screen changer pressure drops, or dancer tension drift can ruin kilometres of film or snap expensive extruder screws.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-rose-500/30 hover:border-rose-500/60 transition-all">
                <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 mb-4">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Cold-Start Screw &amp; Barrel Rupture</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Attempting to start an extruder screw before un-melted polymer pellets have thoroughly soaked can shear hardened screw shafts or crack cast barrels. Replacing a custom nitrided screw costs £20,000 to £60,000, idling the line for weeks while waiting for precision machining.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-amber-500/30 hover:border-amber-500/60 transition-all">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-4">
                  <RotateCw className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Web Tension Spikes &amp; Winder Snaps</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  During turret index transfers at 200+ m/min, manual or sluggish winder controls create severe tension shockwaves. Thin film stretches, necks, or snaps at the flying knife, causing web wrap-arounds on chill rolls and generating hours of re-stringing downtime.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-blue-500/30 hover:border-blue-500/60 transition-all">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-4">
                  <Scale className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Raw Material Waste &amp; Gauge Drift</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Volumetric masterbatch feeding and unmonitored die lip gaps result in significant gauge profile variation. Extruders over-gauge products by 5% to 10% to avoid customer rejects, needlessly consuming tens of thousands of pounds in expensive virgin resin every month.
                </p>
              </div>
            </div>

            {/* Architecture Comparison Table */}
            <div className="mt-14 rounded-2xl bg-[#0C121C] border border-white/10 overflow-hidden">
              <div className="p-6 bg-white/[0.02] border-b border-white/10">
                <h3 className="text-lg font-bold text-white">
                  Legacy Analog Extruder Controls vs MASK Integrated Digital Line Architecture
                </h3>
                <p className="text-xs text-slate-400 font-light mt-1">
                  How modern industrial PLC and multi-axis servo synchronization outperform legacy standalone discrete controllers.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-[#070D16] text-slate-400 font-mono uppercase tracking-wider text-[11px] border-b border-white/10">
                    <tr>
                      <th className="py-4 px-6">System Characteristic</th>
                      <th className="py-4 px-6">Legacy Standalone Analog Panels</th>
                      <th className="py-4 px-6 text-[#6DA7BF]">MASK Integrated Digital Extrusion Architecture</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Barrel Temperature Regulation</td>
                      <td className="py-4 px-6 text-slate-400">Separate 1/16 DIN panel meters with relay chattering. High overshoot on shear.</td>
                      <td className="py-4 px-6 text-emerald-300">Multi-zone dual heat/cool PID loops with SSR firing, forced-air blower control, ±0.5°C stability.</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Screw Protection Interlocks</td>
                      <td className="py-4 px-6 text-rose-300">Manual operator visual check. Operator can override temperature and snap screw.</td>
                      <td className="py-4 px-6 text-emerald-300">Automated thermal soak timers, minimum zone permissives, and high-pressure torque foldback.</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Dosing &amp; Throughput Control</td>
                      <td className="py-4 px-6 text-slate-400">Volumetric auger screw feeders; bulk density variations cause color/gauge drift.</td>
                      <td className="py-4 px-6 text-white">Continuous multi-component gravimetric loss-in-weight blenders with synchronized g/m² yield control.</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Haul-Off &amp; Winder Line Shaft</td>
                      <td className="py-4 px-6 text-slate-400">Analog 0-10V potentiometers. Drift over time causes tension sag and roll telescoping.</td>
                      <td className="py-4 px-6 text-white">Digital electronic line shafting over Ethernet/IP or PROFINET; load cell/dancer tension servo loops.</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Turret Roll Changeover</td>
                      <td className="py-4 px-6 text-rose-300">Manual knife cut or slow crawl speed. High scrap generation and web wrap risk.</td>
                      <td className="py-4 px-6 text-white">Automatic flying knife transfer at full production speed (300+ m/min) with pre-matched core velocity.</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Recipe Management &amp; OEE</td>
                      <td className="py-4 px-6 text-slate-400">Paper logbooks. Changeovers require 45-90 minutes of manual pot adjustments.</td>
                      <td className="py-4 px-6 text-white">One-touch HMI recipe recall: all zone temperatures, screw speeds, haul-off ratios, and winder profiles in &lt;60s.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            4. FIVE ENGINEERING PILLARS OF MASK EXTRUSION AUTOMATION
            ========================================================================= */}
        <section className="py-20 bg-[#0A101A] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-16">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Core Engineering Capabilities
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Five Technical Pillars of Extrusion Line Automation
              </h2>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-light">
                From precision multi-zone barrel heating to high-speed synchronized web winding and automated die profile adjustments, our systems maximize throughput and minimize polymer scrap:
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
                      Multi-Zone Barrel &amp; Die Heat/Cool PID Regulation with Cold-Start Interlocks
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Extrusion barrels require precise thermal profiles across feed, transition, metering, and die zones. MASK engineers advanced dual-output heating and cooling algorithms using solid-state relays (SSRs) for ceramic band heaters and modulating forced-air blowers or liquid cooling circuits. Screw cold-start interlocks guarantee that every zone reaches programmed melt temperatures and completes a thermal soak timer before rotation is permitted.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Multi-Zone Split-Range Dual PID Heat/Cool Control</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Fast-Switching Solid State Relays (Zero-Cross Firing)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Automated Thermal Soak Timer Cold-Start Interlocks</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Immersed Thermocouple Melt Temperature Profiling</span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Link
                      href="/blog/control-panel-thermal-management-cooling-guide/"
                      className="text-xs font-semibold text-[#6DA7BF] hover:underline inline-flex items-center gap-1.5"
                    >
                      Read our guide on Control Panel Thermal Management &amp; Heat Dissipation <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">THERMAL CONTROL STATS</div>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Loop Precision</span>
                      <span className="font-bold text-emerald-400">±0.5°C Dynamic</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Zones Supported</span>
                      <span className="font-bold text-white">Up to 64 Zones / Die</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">SSR Switching</span>
                      <span className="font-bold text-white">Fast Time-Proportioned</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Screw Protection</span>
                      <span className="font-bold text-white">100% Fail-Safe Soak</span>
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
                      Melt Pressure Transducer Monitoring &amp; Rupture Safety Interlocks
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Excessive head pressure risks explosive failure of breaker plates, die adapters, or hydraulic screen changers. MASK integrates high-temperature melt pressure transducers (Dynisco, Gefran, Terwin) rated up to 500 bar. High-speed analog inputs and safety PLC routines execute multi-tier alarms: automatic torque limiting on the screw drive at high-pressure thresholds, followed by sub-10 ms emergency drive stop before rupture limits are reached.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Dual Melt Pressure Monitoring (Upstream &amp; Downstream Screen)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Automated Hydraulic Screen Changer Pressure Delta Interlocks</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Sub-10 ms Drive Torque Foldback &amp; Emergency Stop Tripping</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Rupture Disc Burst Sensor &amp; Polymer Vent Containment</span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Link
                      href="/blog/vfd-emc-noise-mitigation-grounding-shielding-guide/"
                      className="text-xs font-semibold text-[#6DA7BF] hover:underline inline-flex items-center gap-1.5"
                    >
                      Read our guide on VFD EMC Noise Mitigation &amp; High-Power Drive Shielding <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">PRESSURE METRICS</div>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Sensor Range</span>
                      <span className="font-bold text-white">0 to 500 Bar (7,500 psi)</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Trip Speed</span>
                      <span className="font-bold text-emerald-400">&lt; 10 ms Reaction</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Safety Level</span>
                      <span className="font-bold text-white">Cat 4 / PLe Certified</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Differential Monitor</span>
                      <span className="font-bold text-white">Delta-P Auto-Warning</span>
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
                      Continuous Gravimetric Loss-in-Weight Blending &amp; Yield Optimization
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Raw polymer resin accounts for up to 70% of total product manufacturing cost. MASK automates multi-component gravimetric blenders utilizing high-frequency load cell measurement. Our algorithms continuously calculate true mass throughput (kg/h) and cross-correlate with haul-off line speed, maintaining exact film yield (g/m² or grams per meter) within ±0.5% tolerance regardless of regrind bulk density fluctuations.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Multi-Component Loss-in-Weight Continuous Gravimetric Dosing</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Extruder Throughput (kg/h) &amp; Haul-Off Line Speed Sync</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Target Yield Regulation (g/m²) to ±0.5% Accuracy</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Real-Time Resin Consumption &amp; Batch Scrap Tracking</span>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">GRAVIMETRIC STATS</div>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Yield Tolerance</span>
                      <span className="font-bold text-emerald-400">±0.5% Target Weight</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Components</span>
                      <span className="font-bold text-white">Up to 8 Ingredients</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Load Cell Resolution</span>
                      <span className="font-bold text-white">24-Bit High Speed</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Resin Savings</span>
                      <span className="font-bold text-white">3% to 7% Raw Material</span>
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
                      Electronic Line Shafting, Haul-Off Puller &amp; Turret Winder Synchronization
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Eliminating web wrinkles, sag, and tension spikes requires synchronized multi-axis motion control. We integrate high-performance servo drives (Rockwell Kinetix 5700 or Siemens Sinamics S120) linked via CIP Motion or PROFINET IRT. Closed-loop dancer roll position and load cell feedback regulate web tension through chill rolls, corona treaters, and dual-turret winders with automated flying knife cutoffs at speeds over 300 m/min.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Electronic Line Shaft Synchronization (Haul-Off, Nip &amp; Winder)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Closed-Loop Dancer Arm &amp; Load Cell Tension Regulation</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Automatic Flying Knife Cutoff &amp; Turret Core Transfer</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Taper Tension Profiling to Prevent Roll Telescoping</span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Link
                      href="/industries/commercial-packaging-cartoning/"
                      className="text-xs font-semibold text-[#6DA7BF] hover:underline inline-flex items-center gap-1.5"
                    >
                      Read how our Packaging Automation handles downstream film cartoning <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">MOTION PERFORMANCE</div>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Max Line Speed</span>
                      <span className="font-bold text-white">300+ m/min Continuous</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Tension Stability</span>
                      <span className="font-bold text-emerald-400">±1.0% of Setpoint</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Turret Transfer Time</span>
                      <span className="font-bold text-white">&lt; 200 ms Flying Cut</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Roll Defects</span>
                      <span className="font-bold text-white">Zero Telescoping / Wrinkles</span>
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
                      Continuous Gauge Profile Scanning &amp; Auto-Die Closed-Loop Control
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Minimising film or sheet thickness variation across the web is essential for downstream converting, printing, and sealing. MASK integrates traversing beta transmission, X-ray, or non-contact optical gauge scanners. The line controller maps cross-direction (CD) thickness profiles and regulates thermal expansion bolts or piezoelectric actuators on the extrusion die (Auto-Die), flattening gauge profiles to ±1%.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Traversing Gauge Scanner Head (Beta, X-Ray, Optical)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Thermal Expansion Bolt Auto-Die Gap Closed-Loop Control</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Cross-Direction (CD) &amp; Machine-Direction (MD) Mapping</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Live Roll Quality Profiling &amp; Defect Trend Archiving</span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Link
                      href="/blog/multi-vendor-plc-integration-profinet-ethernet-ip-guide/"
                      className="text-xs font-semibold text-[#6DA7BF] hover:underline inline-flex items-center gap-1.5"
                    >
                      Read our guide on Multi-Vendor PLC Integration &amp; Gauge Scanning Interfaces <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">GAUGE METRICS</div>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Thickness Variance</span>
                      <span className="font-bold text-emerald-400">&lt; ±1.0% CD Profile</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Scanner Traverse Speed</span>
                      <span className="font-bold text-white">Up to 300 mm/sec</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Auto-Die Zones</span>
                      <span className="font-bold text-white">32 to 128 Bolts</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Data Logging</span>
                      <span className="font-bold text-white">100% Web Roll Map</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            5. TECHNICAL COMPARISON: EXTRUSION LINE CONFIGURATIONS
            ========================================================================= */}
        <section className="py-20 bg-[#070D16]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Extrusion Configurations
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Blown Film vs Sheet/Pipe Extrusion vs Compounding Lines
              </h2>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-light">
                Each extrusion process presents distinct mechanical dynamics, temperature zones, and downstream web handling challenges. Here is how MASK tailors automation architectures across all three core applications:
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0C121C]">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-[#070D16] text-slate-400 font-mono uppercase tracking-wider text-[11px] border-b border-white/10">
                  <tr>
                    <th className="py-4 px-6">Specification Parameter</th>
                    <th className="py-4 px-6 text-[#6DA7BF]">Blown Film Extrusion (Flexible Packaging)</th>
                    <th className="py-4 px-6 text-white">Flat Sheet / Pipe / Profile Extrusion</th>
                    <th className="py-4 px-6 text-white">Twin-Screw Compounding &amp; Pelletising</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Barrel Temperature Zones</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">4 to 8 barrel zones + multi-layer co-ex die spiral mandrels (up to 9 layers)</td>
                    <td className="py-4 px-6">6 to 12 barrel zones + coat-hanger flat die or annular pipe die</td>
                    <td className="py-4 px-6">8 to 16 independently cooled/heated modular barrel blocks</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Primary Downstream Motion</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">Oscillating haul-off nip roll, bubble internal cooling (IBC), and dual turret winder</td>
                    <td className="py-4 px-6">3-roll polishing stack, cooling water bath, caterpillar puller, and planetary saw</td>
                    <td className="py-4 px-6">Underwater pelletiser, water-ring cutter, or strand cooling bath with rotary pelletiser</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Critical Control Variable</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">Bubble diameter/frost line stability (IBC ultrasonic sensors) and web tension</td>
                    <td className="py-4 px-6">Sheet thickness profile, roll gap hydraulic force, and puller speed sync</td>
                    <td className="py-4 px-6">Specific mechanical energy (SME), melt temperature, and vacuum degassing pressure</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Melt Pressure Dynamics</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">150 to 300 bar; high sensitivity to die lip flow balance</td>
                    <td className="py-4 px-6">200 to 400 bar; high differential across screen pack</td>
                    <td className="py-4 px-6">High pressure surges at melt pump inlet / pelletising die (up to 450 bar)</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Standard MASK Architecture</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">Rockwell GuardLogix + Kinetix 5700 Servos + Scantech / Beta scanner</td>
                    <td className="py-4 px-6">Siemens S7-1500F + Sinamics S120 drives + Eurotherm EPC3000 thermal</td>
                    <td className="py-4 px-6">Siemens S7-1500 + ABB ACS880 high-torque DC/AC extruder motor drives</td>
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
                Tier 1 Extrusion Platforms
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Engineered with Industry-Standard Extrusion Hardware
              </h2>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-light">
                We engineer control systems complying with BS EN 1114-1 and BS EN 60204-1, deployed on the hardware platforms specified by global extrusion OEMs:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/50 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-semibold bg-[#6DA7BF]/20 text-[#6DA7BF] border border-[#6DA7BF]/30">
                    MOTION &amp; SAFETY INTEGRATED
                  </span>
                  <Cpu className="w-5 h-5 text-[#6DA7BF]" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Rockwell GuardLogix &amp; Kinetix</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed mb-4">
                  GuardLogix 5580 safety controllers paired with Kinetix 5700 multi-axis servo drives, Point Guard I/O, and integrated electronic camming for turret winder line shafting.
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
                    EUROPEAN EXTRUSION BENCHMARK
                  </span>
                  <Cpu className="w-5 h-5 text-emerald-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Siemens SIMATIC S7-1500F &amp; S120</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed mb-4">
                  S7-1500F fail-safe CPUs with Sinamics S120 multi-axis drive systems, PROFINET IRT, integrated Euromap 84 interfaces, and WinCC Unified HMI recipe management.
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
                    PRECISION THERMAL LOOPS
                  </span>
                  <Sliders className="w-5 h-5 text-amber-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Eurotherm &amp; Gefran Controllers</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed mb-4">
                  Multi-loop Eurotherm EPC3000 / nanodac or Gefran 2500 temperature and melt pressure controllers communicating via Modbus TCP or Ethernet/IP with primary PLCs.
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
            7. 5-STAGE EXTRUSION COMMISSIONING WORKFLOW
            ========================================================================= */}
        <section className="py-20 bg-[#070D16]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-16">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Turnkey Project Delivery
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Our 5-Stage Extrusion Line Modernisation Methodology
              </h2>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-light">
                Upgrading a complex extrusion line requires minimal machine stoppage and precise mechanical coordination:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 relative">
                <div className="text-2xl font-mono font-bold text-[#6DA7BF] mb-2">01</div>
                <h3 className="text-base font-bold text-white mb-1">Process Audit &amp; Line Audit</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  On-site audit of heater band wattages, thermocouple placements, melt pressure ranges, puller gear ratios, and safety interlock compliance to BS EN 1114-1.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 relative">
                <div className="text-2xl font-mono font-bold text-[#6DA7BF] mb-2">02</div>
                <h3 className="text-base font-bold text-white mb-1">Panel Build &amp; EPLAN Schematics</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Manufacture of Form 2/4 control enclosures with segregated heater power sections, solid-state relay heatsinks, drive bays, and comprehensive in-house FAT.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 relative">
                <div className="text-2xl font-mono font-bold text-[#6DA7BF] mb-2">03</div>
                <h3 className="text-base font-bold text-white mb-1">Software &amp; Motion Programming</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Development of multi-zone PID heat/cool routines, cold-start interlocks, gravimetric blenders, and electronic line shaft winder synchronization.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 relative">
                <div className="text-2xl font-mono font-bold text-[#6DA7BF] mb-2">04</div>
                <h3 className="text-base font-bold text-white mb-1">On-Site Rigging &amp; Cold I/O Checks</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Field wiring, thermocouple polarity verification, SSR load testing, melt pressure transducer calibration, and servo drive direction checks.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 relative">
                <div className="text-2xl font-mono font-bold text-[#6DA7BF] mb-2">05</div>
                <h3 className="text-base font-bold text-white mb-1">Hot Resin Startup &amp; Handover</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Polymer melt soak testing, die tuning, haul-off ratio synchronization, flying knife winder cutoff validation, operator training, and sign-off.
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
                Polymer Extrusion Automation Questions Answered
              </h2>
              <p className="text-slate-400 text-sm mt-3 font-light">
                Expert technical answers on multi-zone barrel PID regulation, winder tension synchronization, and melt pressure safety.
              </p>
            </div>

            <div className="space-y-4">
              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>How do dual-output heat/cool PID algorithms control extruder barrel zones accurately?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Extruder barrel zones experience both electrical heating (via ceramic band heaters with SSRs) and internal shear heat generation from the rotating screw. Standard single-output PID controllers cause severe thermal overshoot. We implement dual-output split-range PID algorithms with separate proportional, integral, and derivative gains for heating and cooling. When polymer shear causes temperature to rise above setpoint, the controller smoothly modulates forced-air blowers or liquid cooling circuits without thermal cycling.
                </div>
              </details>

              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>What safety interlocks protect the extruder barrel and screw from cold-start damage?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Attempting to rotate an extruder screw while polymer resin is un-melted generates extreme torsional shear that can snap hardened steel screws or strip drive gearboxes. MASK programs multi-level cold-start interlocks: all barrel zones, adapter clamps, and die heads must reach programmed melt temperatures and satisfy a continuous thermal soak timer (typically 15 to 30 minutes) before the main drive run permissive is released.
                </div>
              </details>

              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>How do melt pressure transducers prevent catastrophic blowouts at the breaker plate?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Contaminated resin, cold polymer slugs, or clogged screen packs can cause barrel pressure to surge beyond 400 bar within seconds. We install high-temperature diaphragm melt pressure transducers (Dynisco, Gefran, Terwin) before and after the screen changer. The safety PLC continuously monitors pressure differential and absolute levels; if high alarm limits are exceeded, the screw drive folds back torque instantly or executes an emergency stop before mechanical rupture discs burst.
                </div>
              </details>

              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>What is the benefit of gravimetric loss-in-weight dosing over volumetric feeders?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Volumetric screw feeders introduce significant dosing errors when polymer bulk density fluctuates between virgin pellets, regrind flake, and masterbatch colorants. Continuous gravimetric loss-in-weight blenders use high-speed load cells to measure true mass discharge per second. The PLC adjusts feeder screw speeds in real time and synchronizes extruder throughput (kg/h) with haul-off line speed, maintaining target film weight (g/m²) within ±0.5% tolerance.
                </div>
              </details>

              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>How do MASK control systems prevent web tension spikes during high-speed turret winder transfers?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  During roll changeovers at line speeds exceeding 200 m/min, indexing the turret winder and firing the flying knife can create severe tension spikes that cause film necking, wrinkling, or web breaks. We synchronize winder servo drives using electronic camming and dancer roll position feedback. The incoming core is pre-accelerated to match precise web surface speed before knife actuation, ensuring bumpless roll transfers.
                </div>
              </details>

              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>Can MASK integrate automated die bolt thermal profiling (Auto-Die) for thickness control?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Yes. We interface traversing nuclear beta, X-ray, or non-contact optical gauge scanners with the primary line controller. The system maps cross-direction (CD) thickness variations across 30 to 120 thermal bolt zones. Micro-adjustments to individual bolt heater cartridges or piezoelectric actuators expand or contract the die lip locally, flattening gauge profiles to within ±1% across the entire web width.
                </div>
              </details>
            </div>
          </div>
        </section>

        {/* =========================================================================
            9. EXPLORE RELATED FMCG & PACKAGING SOLUTIONS
            ========================================================================= */}
        <section className="py-20 bg-[#070D16] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Downstream Integration
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Explore More FMCG &amp; Packaging Automation Systems
              </h2>
              <p className="text-slate-400 text-sm mt-3 font-light">
                Discover our specialized control architectures across packaging, palletising, and food processing lines:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <Link
                href="/industries/food-fmcg-automation/"
                className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/60 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono text-[#6DA7BF] mb-2">PARENT SECTOR HUB</div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#6DA7BF] transition-colors mb-2">
                    Food &amp; FMCG Automation
                  </h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    Hygienic stainless control panels, CIP automation, PackML packaging lines, and end-of-line robotics.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 text-xs font-semibold text-[#6DA7BF] flex items-center justify-between">
                  <span>View Hub Overview</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              <Link
                href="/industries/commercial-packaging-cartoning/"
                className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/60 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono text-[#6DA7BF] mb-2">DOWNSTREAM PACKAGING</div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#6DA7BF] transition-colors mb-2">
                    Packaging &amp; Cartoning
                  </h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    High-speed servo continuous motion cartoners, electronic rotary camming, and vision inspection systems.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 text-xs font-semibold text-[#6DA7BF] flex items-center justify-between">
                  <span>Explore Packaging</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              <Link
                href="/industries/robotic-palletising-automation/"
                className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/60 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono text-[#6DA7BF] mb-2">END-OF-LINE ROBOTICS</div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#6DA7BF] transition-colors mb-2">
                    Robotic Palletising
                  </h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    Multi-line articulated robotic palletisers, vacuum gripping, automated pallet stretch wrappers, and WMS uplinks.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 text-xs font-semibold text-[#6DA7BF] flex items-center justify-between">
                  <span>Explore Palletising</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              <Link
                href="/blog/vfd-emc-noise-mitigation-grounding-shielding-guide/"
                className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/60 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono text-[#6DA7BF] mb-2">TECHNICAL GUIDE</div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#6DA7BF] transition-colors mb-2">
                    VFD EMC &amp; Noise Shielding
                  </h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    In-depth technical guidelines for shielding high-power variable frequency extruder motor drives and preventing encoder noise.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 text-xs font-semibold text-[#6DA7BF] flex items-center justify-between">
                  <span>Read VFD Guide</span>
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
                  Maximize Polymer Extrusion Throughput with Precision Line Automation
                </h2>
                <p className="text-slate-300 text-sm sm:text-base mt-4 font-light leading-relaxed">
                  Whether upgrading an aging blown film line to digital multi-zone PID control, retrofitting high-speed servo winders with flying cutoffs, or resolving chronic melt pressure trip issues, MASK delivers industrial automation backed by over 20 years of UK manufacturing experience.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-8">
                  <Link
                    href="/contact/"
                    className="px-8 py-4 rounded-xl bg-[#6DA7BF] text-[#070D16] font-bold text-xs uppercase tracking-wider hover:bg-[#8ec2d8] transition-all text-center flex items-center justify-center gap-2 shadow-lg shadow-[#6DA7BF]/20"
                  >
                    <span>Request Extrusion Line Survey</span>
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
                    <span>Multi-zone ±0.5°C PID stability</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    <span>Full BS EN 1114-1 machinery compliance</span>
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
