import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { 
  ArrowRight, 
  Check, 
  Cpu, 
  Settings2, 
  Activity, 
  Layers, 
  PhoneCall, 
  ChevronRight, 
  Sparkles, 
  ShieldCheck, 
  Users2, 
  Globe2, 
  Clock, 
  Wrench, 
  Radio, 
  Factory, 
  Workflow, 
  Phone,
  FileCheck2,
  HardHat,
  Gauge,
  CheckCircle2,
  AlertTriangle,
  Zap,
  Sliders,
  Boxes,
  RotateCcw,
  RefreshCw,
  Search,
  Package,
  Cable,
  HelpCircle
} from "lucide-react";
import { industriesList } from "@/data/navigation";

export const metadata: Metadata = {
  title: "Schneider Modicon PLC Programming & Migration | UK",
  description: "UK Schneider Modicon M221, M241, M262, M340 & M580 PLC specialists. EcoStruxure programming, WIMES AMP8 water panels & Quantum/TSX upgrades.",
  alternates: {
    canonical: "https://maskcontrols.com/schneider-electric-plc/"
  },
  openGraph: {
    title: "Schneider Modicon PLC Programming & Migration | UK",
    description: "UK Schneider Modicon M221, M241, M262, M340 & M580 PLC specialists. EcoStruxure programming, WIMES AMP8 water panels & Quantum/TSX upgrades.",
    url: "https://maskcontrols.com/schneider-electric-plc/",
    siteName: "MASK Control Systems Ltd",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "https://maskcontrols.com/images/schneider-electric-plc-systems.jpg",
        width: 1200,
        height: 630,
        alt: "Schneider Electric PLC Programming & Modicon Automation Systems - MASK Control Systems Ltd"
      }
    ]
  }
};

