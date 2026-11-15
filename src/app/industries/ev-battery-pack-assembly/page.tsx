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
  Flame,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'EV Battery Pack Assembly Automation | UK Systems',
  description: 'UK EV battery pack and module assembly automation, laser busbar welding, dielectric Hipot testing, 2K TIM dispensing, and BMS flashing control systems.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/ev-battery-pack-assembly/',
  },
  openGraph: {
    title: 'EV Battery Pack Assembly Automation | UK Systems',
    description: 'UK EV battery pack and module assembly automation, laser busbar welding, dielectric Hipot testing, 2K TIM dispensing, and BMS flashing control systems.',
    url: 'https://maskcontrols.com/industries/ev-battery-pack-assembly/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/ev-battery-pack-assembly.jpg',
        width: 1200,
        height: 630,
        alt: 'Robotic EV battery pack and module assembly line with laser welding and automated testing',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EV Battery Pack Assembly Automation | UK Systems',
    description: 'UK EV battery pack and module assembly automation, laser busbar welding, dielectric Hipot testing, 2K TIM dispensing, and BMS flashing control systems.',
    images: ['https://maskcontrols.com/images/ev-battery-pack-assembly.jpg'],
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
          name: 'EV Battery Pack Assembly Automation',
          item: 'https://maskcontrols.com/industries/ev-battery-pack-assembly/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/ev-battery-pack-assembly/#service',
      name: 'EV Battery Pack & Module Assembly Automation Systems',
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
      serviceType: 'Electric Vehicle Battery Assembly, Laser Welding & End-of-Line Testing Automation',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'EV Battery Automation Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Cell Sorting, OCV/AC-IR Testing & Precision Stacking Automation',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Laser Busbar Welding Control & Keyhole Pyrometer Monitoring',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Dielectric Hipot Testing, Insulation Resistance & 4-Wire Kelvin Verification',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Thermal Interface Material (TIM) Volumetric Dispensing & 3D Profilometry',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'BMS Flashing, EOL Testing & Battery Passport Genealogy Archiving',
            },
          },
        ],
      },
      description: 'Turnkey control systems, robotic cells, laser welding synchronization, dielectric Hipot testing, 2K TIM dispensing, and dry room panels for UK EV battery pack and module manufacturing.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How do MASK control systems handle high-voltage electrical safety during module assembly?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'During module stacking and busbar attachment, voltages accumulate rapidly up to 800V DC. We engineer safety circuits to BS EN ISO 13849-1 Cat 4 PLe with dual monitored High-Voltage Interlock Loops (HVIL), isolated ceramic test beds, automatic grounding discharge relays, Class 0/00 insulated end-effectors on transfer robots, and optical light curtains interlocked with high-voltage test gates.',
          },
        },
        {
          '@type': 'Question',
          name: 'What sensing methods verify busbar weld integrity on copper-to-aluminium joints?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Welding dissimilar metals (copper busbars to aluminium cell terminals) requires sub-millisecond process feedback. We integrate real-time optical pyrometers and coaxially mounted camera sensors measuring keyhole emission spectra, followed by automated 3D laser line triangulation for weld bead geometry and 4-wire Kelvin micro-ohmmeter contact resistance checks under 10 micro-ohms.',
          },
        },
        {
          '@type': 'Question',
          name: 'How is thermal interface material (TIM) dispensing controlled and inspected?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We control dual-component (2K) volumetric gear metering pumps via closed-loop servo drives, maintaining an exact stoichiometric mix ratio and temperature. As the robotic dispensing head travels, high-speed 3D laser profilometers inspect bead height, width, volume, and continuity to eliminate air bubbles that could create hot spots between battery cells and the liquid cold plate.',
          },
        },
        {
          '@type': 'Question',
          name: 'What environmental controls are required for dry room battery automation panels?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Dry rooms operate at extremely low dew points (-40 deg C to -50 deg C), which can degrade conventional electrical insulation and dry out pneumatic seals. We build sealed stainless-steel control enclosures with specialized dry-air purge systems, desiccated air seals, ATEX/DSEAR Zone 2 rated components for volatile electrolyte exposure, and inert gas fire suppression interlocks.',
          },
        },
        {
          '@type': 'Question',
          name: 'How is individual cell and module genealogy tracked for battery passport compliance?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Every incoming cell is scanned via 2D DataMatrix barcode during OCV/AC-IR grading. The automation platform binds cell serial numbers, open circuit voltage, internal resistance, laser weld parameters, Hipot dielectric leakage, and TIM bead profiles into a structured JSON/SQL record, delivering complete digital battery passport traceability compliant with EU regulations and IATF 16949.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can MASK integrate automated helium leak testing for battery pack liquid cooling jackets?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. We engineer automated vacuum chamber and sniffer test interfaces using helium mass spectrometry. The cooling jacket is evacuated, charged with helium tracer gas, and monitored down to 1x10^-5 mbar litres per second to guarantee that ethylene-glycol coolant can never escape into high-voltage electrical compartments.',
          },
        },
      ],
    },
  ],
};

