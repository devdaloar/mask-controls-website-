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
  Cpu, 
  ShieldCheck, 
  Phone, 
  FileText, 
  Layers, 
  Sparkles, 
  HelpCircle,
  Activity,
  Zap,
  Wrench,
  Thermometer,
  Compass,
  Check
} from "lucide-react";

export const metadata: Metadata = {
  title: "Industrial Control Panel Standards UK: BS 7671 & EN 60204-1 Guide",
  description: "Comprehensive engineering guide to UK industrial control panel design compliance: BS 7671 18th Edition, BS EN 60204-1, short-circuit ratings, safety loops, and UKCA marking.",
  alternates: {
    canonical: "https://maskcontrols.com/blog/industrial-control-panel-standards-bs-7671-en-60204-1-guide/"
  },
  openGraph: {
    title: "Industrial Control Panel Standards UK: BS 7671 & EN 60204-1 Guide",
    description: "Comprehensive engineering guide to UK industrial control panel design compliance: BS 7671 18th Edition, BS EN 60204-1, short-circuit ratings, safety loops, and UKCA marking.",
    url: "https://maskcontrols.com/blog/industrial-control-panel-standards-bs-7671-en-60204-1-guide/",
    siteName: "MASK Control Systems Ltd",
    locale: "en_GB",
    type: "article",
    publishedTime: "2026-11-03T10:00:00.000Z",
    authors: ["MASK Controls Engineering Team"],
    images: [
      {
        url: "https://maskcontrols.com/images/industrial-control-panel-standards-guide.jpg",
        width: 1200,
        height: 675,
        alt: "UK Industrial Control Panel Standards BS 7671 and EN 60204-1 Compliance Guide"
      }
    ]
  }
};