export default function SchneiderElectricPlcPage() {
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
            "name": "Services",
            "item": "https://maskcontrols.com/services/"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "PLC Programming",
            "item": "https://maskcontrols.com/plc-programming/"
          },
          {
            "@type": "ListItem",
            "position": 4,
            "name": "Schneider Electric PLC",
            "item": "https://maskcontrols.com/schneider-electric-plc/"
          }
        ]
      },
      {
        "@type": "Service",
        "name": "Schneider Electric PLC Programming & Modicon Automation Systems",
        "provider": {
          "@type": "Organization",
          "name": "MASK Control Systems Limited",
          "url": "https://maskcontrols.com",
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.9",
            "reviewCount": "38",
            "bestRating": "5",
            "worstRating": "1"
          }
        },
        "description": "Specialist Schneider Electric Modicon M221, M241, M251, M262, M340 and M580 ePAC programming, EcoStruxure machine automation, and legacy TSX Quantum/Premium migrations.",
        "areaServed": [
          { "@type": "Country", "name": "United Kingdom" },
          { "@type": "AdministrativeArea", "name": "Worldwide" }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Which Schneider Electric PLC platforms do you programme?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We support the entire Schneider Electric Modicon family, including Modicon M221, M241, M251, M262 IIoT edge controllers, M340 PACs, and high-availability M580 ePACs, along with legacy TSX Micro, Premium, and Quantum systems."
            }
          },
          {
            "@type": "Question",
            "name": "Can you migrate legacy Modicon TSX Quantum or Premium systems to modern controllers?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. We specialize in zero-risk phased migrations from legacy Concept, ProWORX, and Unity Pro platforms to modern EcoStruxure Control Expert and M580 ePACs, preserving field wiring wherever possible to minimize downtime."
            }
          },
          {
            "@type": "Question",
            "name": "Do you design Schneider Electric Magelis and Harmony HMI interfaces?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. We design high-resolution, operator-friendly touchscreens using EcoStruxure Operator Terminal Expert and Vijeo Designer, featuring comprehensive alarm histories, trend charts, and recipe controls."
            }
          },
          {
            "@type": "Question",
            "name": "Can Schneider Electric PLCs communicate with other brand networks?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Schneider Modicon controllers excel at open industrial communication. We routinely engineer seamless bridges across Modbus TCP/IP, Ethernet/IP, CANopen, Profibus, and OPC UA to connect with third-party robotics, SCADA, and drives."
            }
          },
          {
            "@type": "Question",
            "name": "Where do you provide Schneider Electric PLC engineering support?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Our engineering headquarters and panel manufacturing facility are located in Cullompton, Devon. We provide rapid nationwide on-site support across England, Scotland, Wales, and international commissioning worldwide."
            }
          },
          {
            "@type": "Question",
            "name": "Do you build Schneider Modicon M340 and M580 panels to UK water WIMES AMP8 specifications?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. MASK Control Systems Ltd engineers Form 4 Type 2/6/7 MCC panels and hot-standby Modicon M580 ePAC systems compliant with UK water utility WIMES 3.01 standards for AMP8 pumping, chemical dosing, and treatment upgrades."
            }
          }
        ]
      }
    ]
  };

  const schneiderServices = [
    {
      title: "Custom Modicon PLC Programming",
      desc: "Tailored PLC programming engineered for bespoke manufacturing machinery, automated packaging lines, and continuous batch processes using modular, IEC 61131-3 logic.",
      image: "/images/CUSTOM PLC PROGRAMMING.jpg",
      alt: "Custom Schneider Electric Modicon PLC Programming by MASK Control Systems",
      points: [
        "Structured logic development in Ladder Diagram (LD), Function Block (FBD), and Structured Text (ST)",
        "Deterministic cyclic execution optimized for fast scan times and motion control",
        "Modicon M262 direct cloud integration via MQTT, JSON, and OPC UA protocols",
        "Fully documented user function blocks and tag naming conventions for easy maintenance"
      ]
    },
    {
      title: "Control System Architecture & Hardware Design",
      desc: "Turnkey design of complete Schneider Electric automation hardware systems, power distribution, and multi-node industrial fieldbus topologies.",
      image: "/images/PLC SYSTEM DESIGN & CONFIGURATION.jpg",
      alt: "Schneider Electric Automation Control System Design",
      points: [
        "Optimal CPU and I/O selection from compact Modicon M221 to high-availability M580 ePACs",
        "Resilient industrial Ethernet networking using Modbus TCP/IP and dual Ethernet daisy chains",
        "Complete EPLAN electrical CAD schematics and BS EN 61439 compliant panel designs",
        "Integrated Altivar variable speed drives (VFD) and Lexium servo motion configuration"
      ]
    },
    {
      title: "EcoStruxure Software Engineering",
      desc: "End-to-end software development utilizing Schneider Electric EcoStruxure Machine Expert, Control Expert, and Machine Expert - Basic suites.",
      image: "/images/schneider-electric-plc-systems.jpg",
      alt: "Schneider Electric EcoStruxure Engineering Environment",
      points: [
        "Unified machine automation integrating PLC logic, motion profiles, and machine safety",
        "Simulation and virtual testing before deployment to reduce on-site commissioning time",
        "Integrated hardware diagnostics for immediate line-fault identification without extra code",
        "Rigorous software versioning and backup management protocols"
      ]
    },
    {
      title: "Harmony HMI & SCADA Systems",
      desc: "Development of intuitive touchscreen operator interfaces and plant supervisory systems delivering real-time control, alarming, and operational clarity.",
      image: "/images/HMI INTEGRATION.jpg",
      alt: "Schneider Harmony HMI and SCADA Integration",
      points: [
        "Modern Harmony GTU, ST6, and Magelis touchscreen interface development",
        "EcoStruxure Operator Terminal Expert and Vijeo Designer software engineering",
        "Live alarm logging, graphical trend displays, and historical audit trails",
        "Recipe management and multi-level operator security access controls"
      ]
    },
    {
      title: "Legacy Modicon Migration & Modernization",
      desc: "Strategic migration of obsolete legacy systems (Modicon TSX Micro, TSX Premium, and Quantum) to modern, supported M340 and M580 ePAC controllers.",
      image: "/images/PLC UPGRADES & MODIFICATIONS.jpg",
      alt: "Legacy Modicon PLC Migration to Modern EcoStruxure Controllers",
      points: [
        "Planned, phased migration executed during scheduled plant downtime to eliminate lost production",
        "Code conversion from Concept, ProWORX, and PL7 Pro into modern EcoStruxure standards",
        "Wiring adapter kits utilized where appropriate to preserve existing field wiring investments",
        "Elimination of obsolete hardware failure risks, erratic communication drops, and expensive spares"
      ]
    },
    {
      title: "Diagnostics, Fault Finding & Support",
      desc: "Emergency on-site troubleshooting, remote diagnostics, and preventative maintenance for Schneider Electric PLC systems across the UK.",
      image: "/images/FAULT FINDING & DIAGNOSTICS.jpg",
      alt: "Schneider Electric PLC Fault Finding and Diagnostics",
      points: [
        "Diagnostic buffer interrogation to identify intermittent sensor, bus, or program faults",
        "Industrial Ethernet packet tracing and Modbus communication reliability verification",
        "Secure remote VPN dial-in for immediate software triage and fast fault clearance",
        "24/7 on-site emergency dispatch across the South West and nationwide UK coverage"
      ]
    }
  ];

  const schneiderPlatforms = [
    {
      name: "Modicon M221",
      type: "Compact & Cost-Effective",
      desc: "Ideal for small standalone automated machines, basic material handling, and dedicated pumping stations requiring compact footprint and simple programming.",
      features: ["Built-in serial and Ethernet ports", "Embedded digital and analog I/O", "EcoStruxure Machine Expert - Basic", "Simple SD card backup and restore"]
    },
    {
      name: "Modicon M241 & M251",
      type: "High-Performance Modular",
      desc: "Tailored for high-performance machines, multi-axis motion control, and distributed architectures requiring dual-channel Ethernet networking.",
      features: ["High-speed dual-core processing", "Integrated CANopen and Modbus master", "Embedded Ethernet switch ports", "Support for TM3 expansion slice I/O"]
    },
    {
      name: "Modicon M262",
      type: "Edge-Ready & IIoT Capable",
      desc: "Designed for connected machines needing cloud communication, high-speed motion, and embedded cybersecurity (IEC 62443 compliance).",
      features: ["Native cloud connectivity (MQTT, JSON)", "Embedded OPC UA server", "Independent network interfaces", "High-speed multi-axis motion synchronization"]
    },
    {
      name: "Modicon M580 ePAC",
      type: "High-Availability Flagship",
      desc: "The world leading Ethernet-programmable automation controller (ePAC) engineered for continuous process, utilities, and safety-critical installations.",
      features: ["Native Ethernet in the backplane", "Dual redundant CPU hot-standby options", "SIL3 certified safety integrated versions", "Robust cyber security with Achilles Level 2"]
    }
  ];

  const applications = [
    {
      title: "UK Water & WIMES AMP8 Utilities",
      desc: "WIMES-aligned Form 4 pumping station MCCs, chemical dosing, reservoir telemetry, and hot-standby Modicon M340 and M580 ePACs."
    },
    {
      title: "Food, Beverage & FMCG",
      desc: "High-speed packaging, automated cartoning, hygienic batching, and CIP washdown system control."
    },
    {
      title: "Conveying & Materials Handling",
      desc: "Palletiser coordination, sorting systems, roller conveyor sequences, and warehouse distribution control."
    },
    {
      title: "HVAC & Industrial Building Plants",
      desc: "Centralised chiller plant control, air handling unit modulation, and building energy monitoring."
    },
    {
      title: "Chemical & Continuous Batching",
      desc: "Precise recipe management, automated multi-tank ingredient dosing, and safety valve interlocks."
    },
    {
      title: "Special Purpose Machinery",
      desc: "Bespoke production machinery, automated test benches, and multi-station assembly tooling."
    }
  ];

  const problemsSolved = [
    {
      problem: "Obsolescence of TSX Premium or Quantum",
      detail: "Aging legacy Schneider hardware that is no longer manufactured, with escalating failure risks and scarce, costly second-hand spares.",
      solution: "Engineered Migration to M580 / M340",
      solutionDetail: "We modernize obsolete systems to supported Modicon platforms with pre-tested software conversion and minimal production cutover time."
    },
    {
      problem: "Intermittent Modbus or Ethernet Communication Drops",
      detail: "Unexplained network dropouts, packet collisions, or communication timeouts between PLCs, variable speed drives, and SCADA.",
      solution: "Network Topology Re-engineering",
      solutionDetail: "We audit industrial network health, install managed Ethernet switches with RSTP/MRP loops, and correctly configure fieldbus timing."
    },
    {
      problem: "Software Lockouts and Missing Documentation",
      detail: "Machine bought without source code, password-locked programs, or missing electrical schematics after previous engineers departed.",
      solution: "Program Recovery & Re-documentation",
      solutionDetail: "Our controls engineers retrieve uploadable logic, reconstruct project files, and supply full updated CAD schematics."
    },
    {
      problem: "Uncoordinated Multi-Vendor Equipment",
      detail: "Difficulty synchronizing Schneider controllers with third-party Siemens, Omron, or robotic controllers across the factory.",
      solution: "Open Protocol Gateway Integration",
      solutionDetail: "We deploy standardized Modbus TCP, Ethernet/IP, and OPC UA bridges to create seamless bidirectional handshakes."
    },
    {
      problem: "Emergency Breakdowns & Lack of Fast Support",
      detail: "Line shut down unexpectedly due to an internal PLC trip, corrupted memory card, or failed module with no local specialist available.",
      solution: "Rapid UK Response & Remote Triage",
      solutionDetail: "We connect remotely via secure VPN within minutes or dispatch experienced controls engineers directly to your UK facility."
    }
  ];

  const ourApproach = [
    {
      step: "01",
      title: "System Audit & Scope",
      desc: "Detailed review of existing hardware, field instruments, safety zoning, and operational production goals."
    },
    {
      step: "02",
      title: "Hardware Architecture Design",
      desc: "Developing complete Schneider Electric controller configurations, network maps, and BS EN 61439 electrical CAD drawings."
    },
    {
      step: "03",
      title: "Software Engineering",
      desc: "Writing modular, documented PLC logic in EcoStruxure along with intuitive Harmony touchscreen interface screens."
    },
    {
      step: "04",
      title: "In-House Simulation & FAT",
      desc: "Comprehensive offline simulation and Factory Acceptance Testing at our Devon panel workshop to verify every sequence."
    },
    {
      step: "05",
      title: "On-Site Commissioning & SAT",
      desc: "Live plant integration, I/O verification, safety trip testing, and cycle optimization under actual operating conditions."
    },
    {
      step: "06",
      title: "Documentation & 24/7 Support",
      desc: "Complete As-Built documentation handover, program backups, maintenance training, and ongoing SLA technical support."
    }
  ];

  const faqs = [
    {
      q: "Which Schneider Electric PLC platforms do you programme?",
      a: "We support the entire Schneider Electric Modicon family, including Modicon M221, M241, M251, M262 IIoT edge controllers, M340 PACs, and high-availability M580 ePACs, along with legacy TSX Micro, Premium, and Quantum systems."
    },
    {
      q: "Can you migrate legacy Modicon TSX Quantum or Premium systems to modern controllers?",
      a: "Yes. We specialize in zero-risk phased migrations from legacy Concept, ProWORX, and Unity Pro platforms to modern EcoStruxure Control Expert and M580 ePACs, preserving field wiring wherever possible to minimize downtime."
    },
    {
      q: "Do you design Schneider Electric Magelis and Harmony HMI interfaces?",
      a: "Yes. We design high-resolution, operator-friendly touchscreens using EcoStruxure Operator Terminal Expert and Vijeo Designer, featuring comprehensive alarm histories, trend charts, and recipe controls."
    },
    {
      q: "Can Schneider Electric PLCs communicate with other brand networks?",
      a: "Yes. Schneider Modicon controllers excel at open industrial communication. We routinely engineer seamless bridges across Modbus TCP/IP, Ethernet/IP, CANopen, Profibus, and OPC UA to connect with third-party robotics, SCADA, and drives."
    },
    {
      q: "Where do you provide Schneider Electric PLC engineering support?",
      a: "Our engineering headquarters and panel manufacturing facility are located in Cullompton, Devon. We provide rapid nationwide on-site support across England, Scotland, Wales, and international commissioning worldwide."
    },
    {
      q: "Do you build Schneider Modicon M340 and M580 panels to UK water WIMES AMP8 specifications?",
      a: "Yes. MASK Control Systems Ltd engineers Form 4 Type 2/6/7 MCC panels and hot-standby Modicon M580 ePAC systems compliant with UK water utility WIMES 3.01 standards for AMP8 pumping, chemical dosing, and treatment upgrades."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#070D16] text-white">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* =========================================
          1. HERO SECTION (Living Island Card)
      ========================================= */}
      <section className="px-3 sm:px-6 lg:px-8 pt-2 pb-6">
        <div className="max-w-7xl mx-auto rounded-[24px] sm:rounded-[32px] border border-white/10 bg-[#0C121C] shadow-[0_30px_90px_rgba(0,0,0,0.65)] relative overflow-hidden p-6 sm:p-10 lg:p-14">
          
          {/* Engineering Technical Grid Background */}
          <div 
            className="absolute inset-0 opacity-15 pointer-events-none"
            style={{
              backgroundImage: `linear-gradient(to right, rgba(109, 167, 191, 0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(109, 167, 191, 0.15) 1px, transparent 1px)`,
              backgroundSize: '40px 40px'
            }}
          />

          {/* Glowing Ambient Radial Glow */}
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#6DA7BF]/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-[#6DA7BF] tracking-wide">
                <Cpu className="w-3.5 h-3.5" />
                <span>Schneider Electric Modicon &bull; EcoStruxure Automation</span>
              </div>

              {/* Main Heading */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
                Schneider Electric PLC Programming &amp;{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-[#6DA7BF]">
                  Modicon Automation
                </span>
              </h1>

              {/* Subheading */}
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light max-w-2xl">
                Comprehensive Schneider Electric Modicon PLC programming, EcoStruxure machine automation, Harmony HMI integration, and zero-risk legacy migrations engineered to British standards.
              </p>

              {/* Bullet Features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  "Modicon M221, M241, M251, M262 & M580",
                  "EcoStruxure Machine & Control Expert",
                  "Zero-Downtime Legacy TSX Migration",
                  "Harmony & Magelis HMI Touchscreens",
                  "Modbus TCP, Ethernet/IP & CANopen",
                  "24/7 UK Emergency Breakdown Support"
                ].map((feat, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                    <div className="w-4 h-4 rounded-full bg-[#6DA7BF]/20 flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 text-[#6DA7BF]" />
                    </div>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Link
                  href="/contact/"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#6DA7BF] text-[#070D16] font-bold text-sm tracking-wide uppercase hover:brightness-110 transition-all shadow-[0_10px_25px_rgba(109,167,191,0.25)]"
                >
                  <span>Request Engineering Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href="tel:+447412999343"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/5 border border-white/10 text-white font-medium text-sm hover:bg-white/10 transition-all"
                >
                  <Phone className="w-4 h-4 text-[#6DA7BF]" />
                  <span>+44 7412 999343</span>
                </a>
              </div>

            </div>

            {/* Right Featured Image Column */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0A101A] shadow-2xl group">
                <Image
                  src="/images/schneider-electric-plc-systems.jpg"
                  alt="Schneider Electric Modicon PLC Automation Panel Engineering by MASK Control Systems"
                  width={600}
                  height={450}
                  priority
                  className="w-full h-[320px] sm:h-[400px] object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C121C] via-transparent to-transparent opacity-80" />
                
                {/* Floating Badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#070D16]/90 backdrop-blur-md rounded-xl p-3.5 border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#6DA7BF]/20 flex items-center justify-center text-[#6DA7BF]">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">IEC 61131-3 Standardized</div>
                      <div className="text-[11px] text-slate-400">EcoStruxure &bull; Modicon Certified</div>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-[#6DA7BF] px-2.5 py-1 rounded bg-[#6DA7BF]/10">
                    4.9/5 Rating
                  </span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================
          2. INTRO OVERVIEW SECTION
      ========================================= */}
      <section className="py-20 bg-[#070D16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-[#6DA7BF]">
                <Activity className="w-3.5 h-3.5" />
                <span>Precision Engineering &bull; Maximum Uptime</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                High-Performance Schneider Electric Automation Built for Industrial Reliability
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
                Schneider Electric Modicon programmable logic controllers represent a gold standard in modern industrial process and machinery control. Combining powerful cyclic processing with open Ethernet communications, Modicon systems drive mission-critical equipment across UK manufacturing, utilities, and material handling.
              </p>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-light">
                At MASK Control Systems, our controls engineers deliver complete Schneider automation solutions. Whether you require bespoke PLC software programmed from concept, an intelligent Harmony HMI interface, seamless variable speed drive integration, or a planned migration from obsolete TSX hardware, we build systems that maximize reliability and eliminate unplanned downtime.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-[#0C121C] border border-white/10 rounded-xl p-4">
                  <div className="text-2xl font-extrabold text-white">100%</div>
                  <div className="text-xs text-slate-400 mt-1">Open Protocol Integration</div>
                </div>
                <div className="bg-[#0C121C] border border-white/10 rounded-xl p-4">
                  <div className="text-2xl font-extrabold text-[#6DA7BF]">24/7</div>
                  <div className="text-xs text-slate-400 mt-1">UK Emergency Response</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {schneiderPlatforms.map((plat, idx) => (
                  <div key={idx} className="bg-[#0C121C] border border-white/10 rounded-2xl p-5 hover:border-[#6DA7BF]/50 transition-all space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="text-base font-bold text-white">{plat.name}</div>
                      <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-white/5 text-[#6DA7BF]">
                        {plat.type}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 font-light leading-relaxed">
                      {plat.desc}
                    </p>
                    <div className="space-y-1.5 pt-2 border-t border-white/5">
                      {plat.features.map((f, fi) => (
                        <div key={fi} className="flex items-center gap-1.5 text-[11px] text-slate-300">
                          <Check className="w-3 h-3 text-[#6DA7BF] shrink-0" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================
          3. OUR SCHNEIDER ELECTRIC PLC SERVICES
      ========================================= */}
      <section className="py-20 bg-[#0A101A] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-[#6DA7BF]">
              <Settings2 className="w-3.5 h-3.5" />
              <span>Full Lifecycle Engineering</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Our Schneider Electric PLC Engineering Services
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm font-light">
              From clean-sheet machine code development to complex multi-station SCADA and obsolete controller upgrades, we cover every stage of your automation investment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {schneiderServices.map((srv, i) => (
              <div 
                key={i}
                className="bg-[#0C121C] border border-white/10 rounded-2xl overflow-hidden hover:border-[#6DA7BF]/50 transition-all flex flex-col group shadow-lg"
              >
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={srv.image}
                    alt={srv.alt}
                    width={400}
                    height={220}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C121C] via-[#0C121C]/40 to-transparent" />
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[#070D16]/80 backdrop-blur-md border border-white/10 flex items-center justify-center text-[#6DA7BF]">
                    <Cpu className="w-4 h-4" />
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-white group-hover:text-[#6DA7BF] transition-colors">
                      {srv.title}
                    </h3>
                    <p className="text-xs text-slate-400 font-light leading-relaxed">
                      {srv.desc}
                    </p>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-white/5">
                    {srv.points.map((pt, pti) => (
                      <div key={pti} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] shrink-0 mt-0.5" />
                        <span className="leading-snug">{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================
          4. PROBLEMS WE SOLVE
      ========================================= */}
      <section className="py-20 bg-[#070D16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-[#6DA7BF]">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Proven Troubleshooting</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Real-World Problems We Solve for Schneider PLC Users
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm font-light">
              Manufacturers and plant engineers across the UK rely on MASK Control Systems to overcome persistent automation challenges and legacy limitations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {problemsSolved.map((item, idx) => (
              <div key={idx} className="bg-[#0C121C] border border-white/10 rounded-2xl p-6 space-y-4 hover:border-white/20 transition-all">
                <div className="space-y-1.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-rose-400">The Problem</div>
                  <h3 className="text-base font-bold text-white">{item.problem}</h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">{item.detail}</p>
                </div>

                <div className="space-y-1.5 pt-3 border-t border-white/5">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF]">MASK Engineering Solution</div>
                  <div className="text-sm font-semibold text-slate-200">{item.solution}</div>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">{item.solutionDetail}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================
          5. OUR 6-STEP APPROACH
      ========================================= */}
      <section className="py-20 bg-[#0A101A] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-[#6DA7BF]">
              <Workflow className="w-3.5 h-3.5" />
              <span>Structured Methodology</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Our 6-Step Schneider PLC Engineering Process
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm font-light">
              Every project follows our rigorous quality framework, from initial functional specification through to in-house testing and final site validation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ourApproach.map((step, i) => (
              <div key={i} className="bg-[#0C121C] border border-white/10 rounded-2xl p-6 relative overflow-hidden group">
                <div className="text-4xl font-black text-white/5 group-hover:text-[#6DA7BF]/10 transition-colors absolute top-4 right-4">
                  {step.step}
                </div>
                <div className="space-y-2 relative z-10">
                  <div className="text-xs font-bold text-[#6DA7BF] uppercase tracking-wider">Step {step.step}</div>
                  <h3 className="text-base font-bold text-white">{step.title}</h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================
          6. INDUSTRIES WE SERVE
      ========================================= */}
      <section className="py-20 bg-[#070D16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-[#6DA7BF]">
              <Factory className="w-3.5 h-3.5" />
              <span>Cross-Sector Expertise</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Where Our Schneider PLC Solutions Are Deployed
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm font-light">
              We engineer Schneider Electric automation systems tailored to the exact regulatory and technical standards of your industry sector.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {applications.map((app, i) => (
              <div key={i} className="bg-[#0C121C] border border-white/10 rounded-2xl p-6 space-y-3 hover:border-[#6DA7BF]/40 transition-all">
                <div className="w-10 h-10 rounded-xl bg-[#6DA7BF]/15 flex items-center justify-center text-[#6DA7BF]">
                  <Boxes className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white">{app.title}</h3>
                <p className="text-xs text-slate-400 font-light leading-relaxed">{app.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================
          7. FREQUENTLY ASKED QUESTIONS (FAQ)
      ========================================= */}
      <section className="py-20 bg-[#0A101A] border-y border-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-[#6DA7BF]">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Technical Clarity</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm font-light">
              Clear answers regarding our Schneider Electric PLC programming, hardware migration, and field support capabilities.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <details
                key={idx}
                className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-white/20 transition-all duration-200 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-sm sm:text-base hover:text-[#6DA7BF] transition-colors select-none">
                  <span className="flex items-start gap-3 pr-4">
                    <span className="text-[#6DA7BF] font-mono text-xs mt-1 shrink-0">Q:</span>
                    <span>{faq.q}</span>
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================
          8. WHY CHOOSE MASK CONTROL SYSTEMS
      ========================================= */}
      <section className="py-20 bg-[#070D16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#0C121C] to-[#0A101A] border border-white/10 rounded-3xl p-8 sm:p-12 relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-[#6DA7BF]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Trusted UK Controls Partner</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Why Choose MASK Control Systems for Your Schneider PLC Projects
                </h2>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-light">
                  We are not just programmers; we are turnkey control systems engineers with our own dedicated panel manufacturing facility in Cullompton, Devon. We design, build, test, and commission complete systems with absolute accountability, backed by our{" "}
                  <Link href="/blog/legacy-plc-migration-strategy-guide/" className="text-[#6DA7BF] underline underline-offset-2 hover:text-white">
                    non-disruptive legacy PLC migration methodology
                  </Link>.
                </p>

                <div className="space-y-3">
                  {[
                    "BS EN 61439 compliant electrical control panel workshop",
                    "Hardware-agnostic integration with seamless multi-vendor networking",
                    "Rapid 24/7 on-site emergency support across the UK and worldwide",
                    "Over 10 years of proven manufacturing excellence with 4.9/5 star ratings"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-300">
                      <Check className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#070D16] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6">
                <h3 className="text-lg font-bold text-white">Related PLC &amp; Control Engineering</h3>
                <div className="space-y-3">
                  {[
                    { title: "Siemens PLC Systems", href: "/siemens-plc/", desc: "TIA Portal, S7-1200 & S7-1500 controllers." },
                    { title: "Mitsubishi PLC Systems", href: "/mitsubishi-plc/", desc: "MELSEC iQ-R, iQ-F and FX series solutions." },
                    { title: "Unitronics PLC Integration", href: "/unitronics-plc/", desc: "UniStream & Vision all-in-one controller panels." },
                    { title: "Electrical Control Panel Design", href: "/electrical-control-panel-design/", desc: "Bespoke cabinets built to BS 7671 & EN 60204." }
                  ].map((rel, i) => (
                    <Link
                      key={i}
                      href={rel.href}
                      className="block p-3 rounded-xl bg-white/5 border border-white/5 hover:border-[#6DA7BF]/40 transition-all group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white group-hover:text-[#6DA7BF] transition-colors">{rel.title}</span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-1 transition-transform" />
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5">{rel.desc}</p>
                    </Link>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          9. CALL TO ACTION (Living Island Card)
      ========================================= */}
      <section className="px-3 sm:px-6 lg:px-8 py-16">
        <div className="max-w-7xl mx-auto rounded-[24px] sm:rounded-[32px] border border-[#6DA7BF]/30 bg-gradient-to-b from-[#0F1724] to-[#070D16] p-8 sm:p-14 text-center relative overflow-hidden shadow-2xl space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-[#6DA7BF]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Speak Directly to a Senior Controls Engineer</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white max-w-2xl mx-auto tracking-tight">
            Need Expert Schneider Electric PLC Programming or Migration Support?
          </h2>

          <p className="text-slate-300 text-xs sm:text-sm font-light max-w-xl mx-auto leading-relaxed">
            Whether developing a new Modicon M262 machine architecture, commissioning a high-availability M580 system, or resolving an urgent breakdown, our engineers are ready to help.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/contact/"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#6DA7BF] text-[#070D16] font-bold text-sm tracking-wide uppercase hover:brightness-110 transition-all shadow-[0_10px_30px_rgba(109,167,191,0.3)]"
            >
              <span>Contact Our Engineering Team</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href="tel:+447412999343"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-semibold text-sm hover:bg-white/10 transition-all"
            >
              <PhoneCall className="w-4 h-4 text-[#6DA7BF]" />
              <span>Call +44 7412 999343</span>
            </a>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 border-t border-white/10 max-w-lg mx-auto">
            <div className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-[#6DA7BF]" />
              <span>Devon Workshop &amp; UK Wide</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-[#6DA7BF]" />
              <span>BS EN 61439 Standard</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-[#6DA7BF]" />
              <span>4.9/5 Client Rating</span>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
