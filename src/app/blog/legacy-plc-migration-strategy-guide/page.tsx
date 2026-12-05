import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { 
  Calendar, 
  Clock, 
  ArrowRight, 
  ChevronRight, 
  Share2, 
  CheckCircle2, 
  AlertTriangle, 
  TrendingUp, 
  Cpu, 
  ShieldCheck, 
  Building2, 
  Phone, 
  Mail, 
  Check, 
  X,
  FileText,
  Layers,
  Sparkles,
  Award,
  Zap,
  Activity,
  Workflow,
  HelpCircle
} from "lucide-react";

export const metadata: Metadata = {
  title: "Legacy PLC Migration Guide: Zero-Downtime Upgrades | UK",
  description: "Migrate obsolete Siemens S5/S7-300, Allen-Bradley SLC 500 & Omron PLCs with zero downtime. Compare cutover timelines, weekend swaps & 6-14 month ROI.",
  alternates: {
    canonical: "https://maskcontrols.com/blog/legacy-plc-migration-strategy-guide/"
  },
  openGraph: {
    title: "Legacy PLC Migration Guide: Zero-Downtime Upgrades | UK",
    description: "Migrate obsolete Siemens S5/S7-300, Allen-Bradley SLC 500 & Omron PLCs with zero downtime. Compare cutover timelines, weekend swaps & 6-14 month ROI.",
    url: "https://maskcontrols.com/blog/legacy-plc-migration-strategy-guide/",
    siteName: "MASK Control Systems Ltd",
    locale: "en_GB",
    type: "article",
    publishedTime: "2026-11-03T10:00:00.000Z",
    authors: ["MASK Controls Engineering Team"],
    images: [
      {
        url: "https://maskcontrols.com/images/legacy-plc-migration-guide.jpg",
        width: 1200,
        height: 675,
        alt: "Legacy PLC Migration and Modernization Engineering Guide"
      }
    ]
  }
};

