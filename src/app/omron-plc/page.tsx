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
  Eye,
  HelpCircle
} from "lucide-react";
import { industriesList } from "@/data/navigation";

export const metadata: Metadata = {
  title: "Omron PLC Programming & Sysmac Automation UK",
  description: "Expert Omron Sysmac NJ, NX & CJ2 PLC programming, EtherCAT motion control, legacy CQM1/C200H migrations and 24/7 support across the UK and worldwide.",
  alternates: {
    canonical: "https://maskcontrols.com/omron-plc/"
  },
  openGraph: {
    title: "Omron PLC Programming & Sysmac Automation UK",
    description: "Expert Omron Sysmac NJ, NX & CJ2 PLC programming, EtherCAT motion control, legacy CQM1/C200H migrations and 24/7 support across the UK and worldwide.",
    url: "https://maskcontrols.com/omron-plc/",
    siteName: "MASK Control Systems Ltd",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "https://maskcontrols.com/images/omron-plc-systems.jpg",
        width: 1200,
        height: 630,
        alt: "Omron Sysmac PLC Programming and Automation Systems - MASK Control Systems Ltd"
      }
    ]
  }
};

export default function OmronPlcPage() {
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
            "name": "Omron PLC",
            "item": "https://maskcontrols.com/omron-plc/"
          }
        ]
      },
      {
        "@type": "Service",
        "name": "Omron PLC Programming & Sysmac Automation Systems",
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
        "description": "Specialist Omron Sysmac NJ, NX, and CJ series PLC programming, EtherCAT high-speed multi-axis motion control, Sysmac Studio development, NA-series HMI integration, and legacy C200H/CQM1 migrations.",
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
            "name": "Which Omron PLC series and software platforms do you programme?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We program the complete modern Omron Sysmac lineup including NX1P2, NX102, NX701, and NJ101/NJ301/NJ501 machine automation controllers using Sysmac Studio. We also maintain full support for modular CJ1, CJ2M, CJ2H, and micro CP1/CP2E PLCs using CX-Programmer within CX-One."
            }
          },
          {
            "@type": "Question",
            "name": "Can you migrate obsolete Omron CQM1, C200H, or CPM series to modern Sysmac PLCs?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. We execute turnkey phased migrations from obsolete CQM1, C200H, C200HG, and CPM1/2A controllers to current Sysmac NX or CJ2 platforms. We convert legacy memory maps to structured IEC 61131-3 tag architectures while preserving field wiring wherever practical to minimise plant downtime."
            }
          },
          {
            "@type": "Question",
            "name": "How does Omron EtherCAT motion control benefit high-speed machinery?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "EtherCAT delivers deterministic cycle times below 500 microseconds with nanosecond distributed clock synchronization. This enables smooth electronic camming (E-Cam), synchronized multi-axis servo coordination with Omron 1S drives, and seamless integration of vision inspection without network lag."
            }
          },
          {
            "@type": "Question",
            "name": "Can Omron NX controllers communicate directly with SQL databases and cloud platforms?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Omron NX102 controllers feature native database client functionality, inserting and reading records directly from Microsoft SQL, Oracle, MySQL, and PostgreSQL databases without requiring middleware PCs. They also feature embedded OPC UA servers and MQTT client connectivity for Industry 4.0 cloud analytics."
            }
          },
          {
            "@type": "Question",
            "name": "Do you integrate Omron FH and FZ machine vision inspection systems?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. We integrate Omron FH and FZ vision systems directly into the Sysmac automation architecture via EtherCAT, enabling high-speed optical character recognition (OCR), barcode inspection, dimension verification, and robot-guidance positioning synchronized with conveyor tracking."
            }
          },
          {
            "@type": "Question",
            "name": "Where do you provide emergency breakdown support for Omron systems?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Our engineering headquarters and panel manufacturing facility are based in Cullompton, Devon. We provide rapid on-site emergency troubleshooting across the UK as well as international remote support and commissioning worldwide."
            }
          }
        ]
      }
    ]
  };

  const omronServices = [
    {
      title: "Sysmac Studio PLC & Motion Programming",
      desc: "Turnkey software engineering utilizing Omron Sysmac Studio for unified machine control, combining cyclic logic, multi-axis motion, integrated safety, and vision inspection in a single project environment.",
      image: "/images/CUSTOM PLC PROGRAMMING.jpg",
      alt: "Custom Omron Sysmac PLC Programming by MASK Control Systems",
      points: [
        "Structured programming in Ladder Diagram (LD) and Structured Text (ST) conforming to IEC 61131-3",
        "Deterministic motion control supporting electronic camming (E-Cam), multi-axis gearing, and interpolation",
        "Creation of reusable user-defined Function Blocks (FBs) with standardized tag naming conventions",
        "Rigorous software commenting, revision tracking, and automated offline simulation"
      ]
    },
    {
      title: "EtherCAT High-Speed Fieldbus Architecture",
      desc: "Engineering deterministic EtherCAT communication backbones connecting Omron machine controllers directly to remote slice I/O, servo drives, and pneumatic manifolds with microsecond synchronization.",
      image: "/images/PLC SYSTEM DESIGN & CONFIGURATION.jpg",
      alt: "Omron EtherCAT Fieldbus Architecture and Control System Design",
      points: [
        "Sub-millisecond cyclic refresh rates utilizing EtherCAT distributed clocks (DC)",
        "Integration of Omron 1S and G5 servo drives with EtherCAT for precise positional tracking",
        "Cable redundancy configurations preventing line stoppages during wire damage",
        "Optimized EtherCAT master master and master slave topologies for distributed plant cells"
      ]
    },
    {
      title: "Direct Database & IIoT Connectivity",
      desc: "Leveraging Omron NX102 controllers to deliver direct, middleware-free connections between shop-floor machinery, corporate ERP databases, and cloud analytics platforms.",
      image: "/images/omron-plc-systems.jpg",
      alt: "Omron IIoT Database and Cloud Connected Automation",
      points: [
        "Native SQL client execution writing production telemetry directly to Microsoft SQL, Oracle, and MySQL",
        "Embedded OPC UA server delivering secure platform-independent communication across vendor boundaries",
        "MQTT client functionality streaming machine health telemetry to AWS, Azure, or private industrial clouds",
        "Elimination of vulnerable intermediate gateway PCs and unmanaged data collection scripts"
      ]
    },
    {
      title: "NA & NB Series HMI Touchscreen Integration",
      desc: "Designing high-resolution operator interfaces delivering real-time machine visualization, comprehensive alarm records, graphical trend logging, and recipe management.",
      image: "/images/HMI INTEGRATION.jpg",
      alt: "Omron NA Series HMI Touchscreen and SCADA Development",
      points: [
        "Widescreen Omron NA5 series touchscreen interfaces engineered directly within Sysmac Studio",
        "Cost-effective NB series terminal integration using NB-Designer for standalone machine skids",
        "Live graphical trend monitoring, comprehensive alarm logging, and multi-tier operator security access",
        "Automated recipe management synchronizing product batch settings across multiple servos and axes"
      ]
    },
    {
      title: "Legacy CQM1 & C200H System Modernization",
      desc: "Planned, risk-free migrations modernizing obsolete Omron PLCs to current Sysmac NX and CJ2 platforms without disrupting ongoing plant operations.",
      image: "/images/PLC UPGRADES & MODIFICATIONS.jpg",
      alt: "Legacy Omron C200H and CQM1 PLC Migration Services",
      points: [
        "Structured conversion of legacy CX-Programmer and Syswin memory addresses into tag-based architectures",
        "Pre-wired terminal adapter harnesses utilized to preserve existing field wiring investments",
        "Phased cutover schedules planned during scheduled maintenance shutdowns to safeguard production",
        "Elimination of obsolete hardware failure risks, battery leakages, and scarce second-hand spare parts"
      ]
    },
    {
      title: "Emergency Diagnostics & 24/7 Breakdown Support",
      desc: "Rapid response fault finding, EtherCAT communication diagnostics, and ongoing maintenance support for Omron automation systems nationwide.",
      image: "/images/FAULT FINDING & DIAGNOSTICS.jpg",
      alt: "Omron PLC Fault Finding, Diagnostics and Breakdown Support",
      points: [
        "Online error log and event history interrogation to diagnose intermittent hardware and bus trips",
        "EtherCAT packet tracing and physical layer cable certification using industrial diagnostic tools",
        "Secure remote VPN dial-in for immediate software triage without travel delays",
        "Emergency engineering dispatch from our Devon workshop with UK nationwide and worldwide deployment"
      ]
    }
  ];

  const omronPlatforms = [
    {
      name: "Sysmac NX102 & NX1P2",
      type: "Compact IIoT Machine Controllers",
      desc: "Engineered for high-speed automated packaging, cartoning, and assembly machines requiring multi-axis servo motion, built-in EtherCAT, and direct SQL database connectivity.",
      features: ["Up to 8 axes (4 synchronized)", "Built-in EtherNet/IP and EtherCAT ports", "Direct SQL database client functionality", "Support for NX slice I/O modules"]
    },
    {
      name: "Sysmac NJ101, NJ301 & NJ501",
      type: "High-Performance Motion PACs",
      desc: "The core motion powerhouses of the Sysmac family, capable of synchronizing up to 64 axes of advanced motion alongside integrated robotics kinematics and machine vision.",
      features: ["Sub-millisecond multi-axis coordination", "Integrated robotics kinematics (Delta, SCARA)", "True IEC 61131-3 structured tag memory", "Embedded EtherNet/IP and EtherCAT connectivity"]
    },
    {
      name: "Sysmac NX-SL Safety Controllers",
      type: "Integrated Safety Architecture",
      desc: "Safety controllers executing functional safety logic over EtherCAT (FSoE) and EtherNet/IP (CIP Safety), certified to ISO 13849-1 (PLe) and IEC 62061 (SIL3).",
      features: ["FailSafe over EtherCAT (FSoE) communication", "Elimination of discrete hardwired safety relays", "Safety task execution independent of standard PLC code", "Instant diagnostic visibility for guard switches and e-stops"]
    },
    {
      name: "Modular CJ2 & Micro CP Series",
      type: "Reliable Factory Workhorses",
      desc: "Proven modular and compact controllers operating thousands of machines across UK manufacturing, offering dependable cyclic logic and straightforward Modbus serial networking.",
      features: ["CJ2M and CJ2H high-speed modular architecture", "CP1L, CP1H, and CP2E micro standalone controllers", "Programming support in CX-Programmer (CX-One)", "Reliable fieldbus communications via EtherNet/IP and serial"]
    }
  ];

  const applications = [
    {
      title: "High-Speed Packaging & Cartoning",
      desc: "Multi-axis servo collation, rotary knife cutters, carton formers, and electronic camming using Sysmac NX controllers and 1S servos."
    },
    {
      title: "Pharmaceutical Serialization & Inspection",
      desc: "Batch tracking, tamper-evident labeling, 2D Datamatrix code verification, and optical character inspection with Omron FH vision."
    },
    {
      title: "Automotive Component Assembly",
      desc: "Press monitoring, automated screw fastening, robot cell coordination, and torque verification across Tier 1 and Tier 2 suppliers."
    },
    {
      title: "Food & Beverage Processing Lines",
      desc: "Hygienic ingredient batching, bottling synchronization, CIP valve manifold control, and washdown packaging machinery."
    },
    {
      title: "Automated Material Handling & AGVs",
      desc: "High-speed sortation conveyors, automated palletisers, pallet wrapping machines, and automated guided vehicle dispatch."
    },
    {
      title: "Special Purpose Machinery & Test Stands",
      desc: "Bespoke production machinery, automated endurance test benches, leak detection rigs, and multi-station rotary indexing tables."
    }
  ];

  const problemsSolved = [
    {
      problem: "Discontinued CQM1, C200H, or CPM Hardware",
      detail: "Aging legacy Omron controllers facing catastrophic downtime risks due to dried electrolytic capacitors, dead internal backup batteries, and discontinued spare parts.",
      solution: "Engineered Migration to Sysmac NX Platforms",
      solutionDetail: "We modernize legacy software into structured Sysmac Studio projects and install pre-wired terminal adapters, completing changeovers during scheduled plant downtime."
    },
    {
      problem: "Intermittent EtherCAT Slave Drops & Network Faults",
      detail: "Unexplained production halts caused by cable interference, incorrect topology termination, or misconfigured distributed clocks across EtherCAT servo nodes.",
      solution: "EtherCAT Bus Audit & Topology Rectification",
      solutionDetail: "We perform hardware packet analysis, verify signal integrity with industrial test tools, and reconfigure distributed clocks to ensure rock-solid synchronization."
    },
    {
      problem: "Cycle Time Bottlenecks & Mechanical Wear",
      detail: "Packaging machines operating below rated throughput because of rigid mechanical cams, jerky acceleration profiles, and unoptimized servo motion.",
      solution: "Electronic Camming & Motion Optimization",
      solutionDetail: "We replace mechanical cams with programmable electronic camming (E-Cam) curves in Sysmac Studio, boosting line speed while smoothing mechanical stress."
    },
    {
      problem: "Lost Source Code and Password Protected PLCs",
      detail: "Machines acquired without project documentation, password-locked CX-Programmer routines, or unannotated memory registers that prevent engineering adjustments.",
      solution: "Code Recovery, Reverse-Engineering & Documentation",
      solutionDetail: "Our controls engineers retrieve uploadable logic, decipher program structure, establish clear tag dictionaries, and deliver complete CAD electrical schematics."
    },
    {
      problem: "Fragmented Shop Floor Data & Cloud Disconnect",
      detail: "Management unable to access real-time production counts, scrap rates, and equipment OEE without manual paperwork or unstable desktop gateway PCs.",
      solution: "Direct SQL & OPC UA Cloud Telemetry",
      solutionDetail: "We activate native database client functionality in Omron NX102 controllers, writing live production telemetry directly into enterprise databases securely."
    }
  ];

  const ourApproach = [
    {
      step: "01",
      title: "System Audit & Scope",
      desc: "Thorough review of machine mechanics, field sensors, servo axes, safety zoning, and operational throughput targets."
    },
    {
      step: "02",
      title: "Hardware Architecture Design",
      desc: "Developing complete Omron Sysmac controller configurations, EtherCAT bus topologies, and BS EN 61439 electrical CAD drawings."
    },
    {
      step: "03",
      title: "Software Engineering",
      desc: "Writing modular, documented PLC logic in Sysmac Studio alongside intuitive NA-series touchscreen operator interfaces."
    },
    {
      step: "04",
      title: "In-House 3D Simulation & FAT",
      desc: "Comprehensive offline simulation and Factory Acceptance Testing at our Devon panel workshop to verify every sequence before dispatch."
    },
    {
      step: "05",
      title: "On-Site Commissioning & SAT",
      desc: "Physical machine testing, EtherCAT servo tuning, safety trip verification, and throughput optimization under live plant operating loads."
    },
    {
      step: "06",
      title: "Handover & 24/7 Support",
      desc: "Complete As-Built documentation handover, program project archives, maintenance training, and ongoing SLA technical support."
    }
  ];

  const faqs = [
    {
      q: "Which Omron PLC series and software platforms do you programme?",
      a: "We program the complete modern Omron Sysmac lineup including NX1P2, NX102, NX701, and NJ101/NJ301/NJ501 machine automation controllers using Sysmac Studio. We also maintain full support for modular CJ1, CJ2M, CJ2H, and micro CP1/CP2E PLCs using CX-Programmer within CX-One."
    },
    {
      q: "Can you migrate obsolete Omron CQM1, C200H, or CPM series to modern Sysmac PLCs?",
      a: "Yes. We execute turnkey phased migrations from obsolete CQM1, C200H, C200HG, and CPM1/2A controllers to current Sysmac NX or CJ2 platforms. We convert legacy memory maps to structured IEC 61131-3 tag architectures while preserving field wiring wherever practical to minimise plant downtime."
    },
    {
      q: "How does Omron EtherCAT motion control benefit high-speed machinery?",
      a: "EtherCAT delivers deterministic cycle times below 500 microseconds with nanosecond distributed clock synchronization. This enables smooth electronic camming (E-Cam), synchronized multi-axis servo coordination with Omron 1S drives, and seamless integration of vision inspection without network lag."
    },
    {
      q: "Can Omron NX controllers communicate directly with SQL databases and cloud platforms?",
      a: "Yes. Omron NX102 controllers feature native database client functionality, inserting and reading records directly from Microsoft SQL, Oracle, MySQL, and PostgreSQL databases without requiring middleware PCs. They also feature embedded OPC UA servers and MQTT client connectivity for Industry 4.0 cloud analytics."
    },
    {
      q: "Do you integrate Omron FH and FZ machine vision inspection systems?",
      a: "Yes. We integrate Omron FH and FZ vision systems directly into the Sysmac automation architecture via EtherCAT, enabling high-speed optical character recognition (OCR), barcode inspection, dimension verification, and robot-guidance positioning synchronized with conveyor tracking."
    },
    {
      q: "Where do you provide emergency breakdown support for Omron systems?",
      a: "Our engineering headquarters and panel manufacturing facility are based in Cullompton, Devon. We provide rapid on-site emergency troubleshooting across the UK as well as international remote support and commissioning worldwide."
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
                <span>Omron Sysmac &bull; EtherCAT Automation Engineering</span>
              </div>

              {/* Main Heading */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
                Omron PLC Programming &amp;{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-[#6DA7BF]">
                  Sysmac Automation Systems
                </span>
              </h1>

              {/* Subheading */}
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light max-w-2xl">
                Turnkey Omron Sysmac NJ, NX, and CJ series PLC programming, high-speed EtherCAT motion control, integrated machine vision, and zero-risk legacy migrations engineered to British standards.
              </p>

              {/* Bullet Features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  "Sysmac NX1P2, NX102, NX701 & NJ Series",
                  "Sub-Millisecond EtherCAT Motion Control",
                  "Sysmac Studio & CX-Programmer Logic",
                  "Direct SQL Database & Cloud Telemetry",
                  "Omron FH Machine Vision Integration",
                  "Legacy C200H & CQM1 Phased Migrations"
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
                  src="/images/omron-plc-systems.jpg"
                  alt="Omron Sysmac PLC Automation Panel Engineering by MASK Control Systems"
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
                      <div className="text-xs font-bold text-white">Sysmac &bull; EtherCAT Certified</div>
                      <div className="text-[11px] text-slate-400">Omron Controls Engineering</div>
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
                <span>One Controller &bull; One Connection &bull; One Software</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                High-Speed Omron Automation Built for Demanding Production Environments
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
                Omron Sysmac programmable automation controllers combine machine logic, multi-axis motion, functional safety, and optical inspection into a single unified architecture. Driven by the deterministic EtherCAT fieldbus, Omron controllers excel at high-speed packaging, automated assembly, and precision motion applications across the UK and worldwide.
              </p>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-light">
                At MASK Control Systems, our control engineers provide end-to-end expertise across the entire Omron product lifecycle. From writing clean, structured code in Sysmac Studio and tuning 1S EtherCAT servos to connecting NX controllers directly to SQL production databases and modernizing legacy C200H panels, we build robust systems engineered for continuous uptime.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-[#0C121C] border border-white/10 rounded-xl p-4">
                  <div className="text-2xl font-extrabold text-white">&lt; 500 &mu;s</div>
                  <div className="text-xs text-slate-400 mt-1">EtherCAT Motion Refresh</div>
                </div>
                <div className="bg-[#0C121C] border border-white/10 rounded-xl p-4">
                  <div className="text-2xl font-extrabold text-[#6DA7BF]">24/7</div>
                  <div className="text-xs text-slate-400 mt-1">UK &amp; Worldwide Support</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {omronPlatforms.map((plat, idx) => (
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
          3. OUR OMRON SERVICES
      ========================================= */}
      <section className="py-20 bg-[#0A101A] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-[#6DA7BF]">
              <Settings2 className="w-3.5 h-3.5" />
              <span>Comprehensive Engineering Capabilities</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Our Omron PLC &amp; Sysmac Engineering Services
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm font-light">
              From fresh Sysmac Studio project creation and high-speed servo synchronization to legacy hardware replacement and shop-floor database integration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {omronServices.map((srv, i) => (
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
              Real-World Problems We Solve for Omron Automation Systems
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm font-light">
              Manufacturers across the UK and worldwide trust MASK Control Systems to resolve persistent EtherCAT communication issues, modernize obsolete hardware, and unlock higher machine speed.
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
              Our 6-Step Omron Sysmac Engineering Process
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm font-light">
              Every project follows our systematic engineering framework, from initial functional specification through to in-house panel testing and live site validation.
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
              <span>Cross-Sector Reliability</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Where Our Omron Sysmac Solutions Are Deployed
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm font-light">
              We engineer Omron automation systems tailored to the exact regulatory and technical standards of your manufacturing sector.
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
              Clear answers regarding our Omron Sysmac PLC programming, EtherCAT servo integration, and legacy migration services.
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
                  <span>Turnkey Controls Partner</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Why Choose MASK Control Systems for Your Omron Projects
                </h2>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-light">
                  We are not just programmers; we are turnkey control systems engineers with our own dedicated panel manufacturing facility in Cullompton, Devon. We design, build, test, and commission complete systems with absolute accountability.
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
                    { title: "Allen-Bradley PLC Systems", href: "/allen-bradley-plc/", desc: "ControlLogix, CompactLogix & Studio 5000." },
                    { title: "Schneider Electric PLC Systems", href: "/schneider-electric-plc/", desc: "Modicon M241, M251, M262 & M580 ePACs." },
                    { title: "Mitsubishi PLC Systems", href: "/mitsubishi-plc/", desc: "MELSEC iQ-R, iQ-F and FX series solutions." }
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
            Need Expert Omron Sysmac PLC Programming or Migration Support?
          </h2>

          <p className="text-slate-300 text-xs sm:text-sm font-light max-w-xl mx-auto leading-relaxed">
            Whether programming a high-speed packaging machine, commissioning an EtherCAT multi-axis servo system, or replacing an obsolete CQM1 panel, our engineers are ready to support your operations.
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
              <span>Devon Workshop &bull; UK &amp; Worldwide</span>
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
