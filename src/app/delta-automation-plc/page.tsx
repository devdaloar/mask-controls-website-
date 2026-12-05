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
  title: "Delta PLC Programming & DVP AS Automation Systems UK",
  description: "Expert Delta DVP and AS series PLC programming, DOP HMI, servo motion, and control panel engineering support across the UK and worldwide.",
  alternates: {
    canonical: "https://maskcontrols.com/delta-automation-plc/"
  },
  openGraph: {
    title: "Delta PLC Programming & DVP AS Automation Systems UK",
    description: "Expert Delta DVP and AS series PLC programming, DOP HMI, servo motion, and control panel engineering support across the UK and worldwide.",
    url: "https://maskcontrols.com/delta-automation-plc/",
    siteName: "MASK Control Systems Ltd",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "https://maskcontrols.com/images/delta-automation-plc-systems.jpg",
        width: 1200,
        height: 630,
        alt: "Delta Automation PLC Programming and Industrial Control Panels - MASK Control Systems Ltd"
      }
    ]
  }
};

export default function DeltaPlcPage() {
  const deltaFaqs = [
    {
      q: "Which Delta PLC series and software platforms do you program?",
      a: "We program the entire Delta Industrial Automation portfolio. This includes compact DVP series controllers (DVP-SS2, DVP-SA2, DVP-SX2, DVP-SV2, DVP-ES2, and DVP-SE with built-in Ethernet), high-performance modular AS series PLCs (AS200, AS300, and AS500), high-end AH500 modular PACs, and AX-series motion controllers. Our software development covers ISPSoft, DIADesigner, DIAStudio, and legacy WPLSoft applications."
    },
    {
      q: "Why do machine builders choose Delta PLCs over traditional European platforms?",
      a: "Delta Electronics delivers exceptional price-to-performance value without sacrificing reliability. With 32-bit SoC processors, built-in CANopen, Modbus TCP, EtherNet/IP, and high-speed pulse outputs on standard units, Delta controllers allow OEMs and machine builders to drastically lower bill-of-materials costs while maintaining robust IEC 61131-3 logic execution and fast scan times."
    },
    {
      q: "Can you migrate legacy Delta DVP micro-PLCs programmed in WPLSoft to modern AS-series PLCs?",
      a: "Yes. We regularly convert aging DVP-ES, DVP-EX, and DVP-SS brick controllers programmed in legacy WPLSoft to modular AS series PLCs programmed in ISPSoft. We modernize instruction sets, rewrite monolithic ladder networks into structured function blocks, configure modern Ethernet communication, and preserve electrical terminal compatibility to minimize production disruption."
    },
    {
      q: "Do you integrate Delta PLCs with third-party networks like Siemens Profinet or Allen-Bradley EtherNet/IP?",
      a: "Yes. Delta controllers excel at multi-protocol connectivity. We configure Delta AS and DVP-SE PLCs as Modbus TCP servers, EtherNet/IP adapters, or CANopen masters. For facilities running plantwide Siemens or Rockwell infrastructure, we install certified fieldbus gateways such as Anybus or Delta communication cards to bridge real-time data seamlessly between systems."
    },
    {
      q: "Can MASK build custom control panels incorporating Delta PLCs, HMIs, and inverter drives?",
      a: "Absolutely. At our dedicated engineering workshop in Devon, we build bespoke industrial electrical control panels compliant with BS EN 61439 and BS 7671 standards. We integrate Delta PLCs alongside Delta DOP-100 touchscreens, MS300 or C2000 variable speed drives, and ASDA servo systems with complete schematics and factory acceptance testing."
    },
    {
      q: "Where do you provide Delta PLC engineering and emergency breakdown callouts?",
      a: "We provide rapid on-site emergency troubleshooting, software modifications, and commissioning services throughout the UK from our Devon engineering headquarters. Additionally, we deliver remote VPN telemetry support, turnkey software engineering, and panel export services for international clients worldwide."
    }
  ];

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
            "name": "Delta Automation PLC",
            "item": "https://maskcontrols.com/delta-automation-plc/"
          }
        ]
      },
      {
        "@type": "Service",
        "name": "Delta PLC Programming & Industrial Automation Engineering",
        "provider": {
          "@type": "Organization",
          "name": "MASK Control Systems Limited",
          "url": "https://maskcontrols.com",
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.9",
            "reviewCount": "34",
            "bestRating": "5",
            "worstRating": "1"
          }
        },
        "description": "Specialist Delta DVP series micro-PLC and AS modular PLC programming, ISPSoft engineering, DOP-100 HMI integration, MS300 inverter drives, ASDA servo motion control, and BS EN 61439 control panel builds across the UK and worldwide.",
        "areaServed": [
          { "@type": "Country", "name": "United Kingdom" },
          { "@type": "AdministrativeArea", "name": "Worldwide" }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": deltaFaqs.map((faq) => ({
          "@type": "Question",
          "name": faq.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.a
          }
        }))
      }
    ]
  };

  const deltaServices = [
    {
      title: "Delta AS & DVP Software Programming",
      desc: "Turnkey software development in ISPSoft and DIADesigner. We write structured, modular code in Ladder Diagram (LD) and Structured Text (ST) complying with IEC 61131-3 standards for optimal maintainability.",
      image: "/images/delta-automation-plc-systems.jpg",
      alt: "Custom Delta AS and DVP PLC Software Programming by MASK Control Systems",
      points: [
        "Modular AS300 and AS200 32-bit SoC CPU configuration",
        "Compact DVP-SE, DVP-SV2, and DVP-ES2 micro-PLC sequencing",
        "Structured Text logic for data handling, recipe management, and math",
        "Full unencrypted source code ownership transferred on completion"
      ]
    },
    {
      title: "DOP-100 HMI & DIAView SCADA Systems",
      desc: "Intuitive operator interfaces engineered in DOPSoft and DIAView. We create high-resolution widescreen visual displays with dynamic alarming, multi-tier recipe storage, and encrypted user access levels.",
      image: "/images/hero-automation.jpg",
      alt: "Delta DOP-100 HMI Touchscreen and SCADA Development",
      points: [
        "High-definition 7-inch to 15-inch DOP-100 series color touchscreens",
        "Comprehensive alarm history logging and preventative maintenance alerts",
        "Real-time production metrics, batch counters, and cycle time tracking",
        "VNC remote client access for tablet and smartphone monitoring"
      ]
    },
    {
      title: "Delta Servo Motion & Inverter Drive Integration",
      desc: "Precision multi-axis motion synchronization pairing Delta PLCs with ASDA-A2, ASDA-A3, and ASDA-B3 servo systems, alongside MS300, ME300, and C2000+ variable speed inverter drives.",
      image: "/images/delta-automation-plc-systems.jpg",
      alt: "Delta Servo Motion Control and Inverter Drive Commissioning",
      points: [
        "High-speed pulse train (PTO) and CANopen motion coordination",
        "Electronic camming (E-CAM), rotary cut, and flying shear profiles",
        "Torque, speed, and positioning closed-loop parameter tuning",
        "Modbus RTU and Modbus TCP fieldbus speed control for energy savings"
      ]
    },
    {
      title: "BS EN 61439 Control Panel Manufacturing",
      desc: "Bespoke industrial electrical enclosures designed and built at our UK facility. Every cabinet is constructed to BS EN 61439 and BS 7671 standards with laser-etched wiring and complete electrical CAD schematics.",
      image: "/images/Custom Electrical Control Panel Design & Manufacturing.jpg",
      alt: "Bespoke Delta Control Panel Manufacturing to BS EN 61439 Standards",
      points: [
        "In-house electrical CAD drafting using AutoCAD Electrical and Eplan",
        "High-grade switchgear, thermal management, and surge protection",
        "Rigorous 100% pre-delivery Factory Acceptance Testing (FAT)",
        "Certified for UKCA and CE conformity for domestic and international export"
      ]
    },
    {
      title: "Legacy WPLSoft to Modern ISPSoft Migrations",
      desc: "Planned, risk-free modernization converting obsolete DVP brick controllers to contemporary modular AS-series PLCs. We eliminate legacy hardware obsolescence while improving machine productivity.",
      image: "/images/Obsolescence Management and Modernization.jpg",
      alt: "Legacy Delta DVP to AS Series Modernization and Upgrade Services",
      points: [
        "Thorough code audit converting legacy mnemonic instructions to structured logic",
        "Backplane and terminal footprint adaptations minimizing panel rewiring",
        "Seamless communication upgrades from RS-485 serial to industrial Ethernet",
        "Zero unplanned downtime execution through staging on simulation test benches"
      ]
    },
    {
      title: "24/7 Breakdown, Fault Tracing & Site Support",
      desc: "Rapid diagnostic callouts across the United Kingdom and global remote VPN assistance. Our controls engineers trace intermittent fieldbus faults, hardware failures, and corrupted machine parameters.",
      image: "/images/hero-automation.jpg",
      alt: "Emergency Delta PLC Breakdown Diagnostics and Site Engineering Support",
      points: [
        "Rapid response across England, Wales, Scotland, and worldwide via VPN",
        "Oscilloscope and network protocol packet tracing for RS-485 and Ethernet",
        "Backup restoration, firmware flashes, and emergency PLC replacements",
        "Preventative maintenance service contracts and telemetry health checks"
      ]
    }
  ];

  const deltaPlatforms = [
    {
      name: "Delta AS Series Modular PLCs",
      focus: "High-Performance Modular Compact Automation",
      models: "AS300 • AS200 • AS500 Series",
      desc: "Delta AS series represents the cutting edge of compact modular automation. Powered by Delta self-developed 32-bit SoC CPUs, the AS series delivers exceptional execution speed of 40k steps per millisecond and supports up to 1,024 I/O points across rackless modular slices.",
      features: [
        "32-bit SoC multi-core processing architecture with fast scan cycles",
        "Built-in CANopen, EtherNet/IP, Modbus TCP, and RS-485 serial ports",
        "Supports up to 32 expansion modules with high-density screwless terminals",
        "Programmed via ISPSoft and DIADesigner supporting all 5 IEC languages"
      ]
    },
    {
      name: "Delta DVP Series Micro-PLCs",
      focus: "Cost-Effective Micro & Brick Automation",
      models: "DVP-SE • DVP-SV2 • DVP-SS2 • DVP-ES2 • DVP-SX2",
      desc: "The world-renowned DVP series is the backbone of OEM machinery globally. Offering remarkable cost-efficiency, the DVP family delivers reliable logic sequencing, integrated analog I/O, high-speed pulse inputs, and built-in Ethernet on slim-type modules.",
      features: [
        "Extremely compact DIN-rail footprint suitable for tight enclosures",
        "DVP-SE features built-in Ethernet supporting Modbus TCP and mini-USB",
        "DVP-SV2 high-end model delivers 200kHz 4-axis pulse output for positioning",
        "Seamless compatibility with ISPSoft and legacy WPLSoft projects"
      ]
    },
    {
      name: "Delta AX Motion & PAC Controllers",
      focus: "EtherCAT Multi-Axis Motion & Process Control",
      models: "AX-3 Series • AX-5 Series • AH500 High-End PAC",
      desc: "For advanced multi-axis packaging, robotics, and continuous processing skids, Delta AX and AH series deliver high-bandwidth real-time control. Powered by Codesys or dual-CPU redundancy, these systems coordinate dozens of coordinated motion axes.",
      features: [
        "AX-series features native EtherCAT bus controlling up to 64 synchronized axes",
        "AH500 offers hot-swapping modules, dual power supplies, and redundant CPUs",
        "PLCopen motion function blocks for electronic gearing, camming, and CNC",
        "Integrated OPC UA server and MQTT client for Industry 4.0 data streaming"
      ]
    },
    {
      name: "Delta Drives, Servos & HMIs",
      focus: "Unified Motion & Visualization Ecosystem",
      models: "DOP-100 HMIs • MS300/C2000+ VFDs • ASDA-A2/A3/B3 Servos",
      desc: "Delta strength lies in its vertically integrated automation hardware. By pairing Delta controllers with matched operator interfaces, AC variable speed drives, and precision servo motors, we deliver unified, single-vendor machine architectures.",
      features: [
        "DOP-100 touchscreens with 65,536 colors and fast Cortex quad-core processors",
        "MS300 compact drives supporting open/closed loop induction and PM motors",
        "ASDA-A3 servo drives with 3.1kHz frequency response and 24-bit encoders",
        "Single-cable communication over CANopen, Modbus, or EtherCAT fieldbuses"
      ]
    }
  ];

  const problemSolutions = [
    {
      problem: "Rising Component Costs on Legacy European PLC Brands",
      solution: "Engineered Delta AS & DVP High-Value Automation",
      detail: "OEM machine builders facing soaring prices and long lead times on legacy European controllers can transition to Delta without sacrificing capability. Delta modular AS series provides high-speed 32-bit computing, integrated Ethernet, and open communication at a fraction of traditional hardware costs."
    },
    {
      problem: "Complex Integration Between Inverters, Servos, and Controllers",
      solution: "Single-Ecosystem Architecture with Integrated Fieldbus",
      detail: "Mismatching fieldbus protocols between mixed-brand drives and controllers causes configuration headaches. We configure unified Delta systems where PLCs, DOP-100 touchscreens, MS300 drives, and ASDA servos communicate over pre-configured Modbus TCP, CANopen, or EtherCAT networks."
    },
    {
      problem: "Vulnerability Caused by Unlocked or Undocumented Legacy Code",
      solution: "Complete Source Code Handover with Structured IEC Documentation",
      detail: "Many machine owners suffer from previous contractors locking PLC programs or providing incomplete documentation. MASK delivers 100% unlocked, fully annotated ISPSoft source code, electrical schematics, and complete I/O cross-reference tables upon commissioning."
    },
    {
      problem: "Obsolete DVP Micro-PLCs and Discontinued Expansion Modules",
      solution: "Planned Turnkey Migration to Delta AS Series",
      detail: "Older DVP-ES or DVP-SS brick controllers face obsolescence when spare parts dry up. We manage planned migrations to contemporary AS200/AS300 platforms, converting legacy ladder logic into modern function blocks with zero unplanned factory downtime."
    }
  ];

  const engineeringProcessSteps = [
    {
      num: "01",
      title: "Discovery & Functional Audit",
      desc: "We analyze your machine process, mechanical dynamics, and electrical requirements to select the exact Delta controller, drive, and I/O architecture suited to your throughput demands."
    },
    {
      num: "02",
      title: "Electrical CAD & Enclosure Design",
      desc: "Our design team produces comprehensive multi-line electrical schematics using Eplan and AutoCAD Electrical, engineering power distribution and safety circuits to BS EN 61439."
    },
    {
      num: "03",
      title: "ISPSoft & DOPSoft Software Development",
      desc: "We write clean, modular control logic in ISPSoft and intuitive operator graphics in DOPSoft, implementing standardized state machines, alarm management, and recipe structures."
    },
    {
      num: "04",
      title: "UK Workshop Assembly & Rig Testing",
      desc: "Control panels are fabricated in our Devon workshop with neat wire dressing, laser labeling, and extensive Factory Acceptance Testing (FAT) on live hardware simulation test rigs."
    },
    {
      num: "05",
      title: "On-Site Installation & Hot Commissioning",
      desc: "Our site engineers wire field sensors, calibrate analog loops, verify servo tuning, and conduct live product trials across the UK and on international production lines worldwide."
    },
    {
      num: "06",
      title: "Handover, Training & 100% Code Ownership",
      desc: "We provide complete unencrypted source code, as-built electrical schematics, operator training manuals, and ongoing 24/7 technical breakdown support."
    }
  ];

  const technicalComparison = [
    {
      feature: "Target Application",
      dvp: "Compact micro-machines, standalone skids",
      as: "Mid-to-high modular machines, packaging",
      ax: "High-speed multi-axis motion, robotics",
      ah: "Large plantwide process & infrastructure"
    },
    {
      feature: "CPU Architecture",
      dvp: "16-bit / 32-bit compact brick",
      as: "32-bit Delta SoC multi-core processor",
      ax: "High-speed multi-core motion processor",
      ah: "Dual-CPU redundant modular backplane"
    },
    {
      feature: "Max I/O Points",
      dvp: "Up to 512 points (DVP-SV2)",
      as: "Up to 1,024 points (32 extension slices)",
      ax: "Up to 2,048 distributed EtherCAT points",
      ah: "Up to 4,096 points with rack expansion"
    },
    {
      feature: "Primary Fieldbus",
      dvp: "RS-485 Modbus RTU, Ethernet (SE)",
      as: "EtherNet/IP, Modbus TCP, CANopen",
      ax: "Native EtherCAT, Modbus TCP, OPC UA",
      ah: "Profinet, EtherNet/IP, Modbus TCP"
    },
    {
      feature: "Software Environment",
      dvp: "ISPSoft / Legacy WPLSoft",
      as: "ISPSoft / DIADesigner",
      asMotion: "DIADesigner-AX / Codesys",
      ah: "ISPSoft / PMSoft Process Suite"
    },
    {
      feature: "Motion Capability",
      dvp: "Up to 4 axes 200kHz pulse train (PTO)",
      as: "Up to 8 axes CANopen / pulse motion",
      ax: "Up to 64 synchronized EtherCAT axes",
      ah: "Modular multi-axis motion positioning"
    }
  ];

  return (
    <div className="bg-[#070D16] text-white min-h-screen">
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="border-b border-white/10 bg-[#0C121C]/60 py-3 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3 text-slate-600" />
          <Link href="/services/" className="hover:text-white transition-colors">Services</Link>
          <ChevronRight className="w-3 h-3 text-slate-600" />
          <Link href="/plc-programming/" className="hover:text-white transition-colors">PLC Programming</Link>
          <ChevronRight className="w-3 h-3 text-slate-600" />
          <span className="text-[#6DA7BF] font-medium">Delta Automation PLC</span>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(109,167,191,0.15),rgba(255,255,255,0))]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Headlines & Value Propositions */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#6DA7BF]/10 border border-[#6DA7BF]/30 text-[#6DA7BF] text-xs font-semibold tracking-wide uppercase">
                <Cpu className="w-4 h-4" />
                <span>Delta DVP &amp; AS Series &bull; High-Value Automation</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Delta PLC Programming &amp;{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6DA7BF] to-cyan-200">
                  Automation Systems
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Specialist Delta DVP micro-PLC and AS-series modular PLC programming, ISPSoft control software, DOP-100 HMI design, MS300 variable speed drives, and custom BS EN 61439 control panels. Engineered in the UK and commissioned for industrial clients across the UK and worldwide.
              </p>

              {/* Core Feature Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm text-slate-200">
                {[
                  "Delta AS300 & AS200 32-bit SoC CPU programming",
                  "Compact DVP-SE, DVP-SV2 & DVP-ES2 micro-controllers",
                  "DOP-100 touchscreens & DIAView SCADA integration",
                  "MS300 & C2000+ inverter drives with Modbus/EtherNet/IP",
                  "ASDA-A2/A3/B3 servo motion tuning & E-CAM profiles",
                  "100% unencrypted source code ownership transferred"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons & Phone CTA */}
              <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Link
                  href="/contact/"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#6DA7BF] text-[#070D16] font-bold hover:bg-[#8ec2d8] transition-all duration-200 shadow-lg shadow-[#6DA7BF]/20 text-center"
                >
                  <span>Request a Delta Automation Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:+447412999343"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#6DA7BF] hover:bg-white/10 transition-all duration-200 text-white font-medium text-center"
                >
                  <Phone className="w-4 h-4 text-[#6DA7BF]" />
                  <span>Call +44 7412 999343</span>
                </a>
              </div>

              <div className="pt-2 flex items-center gap-6 text-xs text-slate-400">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#6DA7BF]" />
                  <span>BS EN 61439 UK Panel Build</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Globe2 className="w-4 h-4 text-[#6DA7BF]" />
                  <span>UK Engineering &amp; Global Support</span>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Graphic Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0C121C] shadow-2xl">
                <Image
                  src="/images/delta-automation-plc-systems.jpg"
                  alt="Delta Automation AS Series PLC Control Panel with Inverter Drives and DOP-100 HMI - MASK Control Systems Ltd"
                  width={640}
                  height={480}
                  className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C121C] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#070D16]/90 border border-white/10 backdrop-blur-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-white tracking-wide">
                        Delta AS300 &bull; Modular Multi-Axis Panel
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        High-Speed SoC &bull; CANopen &bull; EtherNet/IP
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-[#6DA7BF]/20 text-[#6DA7BF] text-[10px] font-mono font-bold uppercase tracking-wider">
                      Verified FAT
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Section 1: Executive Overview & Why Choose Delta */}
      <section className="py-16 md:py-24 border-b border-white/10 bg-[#0A0F18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="text-xs uppercase tracking-widest text-[#6DA7BF] font-bold">
              1. INDUSTRIAL HARDWARE OVERVIEW
            </h2>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white">
              Why Delta Industrial Automation Drives Modern Machine Value
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Delta Electronics is one of the world largest manufacturers of industrial power and motion automation hardware. In a manufacturing climate where capital costs and component lead times dictate project viability, Delta delivers high-performance 32-bit computing, modular I/O, and integrated fieldbus connectivity at a fraction of traditional hardware costs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-slate-300 text-sm sm:text-base leading-relaxed">
            <div className="space-y-4 p-6 rounded-2xl bg-[#0C121C] border border-white/5">
              <h4 className="text-lg font-bold text-white flex items-center gap-2">
                <Zap className="w-5 h-5 text-[#6DA7BF]" />
                Unrivalled Price-to-Performance Ratio
              </h4>
              <p>
                For original equipment manufacturers (OEMs) building packaging machinery, conveyor lines, pumping skids, and material handling systems, control system hardware costs heavily impact market competitiveness. Delta AS and DVP series controllers provide built-in RS-485 Modbus, CANopen, and industrial Ethernet ports directly on CPU modules without requiring expensive add-on communication cards.
              </p>
              <p>
                At MASK Control Systems, our control engineers leverage this architecture to design high-specification automation panels that maximize operational throughput while keeping capital expenditure strictly within client budgets.
              </p>
            </div>

            <div className="space-y-4 p-6 rounded-2xl bg-[#0C121C] border border-white/5">
              <h4 className="text-lg font-bold text-white flex items-center gap-2">
                <Boxes className="w-5 h-5 text-[#6DA7BF]" />
                Seamless Vertical Integration
              </h4>
              <p>
                One of the most persistent bottlenecks in modern automation engineering is integrating heterogeneous hardware components across multiple vendors. Delta solves this challenge by delivering a vertically integrated product ecosystem: PLCs, DOP-100 touchscreens, MS300 variable speed inverter drives, and ASDA AC servo systems designed to communicate natively.
              </p>
              <p>
                Our Devon workshop programs and pre-commissions these components as unified packages, eliminating communication latency, reducing wiring complexity, and ensuring rapid on-site commissioning across the UK and worldwide.
              </p>
            </div>
          </div>

          {/* Delta Hardware Families Grid */}
          <div className="space-y-6 pt-4">
            <h4 className="text-xl font-bold text-white text-center">
              Delta Automation Hardware Platforms Supported by MASK
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {deltaPlatforms.map((plat, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF] p-6 space-y-4 transition-all duration-200 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-[#6DA7BF]/15 flex items-center justify-center text-[#6DA7BF]">
                      <Cpu className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="text-base font-bold text-white">{plat.name}</h5>
                      <div className="text-xs text-[#6DA7BF] font-mono mt-0.5">{plat.focus}</div>
                      <div className="text-[11px] text-slate-400 mt-1 font-semibold">{plat.models}</div>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {plat.desc}
                    </p>
                  </div>

                  <ul className="space-y-1.5 pt-3 border-t border-white/10 text-[11px] text-slate-300">
                    {plat.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-1.5">
                        <Check className="w-3.5 h-3.5 text-[#6DA7BF] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Section 2: Core Delta Engineering Services */}
      <section className="py-16 md:py-24 border-b border-white/10 bg-[#070D16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="text-xs uppercase tracking-widest text-[#6DA7BF] font-bold">
              2. OUR DELTA SERVICES
            </h2>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white">
              End-to-End Delta PLC &amp; System Integration Services
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              From fresh software development in ISPSoft to custom control cabinet manufacturing and emergency on-site breakdown response, we deliver complete turnkey engineering solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {deltaServices.map((srv, i) => (
              <div 
                key={i} 
                className="rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF] p-6 space-y-4 transition-all duration-200 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[#6DA7BF]/15 flex items-center justify-center text-[#6DA7BF]">
                    <Settings2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-white">{srv.title}</h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {srv.desc}
                  </p>
                </div>

                <div className="space-y-2 pt-4 border-t border-white/10 text-xs text-slate-300">
                  {srv.points.map((pt, pIdx) => (
                    <div key={pIdx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Section 3: Technical Comparison Table */}
      <section className="py-16 md:py-24 border-b border-white/10 bg-[#0A0F18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="text-xs uppercase tracking-widest text-[#6DA7BF] font-bold">
              3. ARCHITECTURE MATRIX
            </h2>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white">
              Delta PLC Hardware Family Comparison
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Selecting the appropriate Delta controller architecture ensures optimum cycle execution times, sufficient I/O scalability, and long-term hardware availability for your facility.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0C121C] shadow-xl">
            <table className="w-full text-left text-xs sm:text-sm text-slate-300">
              <thead className="bg-[#121A27] text-white border-b border-white/10 uppercase text-[11px] tracking-wider font-bold">
                <tr>
                  <th className="py-4 px-6 text-[#6DA7BF]">Technical Spec</th>
                  <th className="py-4 px-6">Delta DVP Micro</th>
                  <th className="py-4 px-6">Delta AS Modular</th>
                  <th className="py-4 px-6">Delta AX Motion</th>
                  <th className="py-4 px-6">Delta AH Process</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {technicalComparison.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-6 font-bold text-white whitespace-nowrap">
                      {row.feature}
                    </td>
                    <td className="py-4 px-6 text-slate-300">{row.dvp}</td>
                    <td className="py-4 px-6 text-slate-200 font-medium">{row.as}</td>
                    <td className="py-4 px-6 text-slate-300">{row.ax}</td>
                    <td className="py-4 px-6 text-slate-300">{row.ah}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </section>

      {/* Section 4: Real-World Problems We Solve */}
      <section className="py-16 md:py-24 border-b border-white/10 bg-[#070D16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="text-xs uppercase tracking-widest text-[#6DA7BF] font-bold">
              4. PROBLEM SOLVING
            </h2>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white">
              Real-World Challenges We Solve for Delta Automation Users
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Industrial facilities encounter specific operational roadblocks with control hardware. Here is how our engineering team eliminates bottlenecks and secures production lines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {problemSolutions.map((item, idx) => (
              <div 
                key={idx}
                className="rounded-2xl bg-[#0C121C] border border-white/10 p-6 sm:p-8 space-y-4 hover:border-[#6DA7BF] transition-all duration-200"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/15 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-amber-400 uppercase tracking-wide">Problem Encountered</div>
                    <h4 className="text-base font-bold text-white mt-0.5">{item.problem}</h4>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-white/5">
                  <div className="w-8 h-8 rounded-lg bg-[#6DA7BF]/15 flex items-center justify-center text-[#6DA7BF] shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#6DA7BF] uppercase tracking-wide">MASK Engineering Solution</div>
                    <div className="text-sm font-semibold text-white mt-0.5">{item.solution}</div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-2">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Section 5: Step-by-Step Engineering Methodology */}
      <section className="py-16 md:py-24 border-b border-white/10 bg-[#0A0F18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="text-xs uppercase tracking-widest text-[#6DA7BF] font-bold">
              5. PROJECT LIFECYCLE
            </h2>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white">
              Our 6-Step Delta Automation Engineering Process
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Every control panel build and software project follows a structured engineering workflow designed to ensure complete safety compliance, transparent milestone delivery, and flawless commissioning.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {engineeringProcessSteps.map((step, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-[#0C121C] border border-white/10 p-6 space-y-3 relative group hover:border-[#6DA7BF] transition-all duration-200"
              >
                <div className="text-3xl font-mono font-extrabold text-[#6DA7BF]/30 group-hover:text-[#6DA7BF] transition-colors">
                  {step.num}
                </div>
                <h4 className="text-base font-bold text-white">{step.title}</h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Section 6: Target Industries */}
      <section className="py-16 md:py-24 border-b border-white/10 bg-[#070D16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="text-xs uppercase tracking-widest text-[#6DA7BF] font-bold">
              6. SECTOR EXPERTISE
            </h2>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white">
              Where Our Delta PLC Solutions Are Deployed
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              We engineer Delta automation solutions tailored to the hygienic, precision, and environmental standards of major manufacturing sectors across the UK and worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Packaging & FMCG Machinery",
                desc: "High-speed flow wrapping, carton forming, case packing, and multi-lane indexing conveyors using Delta AS series PLCs and ASDA servo electronic camming profiles.",
                icon: Package
              },
              {
                title: "Water & Effluent Treatment",
                desc: "Automated pump stations, dosing skids, filtration backwash cycles, and flow monitoring utilizing Delta DVP-SE controllers communicating via Modbus TCP.",
                icon: Gauge
              },
              {
                title: "Material Handling & Conveyors",
                desc: "Palletizer cells, sorting belts, roller conveyor lines, and automated guided vehicles (AGVs) driven by Delta MS300 inverters and CANopen fieldbuses.",
                icon: Factory
              },
              {
                title: "Plastics & Extrusion Lines",
                desc: "Multi-zone PID temperature control, blow moulding sequences, take-up reels, and thickness gauging monitored by Delta DOP-100 touchscreens.",
                icon: Activity
              }
            ].map((ind, idx) => (
              <div 
                key={idx}
                className="rounded-2xl bg-[#0C121C] border border-white/10 p-6 space-y-3 hover:border-[#6DA7BF] transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-xl bg-[#6DA7BF]/15 flex items-center justify-center text-[#6DA7BF]">
                  <ind.icon className="w-5 h-5" />
                </div>
                <h4 className="text-base font-bold text-white">{ind.title}</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {ind.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Section 7: Frequently Asked Questions (FAQ) */}
      <section className="py-16 md:py-24 border-b border-white/10 bg-[#0A0F18]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-center space-y-4">
            <h2 className="text-xs uppercase tracking-widest text-[#6DA7BF] font-bold">
              7. TECHNICAL FAQ
            </h2>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white">
              Frequently Asked Questions About Delta PLC Systems
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Clear technical answers regarding our Delta DVP, AS, and AX engineering capabilities, communication protocols, and control panel manufacturing.
            </p>
          </div>

          <div className="space-y-4">
            {deltaFaqs.map((faq, idx) => (
              <details
                key={idx}
                className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-white/20 transition-all duration-200 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-sm sm:text-base hover:text-[#6DA7BF] transition-colors select-none">
                  <span className="flex items-start gap-3 pr-4">
                    <HelpCircle className="w-5 h-5 text-[#6DA7BF] shrink-0 mt-0.5" />
                    <span>{faq.q}</span>
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-8">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>

        </div>
      </section>

      {/* Section 8: Why Choose MASK Control Systems */}
      <section className="py-16 md:py-24 border-b border-white/10 bg-[#070D16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#6DA7BF]/10 border border-[#6DA7BF]/30 text-[#6DA7BF] text-xs font-semibold tracking-wide uppercase">
                <ShieldCheck className="w-4 h-4" />
                <span>The MASK Controls Advantage</span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-extrabold text-white">
                Engineered in the UK, Delivered Worldwide
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                MASK Control Systems Limited operates an integrated engineering facility in Cullompton, Devon. We bridge the gap between world-class electrical design, software craftsmanship, and reliable ongoing field support.
              </p>

              <div className="space-y-4 pt-2">
                {[
                  {
                    title: "BS EN 61439 Control Panel Manufacturing",
                    desc: "Every cabinet is designed, assembled, and wired in-house to stringent British and European safety standards."
                  },
                  {
                    title: "100% Unencrypted Source Code Handover",
                    desc: "You retain full intellectual property ownership. We never lock programs or create proprietary vendor traps."
                  },
                  {
                    title: "Multi-Brand Systems Integration Experience",
                    desc: "We interconnect Delta controllers with Siemens, Allen-Bradley, Omron, SCADA systems, and cloud IoT platforms seamlessly."
                  },
                  {
                    title: "24/7 UK Field Service & Global Remote Telemetry",
                    desc: "Rapid emergency site response throughout England, Wales, and Scotland, coupled with secure VPN remote diagnostics worldwide."
                  }
                ].map((adv, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#6DA7BF] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-bold text-white">{adv.title}</div>
                      <div className="text-xs text-slate-300 mt-0.5 leading-relaxed">{adv.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-[#0C121C] border border-white/10 p-8 space-y-6">
                <h4 className="text-xl font-bold text-white">
                  Technical Specifications Summary
                </h4>

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                    <div className="text-slate-400">Headquarters</div>
                    <div className="font-bold text-white">Cullompton, Devon, UK</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                    <div className="text-slate-400">Panel Compliance</div>
                    <div className="font-bold text-[#6DA7BF]">BS EN 61439 / BS 7671</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                    <div className="text-slate-400">Software Suites</div>
                    <div className="font-bold text-white">ISPSoft, DIADesigner, WPLSoft</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                    <div className="text-slate-400">Fieldbuses</div>
                    <div className="font-bold text-[#6DA7BF]">EtherNet/IP, Modbus, CANopen</div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#6DA7BF]/10 border border-[#6DA7BF]/20 flex items-center gap-4">
                  <PhoneCall className="w-8 h-8 text-[#6DA7BF] shrink-0" />
                  <div>
                    <div className="text-xs text-slate-300">Direct Engineering Hotline</div>
                    <div className="text-lg font-bold text-white">+44 7412 999343</div>
                  </div>
                </div>

                <div className="text-xs text-slate-400 leading-relaxed">
                  Call our engineers directly to discuss your Delta PLC programming, panel manufacturing, or system modernization requirements.
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Section 9: Closing CTA Banner */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[#070D16] to-[#0C121C]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#6DA7BF]/15 border border-[#6DA7BF]/30 text-[#6DA7BF] text-xs font-semibold uppercase tracking-wide">
            <Sparkles className="w-4 h-4" />
            <span>Ready to Automate with Delta?</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Need Expert Delta PLC Programming &amp;{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6DA7BF] to-cyan-200">
              Control Panel Engineering?
            </span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Whether programming a high-speed Delta AS300 modular system, integrating DOP-100 touchscreens, upgrading aging DVP micro-controllers, or manufacturing a custom BS EN 61439 control cabinet, MASK Control Systems delivers dependable engineering across the UK and worldwide.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/contact/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#6DA7BF] text-[#070D16] font-extrabold hover:bg-[#8ec2d8] transition-all duration-200 shadow-xl shadow-[#6DA7BF]/25 text-base"
            >
              <span>Get in Touch for a Project Quote</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="tel:+447412999343"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-white/5 border border-white/10 hover:border-[#6DA7BF] hover:bg-white/10 transition-all duration-200 text-white font-bold text-base"
            >
              <Phone className="w-5 h-5 text-[#6DA7BF]" />
              <span>Call +44 7412 999343</span>
            </a>
          </div>

          <div className="pt-6 border-t border-white/5 text-xs text-slate-400 flex flex-wrap items-center justify-center gap-6">
            <span>&bull; Bespoke BS EN 61439 Panels</span>
            <span>&bull; Turnkey Software in ISPSoft</span>
            <span>&bull; 100% Unlocked Source Code</span>
            <span>&bull; Emergency UK &amp; Global Support</span>
          </div>

        </div>
      </section>

    </div>
  );
}
