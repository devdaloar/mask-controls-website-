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
  HelpCircle,
  Monitor,
  Binary,
  Code2
} from "lucide-react";
import { industriesList } from "@/data/navigation";

export const metadata: Metadata = {
  title: "Beckhoff PLC Programming & TwinCAT 3 Automation UK",
  description: "Expert Beckhoff CX Embedded PC, TwinCAT 3 & EtherCAT PLC programming, TwinSAFE and motion control support across the UK and worldwide.",
  alternates: {
    canonical: "https://maskcontrols.com/beckhoff-plc/"
  },
  openGraph: {
    title: "Beckhoff PLC Programming & TwinCAT 3 Automation UK",
    description: "Expert Beckhoff CX Embedded PC, TwinCAT 3 & EtherCAT PLC programming, TwinSAFE and motion control support across the UK and worldwide.",
    url: "https://maskcontrols.com/beckhoff-plc/",
    siteName: "MASK Control Systems Ltd",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "https://maskcontrols.com/images/beckhoff-plc-systems.jpg",
        width: 1200,
        height: 630,
        alt: "Beckhoff TwinCAT 3 PLC Programming and Automation Systems - MASK Control Systems Ltd"
      }
    ]
  }
};

export default function BeckhoffPlcPage() {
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
            "name": "Beckhoff PLC",
            "item": "https://maskcontrols.com/beckhoff-plc/"
          }
        ]
      },
      {
        "@type": "Service",
        "name": "Beckhoff PLC Programming & TwinCAT Automation Systems",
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
        "description": "Specialist Beckhoff CX Embedded PC and Industrial PC programming, TwinCAT 3 software engineering, high-speed EtherCAT fieldbus networks, TwinSAFE functional safety, multi-axis motion control, and legacy TwinCAT 2 migrations across the UK and worldwide.",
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
            "name": "Which Beckhoff controller platforms and TwinCAT versions do you support?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We program the entire Beckhoff PC-based automation portfolio, including CX5100, CX5200, and CX2000 multi-core embedded PCs, C60xx ultra-compact industrial PCs, and entry-level CX7000/CX8100 controllers. We specialize in TwinCAT 3 embedded in Visual Studio, alongside ongoing technical support for legacy TwinCAT 2 installations."
            }
          },
          {
            "@type": "Question",
            "name": "How does Beckhoff PC-based control compare to traditional hardware PLCs?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Unlike traditional proprietary PLCs with rigid scan cycles and limited memory, Beckhoff PC-based control executes deterministic real-time tasks on commercial multi-core Intel or AMD processors. This allows ultra-fast cycle times under 100 microseconds, object-oriented Structured Text programming, integrated C++ algorithms, real-time machine vision, and cloud IoT connectivity on a single unified hardware platform."
            }
          },
          {
            "@type": "Question",
            "name": "What is EtherCAT and why is it beneficial for high-speed machinery?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "EtherCAT (Ethernet for Control Automation Technology), pioneered by Beckhoff, processes data on the fly as the Ethernet frame passes through each node. It provides nanosecond distributed clock synchronization and microsecond cycle times, delivering unmatched precision for multi-axis servo camming, robotics, and fast digital inspection."
            }
          },
          {
            "@type": "Question",
            "name": "Can you design integrated safety systems using Beckhoff TwinSAFE?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. We engineer certified functional safety systems using Beckhoff TwinSAFE logic terminals (EL6900 and EL6910) communicating via FailSafe over EtherCAT (FSoE). This eliminates discrete safety relays and dedicated safety wiring harnesses while achieving SIL3 (IEC 62061) and Performance Level e (ISO 13849-1) compliance."
            }
          },
          {
            "@type": "Question",
            "name": "Can Beckhoff controllers communicate with third-party Siemens, Rockwell, or Modbus systems?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Beckhoff controllers excel at open industrial communication. We configure hardware gateway terminals and software interfaces for Profinet (controller and device), EtherNet/IP (scanner and adapter), Modbus TCP, CANopen, and OPC UA, creating seamless data exchange between Beckhoff cells and plantwide factory networks."
            }
          },
          {
            "@type": "Question",
            "name": "Where do you deliver Beckhoff engineering and emergency breakdown support?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Our engineering headquarters and BS EN 61439 control panel manufacturing facility are based in Cullompton, Devon. We provide rapid on-site emergency troubleshooting across the UK as well as international remote support, programming, and commissioning worldwide."
            }
          }
        ]
      }
    ]
  };

  const beckhoffServices = [
    {
      title: "TwinCAT 3 Software Engineering & OOP Logic",
      desc: "Turnkey software development engineered in Beckhoff TwinCAT 3 within Microsoft Visual Studio, deploying modern Object-Oriented Programming (OOP) in Structured Text alongside modular reusable function blocks.",
      image: "/images/CUSTOM PLC PROGRAMMING.jpg",
      alt: "Custom Beckhoff TwinCAT 3 PLC Programming by MASK Control Systems",
      points: [
        "Structured Text (ST) programmed using Object-Oriented principles (Classes, Interfaces, Methods, Inheritance)",
        "Real-time multi-core CPU task assignment separating motion, logic, and high-level communications",
        "Integration of C++ algorithmic modules and MATLAB / Simulink models directly into the real-time kernel",
        "Automated software unit testing, version control integration (Git/TFS), and comprehensive code documentation"
      ]
    },
    {
      title: "High-Speed EtherCAT Bus & Motion Synchronization",
      desc: "Engineering deterministic EtherCAT communication networks connecting Beckhoff IPCs directly to remote EL slice terminals, AX5000 / AX8000 multi-axis servo drives, and robotic mechanisms with nanosecond accuracy.",
      image: "/images/PLC SYSTEM DESIGN & CONFIGURATION.jpg",
      alt: "Beckhoff EtherCAT Fieldbus and Multi-Axis Motion Engineering",
      points: [
        "Sub-100 microsecond cyclic refresh rates utilizing EtherCAT distributed clocks (DC)",
        "Precision multi-axis electronic camming (E-Cam), synchronized gear ratios, and flying shears",
        "Cable redundancy configurations guaranteeing continuous production even during physical wire cuts",
        "Deployment of IP67 waterproof EP box modules directly on machinery to eliminate inter-cabinet cabling"
      ]
    },
    {
      title: "TwinSAFE Functional Safety Engineering",
      desc: "Designing turnkey safety-critical control architectures using Beckhoff TwinSAFE logic terminals, certified to SIL3 (IEC 62061) and Performance Level e (ISO 13849-1) across complex manufacturing plants.",
      image: "/images/beckhoff-plc-systems.jpg",
      alt: "Beckhoff TwinSAFE Functional Safety Integration",
      points: [
        "FailSafe over EtherCAT (FSoE) communication eliminating discrete safety relays and inter-panel wiring",
        "Modular safety zoning and dynamic emergency stop muting for complex robotic cells",
        "Safe motion control integration including Safe Torque Off (STO), Safe Stop 1 (SS1), and Safely-Limited Speed (SLS)",
        "Turnkey safety validation documentation, loop calculations, and Sistema compliance verification"
      ]
    },
    {
      title: "TwinCAT HMI & Web-Based Operator Interfaces",
      desc: "Developing responsive, modern operator interfaces utilizing TwinCAT HMI built on HTML5, CSS3, and JavaScript, delivering crystal-clear visualization across industrial panels, tablets, and smartphones.",
      image: "/images/HMI INTEGRATION.jpg",
      alt: "Beckhoff TwinCAT HMI and SCADA Operator Interface Design",
      points: [
        "Responsive, platform-independent visualization engineered directly within the Visual Studio development suite",
        "Live alarm management banners, timestamped historical logs, and user audit trails",
        "Graphical real-time trend monitoring and automated batch recipe management for processing skids",
        "Secure multi-level operator authorization protecting sensitive machine calibration setpoints"
      ]
    },
    {
      title: "Legacy TwinCAT 2 to TwinCAT 3 Migrations",
      desc: "Planned, risk-free migrations modernizing aging Beckhoff TwinCAT 2 controllers, obsolete CX1000/CX1020 hardware, or third-party PLCs to modern CX5200 and TwinCAT 3 environments.",
      image: "/images/PLC UPGRADES & MODIFICATIONS.jpg",
      alt: "Legacy Beckhoff TwinCAT 2 to TwinCAT 3 Migration Services",
      points: [
        "Seamless conversion of legacy memory structures into modern 64-bit multi-core tag architectures",
        "Hardware upgrades to current multi-core CX Embedded PCs with modern flash storage media",
        "Phased cutovers executed during scheduled maintenance shutdowns to safeguard production continuity",
        "Elimination of obsolete component failure risks, motherboard degradation, and unsupported operating systems"
      ]
    },
    {
      title: "Diagnostics, EtherCAT Packet Tracing & Support",
      desc: "Rapid emergency on-site troubleshooting, EtherCAT network analysis, and ongoing maintenance support for Beckhoff automation systems across the UK and worldwide.",
      image: "/images/FAULT FINDING & DIAGNOSTICS.jpg",
      alt: "Beckhoff PLC Fault Finding, EtherCAT Tracing and Diagnostics",
      points: [
        "Real-time TwinCAT Realtime Profiler interrogation to identify jitter, task overruns, and cycle delays",
        "EtherCAT packet tracing and cyclic frame diagnostics utilizing industrial bus analysis tools",
        "Secure remote VPN dial-in for immediate diagnostic triage and software debugging without travel delays",
        "Emergency engineering dispatch from our Devon workshop with UK nationwide and worldwide deployment"
      ]
    }
  ];

  const beckhoffPlatforms = [
    {
      name: "CX5100 & CX5200 Series",
      type: "Modular Embedded PCs",
      desc: "DIN-rail mounted, fanless Embedded PCs powered by multi-core Intel Atom processors, ideal for medium-to-large automated machines, high-speed motion, and packaging lines.",
      features: ["Multi-core Intel Atom processing", "Directly pluggable EL/ES slice I/O bus", "Dual independent gigabit Ethernet ports", "Robust operating temperature range from -25C to +60C"]
    },
    {
      name: "CX2000 Multi-Core Powerhouses",
      type: "High-End Processing Power",
      desc: "Flagship Embedded PCs powered by Intel Core i7 and Xeon processors, engineered for extreme machine speeds, scientific test stands, 3D kinematics, and real-time vision.",
      features: ["Up to 12 CPU cores for intensive computing", "Modular expansion for PCI Express and graphics", "Sub-100 microsecond EtherCAT cycle execution", "Dedicated cores for TwinCAT Vision and machine learning"]
    },
    {
      name: "C60xx Ultra-Compact IPCs",
      type: "Space-Saving Cabinet Power",
      desc: "Ultra-compact industrial PCs designed for modern control cabinets where physical depth is minimal, delivering maximum computing density in a rugged aluminum chassis.",
      features: ["Extremely compact form factor", "Flexible mounting in tight control cabinets", "High computational throughput for SCADA and cloud IoT", "Fanless design with solid-state storage"]
    },
    {
      name: "TwinSAFE Logic & I/O",
      type: "Integrated Safety Architecture",
      desc: "Certified functional safety terminals executing safety-critical logic directly on the EtherCAT network, replacing cumbersome discrete safety relays and wiring.",
      features: ["Certified to SIL3 (IEC 62061) and PL e (ISO 13849-1)", "FailSafe over EtherCAT (FSoE) protocol", "Freely programmable safety logic in TwinCAT", "Instant diagnostic visibility for guard switches and e-stops"]
    }
  ];

  const applications = [
    {
      title: "High-Speed Packaging & Material Collation",
      desc: "Continuous rotary sealing, flying shears, multi-axis servo camming, and carton collating using CX Embedded PCs and AX8000 multi-axis drives."
    },
    {
      title: "Robotics & Precision Assembly Automation",
      desc: "Synchronized multi-axis Delta, SCARA, and articulated robot kinematics integrated directly within the TwinCAT real-time PLC kernel."
    },
    {
      title: "Semiconductor, Electronics & Cleanrooms",
      desc: "Nanometer-precision wafer positioning, high-vacuum handling cells, and cleanroom automation utilizing non-outgassing EtherCAT I/O."
    },
    {
      title: "Industrial Test Stands & Simulation Rigs",
      desc: "Automotive dynamometers, hydraulic fatigue testing stations, and hardware-in-the-loop (HIL) simulators running MATLAB models in real time."
    },
    {
      title: "Food, Beverage & Hygienic Machinery",
      desc: "Hygienic stainless steel packaging machines, automated dosing, and CIP valve manifolds deploying IP67 waterproof EP box modules."
    },
    {
      title: "Special Purpose Machinery & Vision Stations",
      desc: "Bespoke production machinery combining real-time machine vision inspection, dimension verification, and laser engraving in a unified project."
    }
  ];

  const problemsSolved = [
    {
      problem: "Proprietary PLC Cycle Time and Memory Limits",
      detail: "High-speed packaging or sorting machines hitting scan time ceilings on traditional PLCs, causing erratic product positioning and reduced throughput.",
      solution: "PC-Based Multi-Core TwinCAT 3 Processing",
      solutionDetail: "We deploy Beckhoff multi-core Industrial PCs running TwinCAT 3 with dedicated real-time CPU cores, achieving deterministic cycle times below 100 microseconds."
    },
    {
      problem: "Separated Motion, Logic, and Machine Vision Systems",
      detail: "Machines requiring three separate computers for PLC logic, servo motion, and optical inspection, resulting in communication lag and complex troubleshooting.",
      solution: "Unified One-Box Control Architecture",
      solutionDetail: "We consolidate PLC sequencing, multi-axis motion, TwinSAFE safety, and TwinCAT Vision into a single industrial PC running over one EtherCAT fieldbus."
    },
    {
      problem: "Excessive Cabinet Space Consumed by Safety Relays",
      detail: "Dense electrical enclosures jammed with discrete safety relays and complex wiring loops, making safety fault diagnosis difficult during unplanned stops.",
      solution: "TwinSAFE Integrated Safety over EtherCAT",
      solutionDetail: "We replace discrete relays with TwinSAFE logic terminals, routing all safety signals over standard EtherCAT cabling with immediate HMI diagnostic alarms."
    },
    {
      problem: "Aging TwinCAT 2 Installations and Obsolete Hardware",
      detail: "Critical production machines running on obsolete Windows CE / XP embedded controllers with discontinued flash cards and failing motherboards.",
      solution: "Turnkey Modernization to TwinCAT 3 & 64-Bit OS",
      solutionDetail: "We modernize legacy software into structured TwinCAT 3 projects, upgrading hardware to current CX5200 controllers with industrial Windows 10/11 IoT."
    },
    {
      problem: "Disorganized, Unmaintainable Spaghetti Code",
      detail: "Inherited machinery programmed with monolithic ladder logic or unannotated scripts that make minor modifications hazardous and costly.",
      solution: "Object-Oriented Programming & Modular Design",
      solutionDetail: "Our engineers refactor software using Object-Oriented Structured Text, clean interfaces, and standardized function block libraries for effortless scalability."
    }
  ];

  const ourApproach = [
    {
      step: "01",
      title: "System Audit & Real-Time Specifications",
      desc: "Thorough assessment of machine mechanics, servo motion profiles, cycle time targets, safety zoning, and vision requirements."
    },
    {
      step: "02",
      title: "Hardware Architecture & Network Design",
      desc: "Developing complete Beckhoff IPC/CX configurations, EtherCAT topologies, and BS EN 61439 electrical CAD schematics."
    },
    {
      step: "03",
      title: "Software Engineering in Visual Studio",
      desc: "Writing modular, object-oriented Structured Text code in TwinCAT 3 alongside responsive TwinCAT HMI touchscreen interfaces."
    },
    {
      step: "04",
      title: "In-House Simulation & FAT",
      desc: "Comprehensive offline simulation and Factory Acceptance Testing at our Devon panel workshop to verify every sequence before site delivery."
    },
    {
      step: "05",
      title: "On-Site Commissioning & SAT",
      desc: "Physical machine testing, EtherCAT servo tuning, TwinSAFE trip verification, and throughput optimization under live plant operating loads."
    },
    {
      step: "06",
      title: "Handover & 24/7 Support",
      desc: "Complete As-Built documentation handover, source project archives, maintenance training, and ongoing SLA technical support."
    }
  ];

  const faqs = [
    {
      q: "Which Beckhoff controller platforms and TwinCAT versions do you support?",
      a: "We program the entire Beckhoff PC-based automation portfolio, including CX5100, CX5200, and CX2000 multi-core embedded PCs, C60xx ultra-compact industrial PCs, and entry-level CX7000/CX8100 controllers. We specialize in TwinCAT 3 embedded in Visual Studio, alongside ongoing technical support for legacy TwinCAT 2 installations."
    },
    {
      q: "How does Beckhoff PC-based control compare to traditional hardware PLCs?",
      a: "Unlike traditional proprietary PLCs with rigid scan cycles and limited memory, Beckhoff PC-based control executes deterministic real-time tasks on commercial multi-core Intel or AMD processors. This allows ultra-fast cycle times under 100 microseconds, object-oriented Structured Text programming, integrated C++ algorithms, real-time machine vision, and cloud IoT connectivity on a single unified hardware platform."
    },
    {
      q: "What is EtherCAT and why is it beneficial for high-speed machinery?",
      a: "EtherCAT (Ethernet for Control Automation Technology), pioneered by Beckhoff, processes data on the fly as the Ethernet frame passes through each node. It provides nanosecond distributed clock synchronization and microsecond cycle times, delivering unmatched precision for multi-axis servo camming, robotics, and fast digital inspection."
    },
    {
      q: "Can you design integrated safety systems using Beckhoff TwinSAFE?",
      a: "Yes. We engineer certified functional safety systems using Beckhoff TwinSAFE logic terminals (EL6900 and EL6910) communicating via FailSafe over EtherCAT (FSoE). This eliminates discrete safety relays and dedicated safety wiring harnesses while achieving SIL3 (IEC 62061) and Performance Level e (ISO 13849-1) compliance."
    },
    {
      q: "Can Beckhoff controllers communicate with third-party Siemens, Rockwell, or Modbus systems?",
      a: "Yes. Beckhoff controllers excel at open industrial communication. We configure hardware gateway terminals and software interfaces for Profinet (controller and device), EtherNet/IP (scanner and adapter), Modbus TCP, CANopen, and OPC UA, creating seamless data exchange between Beckhoff cells and plantwide factory networks."
    },
    {
      q: "Where do you deliver Beckhoff engineering and emergency breakdown support?",
      a: "Our engineering headquarters and BS EN 61439 control panel manufacturing facility are based in Cullompton, Devon. We provide rapid on-site emergency troubleshooting across the UK as well as international remote support, programming, and commissioning worldwide."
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
                <span>Beckhoff TwinCAT 3 &bull; PC-Based Automation &bull; EtherCAT</span>
              </div>

              {/* Main Heading */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
                Beckhoff PLC Programming &amp;{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-[#6DA7BF]">
                  TwinCAT 3 Automation
                </span>
              </h1>

              {/* Subheading */}
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light max-w-2xl">
                Expert Beckhoff CX Embedded PC and Industrial PC programming, TwinCAT 3 software engineering, high-speed EtherCAT motion control, TwinSAFE functional safety, and legacy TwinCAT 2 migrations delivered across the UK and worldwide.
              </p>

              {/* Bullet Features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  "CX5100, CX5200 & CX2000 Multi-Core PCs",
                  "TwinCAT 3 Object-Oriented Programming (ST)",
                  "Sub-100 Microsecond EtherCAT Motion Control",
                  "TwinSAFE Integrated Functional Safety (SIL3)",
                  "TwinCAT HMI & Industrial Multi-Touch Panels",
                  "24/7 UK Nationwide & Worldwide Support"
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
                  src="/images/beckhoff-plc-systems.jpg"
                  alt="Beckhoff TwinCAT 3 PLC Control Panel Engineering by MASK Control Systems"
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
                      <div className="text-xs font-bold text-white">TwinCAT 3 &bull; EtherCAT Leader</div>
                      <div className="text-[11px] text-slate-400">Beckhoff Controls Specialist</div>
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
                <span>Ultra-Fast Cycle Times &bull; PC-Based Architecture</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                High-Performance PC-Based Control Engineered for Speed, Flexibility, and Precision
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
                Beckhoff Automation pioneered PC-based control, replacing restrictive proprietary hardware PLCs with high-performance Industrial PCs running real-time TwinCAT software. Coupled with EtherCAT, the world standard for high-speed fieldbus communication, Beckhoff systems deliver microsecond cycle times, seamless multi-axis motion, and object-oriented software architectures that outpace traditional automation platforms.
              </p>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-light">
                At MASK Control Systems, our controls engineers bring extensive experience across the entire Beckhoff ecosystem. From programming high-speed CX5200 packaging machinery in TwinCAT 3 and configuring TwinSAFE functional safety cells to synchronizing multi-axis AX5000 servo drives and modernizing legacy TwinCAT 2 panels, we engineer robust, future-proof automation solutions.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-[#0C121C] border border-white/10 rounded-xl p-4">
                  <div className="text-2xl font-extrabold text-white">&lt; 100 &mu;s</div>
                  <div className="text-xs text-slate-400 mt-1">EtherCAT Cycle Time</div>
                </div>
                <div className="bg-[#0C121C] border border-white/10 rounded-xl p-4">
                  <div className="text-2xl font-extrabold text-[#6DA7BF]">24/7</div>
                  <div className="text-xs text-slate-400 mt-1">UK &amp; Worldwide Support</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {beckhoffPlatforms.map((plat, idx) => (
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
          3. OUR BECKHOFF SERVICES
      ========================================= */}
      <section className="py-20 bg-[#0A101A] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-[#6DA7BF]">
              <Settings2 className="w-3.5 h-3.5" />
              <span>Full-Stack PC-Based Engineering</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Our Beckhoff &amp; TwinCAT Engineering Services
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm font-light">
              From fresh TwinCAT 3 object-oriented software engineering and multi-axis servo synchronization to certified TwinSAFE functional safety and legacy controller modernizations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {beckhoffServices.map((srv, i) => (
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
              Real-World Problems We Solve for Beckhoff TwinCAT Users
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm font-light">
              Manufacturers and machine builders across the UK and worldwide trust MASK Control Systems to resolve real-time task jitter, eliminate obsolete TwinCAT 2 systems, and engineer clean object-oriented architectures.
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
              Our 6-Step Beckhoff Automation Engineering Process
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
              Where Our Beckhoff TwinCAT Solutions Are Deployed
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm font-light">
              We engineer Beckhoff automation systems tailored to the exact regulatory and technical standards of your manufacturing or high-speed processing sector.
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
              Clear answers regarding our Beckhoff CX Embedded PC programming, TwinCAT 3 engineering, and EtherCAT network diagnostics.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-[#0C121C] border border-white/10 rounded-2xl p-5 sm:p-6 space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-white flex items-start gap-2.5">
                  <span className="text-[#6DA7BF] shrink-0 font-extrabold">Q:</span>
                  <span>{faq.q}</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed pl-6">
                  {faq.a}
                </p>
              </div>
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
                  Why Choose MASK Control Systems for Your Beckhoff Projects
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
                    { title: "ABB PLC Systems", href: "/abb-plc/", desc: "AC500, AC500-XC & Automation Builder." },
                    { title: "Omron PLC Systems", href: "/omron-plc/", desc: "Sysmac NJ, NX, CJ2 & EtherCAT motion." }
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
            Need Expert Beckhoff TwinCAT PLC Programming or Migration Support?
          </h2>

          <p className="text-slate-300 text-xs sm:text-sm font-light max-w-xl mx-auto leading-relaxed">
            Whether programming a sub-100 microsecond EtherCAT packaging line, commissioning an integrated TwinSAFE cell, or modernizing an obsolete TwinCAT 2 controller, our engineers are ready to support your operations.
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