export default function ControlPanelStandardsBlogPage() {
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
            "name": "Industrial Control Panel Standards Guide",
            "item": "https://maskcontrols.com/blog/industrial-control-panel-standards-bs-7671-en-60204-1-guide/"
          }
        ]
      },
      {
        "@type": "BlogPosting",
        "headline": "Industrial Control Panel Standards in the UK: The Practical Engineering Guide to BS 7671 & EN 60204-1 Compliance",
        "description": "A comprehensive technical guide for machine builders and plant engineers covering prospective fault ratings, thermal calculations, EMC isolation, and statutory UKCA marking.",
        "datePublished": "2026-11-03T10:00:00+00:00",
        "dateModified": "2026-11-03T10:00:00+00:00",
        "mainEntityOfPage": "https://maskcontrols.com/blog/industrial-control-panel-standards-bs-7671-en-60204-1-guide/",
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
        "image": "https://maskcontrols.com/images/industrial-control-panel-standards-guide.jpg"
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is the primary difference between BS 7671 and BS EN 60204-1 for control panels?",
            "answer": "BS 7671 (the IET Wiring Regulations) governs fixed electrical installations within buildings up to the incoming supply terminals of the machine. BS EN 60204-1 specifically governs the electrical equipment and control systems of industrial machinery starting from the main incoming isolator switch, addressing machine-specific hazards, emergency stops, actuator interlocks, and operator safety."
          },
          {
            "@type": "Question",
            "name": "Why is Short-Circuit Current Rating (SCCR) critical in industrial panel design?",
            "answer": "SCCR defines the maximum prospective fault current (in kA) an electrical panel can safely withstand without exploding, igniting an arc flash, or vaporizing internal busbars. If a panel with a 10kA rating is connected to a factory substation capable of delivering 35kA fault current, an internal short-circuit will destroy the enclosure and create lethal conditions for nearby personnel."
          },
          {
            "@type": "Question",
            "name": "How is thermal dissipation calculated when sizing enclosure cooling?",
            "answer": "Thermal dissipation calculates the total internal wattage heat loss from active components (VFDs, transformers, DC power supplies, PLC racks, and contactor coils) against the enclosure effective surface area and ambient plant temperature. If natural radiation cannot dissipate internal heat below 35 degrees Celsius, forced air filtration fans, vortex coolers, or closed-loop air conditioners must be installed."
          },
          {
            "@type": "Question",
            "name": "What wire color code is required for 24V DC and interlocking circuits in the UK?",
            "answer": "Under BS EN 60204-1, 24V DC positive (+) power and control conductors are designated dark blue, while 0V DC (-) conductors are dark blue or grey. Critically, any interlocking circuit or remote telemetry wire that remains energized when the main cabinet isolator is switched off must be identified in bright orange to warn service technicians."
          },
          {
            "@type": "Question",
            "name": "What documentation is required to achieve legal UKCA and CE marking on a control panel?",
            "answer": "A complete Technical Construction File (TCF) is required, containing full EPLAN or AutoCAD Electrical schematics, bill of materials with component certs, risk assessments to EN ISO 12100, short-circuit withstand calculations, heat dissipation reports, routine dielectric test records (megger 500V DC and earth bond testing), and a formally signed UK Declaration of Conformity."
          },
          {
            "@type": "Question",
            "name": "Can uncertified or self-built control panels be insured in the UK?",
            "answer": "Underwriters and industrial property insurers in the UK routinely reject claims arising from electrical fires if the switchgear or machinery control panel lacks verified compliance with BS EN 60204-1 and BS 7671. Uncertified panels violate the Electricity at Work Regulations 1989 and expose company directors to statutory prosecution by the Health and Safety Executive (HSE)."
          }
        ]
      }
    ]
  };

  const coreStandards = [
    {
      code: "BS 7671:2018+A2:2022",
      title: "IET Wiring Regulations (18th Edition)",
      focus: "Fixed electrical infrastructure, supply disconnection times, surge protection (SPDs), and earthing systems."
    },
    {
      code: "BS EN 60204-1:2018",
      title: "Safety of Machinery: Electrical Equipment of Machines",
      focus: "Machine control panels, incoming isolators, operator interfaces, emergency stop circuits, and conductor identification."
    },
    {
      code: "BS EN 61439-1 / 61439-2",
      title: "Low-Voltage Switchgear & Controlgear Assemblies",
      focus: "Power distribution boards, motor control centres (MCCs), form of internal separation, and busbar short-circuit withstand."
    },
    {
      code: "BS EN ISO 13849-1",
      title: "Safety-Related Parts of Control Systems",
      focus: "Functional safety design, Performance Levels (PLr a to e), Category 1 to 4 architectures, and diagnostic coverage."
    }
  ];

  const wireColors = [
    { circuit: "3-Phase AC Power (L1, L2, L3)", color: "Brown, Black, Grey", standard: "Harmonized UK & European Phase Standards" },
    { circuit: "AC Neutral Conductor (N)", color: "Blue", standard: "Single-phase and neutral distribution" },
    { circuit: "AC Single-Phase Control Circuit", color: "Red", standard: "110V AC or 230V AC internal machine control" },
    { circuit: "DC Control Circuit Positive (+24V DC)", color: "Dark Blue", standard: "Standard industrial PLC & sensor logic" },
    { circuit: "DC Control Circuit Negative (0V DC)", color: "Dark Blue or Grey", standard: "Standard sensor common ground return" },
    { circuit: "Interlocking External Circuits (Remains Live)", color: "Orange", standard: "Remains energized when main isolator is open" },
    { circuit: "Protective Earth Conductor (PE)", color: "Green with Yellow Stripe", standard: "Dedicated earthing and equipotential bonding" }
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
            {/* Breadcrumb Navigation */}
            <nav className="flex items-center gap-2 text-xs text-slate-400 font-medium">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <Link href="/blog/" className="hover:text-white transition-colors">Technical Blog</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <span className="text-[#6DA7BF]">Control Panel Standards</span>
            </nav>

            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-[#6DA7BF] backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#6DA7BF] shadow-[0_0_8px_#6DA7BF] animate-pulse" />
              <span>UK Regulatory Blueprint &bull; BS 7671 &amp; EN 60204-1</span>
            </div>

            {/* Main Unique Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
              Industrial Control Panel Standards in the UK: <br className="hidden sm:inline" />
              <span className="text-[#6DA7BF]">The Practical Guide to BS 7671, EN 60204-1 &amp; UKCA Compliance</span>
            </h1>

            {/* Subtitle */}
            <p className="text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-3xl font-light">
              Designing and assembling industrial electrical enclosures requires rigorous engineering calculations to prevent arc flash hazards, ensure fault containment, pass statutory insurance audits, and secure UKCA certification.
            </p>

            {/* Metadata Bar */}
            <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-slate-400 border-t border-white/10">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#6DA7BF]" />
                <span>Published November 3, 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#6DA7BF]" />
                <span>13 min technical read</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#6DA7BF]" />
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
            src="/images/industrial-control-panel-standards-guide.jpg"
            alt="Certified UK electrical control panel built to BS 7671 and BS EN 60204-1 standards with neat wiring ducts and copper earthing busbar"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070D16] via-transparent to-transparent opacity-80" />
          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs text-slate-300 bg-black/60 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/10">
            <span>Workshop panel build: DIN rail layout, torque-tested terminals, and segregated wiring ducts meeting British standards.</span>
            <span className="hidden sm:inline font-mono text-[#6DA7BF]">ISO 9001 Certified Manufacturing</span>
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
            
            {/* Section 1: The Regulatory Landscape */}
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-3">
                <ShieldCheck className="w-7 h-7 text-[#6DA7BF] shrink-0" />
                The Regulatory Framework: BS 7671 vs BS EN 60204-1
              </h2>
              <div className="text-slate-300 space-y-4 text-base leading-relaxed font-light">
                <p>
                  In the United Kingdom, designing and building an electrical control panel is governed by strict statutory instruments, primarily the <strong>Electricity at Work Regulations 1989</strong>, the <strong>Supply of Machinery (Safety) Regulations 2008</strong>, and the <strong>Provision and Use of Work Equipment Regulations (PUWER 1998)</strong>.
                </p>
                <p>
                  A common question among machine builders and plant engineers is: <em>&quot;Where does the building electrical standard end, and where does the machinery control panel standard begin?&quot;</em>
                </p>
                <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
                  <h3 className="text-base font-bold text-white">The Point of Demarcation:</h3>
                  <p className="text-sm text-slate-300 font-light leading-relaxed">
                    <strong>BS 7671 (IET Wiring Regulations, 18th Edition Amendment 2)</strong> applies to the fixed infrastructure of the building up to and including the incoming terminals of the machine main switch disconnector. The moment conductors pass through the panel incoming supply terminals, <strong>BS EN 60204-1 (Safety of Machinery: Electrical Equipment of Machines)</strong> takes precedence.
                  </p>
                </div>
                <p>
                  For power distribution boards and Motor Control Centres (MCCs) operating under general industrial switchgear duties, <strong>BS EN 61439-1 / 61439-2</strong> applies. Failing to design enclosures to these harmonised British standards leaves factory operators vulnerable to catastrophic insurance claim rejections, failed statutory HSE audits, and severe criminal liability in the event of an electrical injury. Discover our certified manufacturing approach on our <Link href="/electrical-control-panel-design/" className="text-[#6DA7BF] underline">Electrical Control Panel Design Hub</Link>.
                </p>
              </div>
            </div>

            {/* Core Standards Grid */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white tracking-tight">The 4 Primary UK Standards in Industrial Panel Engineering:</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {coreStandards.map((std, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-white/[0.02] border border-white/10 hover:border-[#6DA7BF]/40 transition-colors">
                    <span className="text-xs font-mono font-bold text-[#6DA7BF] block">{std.code}</span>
                    <h4 className="text-sm font-semibold text-white mt-1">{std.title}</h4>
                    <p className="text-xs text-slate-400 mt-2 font-light leading-relaxed">{std.focus}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 2: Prospective Fault Currents & SCCR */}
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-3">
                <Zap className="w-7 h-7 text-amber-400 shrink-0" />
                Short-Circuit Current Rating (SCCR) and Fault Containment
              </h2>
              <div className="text-slate-300 space-y-4 text-base leading-relaxed font-light">
                <p>
                  One of the most frequently failed criteria in third-party panel audits is the <strong>Short-Circuit Current Rating (SCCR)</strong>. Every industrial electrical cabinet must be rated to safely withstand the prospective short-circuit fault current delivered by the facility substation.
                </p>
                <p>
                  If an electrical control panel has an internal component rating of <strong>10kA</strong>, but is installed on a factory distribution bus capable of delivering <strong>35kA</strong> prospective fault current, an internal phase-to-phase short will cause catastrophic thermal expansion, vaporize copper busbars, and blow the cabinet doors off their hinges in an arc flash explosion.
                </p>
                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-slate-300 space-y-2">
                  <span className="font-bold text-amber-400 block uppercase tracking-wider">
                    Engineering Rule: The Weakest Link Principle
                  </span>
                  <p>
                    A control panel overall SCCR is governed by the lowest-rated protective device or power component in the fault path. To achieve high fault ratings (e.g., 25kA, 50kA, or 65kA), engineers must deploy coordinated upstream current-limiting fuses or Molded Case Circuit Breakers (MCCBs) tested for Type 2 coordination under BS EN 60947-4-1.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 3: Forms of Internal Separation */}
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-3">
                <Layers className="w-7 h-7 text-[#6DA7BF] shrink-0" />
                Forms of Internal Separation (BS EN 61439-2)
              </h2>
              <div className="text-slate-300 space-y-4 text-base leading-relaxed font-light">
                <p>
                  To protect maintenance technicians from accidental contact with live high-voltage busbars while servicing control components, BS EN 61439 defines distinct <strong>Forms of Separation</strong>:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
                    <span className="font-bold text-white text-sm block mb-1">Form 1: No Internal Separation</span>
                    <p className="text-slate-400">
                      Standard compact machine control panels. Busbars, functional units, and terminals all share a common interior enclosure space without barriers.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
                    <span className="font-bold text-white text-sm block mb-1">Form 2b: Busbars Separated</span>
                    <p className="text-slate-400">
                      Main copper busbars are physically partitioned from functional units and output terminals, preventing accidental busbar contact during maintenance.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
                    <span className="font-bold text-white text-sm block mb-1">Form 3b: Functional Units Separated</span>
                    <p className="text-slate-400">
                      Busbars are segregated from functional units, and each motor starter or drive compartment is separated from other units.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
                    <span className="font-bold text-white text-sm block mb-1">Form 4b: Complete Compartmentalization</span>
                    <p className="text-slate-400">
                      High-integrity Motor Control Centres (MCCs). Each functional unit, its associated outgoing terminals, and the busbars are completely enclosed in independent metallic compartments.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 4: Thermal Dissipation & Climate Control */}
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-3">
                <Thermometer className="w-7 h-7 text-[#6DA7BF] shrink-0" />
                Thermal Management and Enclosure Heat Dissipation
              </h2>
              <div className="text-slate-300 space-y-4 text-base leading-relaxed font-light">
                <p>
                  Modern industrial control panels pack high concentrations of heat-generating silicon into sealed enclosures: Variable Frequency Drives (VFDs), 24V DC switch-mode power supplies, servo amplifiers, and high-speed <Link href="/plc-programming/" className="text-[#6DA7BF] underline">PLC processors</Link>.
                </p>
                <p>
                  Every electrical enclosure design must include a verified thermal dissipation calculation. The fundamental heat transfer equation used by our design team is:
                </p>
                <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 font-mono text-center text-sm text-[#6DA7BF]">
                  Delta T = P_internal / (k * A_effective)
                </div>
                <p className="text-xs text-slate-400">
                  Where <em>Delta T</em> is the internal temperature rise, <em>P_internal</em> is total thermal losses in Watts, <em>k</em> is the enclosure material heat transfer coefficient (typically 5.5 W/m&sup2;K for painted sheet steel), and <em>A_effective</em> is the usable radiating surface area under BS EN 60204-1.
                </p>
                <p>
                  If the internal cabinet temperature exceeds <strong>35 degrees Celsius</strong>, component lifespans degrade exponentially. Depending on ambient environment and ingress protection ratings (IP54 to IP66), we deploy three cooling tiers:
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0 mt-0.5" />
                    <span><strong>Natural Convection &amp; Roof Louvres:</strong> Suitable only for low-density panels where total internal heat generation does not exceed cabinet radiant capacity.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0 mt-0.5" />
                    <span><strong>Forced Filter Fans:</strong> Ideal for clean ambient manufacturing areas where outside air temperature remains at least 5 degrees below target internal temperature.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0 mt-0.5" />
                    <span><strong>Closed-Loop Air Conditioning Units:</strong> Essential for food washdown (IP66 stainless steel) or high-temperature metal stamping plants where airborne moisture, dust, or oil mist must never enter the cabinet.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 5: Harmonised Conductor Identification */}
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-3">
                <FileText className="w-7 h-7 text-[#6DA7BF] shrink-0" />
                Conductor Color Standards Under BS EN 60204-1
              </h2>
              <div className="text-slate-300 space-y-4 text-base leading-relaxed font-light">
                <p>
                  Standardized wiring color codes eliminate dangerous misinterpretations during emergency breakdowns and routine maintenance. Under BS EN 60204-1 clause 13.2, all conductors within a UK machinery control panel must comply with the following color standards:
                </p>

                <div className="overflow-x-auto rounded-xl border border-white/10">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-white/5 border-b border-white/10 text-slate-300">
                        <th className="p-3 font-semibold">Circuit Classification</th>
                        <th className="p-3 font-semibold">Specified Wire Color</th>
                        <th className="p-3 font-semibold">Regulatory Standard</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {wireColors.map((wc, i) => (
                        <tr key={i} className="hover:bg-white/[0.02]">
                          <td className="p-3 text-white font-medium">{wc.circuit}</td>
                          <td className="p-3 text-[#6DA7BF] font-mono font-semibold">{wc.color}</td>
                          <td className="p-3 text-slate-400 font-light">{wc.standard}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="p-4 rounded-xl bg-orange-500/10 border border-orange-500/20 text-xs text-slate-300 space-y-1">
                  <span className="font-bold text-orange-400 block uppercase tracking-wider">
                    Safety Alert: The Orange Wire Rule
                  </span>
                  <p>
                    Under no circumstances may interlocking wires supplied from an external control source be wired in black or red. They must be bright orange to immediately alert electrical personnel that turning off the main cabinet rotary isolator does not de-energize those specific terminals.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 6: Functional Safety & Category Architectures */}
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-3">
                <ShieldCheck className="w-7 h-7 text-[#6DA7BF] shrink-0" />
                Functional Safety &amp; Emergency Stop Integration
              </h2>
              <div className="text-slate-300 space-y-4 text-base leading-relaxed font-light">
                <p>
                  Under BS EN ISO 13849-1, machine safety circuits must achieve a designated <strong>Performance Level (PLr)</strong> from PLa through PLe based on risk severity, frequency of exposure, and possibility of avoidance.
                </p>
                <p>
                  Industrial control panels designed by MASK Controls implement <strong>Category 3 or Category 4 redundant architectures</strong>. Rather than simple single-channel emergency stops that fail dangerously upon a single welded contact, our panels feature dual-channel monitoring with pulsed cross-fault detection.
                </p>
                <p>
                  Where multi-zone safety or robot cell integration is required, we deploy integrated Failsafe Safety PLCs (e.g., <Link href="/siemens-plc/" className="text-[#6DA7BF] underline">Siemens S7-1500F</Link> with PROFIsafe or Allen-Bradley GuardLogix with CIP Safety). This eliminates dozens of physical safety relays, simplifies cabinet trunking, and delivers live diagnostic status directly to the machine HMI.
                </p>
              </div>
            </div>

            {/* Section 7: The UKCA / CE Technical Construction File */}
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-3">
                <FileText className="w-7 h-7 text-[#6DA7BF] shrink-0" />
                Statutory Testing and The UKCA / CE Technical File
              </h2>
              <div className="text-slate-300 space-y-4 text-base leading-relaxed font-light">
                <p>
                  Before any electrical control panel leaves our workshop, it undergoes mandatory routine verification testing under BS EN 60204-1 clause 18:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10">
                    <span className="text-[#6DA7BF] font-bold block mb-1">01. Earth Continuity</span>
                    <p className="text-slate-400">Verifying low-resistance protective bonding (typically below 0.1 ohm) from the incoming PE terminal to all metallic doors and backplates.</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10">
                    <span className="text-[#6DA7BF] font-bold block mb-1">02. Insulation Resistance</span>
                    <p className="text-slate-400">Applying 500V DC megger testing between power conductors and the protective earth, requiring a minimum of 1.0 Megohm resistance.</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10">
                    <span className="text-[#6DA7BF] font-bold block mb-1">03. High-Voltage Flash</span>
                    <p className="text-slate-400">Dielectric voltage testing at 1,000V AC or twice rated voltage for 1 second to confirm clear separation distances.</p>
                  </div>
                </div>
                <p>
                  Every completed panel is accompanied by a full <strong>Technical Construction File (TCF)</strong>, including EPLAN CAD electrical drawings, calibrated test certificates, short-circuit withstand reports, and an authorized <strong>UK Declaration of Conformity</strong> granting legal UKCA marking authority. Learn about our on-site handover standards on our <Link href="/installation-commissioning/" className="text-[#6DA7BF] underline">Installation &amp; Commissioning Page</Link>.
                </p>
              </div>
            </div>

            {/* Section 8: FAQ Accordion / Listing */}
            <div className="space-y-6 pt-4 border-t border-white/10">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-6 h-6 text-[#6DA7BF]" />
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Frequently Asked Questions About Control Panel Standards
                </h2>
              </div>

              <div className="space-y-4">
                <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-white/20 transition-all duration-200 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-sm sm:text-base hover:text-[#6DA7BF] transition-colors select-none">
                    <span className="pr-4">What is the primary difference between BS 7671 and BS EN 60204-1 for control panels?</span>
                    <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                  </summary>
                  <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4">
                    BS 7671 (the IET Wiring Regulations) governs fixed electrical installations within buildings up to the incoming supply terminals of the machine. BS EN 60204-1 specifically governs the electrical equipment and control systems of industrial machinery starting from the main incoming isolator switch, addressing machine-specific hazards, emergency stops, actuator interlocks, and operator safety.
                  </div>
                </details>

                <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-white/20 transition-all duration-200 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-sm sm:text-base hover:text-[#6DA7BF] transition-colors select-none">
                    <span className="pr-4">Why is Short-Circuit Current Rating (SCCR) critical in industrial panel design?</span>
                    <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                  </summary>
                  <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4">
                    SCCR defines the maximum prospective fault current (in kA) an electrical panel can safely withstand without exploding, igniting an arc flash, or vaporizing internal busbars. If a panel with a 10kA rating is connected to a factory substation capable of delivering 35kA fault current, an internal short-circuit will destroy the enclosure and create lethal conditions for nearby personnel.
                  </div>
                </details>

                <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-white/20 transition-all duration-200 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-sm sm:text-base hover:text-[#6DA7BF] transition-colors select-none">
                    <span className="pr-4">How is thermal dissipation calculated when sizing enclosure cooling?</span>
                    <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                  </summary>
                  <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4">
                    Thermal dissipation calculates the total internal wattage heat loss from active components (VFDs, transformers, DC power supplies, PLC racks, and contactor coils) against the enclosure effective surface area and ambient plant temperature. If natural radiation cannot dissipate internal heat below 35 degrees Celsius, forced air filtration fans, vortex coolers, or closed-loop air conditioners must be installed.
                  </div>
                </details>

                <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-white/20 transition-all duration-200 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-sm sm:text-base hover:text-[#6DA7BF] transition-colors select-none">
                    <span className="pr-4">What wire color code is required for 24V DC and interlocking circuits in the UK?</span>
                    <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                  </summary>
                  <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4">
                    Under BS EN 60204-1, 24V DC positive (+) power and control conductors are designated dark blue, while 0V DC (-) conductors are dark blue or grey. Critically, any interlocking circuit or remote telemetry wire that remains energized when the main cabinet isolator is switched off must be identified in bright orange to warn service technicians.
                  </div>
                </details>

                <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-white/20 transition-all duration-200 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-sm sm:text-base hover:text-[#6DA7BF] transition-colors select-none">
                    <span className="pr-4">What documentation is required to achieve legal UKCA and CE marking on a control panel?</span>
                    <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                  </summary>
                  <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4">
                    A complete Technical Construction File (TCF) is required, containing full EPLAN or AutoCAD Electrical schematics, bill of materials with component certs, risk assessments to EN ISO 12100, short-circuit withstand calculations, heat dissipation reports, routine dielectric test records (megger 500V DC and earth bond testing), and a formally signed UK Declaration of Conformity.
                  </div>
                </details>

                <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-white/20 transition-all duration-200 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-sm sm:text-base hover:text-[#6DA7BF] transition-colors select-none">
                    <span className="pr-4">Can uncertified or self-built control panels be insured in the UK?</span>
                    <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                  </summary>
                  <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4">
                    Underwriters and industrial property insurers in the UK routinely reject claims arising from electrical fires if the switchgear or machinery control panel lacks verified compliance with BS EN 60204-1 and BS 7671. Uncertified panels violate the Electricity at Work Regulations 1989 and expose company directors to statutory prosecution by the Health and Safety Executive (HSE).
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
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="space-y-2">
                <span className="text-[11px] font-bold text-[#6DA7BF] uppercase tracking-wider block">
                  UK Compliance Engineering
                </span>
                <h3 className="text-xl font-bold text-white">
                  Commission a Certified Control Panel Build
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed font-light">
                  Need a bespoke electrical control cabinet engineered to BS 7671 &amp; BS EN 60204-1? Our team designs, builds, tests, and certifies custom enclosures with complete EPLAN schematics and UKCA technical files.
                </p>
              </div>

              <div className="space-y-2.5 pt-2">
                <Link
                  href="/contact/"
                  className="w-full h-11 rounded-xl bg-[#6DA7BF] text-[#070D16] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-lg shadow-[#6DA7BF]/20"
                >
                  <span>Request Panel Build Quote</span>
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
                  <span>ISO 9001 Certified Quality Control</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>100% FAT Dielectric Megger Testing</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Statutory UKCA / CE Technical Dossier</span>
                </div>
              </div>

              {/* Related Engineering Services */}
              <div className="pt-4 border-t border-white/10 space-y-2">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Related Engineering Services
                </span>
                <div className="flex flex-col gap-1.5 text-xs">
                  <Link href="/electrical-control-panel-design/" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-[#6DA7BF] flex items-center justify-between">
                    <span>Control Panel Design &amp; Assembly</span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                  </Link>
                  <Link href="/design-build-services/" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-[#6DA7BF] flex items-center justify-between">
                    <span>Turnkey Design &amp; Build Services</span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                  </Link>
                  <Link href="/automation/" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-[#6DA7BF] flex items-center justify-between">
                    <span>Bespoke Automation Systems</span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                  </Link>
                  <Link href="/systems-integration/" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-[#6DA7BF] flex items-center justify-between">
                    <span>Systems Integration Services</span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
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
              Bespoke Electrical Panel Building UK
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Ensure 100% Regulatory Compliance for Your Control Panels
            </h2>
            <p className="text-sm text-slate-300 font-light leading-relaxed">
              From single-door OEM machinery cabinets to multi-bay Motor Control Centres (MCCs), MASK Controls delivers fully tested, certified, and documented control panels across the UK and worldwide.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <Link
              href="/contact/"
              className="h-12 px-8 rounded-full bg-[#6DA7BF] text-[#070D16] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-lg shadow-[#6DA7BF]/20"
            >
              <span>Speak to an Engineer</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/electrical-control-panel-design/"
              className="h-12 px-6 rounded-full bg-white/5 border border-white/10 text-white font-semibold text-xs flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <span>Explore Panel Design</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
