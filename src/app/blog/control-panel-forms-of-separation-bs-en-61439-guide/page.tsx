import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { 
  ShieldAlert, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  FileText, 
  Layers, 
  HelpCircle, 
  ChevronRight, 
  Zap, 
  Flame, 
  Gauge, 
  Cpu, 
  Calendar, 
  Clock, 
  ShieldCheck, 
  Phone,
  FileCheck,
  Binary,
  Box,
  Split,
  Grid
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Control Panel Forms of Separation: UK BS EN 61439',
  description: 'UK engineering guide to control panel Forms of Separation under BS EN 61439-2. Compare Form 1, 2, 3, and 4b, BEAMA types, and live maintenance safety.',
  alternates: {
    canonical: 'https://maskcontrols.com/blog/control-panel-forms-of-separation-bs-en-61439-guide/',
  },
  openGraph: {
    title: 'Control Panel Forms of Separation: UK BS EN 61439',
    description: 'UK engineering guide to control panel Forms of Separation under BS EN 61439-2. Compare Form 1, 2, 3, and 4b, BEAMA types, and live maintenance safety.',
    url: 'https://maskcontrols.com/blog/control-panel-forms-of-separation-bs-en-61439-guide/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'article',
    publishedTime: '2026-11-14T00:00:00.000Z',
    authors: ['MASK Controls Engineering Team'],
    images: [
      {
        url: 'https://maskcontrols.com/images/control-panel-forms-of-separation-bs-en-61439-guide.jpg',
        width: 1376,
        height: 768,
        alt: 'Industrial Switchgear and Motor Control Centre Form 4b Enclosure Separation to BS EN 61439-2 Standards',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Control Panel Forms of Separation: UK BS EN 61439',
    description: 'UK engineering guide to control panel Forms of Separation under BS EN 61439-2. Compare Form 1, 2, 3, and 4b, BEAMA types, and live maintenance safety.',
    images: ['https://maskcontrols.com/images/control-panel-forms-of-separation-bs-en-61439-guide.jpg'],
  },
};

const faqItems = [
  {
    question: "What is the primary difference between Form 2b and Form 4b separation?",
    answer: "Under BS EN 61439-2, Form 2b separates the main busbars from all functional units and external cable terminals, but individual functional units (such as motor starters or circuit breakers) share a common open compartment. In Form 4b, full internal compartmentalisation is enforced: main busbars are segregated, each individual functional unit is housed in its own isolated compartment, and the external cable terminals for each unit are separated into dedicated, independently accessible terminal chambers. Form 4b enables an electrician to work safely on an outgoing motor cable while all adjacent starters and main busbars remain fully energized."
  },
  {
    question: "Why do UK water utilities mandate Form 4 Type 6 or Type 7 under WIMES specifications?",
    answer: "Under the Water Industry Mechanical and Electrical Specifications (WIMES 3.01) across UK water authorities (e.g., Severn Trent, South West Water, United Utilities), pumping stations must operate 24/7 without total shutdowns. Form 4 Type 6 and Type 7 require rigid metallic partitions and dedicated integral cable glanding boxes for every starter drawer. This prevents arc flash propagation and ensures that maintenance personnel can pull a faulty pump drive or re-terminate a cable without exposing anyone to live busbars or adjacent pump circuits."
  },
  {
    question: "What level of ingress protection is required for internal barriers under BS EN 61439-2?",
    answer: "BS EN 61439-2 mandates a minimum internal protection degree of IPXXB (or IP2X) for all internal partitions and barriers. This finger-proof rating ensures that a standard test finger (80 mm length, 12 mm diameter) cannot touch live electrical conductors when a compartment door or terminal cover is opened during maintenance. Where tools are inserted, IPXXD (or IP4X wire-proof) is frequently specified for higher safety margin."
  },
  {
    question: "How do British BEAMA Types 1 through 7 relate to international IEC Forms of Separation?",
    answer: "While international standard IEC 61439-2 defines broad categories (Form 1, 2a, 2b, 3a, 3b, 4a, 4b), the UK industry relies on the British Electrotechnical and Allied Manufacturers Association (BEAMA) Guide to define precise mechanical construction types. For example, within Form 4, Type 2 uses busbar insulation sleeving, Type 3 uses metallic partitions with common cable glanding, Type 6 provides individual functional unit terminal separation with dedicated glanding, and Type 7 enforces all-metallic barriers with independent integral glanding for every circuit."
  },
  {
    question: "What is the cost difference between building a Form 1 panel versus a Form 4b switchboard?",
    answer: "A Form 1 control panel represents the baseline cost (100%), utilizing standard wall-mounted enclosures with shared backplates. A Form 4b multi-cubicle suite typically carries a 180% to 240% cost premium. This cost increase stems from modular multi-bay enclosure frameworks (such as Rittal VX25 or Schneider Okken), internal sheet-steel barrier plates, individual compartment doors, rotary mechanical interlocks, separate vertical copper droppers, and dedicated terminal chambers. For continuous process manufacturing, this upfront capital cost is offset by eliminating £10,000+ per hour plant shutdowns."
  }
];

export default function ControlPanelFormsOfSeparationGuidePage() {
  const jsonLdBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://maskcontrols.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Blog",
        "item": "https://maskcontrols.com/blog/"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Control Panel Forms of Separation Guide",
        "item": "https://maskcontrols.com/blog/control-panel-forms-of-separation-bs-en-61439-guide/"
      }
    ]
  };

  const jsonLdArticle = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Form 1 to Form 4 Enclosure Separation (BS EN 61439-2): Choosing Busbar & Functional Unit Segregation in UK Control Panels",
    "description": "UK engineering guide to control panel Forms of Separation under BS EN 61439-2. Compare Form 1, 2, 3, and 4b, BEAMA types, and live maintenance safety.",
    "image": "https://maskcontrols.com/images/control-panel-forms-of-separation-bs-en-61439-guide.jpg",
    "datePublished": "2026-11-14T00:00:00.000Z",
    "dateModified": "2026-11-14T00:00:00.000Z",
    "author": {
      "@type": "Organization",
      "name": "MASK Control Systems Ltd",
      "url": "https://maskcontrols.com"
    },
    "publisher": {
      "@type": "Organization",
      "name": "MASK Control Systems Ltd",
      "logo": {
        "@type": "ImageObject",
        "url": "https://maskcontrols.com/images/logo-original.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://maskcontrols.com/blog/control-panel-forms-of-separation-bs-en-61439-guide/"
    }
  };

  const jsonLdFaq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqItems.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />

      <main className="min-h-screen bg-[#070D16] text-slate-200">

        {/* Hero Article Header */}
        <section className="relative pt-12 pb-14 border-b border-white/10 bg-gradient-to-b from-[#0C121C] via-[#070D16] to-[#070D16] overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#6DA7BF]/5 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#6DA7BF]/15 text-[#6DA7BF] border border-[#6DA7BF]/30">
                Switchgear Engineering
              </span>
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                <Box className="w-3.5 h-3.5 text-emerald-400" />
                BS EN 61439-2 &amp; BEAMA Guide
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.15] mb-6">
              Form 1 to Form 4 Enclosure Separation (BS EN 61439-2): Choosing Busbar &amp; Functional Unit Segregation in UK Control Panels
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 font-light leading-relaxed max-w-4xl mb-8">
              An authoritative UK engineering guide for EC&amp;I consultants, switchgear designers, and plant maintenance directors. Discover the technical definitions, physical compartmentalisation rules, British BEAMA Types 1 through 7, and operational continuity benefits of internal separation under BS EN 61439-2.
            </p>

            <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm text-slate-400 border-t border-white/10 pt-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#6DA7BF]" />
                <span>Published November 14, 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#6DA7BF]" />
                <span>16 min read</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#6DA7BF]" />
                <span>BS EN 61439-2 &amp; BEAMA Aligned</span>
              </div>
            </div>
          </div>
        </section>

        {/* Content Body Grid */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          
          {/* Main Featured Image */}
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 mb-12 shadow-2xl bg-[#0C121C]">
            <Image
              src="/images/control-panel-forms-of-separation-bs-en-61439-guide.jpg"
              alt="Industrial Switchgear and Motor Control Centre Form 4b Enclosure Separation to BS EN 61439-2 Standards"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070D16]/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 text-xs text-slate-300 font-light bg-black/60 backdrop-blur-md p-3 rounded-xl border border-white/10">
              Figure 1: High-integrity Form 4b industrial motor control centre (MCC) assembly featuring independent compartment doors, withdrawable starter chassis, and fully segregated horizontal copper busbar chambers meeting BS EN 61439-2.
            </div>
          </div>

          {/* Executive Summary Decision Matrix */}
          <div className="mb-14 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#0C121C] to-[#121B2A] border-2 border-[#6DA7BF]/40 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#6DA7BF]/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Executive Summary: The Form of Separation Selection Framework
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-200 font-normal leading-relaxed mb-6">
              Under <strong>BS EN 61439-2</strong> (Power Switchgear and Controlgear Assemblies), internal separation defines the arrangement of physical barriers, metallic partitions, and insulation used to isolate main busbars, functional switching units, and external cable termination chambers. Selecting the appropriate Form is a fundamental balance between capital expenditure, physical footprint, arc fault containment, and plant uptime:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                  <Box className="w-4 h-4 text-slate-400" />
                  Form 1
                </h3>
                <p className="text-xs text-slate-400 font-light leading-relaxed">
                  Zero internal separation. Busbars, starters, and terminals share one open enclosure. Lowest cost; requires 100% plant shutdown for any work.
                </p>
                <div className="text-[10px] font-mono text-slate-400 bg-white/5 p-1.5 rounded">
                  Best for: Small OEM skids.
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                <h3 className="text-sm font-bold text-cyan-300 flex items-center gap-2">
                  <Split className="w-4 h-4 text-cyan-400" />
                  Form 2b
                </h3>
                <p className="text-xs text-slate-400 font-light leading-relaxed">
                  Main busbars isolated from functional units and terminals. Starters remain grouped together. Moderate cost increase (+25%).
                </p>
                <div className="text-[10px] font-mono text-cyan-300 bg-cyan-500/10 p-1.5 rounded">
                  Best for: Commercial panels.
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                <h3 className="text-sm font-bold text-amber-300 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-amber-400" />
                  Form 3b
                </h3>
                <p className="text-xs text-slate-400 font-light leading-relaxed">
                  Busbars isolated, functional units separated from each other, but terminals grouped in a shared cable chamber.
                </p>
                <div className="text-[10px] font-mono text-amber-300 bg-amber-500/10 p-1.5 rounded">
                  Best for: Light manufacturing.
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.03] border border-[#6DA7BF]/40 bg-[#6DA7BF]/5 space-y-2">
                <h3 className="text-sm font-bold text-[#6DA7BF] flex items-center gap-2">
                  <Grid className="w-4 h-4 text-[#6DA7BF]" />
                  Form 4b
                </h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Complete compartmentalisation. Busbars, each functional unit, and its associated cable terminals reside in dedicated, isolated chambers.
                </p>
                <div className="text-[10px] font-mono text-emerald-300 bg-emerald-500/10 p-1.5 rounded">
                  Mandatory: Water, Pharma, NHS.
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3 mb-4">
              <ShieldAlert className="w-5 h-5 text-[#6DA7BF] shrink-0 mt-0.5" />
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                <strong className="text-white">UK Statutory Context:</strong> Under Regulation 14 of the Electricity at Work Regulations 1989, working on or near live electrical conductors is strictly prohibited unless it is unreasonable for the equipment to be dead and suitable precautions are taken. Form 4b construction provides verified finger-proof IPXXB barriers, allowing technicians to work safely on an outgoing motor circuit without turning off the entire plant.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white/[0.04] border border-[#6DA7BF]/30 space-y-3">
              <h3 className="text-sm font-bold text-white">
                Why UK Specifiers Shortlist MASK Control Systems (Cullompton, UK)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-[#070D16] border border-white/10">
                  <div className="font-bold text-[#6DA7BF]">Lead Time Benchmark</div>
                  <p className="text-slate-300 font-light mt-1">4 to 6 weeks for bespoke BS EN 61439-2 Form 4 Type 2/6/7 panels (vs 12-16 weeks at Tier-1 houses).</p>
                </div>
                <div className="p-3 rounded-lg bg-[#070D16] border border-white/10">
                  <div className="font-bold text-[#6DA7BF]">Utilities &amp; WIMES Spec</div>
                  <p className="text-slate-300 font-light mt-1">Dedicated copper busbar chambers, IPXXB barriers, and EPLAN schematics built for WIMES 3.01 &amp; process sites.</p>
                </div>
                <div className="p-3 rounded-lg bg-[#070D16] border border-white/10">
                  <div className="font-bold text-emerald-400">Turnkey Verification</div>
                  <p className="text-slate-300 font-light mt-1">100% witnessed FAT, thermal rise calculations, SCCR verification, and UK-wide site commissioning.</p>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Compare build options or scope a Form 2b / Form 4 MCC directly with our Devon panel workshop on our{" "}
                <Link href="/electrical-control-panel-design/" className="text-[#6DA7BF] underline font-semibold hover:text-white">
                  bespoke electrical control panel design &amp; BS EN 61439 manufacturing
                </Link>{" "}
                page.
              </p>
            </div>
          </div>

          {/* Article Main Text Content */}
          <article className="prose prose-invert prose-slate max-w-none space-y-12 text-slate-300 font-light text-base sm:text-lg leading-relaxed">
            
            {/* Section 1 */}
            <section className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#6DA7BF]/10 text-[#6DA7BF] flex items-center justify-center font-mono font-bold text-sm border border-[#6DA7BF]/20">
                  01
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  The Core Objectives of Internal Enclosure Separation (BS EN 61439-2)
                </h2>
              </div>

              <p>
                Under British and European electrical assembly standards, low-voltage switchboards and Motor Control Centres (MCCs) are not mere sheet-metal boxes housing components. They are engineered life-safety barriers. In accordance with <a href="https://www.bsigroup.com/" target="_blank" rel="noopener noreferrer" className="text-[#6DA7BF] underline hover:text-white">BS EN 61439-2 Clause 8.101</a>, internal separation is designed to fulfill three primary operational goals:
              </p>

              <ol className="space-y-3 list-decimal list-inside pl-2">
                <li>
                  <strong>Protection Against Direct Contact (Personnel Safety):</strong> Ensuring that maintenance technicians are protected against accidental contact with live adjacent parts (achieving at least IPXXB or IP2X finger-proof protection) when accessing an individual functional unit or cable compartment.
                </li>
                <li>
                  <strong>Limitation of Fault Propagation (Arc Flash Containment):</strong> Physically confining internal electrical faults, ionizing gases, and copper plasma caused by a short circuit in one functional unit, preventing the flashover from migrating to adjacent starters or destroying the main incoming busbars.
                </li>
                <li>
                  <strong>Operational Continuity (Continuous Process Uptime):</strong> Allowing routine maintenance, fuse replacement, thermal overload resets, or new circuit cable termination while the rest of the switchboard remains energized and productive.
                </li>
              </ol>
            </section>

            {/* Section 2 */}
            <section className="space-y-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#6DA7BF]/10 text-[#6DA7BF] flex items-center justify-center font-mono font-bold text-sm border border-[#6DA7BF]/20">
                  02
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Detailed Breakdown of the Four Fundamental Forms (1, 2, 3, and 4)
                </h2>
              </div>

              <p>
                The standard defines four basic Forms of Separation, with sub-categories <em>'a'</em> and <em>'b'</em> governing the critical relationship between functional units and external cable termination points:
              </p>

              <div className="overflow-x-auto my-6">
                <table className="w-full text-left text-xs sm:text-sm border-collapse border border-white/10 rounded-xl overflow-hidden">
                  <thead className="bg-white/5 text-slate-200">
                    <tr>
                      <th className="p-3 border-b border-white/10">Form Rating</th>
                      <th className="p-3 border-b border-white/10">Busbar Segregation</th>
                      <th className="p-3 border-b border-white/10">Functional Unit Separation</th>
                      <th className="p-3 border-b border-white/10">External Terminal Separation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-slate-300 font-light">
                    <tr>
                      <td className="p-3 font-mono font-bold text-white">Form 1</td>
                      <td className="p-3">None</td>
                      <td className="p-3">None</td>
                      <td className="p-3">None (all components share common volume)</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-mono font-bold text-cyan-300">Form 2a</td>
                      <td className="p-3">Separated from Functional Units</td>
                      <td className="p-3">None (units grouped together)</td>
                      <td className="p-3">Terminals NOT separated from Busbars</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-mono font-bold text-cyan-300">Form 2b</td>
                      <td className="p-3">Separated from Functional Units</td>
                      <td className="p-3">None (units grouped together)</td>
                      <td className="p-3 text-emerald-400 font-semibold">Terminals separated from Busbars</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-mono font-bold text-amber-300">Form 3a</td>
                      <td className="p-3">Separated from Functional Units</td>
                      <td className="p-3">Separated from each other</td>
                      <td className="p-3">Terminals NOT separated from Busbars</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-mono font-bold text-amber-300">Form 3b</td>
                      <td className="p-3">Separated from Functional Units</td>
                      <td className="p-3">Separated from each other</td>
                      <td className="p-3 text-emerald-400 font-semibold">Terminals separated from Busbars (shared chamber)</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-mono font-bold text-[#6DA7BF]">Form 4a</td>
                      <td className="p-3">Separated from Functional Units</td>
                      <td className="p-3">Separated from each other</td>
                      <td className="p-3">Terminals inside same compartment as functional unit</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-mono font-bold text-emerald-400">Form 4b</td>
                      <td className="p-3">Separated from Functional Units</td>
                      <td className="p-3">Separated from each other</td>
                      <td className="p-3 text-emerald-400 font-bold">Terminals in dedicated, separate chambers for each unit</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3 className="text-xl font-bold text-white pt-2">
                Why Form 2a and Form 3a Are Rarely Used in Modern UK Engineering
              </h3>

              <p>
                Notice that in <strong>Form 2a</strong> and <strong>Form 3a</strong>, the external cable terminals are physically exposed to the main busbar chamber. If an electrician connects an outgoing cable while the main busbars are energized, a slipped screwdriver or falling washer can contact the live 400V copper busbar, creating an instantaneous explosive arc flash.
              </p>

              <p>
                Consequently, UK consulting engineers and panel builders at MASK Controls almost exclusively specify <strong>Form 2b</strong> for basic commercial installations and <strong>Form 4b</strong> for industrial manufacturing facilities.
              </p>
            </section>

            {/* Section 3 */}
            <section className="space-y-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#6DA7BF]/10 text-[#6DA7BF] flex items-center justify-center font-mono font-bold text-sm border border-[#6DA7BF]/20">
                  03
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Decoding the British BEAMA Guide: Types 1 Through 7 Explained
                </h2>
              </div>

              <p>
                While the international standard BS EN 61439-2 defines the conceptual Forms of Separation, the UK electrical industry relies on the definitive guide published by <a href="https://www.beama.org.uk/" target="_blank" rel="noopener noreferrer" className="text-[#6DA7BF] underline hover:text-white">BEAMA (British Electrotechnical and Allied Manufacturers Association)</a>.
              </p>

              <p>
                BEAMA introduces specific <strong>Construction Types (Types 1 to 7)</strong> to clarify exactly what materials and mechanical arrangements must be used to build Form 2, Form 3, and Form 4 switchboards:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
                <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                  <div className="text-xs font-mono font-bold text-cyan-300 uppercase">Form 4 Type 2</div>
                  <h4 className="text-sm font-bold text-white">Insulated Busbar Sleeving</h4>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    Separation is achieved by wrapping busbars in heat-shrink or PVC insulation. Terminals are separated from functional units, but may share a common cable chamber. Economic, but vulnerable to mechanical damage over time.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                  <div className="text-xs font-mono font-bold text-amber-300 uppercase">Form 4 Type 3</div>
                  <h4 className="text-sm font-bold text-white">Metallic Partitions / Shared Cable Way</h4>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    Rigid sheet-steel partitions separate busbars and functional units. Terminals for all units are housed in a common vertical cable duct, requiring care during live cable pull.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                  <div className="text-xs font-mono font-bold text-emerald-400 uppercase">Form 4 Type 6</div>
                  <h4 className="text-sm font-bold text-white">Independent Terminal Chambers</h4>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    All separation achieved by rigid metallic or non-metallic partitions. Cable terminals for each functional unit reside in their own segregated compartment, allowing individual access.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#0C121C] border border-[#6DA7BF]/40 bg-[#6DA7BF]/5 space-y-2">
                  <div className="text-xs font-mono font-bold text-[#6DA7BF] uppercase">Form 4 Type 7 (The Gold Standard)</div>
                  <h4 className="text-sm font-bold text-white">All-Metallic &amp; Integral Gland Plates</h4>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    All barriers must be rigid metallic sheet steel. Every functional unit has its own dedicated compartment, its own dedicated terminal chamber, and its own dedicated integral cable gland plate. The highest safety rating achievable in the UK.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 4 */}
            <section className="space-y-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#6DA7BF]/10 text-[#6DA7BF] flex items-center justify-center font-mono font-bold text-sm border border-[#6DA7BF]/20">
                  04
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  UK Water Industry &amp; Critical Infrastructure: WIMES 3.01 and HTM 06-02
                </h2>
              </div>

              <p>
                Nowhere is the Form of Separation more heavily scrutinized than in UK municipal water utilities and NHS healthcare estates. A loss of electrical power at a major sewage treatment works or hospital operating theater is catastrophic.
              </p>

              <h3 className="text-xl font-bold text-white pt-2">
                WIMES 3.01 Compliance in Water and Wastewater
              </h3>

              <p>
                The <strong>Water Industry Mechanical and Electrical Specifications (WIMES 3.01)</strong>, adopted by Severn Trent, Thames Water, United Utilities, and South West Water, explicitly mandates:
              </p>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 space-y-3 my-4">
                <ul className="text-xs sm:text-sm text-slate-300 font-light space-y-2 list-disc list-inside pl-2">
                  <li>
                    Motor Control Centres must achieve a minimum of <strong>Form 4 Type 6</strong> or <strong>Form 4 Type 7</strong> separation.
                  </li>
                  <li>
                    Starters exceeding 15 kW must feature withdrawable or demountable chassis drawers with automatic safety shutters covering the busbar stabs when the drawer is withdrawn.
                  </li>
                  <li>
                    Each motor starter compartment must be provided with its own individual padlockable door interlocked mechanically with the local circuit isolator.
                  </li>
                  <li>
                    Cable termination chambers must permit full cable glanding, termination of steel wire armored (SWA) cables, and torque verification without removing barriers to adjacent circuits.
                  </li>
                </ul>
              </div>

              <p className="text-sm">
                Similarly, in healthcare infrastructure under <strong>HTM 06-02 (Electrical safety code for low voltage systems)</strong>, main essential distribution switchboards feeding uninterruptible power supplies (UPS) and clinical emergency generators must utilize Form 4b construction to facilitate annual thermographic surveys and maintenance without dropping clinical loads.
              </p>
            </section>

            {/* Section 5 */}
            <section className="space-y-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#6DA7BF]/10 text-[#6DA7BF] flex items-center justify-center font-mono font-bold text-sm border border-[#6DA7BF]/20">
                  05
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  The Financial &amp; Spatial Decision: TCO vs Downtime Risk
                </h2>
              </div>

              <p>
                Specifying the Form of Separation requires careful financial appraisal. Increasing the Form rating impacts three major physical factors:
              </p>

              <div className="overflow-x-auto my-6">
                <table className="w-full text-left text-xs sm:text-sm border-collapse border border-white/10 rounded-xl overflow-hidden">
                  <thead className="bg-white/5 text-slate-200">
                    <tr>
                      <th className="p-3 border-b border-white/10">Form Level</th>
                      <th className="p-3 border-b border-white/10">Relative Hardware Cost</th>
                      <th className="p-3 border-b border-white/10">Cabinet Footprint (Linear mm)</th>
                      <th className="p-3 border-b border-white/10">Maintenance Downtime Required</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-slate-300 font-light">
                    <tr>
                      <td className="p-3 font-semibold text-white">Form 1 (Open Chassis)</td>
                      <td className="p-3 font-mono">100% (Baseline)</td>
                      <td className="p-3 font-mono">800 mm</td>
                      <td className="p-3 text-rose-400 font-semibold">100% Total Panel Shutdown</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-cyan-300">Form 2b (Busbars Segregated)</td>
                      <td className="p-3 font-mono">125% - 135%</td>
                      <td className="p-3 font-mono">1,000 mm</td>
                      <td className="p-3 text-amber-300 font-semibold">Full Functional Unit Shutdown</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-amber-300">Form 3b (Units Compartmentalized)</td>
                      <td className="p-3 font-mono">145% - 165%</td>
                      <td className="p-3 font-mono">1,400 mm</td>
                      <td className="p-3 text-amber-300 font-semibold">Shared Cable Way Shutdown</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-emerald-400">Form 4b Type 6/7 (Fully Segregated)</td>
                      <td className="p-3 font-mono">180% - 240%</td>
                      <td className="p-3 font-mono">2,000 mm to 2,800 mm</td>
                      <td className="p-3 text-emerald-400 font-bold">Zero Global Shutdown (Live Feeder Work)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10 space-y-3">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Gauge className="w-4 h-4 text-[#6DA7BF]" />
                  The Total Cost of Ownership (TCO) Calculation
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  For a continuous UK manufacturing facility (such as a food packaging plant, plastic extrusion line, or chemical batch synthesis suite), an unplanned 4-hour factory shutdown to replace a single tripped 11 kW motor starter costs between <strong>£15,000 and £40,000</strong> in lost production and scrapped raw material.
                </p>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Investing an extra £12,000 upfront into a modular Form 4b MCC suite pays for itself during the very first scheduled maintenance window or unexpected starter failure.
                </p>
              </div>
            </section>

            {/* Section 6 */}
            <section className="space-y-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#6DA7BF]/10 text-[#6DA7BF] flex items-center justify-center font-mono font-bold text-sm border border-[#6DA7BF]/20">
                  06
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  UK Statutory Compliance: Electricity at Work Regulations 1989
                </h2>
              </div>

              <p>
                In the United Kingdom, electrical safety in the workplace is governed by criminal law through the <a href="https://www.hse.gov.uk/electricity/" target="_blank" rel="noopener noreferrer" className="text-[#6DA7BF] underline hover:text-white">Electricity at Work Regulations 1989</a>, enforced by the Health and Safety Executive (HSE).
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
                <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <FileCheck className="w-4 h-4 text-[#6DA7BF]" />
                    Regulation 4(1): Construction &amp; Maintenance
                  </h3>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    Mandates that all electrical systems shall at all times be constructed and maintained so as to prevent, so far as is reasonably practicable, danger. Form of separation provides verifiable physical prevention.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#6DA7BF]" />
                    Regulation 14: Work on Live Conductors
                  </h3>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    Explicitly states that no person shall engage in any work on or near a live conductor unless it is unreasonable for it to be dead and suitable precautions (including barriers and screens) are taken.
                  </p>
                </div>
              </div>

              <p className="text-sm">
                Every custom low-voltage switchboard and MCC panel delivered by MASK Controls includes comprehensive design verification records under BS EN 61439-2, detailed EPLAN General Arrangement schematics, routine test certificates, and signed <strong>UKCA / CE Declarations of Conformity</strong>.
              </p>

              <p className="text-sm">
                Explore our full capabilities in bespoke <Link href="/electrical-control-panel-design/" className="text-[#6DA7BF] underline hover:text-white font-medium">control panel design and manufacturing</Link>, advanced <Link href="/plc-programming/" className="text-[#6DA7BF] underline hover:text-white font-medium">PLC software integration</Link>, and on-site <Link href="/installation-commissioning/" className="text-[#6DA7BF] underline hover:text-white font-medium">installation, FAT, and commissioning</Link>.
              </p>
            </section>

            {/* Section 7: Technical FAQ with Schema & Collapsed Accordions */}
            <section id="faq" className="space-y-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <HelpCircle className="w-7 h-7 text-[#6DA7BF]" />
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Frequently Asked Questions (Forms of Separation Engineering)
                </h2>
              </div>

              <p className="text-slate-400 text-sm font-light">
                Click any question below to explore technical answers regarding BS EN 61439-2 forms of separation, BEAMA types, and switchboard maintenance.
              </p>

              <div className="space-y-4 pt-2">
                {faqItems.map((item, idx) => (
                  <details
                    key={idx}
                    className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-white/20 transition-all duration-200 [&_summary::-webkit-details-marker]:hidden"
                  >
                    <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-sm sm:text-base hover:text-[#6DA7BF] transition-colors select-none">
                      <span className="flex items-start gap-3 pr-4">
                        <span className="text-[#6DA7BF] font-mono text-xs mt-1 shrink-0">Q{idx + 1}:</span>
                        <span>{item.question}</span>
                      </span>
                      <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                    </summary>
                    <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-7">
                      {item.answer}
                    </div>
                  </details>
                ))}
              </div>
            </section>

            {/* Section 8: Final Conclusion & CTA */}
            <section className="space-y-6 pt-8 border-t border-white/10">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Eliminate Switchgear Downtime &amp; Arc Flash Risk with MASK Controls
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
                Whether architecting brand-new Form 4b Type 7 Motor Control Centres for a UK water utility, designing compact Form 2b distribution switchboards for manufacturing facilities, or retrofitting aging switchgear suites, MASK Control Systems delivers turnkey, fully documented EC&amp;I engineering.
              </p>

              <div className="p-8 rounded-2xl bg-gradient-to-r from-[#0C121C] to-[#121B2A] border border-[#6DA7BF]/40 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-2 text-center md:text-left">
                  <h3 className="text-xl font-bold text-white">
                    Need a Form of Separation or Switchgear Consultation?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-xl font-light">
                    Speak directly with our senior power distribution and switchgear design engineers in Devon. We design, build, test, and commission compliant assemblies for UK industry.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                  <Link
                    href="/contact/"
                    className="px-6 py-3.5 rounded-xl bg-[#6DA7BF] text-slate-950 font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all text-center shadow-lg"
                  >
                    Consult a Switchgear Engineer
                  </Link>
                  <a
                    href="tel:+447412999343"
                    className="px-6 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-bold text-xs uppercase tracking-wider hover:bg-white/10 transition-all text-center flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-[#6DA7BF]" />
                    <span>+44 7412 999343</span>
                  </a>
                </div>
              </div>
            </section>

          </article>
        </div>

      </main>
    </>
  );
}
