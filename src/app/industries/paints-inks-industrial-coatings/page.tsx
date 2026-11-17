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
  ChevronRight,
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
  Droplets,
  RotateCw,
  FileCheck2,
  ShieldCheck,
  RefreshCw,
  Wind,
  Pipette,
  Check,
  X,
  HelpCircle,
  Clock,
  Calendar,
  Building2,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'Paints & Coatings Automation UK | MASK Controls',
  description: 'ATEX Zone 1 & DSEAR automation for UK paint, resin, and coatings plants. Hazardous solvent batching, explosion-proof MCCs, and SIL-rated safety.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/paints-inks-industrial-coatings/',
  },
  openGraph: {
    title: 'Paints & Coatings Automation UK | MASK Controls',
    description: 'ATEX Zone 1 & DSEAR automation for UK paint, resin, and coatings plants. Hazardous solvent batching, explosion-proof MCCs, and SIL-rated safety.',
    url: 'https://maskcontrols.com/industries/paints-inks-industrial-coatings/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/paints-inks-industrial-coatings.jpg',
        width: 1200,
        height: 675,
        alt: 'Paints, resins, coatings and industrial printing inks automated ATEX manufacturing facility',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Paints & Coatings Automation UK | MASK Controls',
    description: 'ATEX Zone 1 & DSEAR automation for UK paint, resin, and coatings plants. Hazardous solvent batching, explosion-proof MCCs, and SIL-rated safety.',
    images: ['https://maskcontrols.com/images/paints-inks-industrial-coatings.jpg'],
  },
};

/* =========================================================================
   STRUCTURED DATA (JSON-LD)
   ========================================================================= */
const jsonLdBreadcrumb = {
  '@context': 'https://schema.org',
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
      name: 'Paints, Resins & Industrial Coatings',
      item: 'https://maskcontrols.com/industries/paints-inks-industrial-coatings/',
    },
  ],
};

const jsonLdService = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Paints, Resins & Industrial Coatings Automation',
  provider: {
    '@type': 'Organization',
    name: 'MASK Control Systems Ltd',
    url: 'https://maskcontrols.com/',
    telephone: '+44 7412 999343',
    logo: 'https://maskcontrols.com/images/mask-logo.png',
  },
  description: 'Turnkey ATEX Zone 1 and DSEAR compliant automation systems for UK paint, industrial resin, printing ink, and surface coatings manufacturing facilities.',
  areaServed: {
    '@type': 'Country',
    name: 'United Kingdom',
  },
  serviceType: 'Industrial Process Automation & Control Systems',
};

const jsonLdFaq = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What ATEX protection methods are used for control panels in paint manufacturing?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'In ATEX Zone 1 and Zone 2 solvent environments, MASK Control Systems utilizes Ex d flameproof cast enclosures for heavy power components, Ex p positive-pressure purged cabinets with continuous inert gas/air purging, and segregated Ex i intrinsic safety barriers for digital and analog instrumentation in vapor zones.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does an Ex p pressurized cabinet protect automation electronics in solvent areas?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'An Ex p enclosure maintains a continuous positive internal pressure relative to the surrounding room using clean dry air or nitrogen. Before power is energized, an automated pre-purge cycle flushes any residual solvent vapors. If internal pressure drops below statutory thresholds, power is automatically and safely disconnected.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can MASK automation systems manage automated pigging pipeline cleanouts?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Our PLC systems automate complete sanitary and chemical pigging sequences: launching foam or magnetic pigs via propellant air/nitrogen, tracking pig velocity via magnetic proximity sensors, verifying full pipe cleanout, and safely recovering solvent residues without manual intervention.',
      },
    },
    {
      '@type': 'Question',
      name: 'What safety interlocks are legally mandatory under DSEAR 2002 for solvent addition?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Under the Dangerous Substances and Explosive Atmospheres Regulations (DSEAR 2002), mandatory controls include static grounding verification interlocks, vessel nitrogen blanketing confirmation, mixer speed interlocks preventing agitation before minimum liquid submersion, and automated solvent shut-off valves linked to LEL gas detectors.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do high-shear disperser VFDs prevent motor overheating in hazardous zones?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We integrate certified Ex d / Ex eb variable speed motors equipped with dual embedded PTC thermistors and force-ventilated auxiliary explosion-proof cooling fans. Our PLC logic actively tracks drive thermal curves and adjusts agitation RPM dynamically as viscosity rises during pigment dispersion.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does MASK Control Systems supply full DSEAR and ATEX compliance documentation?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Every project includes comprehensive EPLAN electrical schematics, intrinsic safety loop calculation sheets, hazardous area equipment certificates, ignition risk assessments, and Operation & Maintenance (O&M) manuals satisfying UK HSE inspectorate standards.',
      },
    },
  ],
};

export default function PaintsInksIndustrialCoatingsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdService) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />

      <main className="min-h-screen bg-[#070D16] text-slate-200">
        {/* =========================================================================
            BREADCRUMB NAVIGATION (STICKY BRANDED BAR)
            ========================================================================= */}
        <nav aria-label="Breadcrumb" className="border-b border-white/10 bg-[#0C121C]/60 backdrop-blur-md sticky top-0 z-30">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center gap-2 text-xs text-slate-400">
            <Link href="/" className="hover:text-[#6DA7BF] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <Link href="/industries/" className="hover:text-[#6DA7BF] transition-colors">
              Industries
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-white font-medium truncate">Paints, Resins &amp; Industrial Coatings</span>
          </div>
        </nav>

        {/* =========================================================================
            HERO HEADER SECTION
            ========================================================================= */}
        <section className="relative pt-12 pb-14 border-b border-white/10 bg-gradient-to-b from-[#0C121C] via-[#070D16] to-[#070D16] overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#6DA7BF]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#6DA7BF]/15 text-[#6DA7BF] border border-[#6DA7BF]/30 flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                ATEX Zone 1 &amp; Zone 2 Process Control
              </span>
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                DSEAR 2002 &amp; BS EN 60079
              </span>
            </div>

            {/* H1 Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.15] mb-6">
              Paints, Resins &amp; Industrial Coatings Automation: ATEX Zone 1 Batching &amp; Hazardous Process Control
            </h1>

            {/* Sub-headline */}
            <p className="text-lg sm:text-xl text-slate-300 font-light leading-relaxed max-w-4xl mb-8">
              Turnkey process automation, explosion-proof control panels, and precision solvent batching for UK manufacturers of industrial paints, synthetic resins, specialized coatings, and solvent-based printing inks. Engineered for strict DSEAR 2002 compliance, automated pigging pipeline cleanouts, and zero VOC release.
            </p>

            {/* Meta Information Bar */}
            <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm text-slate-400 border-t border-white/10 pt-6">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#6DA7BF]" />
                <span>Sector: Chemical &amp; Hazardous Coatings</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#6DA7BF]" />
                <span>16 min read</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#6DA7BF]" />
                <span>Ex d, Ex p, Ex i &amp; SIL 2 Certified</span>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            CONTENT BODY CONTAINER
            ========================================================================= */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20">
          
          {/* Main Featured Image with Caption Overlay */}
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 mb-12 shadow-2xl bg-[#0C121C]">
            <Image
              src="/images/paints-inks-industrial-coatings.jpg"
              alt="Paints, resins, coatings and industrial printing inks automated ATEX manufacturing facility"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070D16]/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 text-xs text-slate-300 font-light bg-black/60 backdrop-blur-md p-3.5 rounded-xl border border-white/10">
              Figure 1: High-integrity ATEX Zone 1 batch mixing facility featuring 316L stainless vessels, explosion-proof agitators, automated solvent manifold piping, and wall-mounted Ex d/Ex p control enclosures.
            </div>
          </div>

          {/* Executive Overview Box */}
          <div className="mb-14 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#0C121C] to-[#121B2A] border-2 border-[#6DA7BF]/40 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#6DA7BF]/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-6 h-6 text-[#6DA7BF]" />
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Executive Overview: The Automation Imperative in Coatings &amp; Resins
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-200 font-normal leading-relaxed mb-4">
              Manufacturing industrial coatings, architectural paints, synthetic alkyd/epoxy resins, and high-speed packaging inks requires handling large volumes of volatile flammable solvents, including toluene, xylene, methyl ethyl ketone (MEK), and acetone. Under the UK <strong>Dangerous Substances and Explosive Atmospheres Regulations (DSEAR 2002)</strong>, plant operators face rigorous statutory mandates to eliminate ignition sources, prevent vapor accumulation, and ensure verifiable static bonding.
            </p>
            <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
              MASK Control Systems Ltd designs, builds, and commissions turnkey ATEX-certified electrical control panels and SCADA architectures specifically for hazardous processing environments. By combining pressurized Ex p enclosures, galvanic intrinsic safety barriers, high-precision Coriolis flow metering, automated pigging cleanout, and ISA-88 recipe batching, we help UK coatings manufacturers eliminate human weighing errors, slash batch cycle times by 35%, and maintain unquestioned regulatory compliance.
            </p>
          </div>

          {/* 6 Strategic Engineering Pillars */}
          <section className="mb-14 scroll-mt-20">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-6 flex items-center gap-3">
              <Cpu className="w-6 h-6 text-[#6DA7BF]" />
              6 Core Automation Engineering Pillars for Coatings Plants
            </h2>

            <div className="space-y-6">
              
              {/* Pillar 1 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-[#6DA7BF]/15 border border-[#6DA7BF]/30 text-[#6DA7BF] font-bold flex items-center justify-center text-sm">
                    1
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    ATEX Zone 1 &amp; Zone 2 Enclosure Engineering (BS EN 60079)
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Installing automation hardware inside classified flammable atmospheres requires distinct protection concepts. MASK Control Systems designs hybrid multi-protection control suites integrating:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs font-mono">
                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                    <span className="font-bold text-[#6DA7BF] block">Ex d (Flameproof)</span>
                    <span className="text-slate-400">Heavy cast aluminum or cast iron housing contactors, circuit breakers, and high-energy switchgear without propagating internal sparks.</span>
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                    <span className="font-bold text-[#6DA7BF] block">Ex p (Pressurized Purge)</span>
                    <span className="text-slate-400">Overpressured stainless cabinets housing standard PLCs and HMIs with continuous clean air/nitrogen purge and automatic low-pressure disconnects.</span>
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                    <span className="font-bold text-[#6DA7BF] block">Ex i (Intrinsic Safety)</span>
                    <span className="text-slate-400">Galvanic isolators and zener barriers limiting electrical and thermal energy entering Zone 0/1 vessels via sensors and solenoids.</span>
                  </div>
                </div>
              </div>

              {/* Pillar 2 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-[#6DA7BF]/15 border border-[#6DA7BF]/30 text-[#6DA7BF] font-bold flex items-center justify-center text-sm">
                    2
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    High-Shear Disperser &amp; Explosion-Proof Agitator Motor Control
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  High-speed cowles dispersers and heavy anchor scrapers generate massive frictional heat during pigment grinding. We deploy Variable Frequency Drives (VFDs) paired with certified Ex d IIB+H2 T4 explosion-proof motors equipped with PTC thermistor monitoring. The PLC automatically modulates impeller RPM based on instantaneous motor torque and product temperature, preventing paint batch boiling and thermal degradation.
                </p>
              </div>

              {/* Pillar 3 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-[#6DA7BF]/15 border border-[#6DA7BF]/30 text-[#6DA7BF] font-bold flex items-center justify-center text-sm">
                    3
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    Precision Solvent Dosing, Mass Metering &amp; Pigging Pipeline Systems
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Eliminate dangerous manual drum decanting. Our automated dosing skids incorporate intrinsically safe Coriolis mass flowmeters providing sub-0.1% dosing precision directly from bulk solvent tank farms into reaction kettles. Between color batches, our automated pipeline pigging system uses compressed nitrogen to drive silicone pigs through transfer lines, recovering 99.5% of product residue and reducing solvent wash volumes by over 80%.
                </p>
              </div>

              {/* Pillar 4 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-[#6DA7BF]/15 border border-[#6DA7BF]/30 text-[#6DA7BF] font-bold flex items-center justify-center text-sm">
                    4
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    DSEAR Static Bonding Interlocks &amp; Nitrogen Blanketing
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Static discharge is the leading cause of solvent fires in paint factories. Our control panels integrate certified continuous ground monitoring clamps (e.g. Newson Gale) with hardwired SIL 2 permissive interlocks. Solvent inlet valves cannot actuate unless vessel grounding resistance is certified below 10 ohms and head-space nitrogen blanketing pressure is fully established.
                </p>
              </div>

              {/* Pillar 5 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-[#6DA7BF]/15 border border-[#6DA7BF]/30 text-[#6DA7BF] font-bold flex items-center justify-center text-sm">
                    5
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    ISA-88 Batch Recipe Automation &amp; Color Tint Repeatability
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Implemented via <Link href="/siemens-plc/" className="text-[#6DA7BF] hover:underline font-medium">Siemens Simatic Batch</Link> or <Link href="/allen-bradley-plc/" className="text-[#6DA7BF] hover:underline font-medium">Rockwell FactoryTalk Batch</Link>, our systems organize production into modular ISA-88 phases (solvent pre-charge, pigment addition, high-speed dispersion, let-down resin blending, tinting, and filtration). Every addition is logged with barcode validation and timestamped electronic batch records (EBR).
                </p>
              </div>

              {/* Pillar 6 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-[#6DA7BF]/15 border border-[#6DA7BF]/30 text-[#6DA7BF] font-bold flex items-center justify-center text-sm">
                    6
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    VOC Vapor Extraction &amp; Thermal Oxidizer (RTO) Interlocks
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  To comply with Environment Agency emissions permits, extraction ventilation must remain synchronized with processing equipment. Our automation monitors LEV duct air velocity, packed-bed chemical scrubber recirculating pump flow, and burner safety interlocks on Regenerative Thermal Oxidizers (RTOs), preventing unburned VOC bypass.
                </p>
              </div>

            </div>
          </section>

          {/* Technical Specifications Table */}
          <section className="mb-14 scroll-mt-20">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-4 flex items-center gap-3">
              <FileCheck2 className="w-6 h-6 text-[#6DA7BF]" />
              ATEX &amp; Hazardous Process Control Specification Matrix
            </h2>
            <p className="text-slate-300 font-light leading-relaxed mb-6">
              Engineering standards and component specifications deployed across MASK industrial coatings control panels:
            </p>

            <div className="overflow-x-auto rounded-2xl border border-white/10 shadow-2xl mb-4 bg-[#0C121C]">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.03] text-xs font-mono uppercase tracking-wider text-slate-200">
                    <th className="p-4 sm:p-5">Engineering Parameter</th>
                    <th className="p-4 sm:p-5">Industrial Standard / Rating</th>
                    <th className="p-4 sm:p-5">MASK Engineering Execution</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-300 font-light">
                  <tr>
                    <td className="p-4 sm:p-5 font-semibold text-white">Hazardous Area Classification</td>
                    <td className="p-4 sm:p-5 text-[#6DA7BF]">ATEX Zone 1 / Zone 2 (Gases, Vapors, Mists)</td>
                    <td className="p-4 sm:p-5">Gas Groups IIA, IIB, and IIB+H2; Temp Class T3/T4</td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-semibold text-white">Panel Enclosure Concepts</td>
                    <td className="p-4 sm:p-5 text-[#6DA7BF]">Ex d (Flameproof) &amp; Ex p (Pressurized Purge)</td>
                    <td className="p-4 sm:p-5">Continuous purge controllers with automatic shutdown on pressure failure</td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-semibold text-white">Instrumentation Loops</td>
                    <td className="p-4 sm:p-5 text-[#6DA7BF]">Ex ia / Ex ib (Intrinsic Safety)</td>
                    <td className="p-4 sm:p-5">Galvanic isolators for 4-20mA pressure, RTD, and level transmitters</td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-semibold text-white">Static Grounding Protection</td>
                    <td className="p-4 sm:p-5 text-[#6DA7BF]">DSEAR 2002 &amp; CLC/TR 60079-32-1</td>
                    <td className="p-4 sm:p-5">Interlocked ground clamps with resistance verification &lt; 10 ohms</td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-semibold text-white">Functional Safety Architecture</td>
                    <td className="p-4 sm:p-5 text-[#6DA7BF]">BS EN ISO 13849-1 / IEC 61508</td>
                    <td className="p-4 sm:p-5">Failsafe Safety PLCs achieving Performance Level d/e (SIL 2/3)</td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-semibold text-white">Batch Architecture</td>
                    <td className="p-4 sm:p-5 text-[#6DA7BF]">ANSI/ISA-88.01 (S88 Standard)</td>
                    <td className="p-4 sm:p-5">Modular recipe phases with 21 CFR Part 11 compliant audit logging</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-xs text-slate-400 font-light italic">
              Table 1: Technical specification matrix for hazardous coatings process control panels built by MASK Control Systems Ltd.
            </p>
          </section>

          {/* Interactive Collapsible FAQs */}
          <section className="mb-14 scroll-mt-20">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-6 flex items-center gap-3">
              <HelpCircle className="w-6 h-6 text-[#6DA7BF]" />
              Frequently Asked Questions: Coatings &amp; Resin Automation
            </h2>

            <div className="space-y-4">
              <details className="group rounded-2xl border border-white/10 bg-[#0C121C]/60 p-6 transition-all duration-300 hover:border-white/20 open:bg-[#0C121C] open:border-[#6DA7BF]/40">
                <summary className="flex cursor-pointer items-center justify-between font-bold text-white list-none text-base sm:text-lg">
                  <span>What ATEX protection methods are used for control panels in paint manufacturing?</span>
                  <ChevronDown className="w-5 h-5 text-[#6DA7BF] transition-transform duration-300 group-open:rotate-180 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  In ATEX Zone 1 and Zone 2 solvent environments, MASK Control Systems utilizes Ex d flameproof cast enclosures for heavy power components, Ex p positive-pressure purged cabinets with continuous inert gas/air purging, and segregated Ex i intrinsic safety barriers for digital and analog instrumentation in vapor zones.
                </div>
              </details>

              <details className="group rounded-2xl border border-white/10 bg-[#0C121C]/60 p-6 transition-all duration-300 hover:border-white/20 open:bg-[#0C121C] open:border-[#6DA7BF]/40">
                <summary className="flex cursor-pointer items-center justify-between font-bold text-white list-none text-base sm:text-lg">
                  <span>How does an Ex p pressurized cabinet protect automation electronics in solvent areas?</span>
                  <ChevronDown className="w-5 h-5 text-[#6DA7BF] transition-transform duration-300 group-open:rotate-180 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  An Ex p enclosure maintains a continuous positive internal pressure relative to the surrounding room using clean dry air or nitrogen. Before power is energized, an automated pre-purge cycle flushes any residual solvent vapors. If internal pressure drops below statutory thresholds, power is automatically and safely disconnected.
                </div>
              </details>

              <details className="group rounded-2xl border border-white/10 bg-[#0C121C]/60 p-6 transition-all duration-300 hover:border-white/20 open:bg-[#0C121C] open:border-[#6DA7BF]/40">
                <summary className="flex cursor-pointer items-center justify-between font-bold text-white list-none text-base sm:text-lg">
                  <span>Can MASK automation systems manage automated pigging pipeline cleanouts?</span>
                  <ChevronDown className="w-5 h-5 text-[#6DA7BF] transition-transform duration-300 group-open:rotate-180 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  Yes. Our PLC systems automate complete sanitary and chemical pigging sequences: launching foam or magnetic pigs via propellant air/nitrogen, tracking pig velocity via magnetic proximity sensors, verifying full pipe cleanout, and safely recovering solvent residues without manual intervention.
                </div>
              </details>

              <details className="group rounded-2xl border border-white/10 bg-[#0C121C]/60 p-6 transition-all duration-300 hover:border-white/20 open:bg-[#0C121C] open:border-[#6DA7BF]/40">
                <summary className="flex cursor-pointer items-center justify-between font-bold text-white list-none text-base sm:text-lg">
                  <span>What safety interlocks are legally mandatory under DSEAR 2002 for solvent addition?</span>
                  <ChevronDown className="w-5 h-5 text-[#6DA7BF] transition-transform duration-300 group-open:rotate-180 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  Under the Dangerous Substances and Explosive Atmospheres Regulations (DSEAR 2002), mandatory controls include static grounding verification interlocks, vessel nitrogen blanketing confirmation, mixer speed interlocks preventing agitation before minimum liquid submersion, and automated solvent shut-off valves linked to LEL gas detectors.
                </div>
              </details>

              <details className="group rounded-2xl border border-white/10 bg-[#0C121C]/60 p-6 transition-all duration-300 hover:border-white/20 open:bg-[#0C121C] open:border-[#6DA7BF]/40">
                <summary className="flex cursor-pointer items-center justify-between font-bold text-white list-none text-base sm:text-lg">
                  <span>How do high-shear disperser VFDs prevent motor overheating in hazardous zones?</span>
                  <ChevronDown className="w-5 h-5 text-[#6DA7BF] transition-transform duration-300 group-open:rotate-180 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  We integrate certified Ex d / Ex eb variable speed motors equipped with dual embedded PTC thermistors and force-ventilated auxiliary explosion-proof cooling fans. Our PLC logic actively tracks drive thermal curves and adjusts agitation RPM dynamically as viscosity rises during pigment dispersion.
                </div>
              </details>

              <details className="group rounded-2xl border border-white/10 bg-[#0C121C]/60 p-6 transition-all duration-300 hover:border-white/20 open:bg-[#0C121C] open:border-[#6DA7BF]/40">
                <summary className="flex cursor-pointer items-center justify-between font-bold text-white list-none text-base sm:text-lg">
                  <span>Does MASK Control Systems supply full DSEAR and ATEX compliance documentation?</span>
                  <ChevronDown className="w-5 h-5 text-[#6DA7BF] transition-transform duration-300 group-open:rotate-180 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  Yes. Every project includes comprehensive EPLAN electrical schematics, intrinsic safety loop calculation sheets, hazardous area equipment certificates, ignition risk assessments, and Operation &amp; Maintenance (O&amp;M) manuals satisfying UK HSE inspectorate standards.
                </div>
              </details>
            </div>
          </section>

          {/* Call to Action Card */}
          <section className="my-16 p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0C121C] via-[#0E1A29] to-[#0C121C] border-2 border-[#6DA7BF]/40 shadow-2xl relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#6DA7BF]/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10 text-center max-w-2xl mx-auto space-y-6">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-[#6DA7BF]/15 text-[#6DA7BF] border border-[#6DA7BF]/30">
                <Flame className="w-4 h-4 text-amber-400" />
                Hazardous Area Engineering Specialists
              </span>
              
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                Modernize Your Coatings &amp; Resins Facility with MASK Control Systems
              </h2>
              
              <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
                Whether retrofitting an existing solvent mixing plant or engineering a turnkey ATEX Zone 1 resin reaction skid, our certified EC&amp;I engineers provide end-to-end design, panel manufacturing, and UK-wide commissioning.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                <Link
                  href="/contact/"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#6DA7BF] hover:bg-[#5b95ac] text-[#070D16] font-bold text-sm tracking-wide transition-all shadow-lg shadow-[#6DA7BF]/20 hover:scale-[1.02]"
                >
                  Request an ATEX Technical Quotation
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:+447412999343"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-white font-semibold text-sm border border-white/10 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#6DA7BF]" />
                  +44 7412 999343
                </a>
              </div>

              <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  DSEAR 2002 Certified
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  CompEx Qualified Engineers
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  100% Unlocked Code Handover
                </span>
              </div>
            </div>
          </section>

        </div>
      </main>
    </>
  );
}
