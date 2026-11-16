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
  Check,
  X,
  FileCheck2,
  ShieldCheck,
  Award,
  HelpCircle,
  Building2,
  Compass,
  Calculator,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'Bespoke Control Panel Manufacturer UK Guide | MASK',
  description: 'How to choose a bespoke control panel manufacturer in the UK. Essential engineering checklist: BS EN 61439, Form 4, FAT testing, and multi-vendor PLCs.',
  alternates: {
    canonical: 'https://maskcontrols.com/blog/how-to-choose-control-panel-manufacturer-uk/',
  },
  openGraph: {
    title: 'Bespoke Control Panel Manufacturer UK Guide | MASK',
    description: 'How to choose a bespoke control panel manufacturer in the UK. Essential engineering checklist: BS EN 61439, Form 4, FAT testing, and multi-vendor PLCs.',
    url: 'https://maskcontrols.com/blog/how-to-choose-control-panel-manufacturer-uk/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'article',
    publishedTime: '2026-11-16T10:00:00.000Z',
    authors: ['MASK Controls Engineering Team'],
    images: [
      {
        url: 'https://maskcontrols.com/images/how-to-choose-control-panel-manufacturer-uk.jpg',
        width: 1200,
        height: 630,
        alt: 'Industrial bespoke control panel manufacturing and assembly in the United Kingdom to BS EN 61439 standards',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bespoke Control Panel Manufacturer UK Guide | MASK',
    description: 'How to choose a bespoke control panel manufacturer in the UK. Essential engineering checklist: BS EN 61439, Form 4, FAT testing, and multi-vendor PLCs.',
    images: ['https://maskcontrols.com/images/how-to-choose-control-panel-manufacturer-uk.jpg'],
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
          name: 'Technical Blog',
          item: 'https://maskcontrols.com/blog/',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'How to Choose a Control Panel Manufacturer',
          item: 'https://maskcontrols.com/blog/how-to-choose-control-panel-manufacturer-uk/',
        },
      ],
    },
    {
      '@type': 'BlogPosting',
      headline: 'How to Choose a Bespoke Control Panel Manufacturer in the UK: A 7-Step Engineering Checklist',
      description: 'An authoritative engineering buyer guide evaluating UK control panel manufacturers on BS EN 61439 compliance, Form 4 separation, SCCR verification, FAT testing, and multi-platform PLC integration.',
      datePublished: '2026-11-16T10:00:00+00:00',
      dateModified: '2026-11-16T10:00:00+00:00',
      mainEntityOfPage: 'https://maskcontrols.com/blog/how-to-choose-control-panel-manufacturer-uk/',
      author: {
        '@type': 'Organization',
        name: 'MASK Control Systems Ltd',
        url: 'https://maskcontrols.com/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'MASK Control Systems Ltd',
        logo: {
          '@type': 'ImageObject',
          url: 'https://maskcontrols.com/images/logo-original.png',
        },
      },
      image: 'https://maskcontrols.com/images/how-to-choose-control-panel-manufacturer-uk.jpg',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What statutory standards must a UK control panel manufacturer comply with?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'In the UK, industrial control panel manufacturers must build assemblies compliant with BS EN 61439-1/2 (low-voltage switchgear and controlgear assemblies), BS EN 60204-1 (safety of machinery - electrical equipment of machines), and BS 7671 (IET Wiring Regulations 18th Edition). Assemblies must also satisfy the UK Electrical Equipment (Safety) Regulations 2016 and Supply of Machinery (Safety) Regulations 2008 to legally carry the UKCA / CE mark.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the difference between an Assembly Manufacturer and an Original Manufacturer?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Under BS EN 61439-1, an Original Manufacturer is an organization that carried out the original design and physical laboratory type-testing of an assembly system (e.g., Rittal, Schneider Electric). An Assembly Manufacturer is the panel builder who takes responsibility for the completed assembly. If a panel builder builds strictly according to tested design rules, they inherit the rating. If they modify busbar holders or enclosure volumes without tested validation, they legally become the Original Manufacturer and must independently prove fault and thermal compliance.',
          },
        },
        {
          '@type': 'Question',
          name: 'Why is Form 4 separation critical when buying industrial motor control centres (MCCs)?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Form 4 internal separation provides physical metallic barriers between busbars, functional starter compartments, and outgoing cable terminals. This allows electrical maintenance technicians to safely isolate and service an individual starter or VFD drive without exposing personnel to live busbars or taking down the entire plant, maximizing operational uptime in continuous processing facilities.',
          },
        },
        {
          '@type': 'Question',
          name: 'What should be included in a formal Factory Acceptance Test (FAT)?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A professional FAT protocol should include physical dimensional and paint inspection, torque verification on electrical connections, point-to-point wire buzzer checking against EPLAN schematics, high-voltage insulation resistance testing, primary/secondary injection checks, full PLC simulation with simulated field I/O, safety circuit dual-channel trip verification, and automated emergency stop response logging.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do I own the PLC source code when purchasing a bespoke control panel?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Always verify software ownership terms before issuing a purchase order. Trustworthy UK systems integrators like MASK supply fully documented, uncompiled PLC and HMI source code with descriptive rung comments and unrestricted administrative passwords upon final commissioning. Beware of vendors who lock software with proprietary passwords or charge recurring annual license fees to modify your own plant logic.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does thermal calculation prevent summer plant shutdowns?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Modern variable frequency drives (VFDs) and power supplies dissipate significant heat inside enclosures (typically 3% of drive throughput). Competent panel builders calculate internal thermal heat dissipation according to BS EN 61439-1 Clause 10.10, engineering filtered fan ventilation, air-to-air heat exchangers, or closed-loop air conditioning units to keep internal panel temperatures below 35°C even during 40°C peak UK summer heatwaves.',
          },
        },
      ],
    },
  ],
};

export default function HowToChooseControlPanelManufacturerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* =========================================
          HERO SECTION
      ========================================= */}
      <section className="relative bg-[#070D16] text-white pt-28 pb-20 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src="/images/how-to-choose-control-panel-manufacturer-uk.jpg"
            alt="Industrial bespoke control panel manufacturing and assembly in the United Kingdom to BS EN 61439 standards"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070D16] via-[#070D16]/90 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li className="text-slate-600">/</li>
              <li>
                <Link href="/blog/" className="hover:text-white transition-colors">
                  Technical Blog
                </Link>
              </li>
              <li className="text-slate-600">/</li>
              <li className="text-[#6DA7BF] font-medium">How to Choose a Control Panel Manufacturer</li>
            </ol>
          </nav>

          <div className="max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold uppercase tracking-wider text-cyan-300">
              <Compass className="w-3.5 h-3.5" />
              <span>UK Engineering Procurement &amp; Vendor Selection Guide</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
              How to Choose a Bespoke Control Panel Manufacturer in the UK: A 7-Step Engineering Checklist
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono">
              <span className="flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-[#6DA7BF]" />
                14 min read
              </span>
              <span className="text-slate-600">•</span>
              <span className="flex items-center gap-1.5 text-cyan-300">
                <FileCheck2 className="w-4 h-4" />
                BS EN 61439 &amp; BS EN 60204-1
              </span>
              <span className="text-slate-600">•</span>
              <span className="flex items-center gap-1.5 text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                UKCA / CE Compliance Verified
              </span>
            </div>

            <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed">
              Procuring a bespoke industrial control panel or motor control centre (MCC) is one of the highest-stakes capital investments a UK manufacturing plant will make. Choose the right engineering partner, and your production line runs deterministically with 99.8% uptime for decades. Choose the wrong low-bid wireman, and you inherit unexplained nuisance trips, thermal overheating shutdowns, catastrophic fault level non-compliance, and proprietary software lock-in.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/contact/"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#6DA7BF] text-[#070D16] font-bold text-xs uppercase tracking-wider hover:bg-[#5b95ad] transition-all shadow-lg shadow-[#6DA7BF]/20"
              >
                <span>Request Bespoke Panel Quotation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="tel:+447412999343"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 text-white font-semibold text-xs uppercase tracking-wider hover:bg-white/15 transition-all border border-white/10"
              >
                <Phone className="w-4 h-4 text-[#6DA7BF]" />
                <span>Call Senior Engineer: +44 7412 999343</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          EXECUTIVE SUMMARY (NO BLUF TEXT)
      ========================================= */}
      <section className="py-14 bg-[#0B1320] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 rounded-2xl bg-gradient-to-r from-cyan-950/30 to-[#070D16] border border-cyan-500/20">
            <div className="space-y-4 max-w-4xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-mono font-semibold">
                <FileCheck2 className="w-3.5 h-3.5" />
                EXECUTIVE PROCUREMENT SUMMARY
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Separating Certified Engineering Systems from Unregulated Wiring Shops
              </h2>
              <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                In the UK market, the term &quot;control panel manufacturer&quot; spans everything from lone electricians working out of garages to world-class accredited systems integration houses. Under UK statutory legislation (specifically the Electricity at Work Regulations 1989 and the Supply of Machinery Regulations), the legal entity that assemblies a control enclosure carries full criminal and civil liability for short-circuit containment, electric shock prevention, and functional safety architecture.
              </p>
              <p className="text-sm text-slate-400 font-light leading-relaxed">
                This comprehensive buyer guide outlines the 7 non-negotiable engineering criteria that Plant Managers, Operations Directors, and Capital Project Leads must evaluate before signing a purchase order with any UK panel builder.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          THE 7-STEP EVALUATION CHECKLIST
      ========================================= */}
      <section className="py-20 bg-[#070D16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              Evaluation Methodology
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
              The 7-Step Engineering Checklist for UK Panel Buyers
            </h2>
            <p className="text-slate-400 text-sm mt-3 font-light">
              Evaluate every potential vendor against these essential technical, compliance, and commercial benchmarks before issuing an RFQ.
            </p>
          </div>

          {/* CHECKPOINT 1 */}
          <div className="p-8 rounded-2xl bg-[#0C121C] border border-white/10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-mono font-bold flex items-center justify-center text-lg">
                  01
                </span>
                <h3 className="text-xl font-bold text-white">
                  Compliance with BS EN 61439-1/2 &amp; Forms of Separation
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 w-fit">
                Statutory Electrical Safety
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-sm text-slate-300 font-light leading-relaxed">
              <div className="lg:col-span-8 space-y-4">
                <p>
                  The foundational standard for UK low-voltage control panels is <strong>BS EN 61439-1 &amp; BS EN 61439-2</strong>. Unlike superseded standards (such as BS EN 60439), BS EN 61439 completely eliminated the distinction between &quot;Type Tested&quot; (TTA) and &quot;Partially Type Tested&quot; (PTTA) assemblies. Every completed panel must have 13 distinct design verifications documented in a formal Technical Construction File.
                </p>
                <p>
                  For Motor Control Centres (MCCs) operating in continuous manufacturing (such as food, chemical, or automotive plants), you must verify the internal <Link href="/blog/control-panel-forms-of-separation-bs-en-61439-guide/" className="text-[#6DA7BF] underline font-semibold">forms of separation</Link>. A quality manufacturer will build to <strong>Form 4 Type 2 or Form 4 Type 7</strong>, meaning busbars, functional starter compartments, and outgoing cable terminations are completely isolated behind metallic barriers.
                </p>
                <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs text-slate-300 space-y-1.5">
                  <strong className="text-white block">Key Question to Ask the Vendor:</strong>
                  &quot;Do you build Motor Control Centres with true Form 4 Type 2/7 separation, and can you provide documentation proving that internal barriers prevent inadvertent contact with live busbars during starter maintenance?&quot;
                </div>
              </div>

              <div className="lg:col-span-4 p-5 rounded-xl bg-black/50 border border-white/5 space-y-3">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono text-cyan-400">
                  Form Separation Quick Reference:
                </h4>
                <ul className="text-xs space-y-2 text-slate-400">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                    <span><strong>Form 1:</strong> No internal separation (high flashover hazard during servicing).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                    <span><strong>Form 2:</strong> Busbars separated from starter compartments.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Form 4 Type 2:</strong> Busbars, units, and terminals completely segregated.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span><strong>Form 4 Type 7:</strong> Full isolation including individual gland plates per circuit.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* CHECKPOINT 2 */}
          <div className="p-8 rounded-2xl bg-[#0C121C] border border-white/10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/40 text-blue-400 font-mono font-bold flex items-center justify-center text-lg">
                  02
                </span>
                <h3 className="text-xl font-bold text-white">
                  Short-Circuit Current Ratings (SCCR) &amp; Prospective Fault Calculations
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-300 border border-blue-500/30 w-fit">
                Explosion &amp; Fire Containment
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-sm text-slate-300 font-light leading-relaxed">
              <div className="lg:col-span-8 space-y-4">
                <p>
                  A catastrophic short-circuit fault inside a control panel generates explosive electrodynamic repulsion forces scaling with the square of peak current (Ipk²), capable of ripping copper busbars from their supports in milliseconds. Competent manufacturers calculate and verify Short-Time Withstand Current (<strong>Icw</strong>) and Conditional Short-Circuit Current (<strong>Icc</strong>) per our <Link href="/blog/control-panel-sccr-fault-level-calculation-guide/" className="text-[#6DA7BF] underline font-semibold">SCCR calculation guide</Link>.
                </p>
                <p>
                  Uncertified panel builders frequently commit the dangerous error of installing a 50 kA main breaker while feeding cheap 10 kA terminal blocks or miniature circuit breakers without proven upstream current-limiting coordination. If a bolted fault occurs, the assembly rating collapses to the 10 kA component, creating severe arc-flash risks.
                </p>
                <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs text-slate-300 space-y-1.5">
                  <strong className="text-white block">Key Question to Ask the Vendor:</strong>
                  &quot;What is the verified Icw or Icc rating of the complete assembly, and how have you mathematically or physically validated that busbar support spacings can withstand our plant prospective fault level (e.g., 35 kA or 50 kA)?&quot;
                </div>
              </div>

              <div className="lg:col-span-4 p-5 rounded-xl bg-black/50 border border-white/5 space-y-3">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono text-blue-400">
                  Critical Fault Verification Metrics:
                </h4>
                <ul className="text-xs space-y-2 text-slate-400">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span><strong>Icw (kA / 1 sec):</strong> Busbar withstand without upstream protection.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span><strong>Icc (kA):</strong> Conditional fault rating with specific upstream MCCB/fuses.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span><strong>Electrodynamic Force:</strong> Busbar support deflection calculations to Annex P.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* CHECKPOINT 3 */}
          <div className="p-8 rounded-2xl bg-[#0C121C] border border-white/10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-mono font-bold flex items-center justify-center text-lg">
                  03
                </span>
                <h3 className="text-xl font-bold text-white">
                  Certified Quality Frameworks: ISO 9001, ISO 17020 &amp; ISO 17025
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 w-fit">
                Audited Manufacturing Standards
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-sm text-slate-300 font-light leading-relaxed">
              <div className="lg:col-span-8 space-y-4">
                <p>
                  Any vendor can claim to follow high standards, but independent third-party accreditation separates elite engineering firms from non-compliant shops. MASK Control Systems operates under a tri-certified quality management umbrella spanning <strong>ISO 9001 (Quality Management)</strong>, <strong>ISO 17020 (Inspection Bodies)</strong>, and <strong>ISO 17025 (Testing &amp; Calibration Laboratories)</strong>.
                </p>
                <p>
                  This quality rigor ensures that torque wrenches used on busbar bolts are calibrated to traceable national standards, wire crimps undergo calibrated pull-force verification, and every engineering modification follows strict change-control procedures with immutable technical sign-offs.
                </p>
                <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs text-slate-300 space-y-1.5">
                  <strong className="text-white block">Key Question to Ask the Vendor:</strong>
                  &quot;Are your workshop tools and calibration instruments audited under an accredited ISO quality system, and do you supply calibrated torque logs with our FAT documentation?&quot;
                </div>
              </div>

              <div className="lg:col-span-4 p-5 rounded-xl bg-black/50 border border-white/5 space-y-3">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono text-emerald-400">
                  The MASK Tri-Certified Standard:
                </h4>
                <ul className="text-xs space-y-2 text-slate-400">
                  <li className="flex items-start gap-2">
                    <Award className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>ISO 9001:</strong> End-to-end design, build, and QA workflow tracking.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Award className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>ISO 17020:</strong> Independent inspection protocols on electrical builds.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Award className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>ISO 17025:</strong> Traceable instrument calibration for sensors and torque tools.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* CHECKPOINT 4 */}
          <div className="p-8 rounded-2xl bg-[#0C121C] border border-white/10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/40 text-purple-400 font-mono font-bold flex items-center justify-center text-lg">
                  04
                </span>
                <h3 className="text-xl font-bold text-white">
                  Multi-Platform PLC Fluency &amp; Unrestricted Code Ownership
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-300 border border-purple-500/30 w-fit">
                Software Freedom &amp; Integration
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-sm text-slate-300 font-light leading-relaxed">
              <div className="lg:col-span-8 space-y-4">
                <p>
                  A major red flag during procurement is a control panel builder who defaults to only a single PLC vendor because their programmers lack broader skills. The ideal partner offers vendor-agnostic architecture, selecting the controller that best matches your existing factory ecosystem:
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-xs font-semibold text-slate-200">
                  <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-center">
                    <Link href="/siemens-plc/" className="hover:text-[#6DA7BF]">Siemens TIA Portal</Link>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-center">
                    <Link href="/allen-bradley-plc/" className="hover:text-[#6DA7BF]">Rockwell Studio 5000</Link>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-center">
                    <Link href="/mitsubishi-plc/" className="hover:text-[#6DA7BF]">Mitsubishi GX Works</Link>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-center">
                    <Link href="/schneider-electric-plc/" className="hover:text-[#6DA7BF]">Schneider Modicon</Link>
                  </div>
                </div>
                <p>
                  Crucially, ensure the contract specifies that you receive <strong>100% unrestricted ownership of uncompiled PLC/HMI source code</strong> upon commissioning. Never accept proprietary passwords or locked function blocks that hold your plant hostage.
                </p>
                <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs text-slate-300 space-y-1.5">
                  <strong className="text-white block">Key Question to Ask the Vendor:</strong>
                  &quot;Do we receive full, uncompiled, password-free PLC and HMI backup files upon completion, with all rungs and tags clearly commented in English?&quot;
                </div>
              </div>

              <div className="lg:col-span-4 p-5 rounded-xl bg-black/50 border border-white/5 space-y-3">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono text-purple-400">
                  Software Deliverables Checklist:
                </h4>
                <ul className="text-xs space-y-2 text-slate-400">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span>Uncompiled project archives (.zap18, .acd, .gx3).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span>Fully annotated tag databases and alarm lists.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span>Deterministic multi-vendor fieldbus mapping (<Link href="/blog/multi-vendor-plc-integration-profinet-ethernet-ip-guide/" className="text-[#6DA7BF] underline">Profinet / EtherNet/IP</Link>).</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* CHECKPOINT 5 */}
          <div className="p-8 rounded-2xl bg-[#0C121C] border border-white/10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 font-mono font-bold flex items-center justify-center text-lg">
                  05
                </span>
                <h3 className="text-xl font-bold text-white">
                  Thermal Management &amp; Ingress Protection (IP54 / IP65 / IP69K)
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/30 w-fit">
                Overheating &amp; Moisture Defence
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-sm text-slate-300 font-light leading-relaxed">
              <div className="lg:col-span-8 space-y-4">
                <p>
                  Industrial automation components (especially VFD inverters, servo drives, and 24V power supplies) generate massive heat loads. A high-spec panel in a steel foundry or bakery will quickly exceed internal component ratings (typically 50°C maximum) if thermal dissipation is not calculated to <strong>BS EN 61439-1 Clause 10.10</strong>. Review our <Link href="/blog/control-panel-thermal-management-cooling-guide/" className="text-[#6DA7BF] underline font-semibold">thermal management calculations guide</Link>.
                </p>
                <p>
                  Furthermore, if your panel operates in food and beverage washdown areas, verify true <Link href="/blog/ip66-vs-ip69k-hygienic-control-panel-design-guide/" className="text-[#6DA7BF] underline font-semibold">IP66 vs IP69K stainless steel enclosure</Link> design with sloped hygiene roofs, blue silicone FDA-compliant gaskets, and hygienic cable glands.
                </p>
                <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs text-slate-300 space-y-1.5">
                  <strong className="text-white block">Key Question to Ask the Vendor:</strong>
                  &quot;Have you performed thermal dissipation calculations (Watt load vs enclosure surface area) to confirm whether forced filtered ventilation or active enclosure cooling is required?&quot;
                </div>
              </div>

              <div className="lg:col-span-4 p-5 rounded-xl bg-black/50 border border-white/5 space-y-3">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono text-amber-400">
                  Thermal &amp; Ingress Safeguards:
                </h4>
                <ul className="text-xs space-y-2 text-slate-400">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>Active thermoelectric or compressor air conditioners for high-dust plants.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>EMC shielded cable glands preventing high-frequency VFD noise (<Link href="/blog/vfd-emc-noise-mitigation-grounding-shielding-guide/" className="text-[#6DA7BF] underline">BS EN 61800-3</Link>).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>IP69K 316L stainless steel for 1450 psi high-pressure washdown.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* CHECKPOINT 6 */}
          <div className="p-8 rounded-2xl bg-[#0C121C] border border-white/10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-mono font-bold flex items-center justify-center text-lg">
                  06
                </span>
                <h3 className="text-xl font-bold text-white">
                  Factory Acceptance Testing (FAT) Protocols &amp; Simulation Rigor
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 w-fit">
                Zero Commissioning Surprises
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-sm text-slate-300 font-light leading-relaxed">
              <div className="lg:col-span-8 space-y-4">
                <p>
                  The most expensive place to find an electrical wiring mistake or software bug is on your live factory floor during a scheduled shutdown. A world-class panel manufacturer executes exhaustive <strong>Factory Acceptance Testing (FAT)</strong> at their own facility prior to delivery.
                </p>
                <p>
                  At MASK, FAT protocols include 100% point-to-point electrical wire buzz checking, high-voltage insulation dielectric testing, simulated 4-20mA sensor signal injection, and full PLC simulation with connected HMI displays. Emergency stop pushbuttons, interlocked safety gates, and optical light curtains are physically tripped to verify ISO 13849-1 Cat 4 / PLe safe state execution.
                </p>
                <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs text-slate-300 space-y-1.5">
                  <strong className="text-white block">Key Question to Ask the Vendor:</strong>
                  &quot;Can we attend a comprehensive in-person or remote video FAT at your workshop, and do you supply pre-written test scripts with signed pass/fail sheets for every I/O point?&quot;
                </div>
              </div>

              <div className="lg:col-span-4 p-5 rounded-xl bg-black/50 border border-white/5 space-y-3">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono text-cyan-400">
                  Essential FAT Execution Steps:
                </h4>
                <ul className="text-xs space-y-2 text-slate-400">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>Point-to-point buzzer continuity against EPLAN schematics.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>Dielectric flash insulation testing to BS EN 61439-1.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>Live software simulation of all interlocks and recipes.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* CHECKPOINT 7 */}
          <div className="p-8 rounded-2xl bg-[#0C121C] border border-white/10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-mono font-bold flex items-center justify-center text-lg">
                  07
                </span>
                <h3 className="text-xl font-bold text-white">
                  Turnkey Installation, Site Commissioning &amp; 24/7 Breakdown SLA
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 w-fit">
                End-to-End Accountable Partner
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-sm text-slate-300 font-light leading-relaxed">
              <div className="lg:col-span-8 space-y-4">
                <p>
                  Many panel shops simply build a box, ship it to your loading dock on a pallet, and leave you to coordinate external electrical contractors, mechanical riggers, and software integrators. When commissioning issues arise, the finger-pointing begins.
                </p>
                <p>
                  A true turnkey engineering partner takes single-point responsibility: from initial site survey and electrical schematic generation to control panel fabrication, on-site <Link href="/installation-commissioning/" className="text-[#6DA7BF] underline font-semibold">installation and commissioning</Link>, and long-term 24/7 emergency breakdown support.
                </p>
                <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs text-slate-300 space-y-1.5">
                  <strong className="text-white block">Key Question to Ask the Vendor:</strong>
                  &quot;Do your own senior systems engineers attend site for live machinery power-up, loop tuning, and production handover, and what response times do you offer for ongoing 24/7 emergency support?&quot;
                </div>
              </div>

              <div className="lg:col-span-4 p-5 rounded-xl bg-black/50 border border-white/5 space-y-3">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono text-emerald-400">
                  Full Turnkey Capabilities:
                </h4>
                <ul className="text-xs space-y-2 text-slate-400">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Complete EPLAN CAD schematics and O&amp;M manuals supplied.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Nationwide flying commissioning engineers across England, Scotland &amp; Wales.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Encrypted <Link href="/remote-monitoring/" className="text-[#6DA7BF] underline">remote telemetry diagnostics</Link> for rapid fault triage.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================
          VENDOR COMPARISON MATRIX TABLE
      ========================================= */}
      <section className="py-20 bg-[#0A101A] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              Vendor Evaluation Matrix
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
              Comparing Control Panel Builders in the UK
            </h2>
            <p className="text-slate-400 text-sm mt-3 font-light">
              See how different tiers of panel builders stack up against critical engineering and commercial benchmarks:
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse rounded-2xl overflow-hidden bg-[#0C121C] border border-white/10">
              <thead>
                <tr className="border-b border-white/10 bg-black/60 text-slate-400">
                  <th className="p-4 font-semibold">Engineering Benchmark</th>
                  <th className="p-4 font-semibold text-slate-400">Low-Cost Wireman / Non-Certified</th>
                  <th className="p-4 font-semibold text-slate-400">Bureaucratic Tier-1 Global OEM</th>
                  <th className="p-4 font-semibold text-[#6DA7BF] bg-[#6DA7BF]/10">MASK Control Systems Ltd</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-300">
                <tr>
                  <td className="p-4 font-bold text-white">BS EN 61439 Form 4 Separation</td>
                  <td className="p-4 text-rose-400">Rarely offered; typically Form 1/2 only</td>
                  <td className="p-4 text-slate-300">Available at extreme cost premia</td>
                  <td className="p-4 font-semibold text-emerald-400 bg-[#6DA7BF]/5">Standard Form 4 Type 2/7 design</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-white">SCCR &amp; Fault Calculations</td>
                  <td className="p-4 text-rose-400">Assumed 10 kA default; no calculation</td>
                  <td className="p-4 text-slate-300">Calculated but inflexible standard ranges</td>
                  <td className="p-4 font-semibold text-emerald-400 bg-[#6DA7BF]/5">Custom Icw / Icc verified up to 65 kA+</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-white">Accredited Quality Systems</td>
                  <td className="p-4 text-rose-400">None; unverified workshop tools</td>
                  <td className="p-4 text-slate-300">ISO 9001 standard</td>
                  <td className="p-4 font-semibold text-emerald-400 bg-[#6DA7BF]/5">Tri-Certified: ISO 9001 / 17020 / 17025</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-white">PLC Software Ownership</td>
                  <td className="p-4 text-rose-400">Often locked or password-protected</td>
                  <td className="p-4 text-slate-300">Recurring enterprise software licenses</td>
                  <td className="p-4 font-semibold text-emerald-400 bg-[#6DA7BF]/5">100% uncompiled source code provided</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-white">Multi-Vendor Agility</td>
                  <td className="p-4 text-rose-400">Locked to 1 familiar brand</td>
                  <td className="p-4 text-slate-300">Default to their own proprietary hardware</td>
                  <td className="p-4 font-semibold text-emerald-400 bg-[#6DA7BF]/5">Full fluency: Siemens, Rockwell, Mitsubishi, etc.</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-white">FAT Testing &amp; Simulation</td>
                  <td className="p-4 text-rose-400">Basic buzzer check only</td>
                  <td className="p-4 text-slate-300">Rigid scripted FAT with costly change orders</td>
                  <td className="p-4 font-semibold text-emerald-400 bg-[#6DA7BF]/5">100% point-to-point and live software simulation</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-white">Direct Engineer Access</td>
                  <td className="p-4 text-slate-300">Direct, but limited engineering depth</td>
                  <td className="p-4 text-rose-400">Layered account managers &amp; slow responses</td>
                  <td className="p-4 font-semibold text-emerald-400 bg-[#6DA7BF]/5">Direct collaboration with senior systems engineers</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* =========================================
          HIGH-CONVERTING COMMERCIAL CTA BANNER
      ========================================= */}
      <section className="py-16 bg-[#070D16] border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#0C121C] via-[#0F1E2E] to-[#0C121C] border border-[#6DA7BF]/30 shadow-2xl relative overflow-hidden text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#6DA7BF]/10 border border-[#6DA7BF]/30 text-xs font-semibold uppercase tracking-wider text-[#6DA7BF]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Bespoke Panel Engineering Excellence</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Planning a Control Panel Build or MCC Upgrade in the UK?
            </h2>

            <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed max-w-2xl mx-auto">
              Work with an accredited UK engineering partner who guarantees BS EN 61439 Form 4 compliance, verified short-circuit ratings, open PLC code, and turnkey commissioning.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                href="/contact/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#6DA7BF] text-[#070D16] font-bold text-sm hover:bg-[#5b95ad] transition-all shadow-xl shadow-[#6DA7BF]/25"
              >
                <span>Request a Technical Quotation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="tel:+447412999343"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white/10 text-white font-semibold text-sm hover:bg-white/15 transition-all border border-white/10"
              >
                <Phone className="w-4 h-4 text-[#6DA7BF]" />
                <span>Call Lead Engineer: +44 7412 999343</span>
              </a>
            </div>

            <p className="text-xs text-slate-500 font-mono pt-2">
              Devon Headquarters • Nationwide UK Engineering Delivery • Tri-Certified Quality Management
            </p>
          </div>
        </div>
      </section>

      {/* =========================================
          INTERACTIVE FAQ ACCORDIONS
      ========================================= */}
      <section className="py-20 bg-[#0A101A] border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono font-semibold">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>FREQUENTLY ASKED QUESTIONS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Questions Buyers Ask When Choosing a UK Panel Builder
            </h2>
            <p className="text-slate-400 text-sm font-light">
              Critical engineering insights regarding statutory standards, software ownership, and FAT verification protocols:
            </p>
          </div>

          <div className="space-y-4">
            <details className="group p-5 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-sm sm:text-base hover:text-[#6DA7BF] transition-colors">
                <span>What statutory standards must a UK control panel manufacturer comply with?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-[#6DA7BF] shrink-0 ml-2" />
              </summary>
              <div className="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                In the UK, industrial control panel manufacturers must build assemblies compliant with BS EN 61439-1/2 (low-voltage switchgear and controlgear assemblies), BS EN 60204-1 (safety of machinery - electrical equipment of machines), and BS 7671 (IET Wiring Regulations 18th Edition). Assemblies must also satisfy the UK Electrical Equipment (Safety) Regulations 2016 and Supply of Machinery (Safety) Regulations 2008 to legally carry the UKCA / CE mark.
              </div>
            </details>

            <details className="group p-5 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-sm sm:text-base hover:text-[#6DA7BF] transition-colors">
                <span>What is the difference between an Assembly Manufacturer and an Original Manufacturer?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-[#6DA7BF] shrink-0 ml-2" />
              </summary>
              <div className="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                Under BS EN 61439-1, an Original Manufacturer is an organization that carried out the original design and physical laboratory type-testing of an assembly system (e.g., Rittal, Schneider Electric). An Assembly Manufacturer is the panel builder who takes responsibility for the completed assembly. If a panel builder builds strictly according to tested design rules, they inherit the rating. If they modify busbar holders or enclosure volumes without tested validation, they legally become the Original Manufacturer and must independently prove fault and thermal compliance.
              </div>
            </details>

            <details className="group p-5 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-sm sm:text-base hover:text-[#6DA7BF] transition-colors">
                <span>Why is Form 4 separation critical when buying industrial motor control centres (MCCs)?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-[#6DA7BF] shrink-0 ml-2" />
              </summary>
              <div className="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                Form 4 internal separation provides physical metallic barriers between busbars, functional starter compartments, and outgoing cable terminals. This allows electrical maintenance technicians to safely isolate and service an individual starter or VFD drive without exposing personnel to live busbars or taking down the entire plant, maximizing operational uptime in continuous processing facilities.
              </div>
            </details>

            <details className="group p-5 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-sm sm:text-base hover:text-[#6DA7BF] transition-colors">
                <span>What should be included in a formal Factory Acceptance Test (FAT)?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-[#6DA7BF] shrink-0 ml-2" />
              </summary>
              <div className="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                A professional FAT protocol should include physical dimensional and paint inspection, torque verification on electrical connections, point-to-point wire buzzer checking against EPLAN schematics, high-voltage insulation resistance testing, primary/secondary injection checks, full PLC simulation with simulated field I/O, safety circuit dual-channel trip verification, and automated emergency stop response logging.
              </div>
            </details>

            <details className="group p-5 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-sm sm:text-base hover:text-[#6DA7BF] transition-colors">
                <span>Do I own the PLC source code when purchasing a bespoke control panel?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-[#6DA7BF] shrink-0 ml-2" />
              </summary>
              <div className="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                Always verify software ownership terms before issuing a purchase order. Trustworthy UK systems integrators like MASK supply fully documented, uncompiled PLC and HMI source code with descriptive rung comments and unrestricted administrative passwords upon final commissioning. Beware of vendors who lock software with proprietary passwords or charge recurring annual license fees to modify your own plant logic.
              </div>
            </details>

            <details className="group p-5 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-sm sm:text-base hover:text-[#6DA7BF] transition-colors">
                <span>How does thermal calculation prevent summer plant shutdowns?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-[#6DA7BF] shrink-0 ml-2" />
              </summary>
              <div className="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                Modern variable frequency drives (VFDs) and power supplies dissipate significant heat inside enclosures (typically 3% of drive throughput). Competent panel builders calculate internal thermal heat dissipation according to BS EN 61439-1 Clause 10.10, engineering filtered fan ventilation, air-to-air heat exchangers, or closed-loop air conditioning units to keep internal panel temperatures below 35°C even during 40°C peak UK summer heatwaves.
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* =========================================
          RELATED GUIDES & FOOTER CTA
      ========================================= */}
      <section className="py-20 bg-[#070D16] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row items-end justify-between gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                Related Engineering Guides
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
                Explore More Control Engineering Articles
              </h2>
            </div>
            <Link
              href="/blog/"
              className="text-xs font-bold text-[#6DA7BF] hover:text-[#5B95AD] inline-flex items-center gap-1.5"
            >
              <span>View All Technical Blog Posts</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              href="/blog/control-panel-forms-of-separation-bs-en-61439-guide/"
              className="p-6 rounded-2xl bg-[#0C121C] border border-cyan-500/30 hover:border-cyan-400 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 px-2 py-0.5 rounded">
                  BS EN 61439-2
                </span>
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors mt-3 mb-2">
                  Forms of Separation Guide (Form 1 to Form 4)
                </h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Understand internal busbar segregation, operational safety, and maintenance rules for UK MCC switchboards.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 text-xs font-semibold text-cyan-400 flex items-center justify-between">
                <span>Read Separation Guide</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <Link
              href="/blog/control-panel-sccr-fault-level-calculation-guide/"
              className="p-6 rounded-2xl bg-[#0C121C] border border-blue-500/30 hover:border-blue-400 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-semibold bg-blue-500/20 text-blue-300 border border-blue-500/30 px-2 py-0.5 rounded">
                  Fault Level Calculations
                </span>
                <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors mt-3 mb-2">
                  Control Panel SCCR &amp; Fault Calculations
                </h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  How prospective fault levels, Icw, and current-limiting devices protect busbar structures from explosion.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 text-xs font-semibold text-blue-400 flex items-center justify-between">
                <span>Read SCCR Guide</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <Link
              href="/electrical-control-panel-design/"
              className="p-6 rounded-2xl bg-[#0C121C] border border-emerald-500/30 hover:border-emerald-400 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded">
                  Turnkey Services
                </span>
                <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors mt-3 mb-2">
                  Bespoke Control Panel Design Services
                </h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Custom electrical panel design, Form 4 switchgear, EPLAN schematics, and UKCA certified build services.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 text-xs font-semibold text-emerald-400 flex items-center justify-between">
                <span>View Panel Build Services</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