export default function EVBatteryPackAssemblyPage() {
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
            <span className="text-[#6DA7BF] font-medium truncate">EV Battery Pack Assembly Automation</span>
          </div>
        </nav>

        {/* =========================================================================
            1. HERO SECTION (Living Island Card)
            ========================================================================= */}
        <section className="px-3 sm:px-6 lg:px-8 pt-6 pb-12">
          <div className="max-w-7xl mx-auto rounded-[32px] border border-white/10 bg-[#0C121C] shadow-[0_30px_90px_rgba(0,0,0,0.65)] relative overflow-hidden p-6 sm:p-10 lg:p-14">
            {/* Background Glow */}
            <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#6DA7BF]/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
              <div className="lg:col-span-7 space-y-6">
                {/* Badges */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#6DA7BF]/20 text-[#6DA7BF] border border-[#6DA7BF]/30">
                    High-Voltage 800V Architecture
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/5 text-slate-300 border border-white/10">
                    Gigafactory &amp; Tier 1 Automation
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    16 min read
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.15]">
                  EV Battery Pack &amp; Module Assembly Automation: Laser Welding, Dielectric Testing &amp; Clean-Dry Room Controls
                </h1>

                <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-light">
                  Turnkey automation architectures for electric vehicle battery module and pack assembly. MASK designs and commissions robotic cell grading, laser busbar welding synchronization, closed-loop 2K thermal interface material (TIM) dispensing, 5kV dielectric Hipot testing stations, and Class 1 Div 2 dry room control panels.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                  <Link
                    href="/contact/"
                    className="px-6 py-3.5 rounded-xl bg-[#6DA7BF] text-[#070D16] font-bold text-xs uppercase tracking-wider hover:bg-[#8ec2d8] transition-all text-center flex items-center justify-center gap-2 shadow-lg shadow-[#6DA7BF]/20"
                  >
                    <span>Request Battery Automation Consultation</span>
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
                    src="/images/ev-battery-pack-assembly.jpg"
                    alt="Robotic EV battery pack assembly cell with laser welding and automated inspection"
                    width={700}
                    height={500}
                    className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070D16] via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#0C121C]/90 backdrop-blur-md border border-white/10">
                    <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">
                      Module &amp; Pack Assembly Automation
                    </div>
                    <div className="text-sm font-semibold text-white mt-1">
                      Laser Busbar Joining | 5kV Dielectric Hipot | 100% Digital Passport
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Specs Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 pt-8 border-t border-white/10">
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="text-xs font-mono text-slate-400">VOLTAGE RANGE</div>
                <div className="text-xl sm:text-2xl font-bold text-white mt-1">400V / 800V DC</div>
                <div className="text-xs text-[#6DA7BF] mt-0.5">Cat 4 PLe HVIL Interlocks</div>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="text-xs font-mono text-slate-400">WELD INTEGRITY</div>
                <div className="text-xl sm:text-2xl font-bold text-white mt-1">&lt; 10 µΩ</div>
                <div className="text-xs text-[#6DA7BF] mt-0.5">4-Wire Kelvin Busbar Check</div>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="text-xs font-mono text-slate-400">TIM DISPENSING</div>
                <div className="text-xl sm:text-2xl font-bold text-white mt-1">±1.0% Ratio</div>
                <div className="text-xs text-[#6DA7BF] mt-0.5">Closed-Loop 3D Profilometry</div>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="text-xs font-mono text-slate-400">DRY ROOM RATING</div>
                <div className="text-xl sm:text-2xl font-bold text-white mt-1">-50 °C Td</div>
                <div className="text-xs text-[#6DA7BF] mt-0.5">ATEX Zone 2 / DSEAR Purge</div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            2. EV BATTERY STANDARDS TRUST BAR
            ========================================================================= */}
        <section className="py-6 bg-[#0C121C] border-y border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-6 text-xs text-slate-400">
              <div className="flex items-center gap-2 font-mono text-slate-300">
                <ShieldAlert className="w-4 h-4 text-[#6DA7BF]" />
                <span>STANDARDS &amp; DIRECTIVES:</span>
              </div>
              <div className="flex flex-wrap items-center gap-6 sm:gap-8 font-semibold">
                <span className="text-slate-200">ISO 6469-3 (Electric Vehicle Electrical Safety)</span>
                <span className="text-slate-200">UN 38.3 (Transport Testing)</span>
                <span className="text-slate-200">IATF 16949 / EU Battery Passport</span>
                <span className="text-slate-200">BS EN ISO 13849-1 (Cat 4 PLe)</span>
                <span className="text-slate-200">DSEAR / ATEX Zone 2 (Electrolyte Off-Gas)</span>
                <span className="text-slate-200">UL 2580 / ECE R100 Rev 2</span>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            3. THE CRITICAL BOTTLENECKS IN EV BATTERY MANUFACTURING
            ========================================================================= */}
        <section className="py-20 bg-[#070D16]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Battery Manufacturing Challenges
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                High Voltage, Thermal Runaway &amp; Precision Micro-Joining Bottlenecks
              </h2>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-light">
                As the UK and Europe accelerate gigafactory capacity and commercial vehicle electrification, battery pack assembly lines face unmatched engineering hurdles. Combining volatile electrochemical energy with 800V DC potentials requires zero-defect assembly automation. A single defective busbar weld or void in the thermal interface paste can trigger irreversible thermal runaway or pack failure.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-cyan-500/30 hover:border-cyan-500/60 transition-all">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-4">
                  <Zap className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">High-Voltage Shock &amp; Arc Flash</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  As modules are mechanically wired in series, open live circuits quickly exceed 400V to 800V DC. Uncontrolled contact or insulation breakdown presents lethal electrical shock and severe arc flash hazards, requiring automated robotic isolation and interlocked test enclosures.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-amber-500/30 hover:border-amber-500/60 transition-all">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-4">
                  <Flame className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Thermal Runaway &amp; Gas Ejection</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Punctured pouch cells, internal micro-shorts during compression, or localized laser overheating can initiate cell venting and toxic HF gas release. Assembly cells must integrate rapid off-gas sensors, emergency extraction dump gates, and inert fire suppression.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-emerald-500/30 hover:border-emerald-500/60 transition-all">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4">
                  <Binary className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Strict Digital Battery Passport Rules</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  The European Union Battery Regulation and OEM PPAP requirements mandate 100% cradle-to-grave genealogy. Every individual cell serial number, laser weld energy signature, Hipot dielectric leakage curve, and BMS calibration profile must be permanently recorded and searchable.
                </p>
              </div>
            </div>

            {/* Architecture Comparison Table */}
            <div className="mt-14 rounded-2xl bg-[#0C121C] border border-white/10 overflow-hidden">
              <div className="p-6 bg-white/[0.02] border-b border-white/10">
                <h3 className="text-lg font-bold text-white">
                  Manual / Semi-Automated Bench Setup vs MASK Automated EV Pack Line Architecture
                </h3>
                <p className="text-xs text-slate-400 font-light mt-1">
                  How our integrated industrial automation overcomes quality risks, tact-time limits, and safety liabilities.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-[#070D16] text-slate-400 font-mono uppercase tracking-wider text-[11px] border-b border-white/10">
                    <tr>
                      <th className="py-4 px-6">Process Stage</th>
                      <th className="py-4 px-6">Manual / Semiautomatic Production</th>
                      <th className="py-4 px-6 text-[#6DA7BF]">MASK Automated EV Assembly Architecture</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Cell Grading &amp; Sorting</td>
                      <td className="py-4 px-6 text-slate-400">Manual probe application; batch averages written on paper sheets. High human error.</td>
                      <td className="py-4 px-6 text-emerald-300">Automated robotic OCV/AC-IR Kelvin station (±0.1mV / ±0.01mΩ) with instant 2D DataMatrix barcode binding.</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Busbar Joining</td>
                      <td className="py-4 px-6 text-rose-300">Manual TIG welding or ultrasonic hand fixtures. Inconsistent spatter and tab heat damage.</td>
                      <td className="py-4 px-6 text-emerald-300">Galvo-scanner fiber laser welding with wobble path control, real-time pyrometer keyhole depth feedback.</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">TIM Dispensing</td>
                      <td className="py-4 px-6 text-slate-400">Manual cartridge caulking gun. Uneven bead thickness and critical trapped air pockets.</td>
                      <td className="py-4 px-6 text-white">Closed-loop 2K volumetric gear pumps, automated servo robotic rastering, and 3D laser profilometry inspection.</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">High-Voltage Hipot Safety</td>
                      <td className="py-4 px-6 text-rose-300">Manual test leads applied by technicians. Lethal 800V shock risk during isolation faults.</td>
                      <td className="py-4 px-6 text-emerald-300">Automated pneumatic bed-of-nails docking chamber with Cat 4 PLe HVIL interlocks, automated discharge relays.</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Cooling Jacket Leak Check</td>
                      <td className="py-4 px-6 text-slate-400">Water bubble tank or simple air pressure drop. Misses micro-leaks below 1 mbar.</td>
                      <td className="py-4 px-6 text-white">Automated helium mass spectrometer chamber testing down to 1x10^-5 mbar·l/s before pack closing.</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-white">Genealogy &amp; Traceability</td>
                      <td className="py-4 px-6 text-slate-400">Disjointed spreadsheets or paper travelers. Inadequate for OEM IATF 16949 audits.</td>
                      <td className="py-4 px-6 text-white">Full digital battery passport generation via OPC UA / SQL: 100% weld curves, test values, and component batch IDs.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            4. FIVE ENGINEERING PILLARS OF MASK BATTERY AUTOMATION
            ========================================================================= */}
        <section className="py-20 bg-[#0A101A] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-16">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Engineering Discipline
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Five Engineering Pillars of EV Battery Pack &amp; Module Automation
              </h2>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-light">
                From incoming prismatic cell testing to final 800V DC end-of-line verification, our control architectures ensure cycle time efficiency, millivolt-level accuracy, and complete operator protection:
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
                      Automated Cell Grading, Polarity Vision &amp; Precision Servo Stacking
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Prior to stacking, cells must be graded to ensure matched internal impedance and uniform capacity degradation across the vehicle lifetime. Our automated cells utilize high-speed pneumatic Kelvin probes to measure Open Circuit Voltage (OCV) to ±0.1 mV and AC Internal Resistance (AC-IR at 1 kHz) to ±0.01 mΩ. Machine vision verifies terminal polarity before robotic pick-and-place systems stack cells with aerogel/mica thermal barriers, applying closed-loop servo compression to target kilonewtons prior to PET or steel side-banding.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>OCV (±0.1 mV) &amp; AC-IR (±0.01 mΩ) 4-Wire Testing</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Machine Vision 2D Barcode &amp; Polarity Validation</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Closed-Loop Servo Stacking Compression (±50 N)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Automated Thermal Insulation / Aerogel Placement</span>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">CELL SORTING SPECS</div>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">OCV Precision</span>
                      <span className="font-bold text-emerald-400">±0.1 mV Digital</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">AC-IR Frequency</span>
                      <span className="font-bold text-white">1 kHz Standard</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Cycle Time</span>
                      <span className="font-bold text-white">&lt; 2.5s per Cell</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Cell Formats</span>
                      <span className="font-bold text-white">Prismatic, Pouch, 4680</span>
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
                      Laser Busbar Welding Control &amp; Real-Time Keyhole Pyrometry
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Joining high-conductivity copper busbars to aluminium cell terminals requires exceptional energy control to prevent brittle intermetallic compound formation. MASK synchronizes multi-axis robot motion with 4kW to 6kW single-mode fiber lasers and galvanometer scanning heads. We execute high-frequency wobble patterns while coaxial optical pyrometers sample keyhole light emissions at 100 kHz, instantly flagging voids, spatter, or incomplete penetration.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Galvanometer Scanner &amp; Robot Motion Synchronisation</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>High-Frequency Wobble Geometry (Cu-to-Al Joining)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Coaxial 100 kHz Photodiode / Pyrometer Weld Quality</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Fume Extraction &amp; Laser Class 1 Interlocked Cells</span>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">LASER PROCESS STATS</div>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Laser Source</span>
                      <span className="font-bold text-white">4kW to 6kW Fiber</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Sampling Rate</span>
                      <span className="font-bold text-emerald-400">100 kHz Pyrometry</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Post-Weld Triangulation</span>
                      <span className="font-bold text-white">3D Laser Bead Scan</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Joint Resistance</span>
                      <span className="font-bold text-white">&lt; 10 µΩ (Micro-Ohm)</span>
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
                      Closed-Loop 2K Thermal Interface Material (TIM) Dispensing
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Efficient heat rejection to the liquid cold plate depends entirely on void-free thermal interface material. MASK integrates closed-loop servo-driven dual-component (2K) volumetric metering systems. As the robot applies thermal paste in programmed raster patterns, coaxial or trailing 3D laser profilometers verify bead width, height, and continuity in real time, preventing trapped air pockets that cause localized thermal hot spots.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Volumetric Gear Metering with Dynamic Ratio Control</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Automatic Viscosity &amp; Temperature Conditioning</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Real-Time 3D Laser Bead Profilometry &amp; Gap Inspection</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Automated Nozzle Purging &amp; Needle Tip Calibration</span>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">DISPENSING CONTROLS</div>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Mix Ratio Tolerance</span>
                      <span className="font-bold text-emerald-400">±1.0% Stoichiometric</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Bead Height Accuracy</span>
                      <span className="font-bold text-white">±0.1 mm Optical</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Viscosity Range</span>
                      <span className="font-bold text-white">Up to 2,000,000 mPa·s</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Air Pocket Detection</span>
                      <span className="font-bold text-white">100% Automated</span>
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
                      5kV Dielectric Hipot, Insulation Resistance &amp; Low-Resistance Verification
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Prior to pack sealing, safety-critical electrical testing verifies dielectric isolation between high-voltage busbars and the grounded aluminium tray/cooling plate. Our automated test stations apply up to 5 kV DC dielectric withstand (Hipot) testing, measuring leakage currents down to microampere thresholds. We verify insulation resistance (&gt;100 MΩ at 1,000V DC) and ground bond continuity (&lt;100 mΩ at 25A) in a fully interlocked safety enclosure.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>5 kV DC Dielectric Withstand (Hipot) Test Enclosures</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Insulation Resistance (&gt; 100 MΩ at 1,000V) Testing</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>4-Wire Kelvin Busbar Micro-Ohm Resistance Checks</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Automatic Capacitive Discharge Relays Before De-latch</span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Link
                      href="/blog/safety-plc-vs-safety-relay-iso-13849-guide/"
                      className="text-xs font-semibold text-[#6DA7BF] hover:underline inline-flex items-center gap-1.5"
                    >
                      Read our guide on Fail-Safe PLC Architectures &amp; ISO 13849 Cat 4 PLe <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">ELECTRICAL SAFETY TEST</div>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Hipot Voltage</span>
                      <span className="font-bold text-white">Up to 5,000 V DC</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Leakage Threshold</span>
                      <span className="font-bold text-emerald-400">&lt; 1 mA Limit</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Ground Continuity</span>
                      <span className="font-bold text-white">&lt; 100 mΩ @ 25 A</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Safety Interlock</span>
                      <span className="font-bold text-white">Cat 4 PLe Trapped Key</span>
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
                      BMS Programming, Helium Leak Testing &amp; Dry Room Control Systems
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Final pack closure requires end-of-line (EOL) functional verification. We engineer bed-of-nails pogo-pin docking stations for automated Battery Management System (BMS) firmware flashing over CAN FD / Automotive Ethernet, validating contactor sequencing, pre-charge circuit timing, and cell balancing telemetry. Simultaneously, automated helium mass spectrometers verify cooling circuit hermeticity, while custom stainless ATEX Zone 2 panels regulate dry room HVAC and emergency Novec 1230 fire suppression.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>BMS Flashing &amp; Communication Validation (CAN FD / LIN)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Helium Mass Spectrometer Cold Plate Leak Testing</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>-50 °C Dew Point Dry Room &amp; ATEX Zone 2 Panel Builds</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Digital Battery Passport Cloud / MES Archiving</span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Link
                      href="/blog/atex-dsear-hazardous-area-control-panel-design-guide/"
                      className="text-xs font-semibold text-[#6DA7BF] hover:underline inline-flex items-center gap-1.5"
                    >
                      Read our guide on ATEX &amp; DSEAR Hazardous Area Control Panel Design <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider">EOL TESTING STATS</div>
                  <div className="text-sm text-slate-300 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Communication</span>
                      <span className="font-bold text-white">CAN FD / Automotive Eth</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Leak Rate Sensitivity</span>
                      <span className="font-bold text-emerald-400">1x10^-5 mbar·l/s</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-slate-400">Fire Suppression</span>
                      <span className="font-bold text-white">Novec 1230 Interlocked</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Genealogy Export</span>
                      <span className="font-bold text-white">SQL / JSON Battery Passport</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            5. TECHNICAL COMPARISON: PRISMATIC VS POUCH VS CYLINDRICAL (4680)
            ========================================================================= */}
        <section className="py-20 bg-[#070D16]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Cell Geometry Engineering
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Prismatic vs Pouch vs Cylindrical (4680) Assembly Configurations
              </h2>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-light">
                Automation requirements vary substantially depending on the selected cell form factor. MASK engineers tooling and software architectures tailored to all three core EV formats:
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0C121C]">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-[#070D16] text-slate-400 font-mono uppercase tracking-wider text-[11px] border-b border-white/10">
                  <tr>
                    <th className="py-4 px-6">Process Parameter</th>
                    <th className="py-4 px-6 text-white">Prismatic Hard-Case Cells</th>
                    <th className="py-4 px-6 text-white">Pouch Cells (Laminate)</th>
                    <th className="py-4 px-6 text-[#6DA7BF]">Cylindrical 4680 / 21700 Cells</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Cell Stacking &amp; Compression</td>
                    <td className="py-4 px-6">Robotic pick-and-place with servo-driven end-plate clamping (2 kN to 6 kN force)</td>
                    <td className="py-4 px-6">Delicate vacuum gripper transfer into plastic cassette frames with foam spacers</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">High-speed continuous rotary honeycomb matrix pocket insertion</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Terminal Alignment</td>
                    <td className="py-4 px-6">Rigid top terminal posts; machine vision offsets for laser scanner focus</td>
                    <td className="py-4 px-6">Flexible foil tabs; requires automated mechanical clamping before ultrasonic/laser weld</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">Direct tabless end-cap laser welding or wire bonding to current collectors</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Thermal Interface Dispensing</td>
                    <td className="py-4 px-6">Bottom plate 2K gap filler dispensing; high thermal conductivity (2 to 3 W/m·K)</td>
                    <td className="py-4 px-6">Intercalated cooling fin thermal paste or side-mounted cold plate channels</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">Intrusion potting / polyurethane structural foam injection around cell bodies</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Critical Quality Risk</td>
                    <td className="py-4 px-6">Terminal weld penetration damaging internal jelly roll seals; case deformation</td>
                    <td className="py-4 px-6">Foil tab tearing, pouch seal delamination, and puncture during compression</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">Uneven current distribution across hundreds of parallel connections</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold text-white">Standard MASK Architecture</td>
                    <td className="py-4 px-6">Rockwell GuardLogix + Trumpf 4kW Fiber Laser + Beckhoff EtherCAT measurement</td>
                    <td className="py-4 px-6">Siemens S7-1500F + Fanuc SCARA/6-Axis + Schunk vacuum handling</td>
                    <td className="py-4 px-6 text-[#6DA7BF]">Siemens Simatic F-CPU + Festo high-speed pneumatic matrix + Cognex vision</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* =========================================================================
            6. HARDWARE & GIGAFACTORY AUTOMATION PLATFORMS
            ========================================================================= */}
        <section className="py-20 bg-[#0A101A] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Tier 1 Industrial Hardware
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Built Upon Trusted Automotive &amp; Battery Automation Systems
              </h2>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-light">
                We engineer control systems complying with BS EN 60204-1 and ISO 13849-1, deployed on the hardware platforms specified by leading European battery gigafactories and automotive OEMs:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/50 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-semibold bg-[#6DA7BF]/20 text-[#6DA7BF] border border-[#6DA7BF]/30">
                    AUTOMOTIVE OEM
                  </span>
                  <Cpu className="w-5 h-5 text-[#6DA7BF]" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Rockwell Allen-Bradley GuardLogix</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed mb-4">
                  GuardLogix 5580 safety controllers, Point Guard I/O, Kinetix 5700 multi-axis servo drives, and CIP Safety over EtherNet/IP for robotic assembly and dispensing coordination.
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
                    EUROPEAN GIGAFACTORY
                  </span>
                  <Cpu className="w-5 h-5 text-emerald-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Siemens S7-1500F &amp; TIA Portal</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed mb-4">
                  SIMATIC S7-1500F fail-safe CPUs with ET 200SP Safety, Sinamics S120 drives, PROFIsafe, and integrated WinCC Unified HMIs with encrypted recipe management.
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
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                    ULTRA-FAST LASER &amp; I/O
                  </span>
                  <Workflow className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Beckhoff TwinCAT 3 &amp; EtherCAT</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed mb-4">
                  PC-based industrial controllers with sub-millisecond EtherCAT cycle times for direct galvanometric laser scanner sync, pyrometer sampling, and high-speed vision.
                </p>
                <Link
                  href="/systems-integration/"
                  className="text-xs font-semibold text-cyan-400 hover:underline inline-flex items-center gap-1.5"
                >
                  Systems Integration Services <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            7. 5-STAGE BATTERY AUTOMATION PROJECT LIFECYCLE
            ========================================================================= */}
        <section className="py-20 bg-[#070D16]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-16">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Turnkey Project Delivery
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Our 5-Stage Battery Line Design &amp; Commissioning Workflow
              </h2>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-light">
                Bringing an EV pack assembly line from CAD concept to validated production requires stringent stage-gate rigor:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 relative">
                <div className="text-2xl font-mono font-bold text-[#6DA7BF] mb-2">01</div>
                <h3 className="text-base font-bold text-white mb-1">Process FMEA &amp; Safety Audit</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Design review of high-voltage hazard zones, thermal runaway venting scenarios, ISO 6469-3 electrical safety requirements, and dry room environmental loads.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 relative">
                <div className="text-2xl font-mono font-bold text-[#6DA7BF] mb-2">02</div>
                <h3 className="text-base font-bold text-white mb-1">EPLAN Schematics &amp; Build</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Bespoke panel design to BS EN 60204-1, Class 1 Div 2 / ATEX Zone 2 purge enclosures, segregated high-voltage bus ducts, and in-house FAT staging.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 relative">
                <div className="text-2xl font-mono font-bold text-[#6DA7BF] mb-2">03</div>
                <h3 className="text-base font-bold text-white mb-1">PLC, Robot &amp; Laser Code</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Fail-safe PLC programming (Cat 4 PLe), multi-axis robot motion paths, galvo scanner wobble routines, and closed-loop TIM dispensing algorithms.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 relative">
                <div className="text-2xl font-mono font-bold text-[#6DA7BF] mb-2">04</div>
                <h3 className="text-base font-bold text-white mb-1">Dry Room Installation</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Clean-dry room mechanical and electrical rigging, laser class enclosure light curtain integration, helium chamber installation, and field bus commissioning.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 relative">
                <div className="text-2xl font-mono font-bold text-[#6DA7BF] mb-2">05</div>
                <h3 className="text-base font-bold text-white mb-1">PPAP &amp; Battery Passport Sign-Off</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Gauge R&amp;R validation on OCV/AC-IR and Hipot stations, destructive weld peel testing correlation, MES digital passport integration, and CE/UKCA marking.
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
                Engineering Guidance
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                EV Battery Pack Automation Questions Answered
              </h2>
              <p className="text-slate-400 text-sm mt-3 font-light">
                Expert answers on laser welding parameters, high-voltage Hipot safety interlocks, and dry room panel standards.
              </p>
            </div>

            <div className="space-y-4">
              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>How do MASK control systems handle high-voltage electrical safety during module assembly?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  During module stacking and busbar attachment, voltages accumulate rapidly up to 800V DC. We engineer safety circuits to BS EN ISO 13849-1 Cat 4 PLe with dual monitored High-Voltage Interlock Loops (HVIL), isolated ceramic test beds, automatic grounding discharge relays, Class 0/00 insulated end-effectors on transfer robots, and optical light curtains interlocked with high-voltage test gates.
                </div>
              </details>

              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>What sensing methods verify busbar weld integrity on copper-to-aluminium joints?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Welding dissimilar metals (copper busbars to aluminium cell terminals) requires sub-millisecond process feedback. We integrate real-time optical pyrometers and coaxially mounted camera sensors measuring keyhole emission spectra, followed by automated 3D laser line triangulation for weld bead geometry and 4-wire Kelvin micro-ohmmeter contact resistance checks under 10 micro-ohms.
                </div>
              </details>

              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>How is thermal interface material (TIM) dispensing controlled and inspected?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  We control dual-component (2K) volumetric gear metering pumps via closed-loop servo drives, maintaining an exact stoichiometric mix ratio and temperature. As the robotic dispensing head travels, high-speed 3D laser profilometers inspect bead height, width, volume, and continuity to eliminate air bubbles that could create hot spots between battery cells and the liquid cold plate.
                </div>
              </details>

              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>What environmental controls are required for dry room battery automation panels?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Dry rooms operate at extremely low dew points (-40 deg C to -50 deg C), which can degrade conventional electrical insulation and dry out pneumatic seals. We build sealed stainless-steel control enclosures with specialized dry-air purge systems, desiccated air seals, ATEX/DSEAR Zone 2 rated components for volatile electrolyte exposure, and inert gas fire suppression interlocks.
                </div>
              </details>

              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>How is individual cell and module genealogy tracked for battery passport compliance?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Every incoming cell is scanned via 2D DataMatrix barcode during OCV/AC-IR grading. The automation platform binds cell serial numbers, open circuit voltage, internal resistance, laser weld parameters, Hipot dielectric leakage, and TIM bead profiles into a structured JSON/SQL record, delivering complete digital battery passport traceability compliant with EU regulations and IATF 16949.
                </div>
              </details>

              <details className="group rounded-2xl bg-[#0C121C] border border-white/10 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
                <summary className="flex items-center justify-between cursor-pointer text-white font-bold text-base hover:text-[#6DA7BF] transition-colors">
                  <span>Can MASK integrate automated helium leak testing for battery pack liquid cooling jackets?</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Yes. We engineer automated vacuum chamber and sniffer test interfaces using helium mass spectrometry. The cooling jacket is evacuated, charged with helium tracer gas, and monitored down to 1x10^-5 mbar litres per second to guarantee that ethylene-glycol coolant can never escape into high-voltage electrical compartments.
                </div>
              </details>
            </div>
          </div>
        </section>

        {/* =========================================================================
            9. EXPLORE RELATED AUTOMOTIVE & ENERGY STORAGE SOLUTIONS
            ========================================================================= */}
        <section className="py-20 bg-[#070D16] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Connected Systems
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Explore More Automotive &amp; Battery Automation Systems
              </h2>
              <p className="text-slate-400 text-sm mt-3 font-light">
                Discover our specialized control architectures across the automotive, battery storage, and hazardous area sectors:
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
                href="/industries/automotive-press-line-automation/"
                className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/60 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono text-[#6DA7BF] mb-2">AUTOMOTIVE PRESSES</div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#6DA7BF] transition-colors mb-2">
                    Press Line Automation
                  </h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    BS EN ISO 16092 dual-monitored clutch/brake valves, servo roll feed synchronization, and stroke-by-stroke tonnage envelopes.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 text-xs font-semibold text-[#6DA7BF] flex items-center justify-between">
                  <span>Explore Press Automation</span>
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
                    ATEX &amp; DSEAR Panel Design
                  </h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    Engineering guide to Zone 1 and Zone 2 hazardous areas, purging systems (Ex p), and battery dry room explosion safety.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 text-xs font-semibold text-[#6DA7BF] flex items-center justify-between">
                  <span>Read ATEX Guide</span>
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
                  Scale Your EV Battery Pack Assembly with Turnkey Automation
                </h2>
                <p className="text-slate-300 text-sm sm:text-base mt-4 font-light leading-relaxed">
                  Whether you need automated laser busbar welding, 5kV Hipot electrical safety test enclosures, closed-loop 2K TIM dispensing, or dry room control panels, MASK delivers validated industrial automation engineered to automotive OEM and gigafactory standards.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-8">
                  <Link
                    href="/contact/"
                    className="px-8 py-4 rounded-xl bg-[#6DA7BF] text-[#070D16] font-bold text-xs uppercase tracking-wider hover:bg-[#8ec2d8] transition-all text-center flex items-center justify-center gap-2 shadow-lg shadow-[#6DA7BF]/20"
                  >
                    <span>Request Battery Automation Consultation</span>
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
                    <span>High-voltage 800V Cat 4 PLe safety</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    <span>Digital battery passport traceability</span>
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