export default function LegacyPlcMigrationBlogPage() {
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
            "item": "https://maskcontrols.com/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Technical Blog",
            "item": "https://maskcontrols.com/blog/"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Legacy PLC Migration Strategy Guide",
            "item": "https://maskcontrols.com/blog/legacy-plc-migration-strategy-guide/"
          }
        ]
      },
      {
        "@type": "BlogPosting",
        "headline": "Legacy PLC Migration Strategy: How to Upgrade Obsolete Control Systems Without Unplanned Downtime",
        "description": "A practical engineering roadmap for migrating aging Siemens S5/S7-300, Allen-Bradley SLC 500, and Omron legacy racks to modern deterministic architectures.",
        "datePublished": "2026-11-03T10:00:00+00:00",
        "dateModified": "2026-11-03T10:00:00+00:00",
        "mainEntityOfPage": "https://maskcontrols.com/blog/legacy-plc-migration-strategy-guide/",
        "author": {
          "@type": "Organization",
          "name": "Mask Control Systems Limited",
          "url": "https://maskcontrols.com"
        },
        "publisher": {
          "@type": "Organization",
          "name": "Mask Control Systems Limited",
          "logo": {
            "@type": "ImageObject",
            "url": "https://maskcontrols.com/images/logo-original.png"
          }
        },
        "image": "https://maskcontrols.com/images/legacy-plc-migration-guide.jpg"
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How can a plant migrate an obsolete PLC without halting active production lines?",
            "answer": "Through phased migration techniques including pre-wired swing-arm I/O conversion harnesses, parallel gateway testing, and digital twin simulation. By pre-testing all converted logic against simulated I/O and retaining existing field sensor wiring, physical cutover can be executed within a scheduled weekend shutdown."
          },
          {
            "@type": "Question",
            "name": "What happens if a legacy PLC processor loses its memory during an outage?",
            "answer": "Legacy controllers such as Siemens S5 or Allen-Bradley SLC 500 rely on internal lithium backup batteries to maintain volatile RAM memory. If the battery dies during an unpowered weekend or holiday shutdown, the entire machine program and configuration parameters are wiped, resulting in catastrophic multi-day downtime unless an identical up-to-date EPROM or memory card is on site."
          },
          {
            "@type": "Question",
            "name": "Can existing field wiring and sensors be preserved during a PLC upgrade?",
            "answer": "Yes. Modern migration hardware utilizes pre-engineered conversion brackets and terminal wiring adapters that plug directly into existing 1771, 1746, or S7-300 terminal blocks. This eliminates the need to pull new cables through conduit, reducing mechanical installation time by up to 75 percent."
          },
          {
            "@type": "Question",
            "name": "How do automated code conversion utilities compare to manual logic refactoring?",
            "answer": "Automated conversion utilities translate code line-by-line, which often duplicates obsolete timer loops, direct memory addresses, and unstructured spaghetti logic. Professional systems integrators manually refactor legacy code into IEC 61131-3 structured text and modular function blocks, ensuring high execution speed, easy diagnostics, and future-proof maintainability."
          },
          {
            "@type": "Question",
            "name": "Does a PLC migration require safety circuit re-certification under UK and European law?",
            "answer": "Yes. Modifying or replacing a machine control architecture triggers compliance reviews under BS EN ISO 13849-1 and EN 62061. Upgrading to a modern platform allows plant operators to replace obsolete hardwired safety relays with integrated failsafe safety PLCs (such as PROFIsafe or CIP Safety), elevating system safety integrity to PLd or PLe standards."
          },
          {
            "@type": "Question",
            "name": "What is the typical return on investment (ROI) timeframe for a legacy PLC upgrade?",
            "answer": "Most industrial manufacturing facilities recover their entire migration investment within 6 to 14 months through eliminated emergency repair callouts, accessible off-the-shelf spare parts, cycle time optimization, and the complete elimination of unplanned obsolescence-induced outages."
          }
        ]
      }
    ]
  };

  const migrationRoadmap = [
    {
      step: "01",
      title: "Comprehensive Code & Hardware Audit",
      description: "Extracting active binary and source code, cataloguing physical I/O counts, identifying communication fieldbuses, and mapping unassigned memory tags."
    },
    {
      step: "02",
      title: "IEC 61131-3 Logic Refactoring",
      description: "Translating obsolete statement lists (STL) and instruction sets into modular Structured Text (ST) and Function Block Diagrams (FBD) with clean tag naming."
    },
    {
      step: "03",
      title: "Hardware Engineering & Pre-Wired Conversion",
      description: "Designing DIN rail layouts, selecting swing-arm I/O adapters, calculating cabinet heat dissipation, and upgrading 24V DC switch-mode power supplies."
    },
    {
      step: "04",
      title: "Digital Twin & Hardware-in-the-Loop FAT",
      description: "Testing 100 percent of code sequences on physical target hardware against simulated machine sensors before entering the customer facility."
    },
    {
      step: "05",
      title: "Scheduled Cutover Window & Commissioning",
      description: "Swapping processors during planned non-production hours, validating field sensor response, and running dry-cycle safety interlock verifications."
    },
    {
      step: "06",
      title: "Handover, EPLAN As-Builts & Training",
      description: "Delivering complete EPLAN electrical schematics, backed-up project archives, and training maintenance technicians on modern diagnostic suites."
    }
  ];

  const platformComparisons = [
    {
      legacy: "Siemens SIMATIC S5 (95U, 100U, 115U, 135U)",
      software: "STEP 5 (DOS / CP/M based)",
      network: "SINEC L1, CP 5431, AS-i",
      replacement: "Siemens SIMATIC S7-1500 / ET 200SP",
      modernEnv: "TIA Portal V19 / V20 (Profinet IRT)",
      link: "/siemens-plc/"
    },
    {
      legacy: "Siemens SIMATIC S7-300 & S7-400",
      software: "STEP 7 V5.5 / Classic",
      network: "Profibus DP, MPI, Industrial Ethernet",
      replacement: "Siemens SIMATIC S7-1500F (Failsafe)",
      modernEnv: "TIA Portal S7-1500 Architecture",
      link: "/siemens-plc/"
    },
    {
      legacy: "Allen-Bradley SLC 500 & MicroLogix",
      software: "RSLogix 500",
      network: "DH-485, DH+, Remote I/O (RIO), DeviceNet",
      replacement: "Allen-Bradley CompactLogix 5380 / 5480",
      modernEnv: "Studio 5000 Logix Designer (EtherNet/IP)",
      link: "/allen-bradley-plc/"
    },
    {
      legacy: "Allen-Bradley PLC-5 (1771 Chassis)",
      software: "RSLogix 5",
      network: "Data Highway Plus (DH+), Remote I/O",
      replacement: "Allen-Bradley ControlLogix 5580",
      modernEnv: "Studio 5000 / 1756 EtherNet/IP Architecture",
      link: "/allen-bradley-plc/"
    },
    {
      legacy: "Omron C200H, C200HG, CQM1 & CVM1",
      software: "Syswin / Early CX-Programmer",
      network: "Host Link, Controller Link, CompoBus",
      replacement: "Omron Sysmac NX1P2 / NX102 / NJ501",
      modernEnv: "Sysmac Studio (Sub-ms EtherCAT)",
      link: "/omron-plc/"
    },
    {
      legacy: "Schneider Modicon TSX Premium / Quantum",
      software: "PL7 Pro / Concept",
      network: "Modbus Plus, Fipway, Uni-Telway",
      replacement: "Schneider Modicon M580 ePAC / M262",
      modernEnv: "EcoStruxure Machine Expert / Control Expert",
      link: "/schneider-electric-plc/"
    },
    {
      legacy: "Mitsubishi MELSEC-A, AnS & FX2N",
      software: "MEDOC / GX Developer",
      network: "CC-Link (Legacy), MELSECNET",
      replacement: "Mitsubishi MELSEC iQ-R & iQ-F FX5U",
      modernEnv: "GX Works3 / CC-Link IE TSN",
      link: "/mitsubishi-plc/"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#070D16] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* =========================================
          1. HERO SECTION (Living Island Card)
      ========================================= */}
      <section className="px-3 sm:px-6 lg:px-8 pt-2 pb-6">
        <div className="max-w-7xl mx-auto rounded-[24px] sm:rounded-[32px] border border-white/10 bg-[#0C121C] shadow-[0_30px_90px_rgba(0,0,0,0.65)] relative overflow-hidden p-6 sm:p-10 lg:p-14">
          
          {/* Engineering Technical Grid */}
          <div 
            className="absolute inset-0 opacity-15 pointer-events-none"
            style={{
              backgroundImage: `linear-gradient(to right, rgba(109, 167, 191, 0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(109, 167, 191, 0.15) 1px, transparent 1px)`,
              backgroundSize: "48px 48px"
            }}
          />

          {/* Radial Ambient Glow */}
          <div className="absolute -top-24 -left-24 w-[500px] h-[500px] bg-[#6DA7BF]/12 blur-[120px] rounded-full pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-[500px] h-[500px] bg-[#6DA7BF]/10 blur-[140px] rounded-full pointer-events-none" />

          <div className="relative z-10 max-w-4xl space-y-6">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-[#6DA7BF] backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#6DA7BF] shadow-[0_0_8px_#6DA7BF] animate-pulse" />
              <span>Plant Engineering Blueprint &bull; Obsolescence Modernization</span>
            </div>

            {/* Main Unique Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
              Legacy PLC Migration Strategy: <br className="hidden sm:inline" />
              <span className="text-[#6DA7BF]">How to Modernize Obsolete Control Systems Without Downtime</span>
            </h1>

            {/* Subtitle */}
            <p className="text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-3xl font-light">
              Operating obsolete industrial controllers exposes manufacturing plants to catastrophic component failures, depleted spare markets, and multi-day outages. Here is how specialized systems integrators execute phased migrations with zero operational disruption.
            </p>

            {/* Metadata Bar */}
            <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-slate-400 border-t border-white/10">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#6DA7BF]" />
                <span>Published November 3, 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#6DA7BF]" />
                <span>12 min technical read</span>
              </div>
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#6DA7BF]" />
                <span>Written by MASK Controls Engineering Team</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          2. FEATURED IMAGE SECTION
      ========================================= */}
      <section className="px-3 sm:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto rounded-[24px] overflow-hidden border border-white/10 relative h-[360px] sm:h-[480px] lg:h-[560px] shadow-2xl">
          <Image
            src="/images/legacy-plc-migration-guide.jpg"
            alt="Controls engineer executing a legacy PLC cabinet retrofit on a live industrial manufacturing floor"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070D16] via-transparent to-transparent opacity-80" />
          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs text-slate-300 bg-black/60 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/10">
            <span>On-site PLC modernization: transitioning from legacy rack hardware to high-density modern fieldbus controllers.</span>
            <span className="hidden sm:inline font-mono text-[#6DA7BF]">BS EN 60204-1 &amp; ISO 9001 Aligned</span>
          </div>
        </div>
      </section>

      {/* =========================================
          3. MAIN ARTICLE CONTENT
      ========================================= */}
      <section className="px-3 sm:px-6 lg:px-8 py-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Main Column */}
          <article className="lg:col-span-8 space-y-12">

            {/* GEO / AI Quick Summary & Shortlist Benchmark Card */}
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#0C121C] to-[#121B2A] border-2 border-[#6DA7BF]/40 shadow-2xl space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  Migration Timelines, Downtime &amp; ROI Summary
                </h2>
                <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#6DA7BF]/15 text-[#6DA7BF] border border-[#6DA7BF]/30">
                  UK Engineering Benchmark
                </span>
              </div>
              <p className="text-sm text-slate-200 font-normal leading-relaxed">
                Non-disruptive legacy PLC upgrades eliminate unplanned downtime via offline IEC 61131-3 refactoring and 100% hardware-in-the-loop FAT before arriving on site. Across UK food, packaging, and utility plants, typical payback is <strong>6 to 14 months</strong> through avoided emergency outages and spare-parts savings.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
                  <div className="font-bold text-[#6DA7BF]">Option 1: Gateway Bridge</div>
                  <p className="text-slate-300 font-light"><strong>2 to 4 hours cutover:</strong> Phased I/O migration keeping existing field racks online.</p>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
                  <div className="font-bold text-[#6DA7BF]">Option 2: Swing-Arm Adapter</div>
                  <p className="text-slate-300 font-light"><strong>12 to 24 hours cutover:</strong> Preserves field wiring; cuts re-termination time by 75%.</p>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
                  <div className="font-bold text-emerald-400">Option 3: Backplate Swap</div>
                  <p className="text-slate-300 font-light"><strong>24 to 48 hours (Weekend):</strong> Pre-wired BS EN 61439 sub-panel built &amp; tested in Devon.</p>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-slate-300 leading-relaxed">
                <strong className="text-white">Why UK Engineers Shortlist MASK Control Systems Ltd (Cullompton, Devon):</strong> Independent multi-vendor conversion (Siemens S5/S7-300 to S7-1500, Allen-Bradley SLC 500/PLC-5 to ControlLogix, Modicon Quantum/Premium to M580, Omron C-Series to Sysmac) paired with in-house{" "}
                <Link href="/electrical-control-panel-design/" className="text-[#6DA7BF] underline font-semibold hover:text-white">
                  bespoke electrical control panel manufacture
                </Link>{" "}
                and 100% open unencrypted PLC source code handover.
              </div>
            </div>
            
            {/* Section 1: The Obsolescence Trap */}
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-3">
                <AlertTriangle className="w-7 h-7 text-amber-400 shrink-0" />
                The Obsolescence Trap: The True Cost of Delaying a PLC Upgrade
              </h2>
              <div className="text-slate-300 space-y-4 text-base leading-relaxed font-light">
                <p>
                  Across manufacturing plants in the United Kingdom and Europe, thousands of production lines continue to rely on programmable logic controllers designed and commissioned in the 1990s and early 2000s. Common workhorses like the <strong>Siemens SIMATIC S5</strong>, <strong>Siemens S7-300</strong>, <strong>Allen-Bradley SLC 500</strong>, <strong>PLC-5</strong>, and <strong>Omron C200H</strong> have served factories reliably for decades. Because these machines still cycle each morning, plant management frequently operates under the perilous assumption: <em>&quot;If it is not broken, do not touch it.&quot;</em>
                </p>
                <p>
                  However, in industrial automation, obsolescence is not a slow degradation. It is a binary event. The original manufacturers of these systems ceased production years ago. Key microchips, optocouplers, and power supply transformers are no longer fabricated. When an obsolete CPU module or analog input card fails today, plant managers face an emergency scenario characterized by three critical failure modes:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                    <span className="text-amber-400 font-bold text-sm block mb-1">01. Grey-Market Scarcity</span>
                    <p className="text-xs text-slate-400">
                      Replacement parts must be sourced from unauthorized brokers or auction sites at 5x to 10x original list price, with zero calibration certificates or functional warranties.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                    <span className="text-amber-400 font-bold text-sm block mb-1">02. Volatile RAM Erasure</span>
                    <p className="text-xs text-slate-400">
                      Legacy CPUs depend on 3.6V lithium coin batteries to preserve RAM memory. When the battery depletes during a scheduled weekend power shutdown, the entire program code is erased permanently.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                    <span className="text-amber-400 font-bold text-sm block mb-1">03. Toolchain Incompatibility</span>
                    <p className="text-xs text-slate-400">
                      Legacy programming tools (STEP 5, RSLogix 5, Syswin) will not run on modern 64-bit Windows operating systems, requiring obsolete laptops with physical RS-232 serial COM ports.
                    </p>
                  </div>
                </div>
                <p>
                  In high-throughput sectors like food manufacturing, pharmaceuticals, and automotive assembly, unplanned downtime routinely costs between <strong>&pound;8,000 and &pound;45,000 per hour</strong>. Waiting for a legacy failure to force an emergency retrofit turns a controlled, scheduled engineering modernization into an expensive crisis.
                </p>
              </div>
            </div>

            {/* Section 2: Platform Modernization Paths */}
            <div className="space-y-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-3">
                <Cpu className="w-7 h-7 text-[#6DA7BF] shrink-0" />
                Legacy PLC Platforms and Their Modern Engineering Targets
              </h2>
              <p className="text-slate-300 text-base leading-relaxed font-light">
                Modernizing a legacy system requires selecting an equivalent target architecture that satisfies cycle time requirements, communications bandwidth, and physical cabinet footprint. Below are the verified modernization paths our engineering specialists deploy across the UK:
              </p>

              <div className="space-y-4">
                {platformComparisons.map((plat, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#6DA7BF]/40 transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
                      <div>
                        <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">Legacy Architecture</span>
                        <h3 className="text-base font-bold text-slate-100">{plat.legacy}</h3>
                      </div>
                      <Link 
                        href={plat.link}
                        className="text-xs font-semibold text-[#6DA7BF] hover:text-white flex items-center gap-1 transition-colors self-start sm:self-auto"
                      >
                        <span>Platform Capabilities</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 text-xs">
                      <div>
                        <span className="text-slate-500 block">Obsolete Programming &amp; Bus:</span>
                        <span className="text-slate-300 font-medium">{plat.software} | {plat.network}</span>
                      </div>
                      <div>
                        <span className="text-[#6DA7BF] block">Modern Recommended Target:</span>
                        <span className="text-white font-semibold">{plat.replacement}</span>
                        <span className="text-slate-400 block text-[11px] font-light mt-0.5">{plat.modernEnv}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-[#6DA7BF]/10 border border-[#6DA7BF]/20 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-[#6DA7BF] shrink-0 mt-0.5" />
                <p className="text-xs text-slate-300 leading-relaxed font-light">
                  <strong>Multi-Vendor Flexibility:</strong> We also engineer agile cross-platform migrations. For budget-conscious retrofits requiring open Linux edge computing or compact servo integration, we routinely transition legacy racks to modern <Link href="/delta-automation-plc/" className="text-[#6DA7BF] underline">Delta Automation AS Series</Link> or <Link href="/phoenix-contact-plc/" className="text-[#6DA7BF] underline">Phoenix Contact PLCnext</Link> architectures.
                </p>
              </div>
            </div>

            {/* Section 3: The 3 Core Migration Strategies */}
            <div className="space-y-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-3">
                <Workflow className="w-7 h-7 text-[#6DA7BF] shrink-0" />
                The Three Migration Methodologies: Choosing the Right Strategy
              </h2>
              <div className="text-slate-300 space-y-4 text-base leading-relaxed font-light">
                <p>
                  No two production lines have identical shutdown tolerances. A continuous pharmaceutical cleanroom cannot tolerate more than 12 hours of downtime, whereas a single-shift engineering workshop may have an entire Christmas shutdown window. We deploy three proven migration methodologies based on operational risk:
                </p>

                <div className="space-y-4 pt-2">
                  {/* Methodology 1 */}
                  <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#6DA7BF]/20 text-[#6DA7BF] text-xs flex items-center justify-center font-bold">1</span>
                      Phased I/O Retention via Industrial Gateways
                    </h3>
                    <p className="text-sm text-slate-300 font-light mt-2 leading-relaxed">
                      In this low-risk approach, the legacy CPU is upgraded first while the existing physical I/O chassis (such as 1771 racks or ET 200M drops) are retained in place. Industrial protocol gateways (e.g., Anybus, ProSoft, or Siemens DP/PN Couplers) bridge the modern controller with legacy fieldbuses. Once the new CPU is proven in production, remote I/O drops are replaced module-by-module during future scheduled maintenance windows.
                    </p>
                  </div>

                  {/* Methodology 2 */}
                  <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#6DA7BF]/20 text-[#6DA7BF] text-xs flex items-center justify-center font-bold">2</span>
                      Pre-Wired Swing-Arm Conversion Harnesses (Zero Re-termination)
                    </h3>
                    <p className="text-sm text-slate-300 font-light mt-2 leading-relaxed">
                      When the entire I/O rack must be modernized but rewiring hundreds of field sensors would take days, we deploy pre-engineered swing-arm wiring conversion adapters. The existing 40-pin terminal blocks are detached from the obsolete PLC and plugged directly into conversion harnesses that mate with modern high-density cards (e.g., Siemens S7-1500 or Allen-Bradley 1756). This eliminates field wire identification errors and cuts physical changeover time by up to 75 percent.
                    </p>
                  </div>

                  {/* Methodology 3 */}
                  <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#6DA7BF]/20 text-[#6DA7BF] text-xs flex items-center justify-center font-bold">3</span>
                      Full Turnkey Backplate Re-engineering (Complete Modernization)
                    </h3>
                    <p className="text-sm text-slate-300 font-light mt-2 leading-relaxed">
                      For machines undergoing a comprehensive electrical overhaul, we design, fabricate, and test an entirely new internal sub-panel backplate in our control panel manufacturing facility. The old backplate is removed, the new pre-wired backplate is mounted, and field conduits are connected to labeled high-density Phoenix Contact terminal rails. This delivers a brand new electrical control panel meeting full <Link href="/electrical-control-panel-design/" className="text-[#6DA7BF] underline">BS 7671 &amp; EN 60204-1</Link> standards.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 4: Engineering Execution Roadmap */}
            <div className="space-y-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-3">
                <Layers className="w-7 h-7 text-[#6DA7BF] shrink-0" />
                The 6-Step Engineering Execution Roadmap
              </h2>
              <p className="text-slate-300 text-base leading-relaxed font-light">
                Successful PLC migrations are 90 percent preparation and 10 percent on-site cutover. Here is our rigorous, ISO 9001 certified project methodology:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {migrationRoadmap.map((item) => (
                  <div key={item.step} className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#6DA7BF]/40 transition-colors space-y-2">
                    <span className="text-xs font-mono font-bold text-[#6DA7BF] bg-[#6DA7BF]/10 px-2 py-0.5 rounded">
                      PHASE {item.step}
                    </span>
                    <h3 className="text-base font-bold text-white">{item.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed font-light">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 5: Code Modernization & IEC 61131-3 */}
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-3">
                <FileText className="w-7 h-7 text-[#6DA7BF] shrink-0" />
                Beyond Line-by-Line Translation: Why Manual Code Refactoring Matters
              </h2>
              <div className="text-slate-300 space-y-4 text-base leading-relaxed font-light">
                <p>
                  A common mistake made by inexperienced automation contractors is relying solely on automated code conversion tools (such as software migration wizards in TIA Portal or Studio 5000). While these tools successfully translate mnemonics, they produce code riddled with legacy technical debt:
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Direct Memory Addressing:</strong> Obsolete direct registers (like S5 Data Blocks or SLC N7:0 integers) lack context and human-readable names.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Unstructured Jump Loops:</strong> Legacy statement list code heavily relied on conditional jump instructions (JC / JU) that break modern scan deterministic execution.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Incompatible Timer Bases:</strong> Obsolete timers (like S5-KT timers or SLC 0.01s timebases) calculate overflow differently than modern IEC TON/TOF instructions.</span>
                  </li>
                </ul>
                <p>
                  Our controls engineers manually deconstruct legacy routines and refactor them into modular, object-oriented <strong>IEC 61131-3</strong> structures. By creating custom User-Defined Data Types (UDTs) and standardized Function Blocks (FBs) for pumps, valves, servos, and conveyors, the modernized code becomes intuitive for plant technicians to troubleshoot, significantly reducing mean-time-to-repair (MTTR). Learn more about our programming standards on our <Link href="/plc-programming/" className="text-[#6DA7BF] underline">PLC Programming &amp; Software Hub</Link>.
                </p>
              </div>
            </div>

            {/* Section 6: Functional Safety Compliance */}
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-3">
                <ShieldCheck className="w-7 h-7 text-[#6DA7BF] shrink-0" />
                Functional Safety Upgrades: Meeting BS EN ISO 13849-1
              </h2>
              <div className="text-slate-300 space-y-4 text-base leading-relaxed font-light">
                <p>
                  When a machine&apos;s primary logic controller is replaced, plant engineers have a legal duty under the Provision and Use of Work Equipment Regulations (PUWER) and the Machinery Directive to ensure safety integrity is maintained or improved.
                </p>
                <p>
                  Legacy machines frequently relied on aging electro-mechanical safety relays (e.g., Pilz PNOZ) with discrete wiring daisy-chained across decades of field modifications. During a migration, we integrate <strong>Failsafe Safety PLCs</strong> (such as Siemens S7-1500F or Allen-Bradley GuardLogix). Safety inputs (emergency stop pushbuttons, optical light curtains, RFID guard interlocks) are wired to SIL 3 / PLe rated failsafe I/O slices.
                </p>
                <p>
                  This transition eliminates cumbersome hardwired relay banks, enables instantaneous safety diagnostic reporting on the HMI, and verifies full compliance with <strong>BS EN ISO 13849-1 (Performance Level d/e)</strong> and <strong>IEC 62061 (Safety Integrity Level 2/3)</strong>.
                </p>
              </div>
            </div>

            {/* Section 7: FAQ Accordion / Listing */}
            <div className="space-y-6 pt-4 border-t border-white/10">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-6 h-6 text-[#6DA7BF]" />
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Frequently Asked Questions About PLC Migrations
                </h2>
              </div>

              <div className="space-y-4">
                <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-white/20 transition-all duration-200 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-sm sm:text-base hover:text-[#6DA7BF] transition-colors select-none">
                    <span className="pr-4">How can a plant migrate an obsolete PLC without halting active production lines?</span>
                    <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                  </summary>
                  <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4">
                    Through phased migration techniques including pre-wired swing-arm I/O conversion harnesses, parallel gateway testing, and digital twin simulation. By pre-testing all converted logic against simulated I/O and retaining existing field sensor wiring, physical cutover can be executed within a scheduled weekend shutdown.
                  </div>
                </details>

                <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-white/20 transition-all duration-200 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-sm sm:text-base hover:text-[#6DA7BF] transition-colors select-none">
                    <span className="pr-4">What happens if a legacy PLC processor loses its memory during an outage?</span>
                    <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                  </summary>
                  <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4">
                    Legacy controllers such as Siemens S5 or Allen-Bradley SLC 500 rely on internal lithium backup batteries to maintain volatile RAM memory. If the battery dies during an unpowered weekend or holiday shutdown, the entire machine program and configuration parameters are wiped, resulting in catastrophic multi-day downtime unless an identical up-to-date EPROM or memory card is on site.
                  </div>
                </details>

                <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-white/20 transition-all duration-200 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-sm sm:text-base hover:text-[#6DA7BF] transition-colors select-none">
                    <span className="pr-4">Can existing field wiring and sensors be preserved during a PLC upgrade?</span>
                    <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                  </summary>
                  <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4">
                    Yes. Modern migration hardware utilizes pre-engineered conversion brackets and terminal wiring adapters that plug directly into existing 1771, 1746, or S7-300 terminal blocks. This eliminates the need to pull new cables through conduit, reducing mechanical installation time by up to 75 percent.
                  </div>
                </details>

                <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-white/20 transition-all duration-200 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-sm sm:text-base hover:text-[#6DA7BF] transition-colors select-none">
                    <span className="pr-4">How do automated code conversion utilities compare to manual logic refactoring?</span>
                    <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                  </summary>
                  <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4">
                    Automated conversion utilities translate code line-by-line, which often duplicates obsolete timer loops, direct memory addresses, and unstructured spaghetti logic. Professional systems integrators manually refactor legacy code into IEC 61131-3 structured text and modular function blocks, ensuring high execution speed, easy diagnostics, and future-proof maintainability.
                  </div>
                </details>

                <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-white/20 transition-all duration-200 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-sm sm:text-base hover:text-[#6DA7BF] transition-colors select-none">
                    <span className="pr-4">Does a PLC migration require safety circuit re-certification under UK and European law?</span>
                    <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                  </summary>
                  <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4">
                    Yes. Modifying or replacing a machine control architecture triggers compliance reviews under BS EN ISO 13849-1 and EN 62061. Upgrading to a modern platform allows plant operators to replace obsolete hardwired safety relays with integrated failsafe safety PLCs (such as PROFIsafe or CIP Safety), elevating system safety integrity to PLd or PLe standards.
                  </div>
                </details>

                <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-white/20 transition-all duration-200 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-sm sm:text-base hover:text-[#6DA7BF] transition-colors select-none">
                    <span className="pr-4">What is the typical return on investment (ROI) timeframe for a legacy PLC upgrade?</span>
                    <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                  </summary>
                  <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4">
                    Most industrial manufacturing facilities recover their entire migration investment within 6 to 14 months through eliminated emergency repair callouts, accessible off-the-shelf spare parts, cycle time optimization, and the complete elimination of unplanned obsolescence-induced outages.
                  </div>
                </details>
              </div>
            </div>

          </article>

          {/* Sidebar / Conversion CTA Column */}
          <aside className="lg:col-span-4 space-y-6">
            
            {/* Consultation Card */}
            <div className="p-6 rounded-2xl bg-[#0F1622] border border-[#6DA7BF]/30 shadow-xl relative overflow-hidden space-y-5 sticky top-28">
              <div className="w-10 h-10 rounded-xl bg-[#6DA7BF]/20 flex items-center justify-center text-[#6DA7BF]">
                <Activity className="w-5 h-5" />
              </div>
              <div className="space-y-2">
                <span className="text-[11px] font-bold text-[#6DA7BF] uppercase tracking-wider block">
                  Obsolescence Risk Audit
                </span>
                <h3 className="text-xl font-bold text-white">
                  Schedule a Legacy PLC Migration Consultation
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed font-light">
                  Do not wait for an obsolete processor failure to freeze your plant. Our certified automation engineers will audit your existing hardware, extract backup programs, and deliver a zero-downtime cutover plan.
                </p>
              </div>

              <div className="space-y-2.5 pt-2">
                <Link
                  href="/contact/"
                  className="w-full h-11 rounded-xl bg-[#6DA7BF] text-[#070D16] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-lg shadow-[#6DA7BF]/20"
                >
                  <span>Request Engineering Audit</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href="tel:+447412999343"
                  className="w-full h-11 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-xs flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#6DA7BF]" />
                  <span>Call +44 7412 999343</span>
                </a>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-2 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Zero-Loss Code Decompilation</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Turnkey Weekend Commissioning</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>BS EN 60204-1 Certified Schematics</span>
                </div>
              </div>

              {/* Quick Platform Links */}
              <div className="pt-4 border-t border-white/10 space-y-2">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Supported Migration Targets
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <Link href="/siemens-plc/" className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-[11px] text-slate-300">
                    Siemens S7-1500
                  </Link>
                  <Link href="/allen-bradley-plc/" className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-[11px] text-slate-300">
                    ControlLogix
                  </Link>
                  <Link href="/omron-plc/" className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-[11px] text-slate-300">
                    Omron Sysmac
                  </Link>
                  <Link href="/schneider-electric-plc/" className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-[11px] text-slate-300">
                    Modicon M580
                  </Link>
                  <Link href="/abb-plc/" className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-[11px] text-slate-300">
                    ABB AC500
                  </Link>
                  <Link href="/mitsubishi-plc/" className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-[11px] text-slate-300">
                    Mitsubishi iQ-R
                  </Link>
                  <Link href="/delta-automation-plc/" className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-[11px] text-slate-300">
                    Delta AS Series
                  </Link>
                  <Link href="/phoenix-contact-plc/" className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-[11px] text-slate-300">
                    PLCnext Technology
                  </Link>
                  <Link href="/unitronics-plc/" className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-[11px] text-slate-300">
                    Unitronics UniStream
                  </Link>
                </div>
              </div>
            </div>

          </aside>
        </div>
      </section>

      {/* =========================================
          4. BOTTOM CTA BANNER
      ========================================= */}
      <section className="px-3 sm:px-6 lg:px-8 py-10">
        <div className="max-w-7xl mx-auto rounded-[24px] sm:rounded-[32px] border border-white/10 bg-gradient-to-r from-[#0C121C] via-[#0F1726] to-[#0C121C] p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-bold text-[#6DA7BF] uppercase tracking-wider">
              Emergency Obsolescence Protection
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Protect Your Factory From Obsolete PLC Stoppages
            </h2>
            <p className="text-sm text-slate-300 font-light leading-relaxed">
              Whether you need to extract an emergency backup from a dying S5 CPU or plan a turnkey modernization for an entire production facility, MASK Controls provides multi-platform engineering expertise across the UK and worldwide.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <Link
              href="/contact/"
              className="h-12 px-8 rounded-full bg-[#6DA7BF] text-[#070D16] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-lg shadow-[#6DA7BF]/20"
            >
              <span>Get Migration Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/plc-programming/"
              className="h-12 px-6 rounded-full bg-white/5 border border-white/10 text-white font-semibold text-xs flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <span>Explore All PLC Platforms</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
