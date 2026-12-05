import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { 
  Calendar, 
  Clock, 
  ArrowRight, 
  ChevronRight, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck, 
  Phone, 
  Layers, 
  Sparkles, 
  HelpCircle,
  Activity,
  Zap,
  Wrench,
  Thermometer,
  Compass,
  Check,
  Shield,
  FileCheck,
  Sliders,
  Cpu,
  Workflow,
  Scale,
  Binary,
  Lock,
  Cable
} from "lucide-react";

export const metadata: Metadata = {
  title: "Safety PLC vs Safety Relay UK: ISO 13849-1 Guide",
  description: "UK engineering guide to Safety PLC vs Safety Relay selection under BS EN ISO 13849-1:2023. Covers SISTEMA, safe fieldbuses, and the cost crossover point.",
  alternates: {
    canonical: "https://maskcontrols.com/blog/safety-plc-vs-safety-relay-iso-13849-guide/"
  },
  openGraph: {
    title: "Safety PLC vs Safety Relay UK: ISO 13849-1 Guide",
    description: "UK engineering guide to Safety PLC vs Safety Relay selection under BS EN ISO 13849-1:2023. Covers SISTEMA, safe fieldbuses, and the cost crossover point.",
    url: "https://maskcontrols.com/blog/safety-plc-vs-safety-relay-iso-13849-guide/",
    siteName: "MASK Control Systems Ltd",
    locale: "en_GB",
    type: "article",
    publishedTime: "2026-11-08T08:00:00.000Z",
    authors: ["MASK Controls Engineering Team"],
    images: [
      {
        url: "https://maskcontrols.com/images/safety-plc-vs-safety-relay-guide.jpg",
        width: 1200,
        height: 675,
        alt: "Industrial Safety PLC and Safety Relay Control Panel Wiring to BS EN ISO 13849-1 Standards"
      }
    ]
  }
};

const faqItems = [
  {
    question: "Can a hardwired safety relay achieve Performance Level e (PL e) and SIL 3 under ISO 13849-1?",
    answer: "Yes. Both high-end safety relays and failsafe Safety PLCs are capable of achieving PL e (under BS EN ISO 13849-1:2023) and SIL 3 (under IEC 62061). Performance Level is determined by the complete safety loop: input device reliability, designated architecture category (such as Category 4 dual-channel monitoring), Mean Time to Dangerous Failure (MTTFd), Diagnostic Coverage (DCavg), and Common Cause Failure (CCF) resistance. In practice, the logic unit is rarely the limiting factor; the overall rating is almost always capped by mechanical wear on input switches or output contactors."
  },
  {
    question: "What is the exact financial and functional crossover point between safety relays and a Safety PLC?",
    answer: "In UK industrial panel building, the typical crossover point occurs at 4 to 5 independent safety functions. Below 4 functions (for example, a global emergency stop circuit and two interlocked guard doors), dedicated safety relays offer lower upfront capital expenditure, zero programming overhead, and minimal engineering hours. At 5 or more functions, or where zoned machine isolation, complex muting, or safe drive integration (STO/SLS) is required, a Safety PLC becomes significantly cheaper in total cost of ownership due to reduced cabinet DIN rail space, eliminated wire looms, and hours saved during commissioning and SISTEMA validation."
  },
  {
    question: "How does the 'Black Channel' principle work in safety fieldbuses like PROFIsafe and CIP Safety?",
    answer: "The Black Channel principle, defined in IEC 61784-3, allows safety-critical data to be transmitted across standard, non-safety industrial Ethernet networks, switches, and wireless links without compromising functional safety integrity. Failsafe devices encapsulate safety telegrams within standard network frames, adding dedicated data integrity mechanisms: 32-bit CRC checksums, consecutive sequence numbering, precise timestamp watchdogs, and unique safety network numbers (SNN). If network corruption, transmission delays, or packet duplication occur, the safety receiver detects the fault within its watchdog period and commands a safe machine state automatically."
  },
  {
    question: "What are the major changes introduced in BS EN ISO 13849-1:2023 compared to the 2015 standard?",
    answer: "The 2023 edition of ISO 13849-1 introduces stringent requirements for safety software architecture and modular verification, refined guidance on electromagnetic immunity (EMC) in safety-related control circuits, enhanced definitions for diagnostic coverage, and explicit interfaces with industrial cybersecurity standards (such as IEC 62443). Additionally, the standard clarifies the methodology for combining subsystems and specifies more realistic component failure metrics, reinforcing that cybersecurity threats capable of compromising safety functions must be formally assessed in machine risk evaluations."
  },
  {
    question: "How does Safe Torque Off (STO) eliminate traditional redundant motor contactors?",
    answer: "Safe Torque Off (STO) is a functional safety mechanism built directly into modern variable frequency drives (VFDs) and servo systems according to IEC 61800-5-2. When triggered, the drive internal hardware gate drivers are physically de-energized via dual redundant channels, preventing the power semiconductors (IGBTs) from generating the rotating magnetic field required for motor torque. Because STO satisfies Cat 4 / PL e safety integrity without opening power conductors, it eliminates bulky electromechanical contactors, arc chutes, and auxiliary feedback monitoring while preventing contactor wear from inductive breaking."
  },
  {
    question: "What documentation does UK PUWER 1998 require for modified safety circuits?",
    answer: "Under Regulation 11 and Regulation 15 of the Provision and Use of Work Equipment Regulations 1998 (PUWER), any modification to a machine safety-related control system requires a formal risk assessment, an updated safety functional specification, a SISTEMA validation project file verifying the required Performance Level (PLr), electrical CAD schematics showing dual-channel segregation, and functional proof-testing sign-off records. If software in a Safety PLC is modified, an audited version-controlled backup and a validation checklist confirming safety checksum integrity must be filed in the Technical Construction File."
  }
];

export default function SafetyPlcVsSafetyRelayPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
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
            "name": "Safety PLC vs Safety Relay Guide",
            "item": "https://maskcontrols.com/blog/safety-plc-vs-safety-relay-iso-13849-guide/"
          }
        ]
      },
      {
        "@type": "BlogPosting",
        "headline": "Safety PLC vs Safety Relay: Meeting BS EN ISO 13849-1 (PLd/PLe) in UK Machinery",
        "description": "UK engineering guide to Safety PLC vs Safety Relay selection under BS EN ISO 13849-1:2023. Covers SISTEMA, safe fieldbuses, and the cost crossover point.",
        "image": "https://maskcontrols.com/images/safety-plc-vs-safety-relay-guide.jpg",
        "datePublished": "2026-11-08T08:00:00.000Z",
        "dateModified": "2026-11-08T08:00:00.000Z",
        "author": {
          "@type": "Organization",
          "name": "MASK Controls Engineering Team",
          "url": "https://maskcontrols.com/about/"
        },
        "publisher": {
          "@type": "Organization",
          "name": "MASK Control Systems Ltd",
          "logo": {
            "@type": "ImageObject",
            "url": "https://maskcontrols.com/icon.png"
          }
        },
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "https://maskcontrols.com/blog/safety-plc-vs-safety-relay-iso-13849-guide/"
        }
      },
      {
        "@type": "FAQPage",
        "mainEntity": faqItems.map((item) => ({
          "@type": "Question",
          "name": item.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": item.answer
          }
        }))
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="min-h-screen bg-[#070D16] text-slate-100 antialiased selection:bg-[#6DA7BF] selection:text-slate-950 pb-20">
        
        {/* Article Hero */}
        <section className="relative pt-32 pb-16 overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#0C121C] to-[#070D16]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#6DA7BF]/10 via-transparent to-transparent pointer-events-none" />
          
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-[#6DA7BF] uppercase tracking-wider mb-6">
              <ShieldCheck className="w-3.5 h-3.5 text-[#6DA7BF]" />
              <span>Functional Safety &amp; Machine Directives</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.15] mb-6">
              Safety PLC vs Safety Relay: Meeting BS EN ISO 13849-1 (PLd/PLe) &amp; IEC 62061 in UK Machinery
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 font-light leading-relaxed max-w-4xl mb-8">
              A comprehensive technical guide for automation engineers, panel builders, and plant managers. Discover the mathematical architecture, diagnostic coverage rules, safe networking protocols, and financial crossover points between hardwired relays and failsafe PLCs.
            </p>

            <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm text-slate-400 border-t border-white/10 pt-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#6DA7BF]" />
                <span>Published November 8, 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#6DA7BF]" />
                <span>15 min read</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#6DA7BF]" />
                <span>FS Eng (TUV) Aligned Engineering</span>
              </div>
            </div>
          </div>
        </section>

        {/* Content Body Grid */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          
          {/* Main Featured Image */}
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 mb-12 shadow-2xl bg-[#0C121C]">
            <Image
              src="/images/safety-plc-vs-safety-relay-guide.jpg"
              alt="Industrial Safety PLC and Safety Relay Control Panel Wiring to BS EN ISO 13849-1 Standards"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070D16]/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 text-xs text-slate-300 font-light bg-black/60 backdrop-blur-md p-3 rounded-xl border border-white/10">
              Figure 1: High-integrity machinery safety architecture comparing modular yellow Safety PLC I/O slices with dedicated electromechanical safety relays inside a UK industrial control panel.
            </div>
          </div>

          {/* =========================================================
              BLUF (BOTTOM LINE UP FRONT) EXECUTIVE SUMMARY BOX
          ========================================================= */}
          <div className="mb-14 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#0C121C] to-[#121B2A] border-2 border-[#6DA7BF]/40 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#6DA7BF]/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Executive Summary: The Safety Architecture Decision Framework
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-200 font-normal leading-relaxed mb-6">
              Both safety relays and Safety PLCs can achieve <strong>Category 4 / Performance Level e (Cat 4 / PL e)</strong> under BS EN ISO 13849-1 and <strong>SIL 3</strong> under IEC 62061. Neither technology holds an inherent regulatory safety monopoly. The decision is purely an engineering, spatial, and financial optimization problem:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10 space-y-2.5">
                <h3 className="text-sm font-bold text-[#6DA7BF] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#6DA7BF]" />
                  Deploy Hardwired Safety Relays If:
                </h3>
                <ul className="text-xs text-slate-300 space-y-2 list-disc list-inside font-light">
                  <li>Your system requires <strong>1 to 3 simple safety functions</strong> (e.g., an E-stop loop and two interlocked guard gates).</li>
                  <li>A <strong>global machine shutdown</strong> is acceptable upon any trip condition.</li>
                  <li>You mandate <strong>zero software overhead</strong>, zero licensed programming suites, and screwdriver-only commissioning.</li>
                  <li>Fast delivery is required with minimal upfront non-recurring engineering (NRE) investment.</li>
                </ul>
              </div>

              <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10 space-y-2.5">
                <h3 className="text-sm font-bold text-[#6DA7BF] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#6DA7BF]" />
                  Deploy a Failsafe Safety PLC If:
                </h3>
                <ul className="text-xs text-slate-300 space-y-2 list-disc list-inside font-light">
                  <li>The machine has <strong>4 or more independent safety functions</strong> or segmented production zones.</li>
                  <li>You require <strong>zoned isolation</strong> (stopping Conveyor 1 while Robot Cell 2 continues active production).</li>
                  <li>Your drives require <strong>safe network motion</strong> (STO, SLS, SOS via PROFIsafe, CIP Safety, or FSoE).</li>
                  <li>Maintenance demands <strong>plain-text HMI fault diagnostics</strong> rather than counting blinking LED flashes.</li>
                </ul>
              </div>
            </div>

            <div className="text-xs sm:text-sm text-slate-300 bg-white/5 p-4 rounded-xl border border-white/10 flex items-start gap-3 mb-4">
              <Scale className="w-5 h-5 text-[#6DA7BF] shrink-0 mt-0.5" />
              <div>
                <strong>The TCO Crossover Point:</strong> For UK machine builders, the total cost of ownership (combining hardware, cabinet footprint, wiring labor, and SISTEMA documentation) tips decisively in favor of a Safety PLC at exactly <strong>4 to 5 safety functions</strong>. Below 4 functions, relays are cheaper. Above 5 functions, hardwired relay banks cost up to 45% more due to labor-intensive point-to-point wiring and massive panel real estate consumption.
              </div>
            </div>

            <div className="p-5 rounded-xl bg-white/[0.04] border border-[#6DA7BF]/30 space-y-3">
              <h3 className="text-sm font-bold text-white">
                Why UK Specifiers Shortlist MASK Control Systems (Cullompton, UK)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-[#070D16] border border-white/10">
                  <div className="font-bold text-[#6DA7BF]">SISTEMA &amp; PLr Reports</div>
                  <p className="text-slate-300 font-light mt-1">Full BS EN ISO 13849-1:2023 SISTEMA calculation dossiers, MTTFd logs &amp; UKCA Technical Construction Files.</p>
                </div>
                <div className="p-3 rounded-lg bg-[#070D16] border border-white/10">
                  <div className="font-bold text-[#6DA7BF]">Safe Networks &amp; STO</div>
                  <p className="text-slate-300 font-light mt-1">Certified integration for Siemens PROFIsafe, Allen-Bradley CIP Safety, Omron FSoE, and multi-zone STO/SLS.</p>
                </div>
                <div className="p-3 rounded-lg bg-[#070D16] border border-white/10">
                  <div className="font-bold text-emerald-400">Open Code &amp; 4-6 Wk Build</div>
                  <p className="text-slate-300 font-light mt-1">100% open Safety PLC software handover paired with BS 7671 / EN 60204-1 Devon panel build and FAT.</p>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Explore turnkey failsafe cabinet builds via our{" "}
                <Link href="/electrical-control-panel-design/" className="text-[#6DA7BF] underline font-semibold hover:text-white">
                  BS EN 61439 &amp; ISO 13849-1 electrical control panel manufacturing
                </Link>{" "}
                and{" "}
                <Link href="/plc-programming/" className="text-[#6DA7BF] underline hover:text-white">
                  multi-platform Safety PLC programming
                </Link>{" "}
                capabilities.
              </p>
            </div>
          </div>

          {/* Article Main Text Stream */}
          <article className="space-y-14 text-slate-300 leading-relaxed font-light text-base sm:text-lg">

            {/* Section 1 */}
            <section className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#6DA7BF]/10 text-[#6DA7BF] flex items-center justify-center font-mono font-bold text-sm border border-[#6DA7BF]/20">
                  01
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Foundational Standards: BS EN ISO 13849-1:2023 vs IEC 62061
                </h2>
              </div>

              <p>
                In European and UK machinery directives, complying with the <strong>Supply of Machinery (Safety) Regulations 2008</strong> and <strong>PUWER 1998</strong> requires functional safety verification through harmonised standards. For electrical, electronic, and programmable safety-related systems (SRCFS), two primary standards govern industrial compliance: <strong>BS EN ISO 13849-1</strong> (Performance Levels PL a through PL e) and <strong>BS EN IEC 62061</strong> (Safety Integrity Levels SIL 1 through SIL 3).
              </p>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-400" />
                  Debunking the Primary Industry Myth: PL e Is Not Exclusive to PLCs
                </h3>
                <p className="text-sm text-slate-300 font-light leading-relaxed">
                  A common misconception among machinery buyers and plant maintenance teams is that a programmable Safety PLC is inherently "safer" or provides a "higher safety grade" than an electromechanical safety relay. Under ISO 13849-1, this premise is mathematically incorrect. Both technologies are certified to achieve the pinnacle ratings of <strong>Category 4 / PL e</strong> and <strong>SIL 3</strong>.
                </p>
                <p className="text-sm text-slate-300 font-light leading-relaxed">
                  The logic solver (whether a Pilz PNOZ relay or a Siemens S7-1500F Safety CPU) represents only one constituent block of the safety loop: <strong>Input &rarr; Logic &rarr; Output</strong>. In real-world validation, the logic unit contributes less than 5% of the total dangerous failure probability. The weakest link is almost universally the physical actuators (weld-prone power contactors, pneumatic dump valves) or mechanical input switches subjected to physical wear.
                </p>
              </div>

              <h3 className="text-xl font-bold text-white pt-4">
                The Four Mathematical Pillars of BS EN ISO 13849-1:2023
              </h3>

              <p>
                Under the revised <strong>BS EN ISO 13849-1:2023</strong> edition, achieving a designated Performance Level requires validating four quantitative and qualitative metrics simultaneously:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                  <span className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider font-bold">Pillar 1</span>
                  <h4 className="text-base font-bold text-white">Design Architecture (Category)</h4>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    Defines structural fault tolerance. Cat B and Cat 1 are single-channel with zero fault redundancy. Cat 2 incorporates periodic testing. Cat 3 and Cat 4 demand redundant, dual-channel architectures where a single component fault will not lead to loss of the safety function. Cat 4 mandates continuous cross-monitoring that detects accumulation of undetected faults.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                  <span className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider font-bold">Pillar 2</span>
                  <h4 className="text-base font-bold text-white">Mean Time to Dangerous Failure (MTTFd)</h4>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    The statistical operating lifespan before a dangerous failure occurs. Grouped into three mathematical bands: Low (3 to 10 years), Medium (10 to 30 years), and High (30 to 100 years). Calculated per channel using manufacturers B10d data and operational cycle frequencies (nop).
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                  <span className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider font-bold">Pillar 3</span>
                  <h4 className="text-base font-bold text-white">Diagnostic Coverage (DCavg)</h4>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    The percentage of dangerous failures detected by internal self-diagnostics. Categorized as None (DC &lt; 60%), Low (60% to 90%), Medium (90% to 99%), and High (DC &gt;= 99%). Cat 4 architectures strictly mandate DCavg of Medium or High.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                  <span className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider font-bold">Pillar 4</span>
                  <h4 className="text-base font-bold text-white">Common Cause Failure (CCF)</h4>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    Defense against environmental and systemic failures affecting both redundant channels simultaneously (e.g., thermal overload, electromagnetic noise, voltage spikes). Validated via a strict point-scoring matrix where a minimum of 65 points out of 100 is legally required.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm text-slate-300">
                <strong>Critical Update in ISO 13849-1:2023:</strong> The 2023 release introduces explicit requirements for safety software modularity, strict configuration data verification, enhanced EMC disturbance immunity criteria, and direct cross-referencing to <strong>IEC 62443</strong> industrial cybersecurity to protect safety controllers from unauthorized network modification.
              </div>
            </section>

            {/* Section 2 */}
            <section className="space-y-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#6DA7BF]/10 text-[#6DA7BF] flex items-center justify-center font-mono font-bold text-sm border border-[#6DA7BF]/20">
                  02
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Hardware Anatomy: Relays vs Failsafe Safety PLCs
                </h2>
              </div>

              <p>
                Understanding how safety integrity is physically realized within the cabinet requires analyzing the distinct internal architectures of electromechanical safety relays and microchip-driven failsafe controllers.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                {/* Safety Relay Column */}
                <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 space-y-4">
                  <div className="flex items-center gap-2 text-white font-bold text-lg">
                    <Sliders className="w-5 h-5 text-[#6DA7BF]" />
                    <h3>Electromechanical Safety Relay</h3>
                  </div>
                  <p className="text-sm text-slate-300 font-light leading-relaxed">
                    A safety relay uses <strong>force-guided contacts</strong> (mechanically linked according to BS EN 50205 Type A). If a normally-open (N/O) power contact welds shut due to an inrush short-circuit, the internal mechanical bar physically prevents the normally-closed (N/C) monitor contact from closing.
                  </p>
                  <ul className="text-xs text-slate-400 space-y-2 list-disc list-inside font-light">
                    <li><strong>External Device Monitoring (EDM):</strong> Prevents restart if external contactor auxiliary contacts fail to return to rest state.</li>
                    <li><strong>Cross-Fault Detection:</strong> Sends opposing test voltages (e.g., 24V on Channel A, 0V on Channel B) across dual E-stop channels to detect cable pinch shorts instantly.</li>
                    <li><strong>Deterministic Execution:</strong> Direct hardware logic with reaction times under 15ms. Zero firmware, zero software compiler, zero memory corruption vectors.</li>
                  </ul>
                </div>

                {/* Safety PLC Column */}
                <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 space-y-4">
                  <div className="flex items-center gap-2 text-white font-bold text-lg">
                    <Cpu className="w-5 h-5 text-[#6DA7BF]" />
                    <h3>Failsafe Safety PLC (F-CPU)</h3>
                  </div>
                  <p className="text-sm text-slate-300 font-light leading-relaxed">
                    A Safety PLC executes a <strong>1oo2D (1-out-of-2 with Diagnostics)</strong> or <strong>2oo3</strong> multi-core redundant microprocessor architecture. Two independent processing cores execute identical safety logic simultaneously using diverse compilation or inverted memory mapping.
                  </p>
                  <ul className="text-xs text-slate-400 space-y-2 list-disc list-inside font-light">
                    <li><strong>Clock Cross-Comparison:</strong> Continuous hardware comparator checks register outputs between cores. A 1-bit discrepancy trips the system to safe state within 1 cycle.</li>
                    <li><strong>Dark &amp; Light Test Pulses:</strong> Digital safety outputs emit sub-millisecond test pulses (dark tests) to confirm output transistors can switch off without dropping actuator power.</li>
                    <li><strong>Certified F-Libraries:</strong> TÜV-certified function blocks for emergency stop, light curtain muting, two-hand control, and interlocks locked against runtime manipulation.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 3 */}
            <section className="space-y-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#6DA7BF]/10 text-[#6DA7BF] flex items-center justify-center font-mono font-bold text-sm border border-[#6DA7BF]/20">
                  03
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  The Safe Networking Revolution: The Black Channel Principle
                </h2>
              </div>

              <p>
                In traditional relay cabinets, every safety input and contactor feedback loop requires dedicated, multi-core shielded copper wiring running back to central terminal strips. In modern modular production plants, this hardwired model breaks down. The industry solution is <strong>Safety over Fieldbus</strong> governed by <strong>IEC 61784-3</strong>.
              </p>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 space-y-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Cable className="w-5 h-5 text-[#6DA7BF]" />
                  How the Black Channel Principle Operates in Practice
                </h3>
                <p className="text-sm text-slate-300 font-light leading-relaxed">
                  The Black Channel concept treats the transmission medium (standard Ethernet switches, Cat6 cables, Wi-Fi bridges, slip rings, and standard operating system protocol stacks) as untrusted and potentially unreliable. Instead of certifying every network switch to SIL 3, the safety data packet carries its own mathematical armor:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-2">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                    <div className="text-xs font-mono text-[#6DA7BF] font-bold">1. 32-Bit CRC</div>
                    <p className="text-xs text-slate-400 font-light">Cyclic Redundancy Checks detect any corrupted or transposed bits caused by EMC interference.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                    <div className="text-xs font-mono text-[#6DA7BF] font-bold">2. Sequence Counter</div>
                    <p className="text-xs text-slate-400 font-light">Consecutive numbering detects dropped, repeated, or out-of-order telegram packets instantly.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                    <div className="text-xs font-mono text-[#6DA7BF] font-bold">3. Watchdog Timer</div>
                    <p className="text-xs text-slate-400 font-light">Timestamp acknowledgment ensures packet age cannot exceed maximum allowable safe reaction time.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                    <div className="text-xs font-mono text-[#6DA7BF] font-bold">4. Safety Addresses</div>
                    <p className="text-xs text-slate-400 font-light">Unique Safety Network Numbers (SNN) verify data originates from and arrives at the designated device only.</p>
                  </div>
                </div>
              </div>

              <h3 className="text-xl font-bold text-white pt-4">
                Safe Motion (IEC 61800-5-2) vs Hardwired Power Contactors
              </h3>

              <p>
                Perhaps the single greatest engineering benefit of a Safety PLC architecture is direct integration with <strong>Safe Motion</strong> functions built into modern variable frequency drives (VFDs) and servo inverters:
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm border-collapse border border-white/10 rounded-xl overflow-hidden">
                  <thead className="bg-[#0C121C] text-white font-bold border-b border-white/10">
                    <tr>
                      <th className="p-4">Safe Motion Function</th>
                      <th className="p-4">Standard Definition</th>
                      <th className="p-4">Traditional Hardwired Equivalent</th>
                      <th className="p-4">Operational Advantage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-light text-slate-300">
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-mono text-[#6DA7BF] font-bold">Safe Torque Off (STO)</td>
                      <td className="p-4">Disables gate drive pulses to IGBTs; motor cannot produce rotational torque.</td>
                      <td className="p-4">Dual redundant 3-phase line contactors breaking motor power.</td>
                      <td className="p-4">Zero mechanical wear, eliminates contactor coil heat, restarts instantly without re-energizing mains.</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-mono text-[#6DA7BF] font-bold">Safe Stop 1 (SS1)</td>
                      <td className="p-4">Initiates a controlled deceleration ramp, then triggers STO once stopped.</td>
                      <td className="p-4">Delayed off-relay triggering physical brakes or reverse-current injection.</td>
                      <td className="p-4">Prevents high-inertia loads (centrifuges, saws) from coasting for minutes; reduces stopping distance by 80%.</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-mono text-[#6DA7BF] font-bold">Safely-Limited Speed (SLS)</td>
                      <td className="p-4">Monitors motor shaft speed via safe encoder; trips if speed exceeds threshold.</td>
                      <td className="p-4">Virtually impossible with electromechanical relays without complex external cam timers.</td>
                      <td className="p-4">Enables safe manual jog/teach modes with guard doors open; dramatically slashes maintenance setup time.</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-mono text-[#6DA7BF] font-bold">Safe Direction (SDI)</td>
                      <td className="p-4">Ensures motor can only rotate in one permitted direction (e.g., feed-out only).</td>
                      <td className="p-4">Mechanical ratchets or complex interlocked forward/reverse contactor arrays.</td>
                      <td className="p-4">Allows operators to clear jams while guaranteeing the drive cannot crush backward into the hazard zone.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 4 */}
            <section className="space-y-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#6DA7BF]/10 text-[#6DA7BF] flex items-center justify-center font-mono font-bold text-sm border border-[#6DA7BF]/20">
                  04
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  The Economic &amp; Engineering Crossover Point (Real-World UK Cost Model)
                </h2>
              </div>

              <p>
                To provide machinery OEMs and plant engineers with actionable data, MASK Control Systems audited real engineering hours, component BOM costs, and panel fabrication metrics across three standard machine scales: Small (2 safety functions), Medium (5 safety functions), and Large (12 safety functions).
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm border-collapse border border-white/10 rounded-xl overflow-hidden">
                  <thead className="bg-[#0C121C] text-white font-bold border-b border-white/10">
                    <tr>
                      <th className="p-4">Machine Scope</th>
                      <th className="p-4">Parameter</th>
                      <th className="p-4">Hardwired Relay Approach</th>
                      <th className="p-4">Failsafe Safety PLC Approach</th>
                      <th className="p-4">Financial Verdict</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-light text-slate-300">
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-white" rowSpan={3}>Small System (2 Functions)<br /><span className="text-xs text-slate-400">1x E-Stop, 1x Guard Interlock</span></td>
                      <td className="p-4">Hardware BOM</td>
                      <td className="p-4">&pound;320 (2x PNOZ Relays + Bases)</td>
                      <td className="p-4">&pound;1,450 (Compact F-CPU + I/O)</td>
                      <td className="p-4 font-bold text-emerald-400" rowSpan={3}>Safety Relay Wins<br /><span className="text-xs font-normal text-slate-400">Relay is &pound;1,180 cheaper total. Zero software license needed.</span></td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4">Panel Space &amp; Wiring</td>
                      <td className="p-4">90mm DIN rail, 4.5 wiring hrs</td>
                      <td className="p-4">160mm DIN rail, 3.0 wiring hrs</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4">Engineering &amp; SISTEMA</td>
                      <td className="p-4">3.0 engineering hrs</td>
                      <td className="p-4">7.0 engineering hrs (Code + Config)</td>
                    </tr>

                    <tr className="hover:bg-white/[0.02] bg-white/[0.01]">
                      <td className="p-4 font-bold text-[#6DA7BF]" rowSpan={3}>Medium System (5 Functions)<br /><span className="text-xs text-slate-400">2x E-Stops, 2x Gates, 1x Light Curtain, 2 Safe Zones</span></td>
                      <td className="p-4">Hardware BOM</td>
                      <td className="p-4">&pound;1,250 (5x Relays + Interlock modules)</td>
                      <td className="p-4">&pound;1,850 (F-CPU + 16/8 F-DI/F-DO slice)</td>
                      <td className="p-4 font-bold text-[#6DA7BF]" rowSpan={3}>Crossover Point: Tie / PLC Wins<br /><span className="text-xs font-normal text-slate-400">Higher PLC hardware cost offset by 11 fewer wiring hours and HMI text diagnostics.</span></td>
                    </tr>
                    <tr className="hover:bg-white/[0.02] bg-white/[0.01]">
                      <td className="p-4">Panel Space &amp; Wiring</td>
                      <td className="p-4">380mm DIN rail, 18.0 wiring hrs</td>
                      <td className="p-4">190mm DIN rail, 7.0 wiring hrs</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02] bg-white/[0.01]">
                      <td className="p-4">Engineering &amp; SISTEMA</td>
                      <td className="p-4">8.0 engineering hrs</td>
                      <td className="p-4">9.5 engineering hrs</td>
                    </tr>

                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-white" rowSpan={3}>Large Cell (12 Functions)<br /><span className="text-xs text-slate-400">6x E-Stops, 4x Safety Gates, 2x Area Scanners, STO to 6 Drives, 4 Zones</span></td>
                      <td className="p-4">Hardware BOM</td>
                      <td className="p-4">&pound;3,900 (Complex relay array + timers)</td>
                      <td className="p-4">&pound;3,200 (F-CPU + Decentralised IP67 F-I/O)</td>
                      <td className="p-4 font-bold text-[#6DA7BF]" rowSpan={3}>Safety PLC Decisively Wins<br /><span className="text-xs font-normal text-slate-400">PLC saves &pound;2,800+ total, frees 60% enclosure volume, and eliminates field junction boxes.</span></td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4">Panel Space &amp; Wiring</td>
                      <td className="p-4">950mm DIN rail, 52.0 wiring hrs</td>
                      <td className="p-4">280mm DIN rail, 14.0 wiring hrs</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4">Engineering &amp; SISTEMA</td>
                      <td className="p-4">24.0 engineering hrs (complex logic tracing)</td>
                      <td className="p-4">16.0 engineering hrs (modular function blocks)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Workflow className="w-5 h-5 text-[#6DA7BF]" />
                  The Hidden Maintenance Cost: Mean Time to Repair (MTTR)
                </h3>
                <p className="text-sm text-slate-300 font-light leading-relaxed">
                  When a safety channel trips on an automotive or packaging line, production stops instantly. On a hardwired relay panel, technicians must decipher blinking LED codes or manually trace series-wired N/C auxiliary contacts through wiring ducts with a multimeter. In plants with 10+ interlocks, locating an intermittent gate switch fault routinely takes <strong>45 to 90 minutes</strong> of catastrophic downtime (&pound;1,500 to &pound;10,000+ per hour in lost throughput).
                </p>
                <p className="text-sm text-slate-300 font-light leading-relaxed">
                  On a Safety PLC, the HMI screen instantly displays: <em>"Safety Zone 3 Open: Guard Door 4 East Hinge Switch Discrepancy Fault (Channel A closed, Channel B open)"</em>. The technician walks straight to the exact physical hinge within 60 seconds, resetting the line immediately.
                </p>
              </div>
            </section>

            {/* Section 5 */}
            <section className="space-y-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#6DA7BF]/10 text-[#6DA7BF] flex items-center justify-center font-mono font-bold text-sm border border-[#6DA7BF]/20">
                  05
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Step-by-Step SISTEMA Calculation &amp; Validation Methodology
                </h2>
              </div>

              <p>
                To achieve legally defensible compliance under BS EN ISO 13849-1, every safety function must be modeled in <strong>SISTEMA</strong> (Safety Integrity Software Tool for the Evaluation of Machine Applications), published by the Institute for Occupational Safety and Health of the German Social Accident Insurance (IFA).
              </p>

              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#6DA7BF]/20 text-[#6DA7BF] text-xs font-mono font-bold flex items-center justify-center">1</span>
                    Subsystem 1: Input (Sensors &amp; Initiators)
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Model dual-channel electro-sensitive protective equipment (ESPE / Light Curtains) or mechanically actuated tongue interlocks. Obtain the manufacturer B10d (number of operating cycles until 10% of components fail dangerously). Calculate operational switching cycles (nop = operations/hour &times; hours/day &times; days/year). SISTEMA then computes MTTFd = B10d / (0.1 &times; nop).
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#6DA7BF]/20 text-[#6DA7BF] text-xs font-mono font-bold flex items-center justify-center">2</span>
                    Subsystem 2: Logic (Safety Relay or Safety PLC)
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Import verified VDMA 66413 XML component libraries directly from manufacturers (e.g., Pilz, Siemens, Rockwell, Phoenix Contact, Omron). Because certified F-CPUs and safety relays are complete, sealed functional units, manufacturers provide pre-calculated PFHd (Probability of Dangerous Failure per Hour) values (typically 1.2 &times; 10<sup>-9</sup> / hour) and predefined PL e / Cat 4 certification blocks.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#6DA7BF]/20 text-[#6DA7BF] text-xs font-mono font-bold flex items-center justify-center">3</span>
                    Subsystem 3: Output (Actuators &amp; Power Contactors)
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Model dual redundant electromechanical contactors wired in series to isolate the motor mains, with auxiliary N/C contacts routed back into the logic feedback monitoring loop (EDM). Alternatively, model the direct Safe Torque Off (STO) input terminals of the inverter drive. STO inputs yield virtually zero electromechanical wear compared to contactors, yielding significantly higher MTTFd values.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-2 text-slate-200">
                  <h4 className="text-sm font-bold text-amber-300 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-400" />
                    The Actuator Bottleneck: Why a &pound;5,000 Safety PLC Cannot Save Bad Output Design
                  </h4>
                  <p className="text-xs font-light leading-relaxed">
                    Under ISO 13849-1, the final achievable Performance Level of a safety loop is capped by the <em>lowest</em> scoring subsystem. If an automation engineer installs a Cat 4 / PL e Safety PLC, but uses a single standard 400V contactor without mirror contacts or feedback monitoring on the motor output, the output subsystem collapses to <strong>Category 1</strong>, capping the entire machine safety loop at <strong>PL c</strong>, regardless of the PLC sophistication.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 6 */}
            <section className="space-y-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#6DA7BF]/10 text-[#6DA7BF] flex items-center justify-center font-mono font-bold text-sm border border-[#6DA7BF]/20">
                  06
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  UK Statutory Compliance: PUWER 1998 &amp; UKCA Technical File
                </h2>
              </div>

              <p>
                For plant owners and manufacturing operations directors in the United Kingdom, ensuring machinery compliance with <strong>PUWER 1998 (Provision and Use of Work Equipment Regulations)</strong> is a criminal law duty enforced by the Health and Safety Executive (HSE).
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <FileCheck className="w-4 h-4 text-[#6DA7BF]" />
                    PUWER Regulation 11: Dangerous Parts
                  </h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    Mandates effective measures to prevent access to dangerous parts of machinery or stop movement before a person enters the danger zone. Safety circuits must achieve the designated Performance Level Required (PLr) calculated in the initial hazard assessment.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Lock className="w-4 h-4 text-[#6DA7BF]" />
                    PUWER Regulation 15: Control Systems
                  </h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    Explicitly states that failure of any control system or its software, or any power disruption, shall not expose persons to danger. Software password locking, checksum verification, and formal change-management logs are legally mandated.
                  </p>
                </div>
              </div>

              <p className="text-sm text-slate-300 font-light leading-relaxed pt-2">
                Every newly built or modified control panel delivered by MASK Control Systems includes a legally binding <strong>Technical Construction File (TCF)</strong> containing verified SISTEMA calculation reports, EPLAN CAD schematics, functional test certificates, and signed <strong>UK Declarations of Conformity</strong> supporting authorized UKCA and CE marking. View our{" "}
                <Link href="/electrical-control-panel-design/" className="text-[#6DA7BF] underline hover:text-white font-medium">bespoke electrical control panel design</Link>{" "}
                standards for full build details.
              </p>
            </section>

            {/* Section 7: Technical FAQ with Schema & Collapsed Accordions */}
            <section id="faq" className="space-y-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <HelpCircle className="w-7 h-7 text-[#6DA7BF]" />
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Frequently Asked Questions (Functional Safety Engineering)
                </h2>
              </div>

              <p className="text-slate-400 text-sm font-light">
                Click any question below to explore technical answers regarding ISO 13849-1 compliance, safety networking, and cabinet architecture.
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
                Eliminate Machinery Safety Compliance Risk with MASK Controls
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
                Whether retrofitting aging safety relay stacks on existing UK plant machinery or architecting brand-new Category 4 / PL e failsafe control panels with CIP Safety or PROFIsafe, MASK Control Systems delivers turnkey, TÜV-certified functional safety engineering.
              </p>

              <div className="p-8 rounded-2xl bg-gradient-to-r from-[#0C121C] to-[#121B2A] border border-[#6DA7BF]/40 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-2 text-center md:text-left">
                  <h3 className="text-xl font-bold text-white">
                    Need a Formal ISO 13849-1 or SISTEMA Safety Audit?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-xl font-light">
                    Speak directly with our Functional Safety engineers in Devon. We design, build, program, and validate turnkey control panels for UK manufacturers and OEM machine builders.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                  <Link
                    href="/contact/"
                    className="px-6 py-3.5 rounded-xl bg-[#6DA7BF] text-slate-950 font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all text-center shadow-lg"
                  >
                    Consult a Safety Engineer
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
