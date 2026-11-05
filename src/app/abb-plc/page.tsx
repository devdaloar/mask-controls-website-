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
  ThermometerSnowflake,
  ShieldAlert
} from "lucide-react";
import { industriesList } from "@/data/navigation";

export const metadata: Metadata = {
  title: "ABB PLC Programming & AC500 Automation UK",
  description: "Expert ABB AC500, AC500-eCo & AC500-XC PLC programming, Automation Builder software, functional safety and 24/7 support across the UK and worldwide.",
  alternates: {
    canonical: "https://maskcontrols.com/abb-plc/"
  },
  openGraph: {
    title: "ABB PLC Programming & AC500 Automation UK",
    description: "Expert ABB AC500, AC500-eCo & AC500-XC PLC programming, Automation Builder software, functional safety and 24/7 support across the UK and worldwide.",
    url: "https://maskcontrols.com/abb-plc/",
    siteName: "MASK Control Systems Ltd",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "https://maskcontrols.com/images/abb-plc-systems.jpg",
        width: 1200,
        height: 630,
        alt: "ABB AC500 PLC Programming and Automation Systems - MASK Control Systems Ltd"
      }
    ]
  }
};

export default function AbbPlcPage() {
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
            "name": "ABB PLC",
            "item": "https://maskcontrols.com/abb-plc/"
          }
        ]
      },
      {
        "@type": "Service",
        "name": "ABB PLC Programming & AC500 Automation Systems",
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
        "description": "Specialist ABB AC500, AC500-eCo, and AC500-XC extreme condition PLC programming, Automation Builder engineering, AC500-S functional safety integration, CP600 HMI design, and legacy control migrations across the UK and worldwide.",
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
            "name": "Which ABB PLC hardware ranges do you program and support?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We support the entire ABB PLC ecosystem, including the flagship modular AC500 V2 and V3 controllers, cost-effective AC500-eCo standalone micro PLCs, AC500-XC extreme environment controllers, and AC500-S functional safety PLCs (SIL3 / PL e), alongside S500 distributed slice I/O modules."
            }
          },
          {
            "@type": "Question",
            "name": "What makes the ABB AC500-XC suitable for harsh and marine environments?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The AC500-XC (eXtreme Conditions) platform is factory-hardened for operating temperatures from -40 degrees C to +70 degrees C, 4g continuous vibration resistance, altitudes up to 4,000 meters, and resistance to corrosive industrial gases (ISA S71.04 severity level G3) and saltwater spray, making it ideal for offshore marine and chemical installations."
            }
          },
          {
            "@type": "Question",
            "name": "What programming languages do you use within ABB Automation Builder?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Using ABB Automation Builder, which is built on the industry-standard CODESYS v3 platform, we program in all five IEC 61131-3 languages: Structured Text (ST), Ladder Diagram (LD), Function Block Diagram (FBD), Continuous Function Chart (CFC), and Sequential Function Chart (SFC)."
            }
          },
          {
            "@type": "Question",
            "name": "Can an ABB AC500 controller bridge multiple industrial fieldbuses at once?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. ABB AC500 CPUs feature modular communication interface slots that allow up to four different network protocols to run simultaneously on a single controller, enabling seamless multi-protocol bridging between Profinet, Modbus TCP, EtherCAT, CANopen, and Profibus DP without external hardware gateways."
            }
          },
          {
            "@type": "Question",
            "name": "Do you support telecontrol protocols like IEC 60870-5-104 for water and utilities?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. We configure native telecontrol protocols including IEC 60870-5-104, DNP3, and Modbus TCP for municipal pumping stations, wastewater treatment plants, and electrical distribution substations, integrating directly with regional SCADA monitoring centres."
            }
          },
          {
            "@type": "Question",
            "name": "Where do you provide on-site engineering and emergency breakdown support?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Our engineering headquarters and BS EN 61439 control panel manufacturing workshop are based in Cullompton, Devon. We provide rapid on-site emergency troubleshooting across the UK as well as international remote support and commissioning worldwide."
            }
          }
        ]
      }
    ]
  };

  const abbServices = [
    {
      title: "Custom AC500 PLC & Logic Programming",
      desc: "Turnkey software development engineered in ABB Automation Builder across modular AC500 V2 and V3 processors, delivering structured, maintainable code architectures for complex manufacturing processes.",
      image: "/images/CUSTOM PLC PROGRAMMING.jpg",
      alt: "Custom ABB AC500 PLC Programming by MASK Control Systems",
      points: [
        "Structured programming in Structured Text (ST), Ladder (LD), and Function Block Diagram (FBD)",
        "Deterministic cyclic execution and optimized memory architectures in Automation Builder",
        "Reusable user-defined function blocks (FBs) with comprehensive comment documentation",
        "Integrated multi-tasking architectures separating critical time-based logic from background communications"
      ]
    },
    {
      title: "AC500-XC Extreme Condition Engineering",
      desc: "Specialized control engineering deploying ABB AC500-XC hardware for environments characterized by extreme cold, desert heat, severe mechanical vibration, high altitudes, and corrosive atmospheric gases.",
      image: "/images/PLC SYSTEM DESIGN & CONFIGURATION.jpg",
      alt: "ABB AC500-XC Extreme Environment Control Systems",
      points: [
        "Operating temperature range certified from -40 degrees C up to +70 degrees C without panel heating or cooling",
        "4g vibration and 30g shock resistance for mobile machinery, marine vessels, and heavy crushers",
        "Conformal coating protection against aggressive chemical fumes, sulfur, and salt spray (ISA S71.04 G3)",
        "Certified performance for high-altitude pumping and wind turbine installations up to 4,000 meters"
      ]
    },
    {
      title: "AC500-S Functional Safety Integration",
      desc: "Engineering safety-critical control systems deploying ABB AC500-S certified safety PLCs, achieving SIL3 (IEC 62061) and Performance Level e (ISO 13849-1) compliance across machinery and material handling plants.",
      image: "/images/abb-plc-systems.jpg",
      alt: "ABB AC500-S Functional Safety PLC Integration",
      points: [
        "Dedicated dual-processor safety CPU architecture isolating safety logic from standard machine code",
        "Safety fieldbus implementation utilizing PROFIsafe over Profinet and FSoE over EtherCAT",
        "Elimination of discrete hardwired safety relays and complex inter-panel safety wiring harnesses",
        "Turnkey safety validation documentation, loop calculations, and Sistema verification reports"
      ]
    },
    {
      title: "Multi-Protocol Networking & Telecontrol",
      desc: "Configuring robust industrial fieldbus backbones and telecontrol telemetry connecting ABB controllers directly with field devices, plant SCADA, and distributed utility monitoring networks.",
      image: "/images/HMI INTEGRATION.jpg",
      alt: "ABB Multi-Protocol Industrial Networking and Telecontrol",
      points: [
        "Simultaneous multi-protocol execution across Profinet IO, Modbus TCP, Modbus RTU, and EtherCAT",
        "Native IEC 60870-5-104 and DNP3 telecontrol telemetry for water, wastewater, and power substations",
        "OPC UA server implementation delivering standardized Industry 4.0 data exchange across vendor boundaries",
        "Premier drive integration with ABB ACS580 and ACS880 variable speed drives via Profinet and Modbus"
      ]
    },
    {
      title: "CP600 Touchscreen HMI & SCADA Systems",
      desc: "Designing responsive operator touchscreens on ABB CP600, CP600-eCo, and CP600-Pro terminals, delivering crystal-clear machine visualization, alarm management, and graphical historical trending.",
      image: "/images/PLC UPGRADES & MODIFICATIONS.jpg",
      alt: "ABB CP600 HMI and SCADA Operator Interface Design",
      points: [
        "Intuitive touchscreen development using PB610 Panel Builder 600 and modern HTML5 web visualization",
        "Live alarm management banners, timestamped event archives, and user audit trails",
        "Graphical real-time trend displays and automated batch recipe management for processing skids",
        "Secure multi-level operator authorization protecting sensitive machine calibration setpoints"
      ]
    },
    {
      title: "Diagnostics, Fault Finding & Breakdown Support",
      desc: "Rapid emergency on-site troubleshooting, communications analysis, and ongoing maintenance support for ABB automation platforms across the UK and worldwide.",
      image: "/images/FAULT FINDING & DIAGNOSTICS.jpg",
      alt: "ABB PLC Fault Finding and Emergency Breakdown Support",
      points: [
        "Controller diagnostic logger interrogation to pinpoint intermittent hardware, communication, and field trips",
        "Profinet and Modbus network traffic tracing and physical cable integrity certification",
        "Secure remote VPN dial-in for immediate diagnostic triage without travel delays",
        "Emergency engineering dispatch from our Devon workshop with UK nationwide and worldwide deployment"
      ]
    }
  ];

  const abbPlatforms = [
    {
      name: "AC500 Modular Flagship",
      type: "High-Performance PAC",
      desc: "The scalable industrial controller for demanding manufacturing machinery, high-channel-count distributed I/O, and complex process automation lines.",
      features: ["Up to 4 communication modules simultaneously", "Sub-millisecond cyclic program execution", "Dual Ethernet ports with integrated switch", "Extensive S500 slice I/O expansion"]
    },
    {
      name: "AC500-XC Extreme Conditions",
      type: "Harsh Environment Hardware",
      desc: "Engineered specifically for operating environments where standard commercial PLCs fail due to severe cold, extreme heat, shock, or corrosive atmospheres.",
      features: ["-40 degrees C to +70 degrees C operating range", "4g vibration and 30g shock certified", "ISA S71.04 level G3 chemical resistance", "DNV marine class and high-altitude approval"]
    },
    {
      name: "AC500-eCo Compact Micro",
      type: "Cost-Effective Micro PLC",
      desc: "Economical, standalone micro-controllers designed for smaller automated machines, packaging stations, and dedicated pumping or HVAC skids.",
      features: ["Integrated digital and analog inputs/outputs", "Built-in Ethernet and serial Modbus ports", "Standard IEC 61131-3 programming via Automation Builder", "Direct micro-SD card backup and firmware cloning"]
    },
    {
      name: "AC500-S Functional Safety",
      type: "SIL3 / PL e Integrated Safety",
      desc: "Dual-processor safety controllers certified to the most stringent international standards for cranes, hoists, presses, and safety-critical machinery.",
      features: ["Certified to SIL3 (IEC 62061) and PL e (ISO 13849-1)", "PROFIsafe over Profinet safety communications", "Independent safety CPU executing dedicated logic", "Safe position and speed monitoring for drive systems"]
    }
  ];

  const applications = [
    {
      title: "Water & Wastewater Infrastructure",
      desc: "Automated municipal pumping stations, aeration blower sequencing, chemical dosing skids, and IEC 60870-5-104 telecontrol integration."
    },
    {
      title: "Marine Vessels & Offshore Platforms",
      desc: "Engine telemetry, ballast control, winch monitoring, and auxiliary plant automation utilizing DNV-approved AC500-XC hardware."
    },
    {
      title: "Sub-Zero Cold Storage & Extreme HVAC",
      desc: "Refrigeration compressor sequencing, chiller plant management, and automated handling inside -40 degrees C deep-freeze logistics facilities."
    },
    {
      title: "Automated Cranes & Material Hoists",
      desc: "Heavy gantry cranes, container spreaders, and vertical freight lifts utilizing AC500-S functional safety and synchronized drive control."
    },
    {
      title: "Food, Beverage & Processing Skids",
      desc: "Clean-in-place (CIP) washdown manifolds, recipe batch dosing, pasteurisation controls, and hygienic conveyor sorting lines."
    },
    {
      title: "Special Purpose Machinery & Test Stands",
      desc: "Bespoke production machinery, automated hydraulic test benches, rotary indexing tables, and multi-station assembly cells."
    }
  ];

  const problemsSolved = [
    {
      problem: "Controller Failures in Extreme Environmental Conditions",
      detail: "Standard industrial PLCs suffering intermittent trips, board corrosion, or total failure when exposed to sub-zero cold, tropical heat, or corrosive chemical fumes.",
      solution: "Hardened AC500-XC Control Architecture",
      solutionDetail: "We deploy ABB AC500-XC hardware with factory conformal coating, verified from -40 degrees C to +70 degrees C with 4g vibration resistance, ensuring perpetual plant reliability."
    },
    {
      problem: "Protocol Incompatibility Across Mixed Field Devices",
      detail: "Machines requiring simultaneous communication with Profinet drives, Modbus flowmeters, and an OPC UA SCADA host, leading to fragmented wiring and external gateways.",
      solution: "Single-Controller Multi-Bus Integration",
      solutionDetail: "We leverage AC500 modular communication cards to run up to four fieldbus protocols concurrently on one CPU, removing third-party gateways and reducing communication latency."
    },
    {
      problem: "Complex and Hard-to-Maintain Safety Relay Panels",
      detail: "Industrial control cabinets crowded with dozens of hardwired safety relays, making fault finding during emergency stop trips time-consuming and prone to human error.",
      solution: "AC500-S Functional Safety Architecture",
      solutionDetail: "We integrate AC500-S safety controllers with PROFIsafe communications, delivering certified SIL3 / PL e machine protection alongside instantaneous diagnostic alarm readout on the HMI."
    },
    {
      problem: "Discontinued Legacy Systems and Scarce Spares",
      detail: "Aging ABB MasterPiece, Advant Controller, or Procontic installations operating without spare parts, backup software archives, or modern network connectivity.",
      solution: "Planned Turnkey Migration to AC500 V3",
      solutionDetail: "We modernize legacy software routines into structured Automation Builder projects and deploy pre-wired terminal adapters, executing changeovers during scheduled maintenance windows."
    },
    {
      problem: "Unreliable Telemetry Communication to Central SCADA",
      detail: "Remote utility stations experiencing dropped connections, unbuffered historical logs, or security vulnerabilities when communicating over public cellular networks.",
      solution: "Standardized IEC 60870-5-104 Telecontrol",
      solutionDetail: "We configure native telecontrol protocols with time-stamped local event buffering, guaranteeing zero data loss during cellular interruptions and robust cyber security."
    }
  ];

  const ourApproach = [
    {
      step: "01",
      title: "System Audit & Environmental Review",
      desc: "Thorough assessment of functional specifications, environmental severity (temperature, vibration, chemical exposure), and safety performance levels."
    },
    {
      step: "02",
      title: "Hardware Architecture & Schematics",
      desc: "Developing complete ABB controller configurations, communication topologies, and BS EN 61439 electrical CAD schematics."
    },
    {
      step: "03",
      title: "Software Engineering",
      desc: "Writing modular, documented PLC logic in Automation Builder alongside intuitive CP600 touchscreen operator screens."
    },
    {
      step: "04",
      title: "In-House FAT Simulation",
      desc: "Rigorous offline simulation and Factory Acceptance Testing at our Devon panel workshop to verify every sequence before site delivery."
    },
    {
      step: "05",
      title: "On-Site Commissioning & SAT",
      desc: "Physical machine testing, drive tuning, safety trip verification, and throughput optimization under live plant operating loads."
    },
    {
      step: "06",
      title: "Handover & 24/7 Support",
      desc: "Complete As-Built documentation handover, source project archives, operator training, and ongoing SLA technical support."
    }
  ];

  const faqs = [
    {
      q: "Which ABB PLC hardware ranges do you program and support?",
      a: "We support the entire ABB PLC ecosystem, including the flagship modular AC500 V2 and V3 controllers, cost-effective AC500-eCo standalone micro PLCs, AC500-XC extreme environment controllers, and AC500-S functional safety PLCs (SIL3 / PL e), alongside S500 distributed slice I/O modules."
    },
    {
      q: "What makes the ABB AC500-XC suitable for harsh and marine environments?",
      a: "The AC500-XC (eXtreme Conditions) platform is factory-hardened for operating temperatures from -40 degrees C to +70 degrees C, 4g continuous vibration resistance, altitudes up to 4,000 meters, and resistance to corrosive industrial gases (ISA S71.04 severity level G3) and saltwater spray, making it ideal for offshore marine and chemical installations."
    },
    {
      q: "What programming languages do you use within ABB Automation Builder?",
      a: "Using ABB Automation Builder, which is built on the industry-standard CODESYS v3 platform, we program in all five IEC 61131-3 languages: Structured Text (ST), Ladder Diagram (LD), Function Block Diagram (FBD), Continuous Function Chart (CFC), and Sequential Function Chart (SFC)."
    },
    {
      q: "Can an ABB AC500 controller bridge multiple industrial fieldbuses at once?",
      a: "Yes. ABB AC500 CPUs feature modular communication interface slots that allow up to four different network protocols to run simultaneously on a single controller, enabling seamless multi-protocol bridging between Profinet, Modbus TCP, EtherCAT, CANopen, and Profibus DP without external hardware gateways."
    },
    {
      q: "Do you support telecontrol protocols like IEC 60870-5-104 for water and utilities?",
      a: "Yes. We configure native telecontrol protocols including IEC 60870-5-104, DNP3, and Modbus TCP for municipal pumping stations, wastewater treatment plants, and electrical distribution substations, integrating directly with regional SCADA monitoring centres."
    },
    {
      q: "Where do you provide on-site engineering and emergency breakdown support?",
      a: "Our engineering headquarters and BS EN 61439 control panel manufacturing workshop are based in Cullompton, Devon. We provide rapid on-site emergency troubleshooting across the UK as well as international remote support and commissioning worldwide."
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
                <span>ABB AC500 &bull; Automation Builder Specialist</span>
              </div>

              {/* Main Heading */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
                ABB PLC Programming &amp;{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-[#6DA7BF]">
                  AC500 Automation Systems
                </span>
              </h1>

              {/* Subheading */}
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light max-w-2xl">
                Expert ABB AC500, AC500-eCo, and AC500-XC extreme condition PLC programming, Automation Builder software engineering, AC500-S functional safety integration, and CP600 HMI design delivered across the UK and worldwide.
              </p>

              {/* Bullet Features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  "AC500 V2 & V3 Modular PAC Programming",
                  "AC500-XC Extreme Conditions (-40C to +70C)",
                  "AC500-S Functional Safety (SIL3 / PL e)",
                  "Profinet, Modbus TCP & IEC 60870-5-104",
                  "Automation Builder & CODESYS v3 Code",
                  "24/7 UK & Worldwide Engineering Support"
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
                  src="/images/abb-plc-systems.jpg"
                  alt="ABB AC500 PLC Automation Panel Engineering by MASK Control Systems"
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
                      <div className="text-xs font-bold text-white">Automation Builder &bull; AC500</div>
                      <div className="text-[11px] text-slate-400">ABB Controls Specialist</div>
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
                <span>Scalable Performance &bull; Extreme Environmental Ruggedness</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Scalable Industrial Automation Built for Demanding Environmental Conditions
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
                ABB programmable logic controllers represent a benchmark in industrial automation versatility, combining modular hardware scalability with uncompromising environmental ruggedness. From standard manufacturing plant floors to sub-zero cold storage facilities, municipal water networks, and offshore marine installations, the ABB AC500 platform delivers reliable deterministic control where other systems falter.
              </p>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-light">
                At MASK Control Systems, our senior controls engineers provide complete turnkey engineering across the ABB automation ecosystem. Utilizing ABB Automation Builder, we design, program, build, and commission custom control solutions. Whether you require modular AC500 V3 controllers, extreme-condition AC500-XC hardware for harsh atmospheric environments, or certified AC500-S functional safety logic, our systems are engineered for continuous operational uptime.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-[#0C121C] border border-white/10 rounded-xl p-4">
                  <div className="text-2xl font-extrabold text-white">-40&deg;C to +70&deg;C</div>
                  <div className="text-xs text-slate-400 mt-1">AC500-XC Operating Range</div>
                </div>
                <div className="bg-[#0C121C] border border-white/10 rounded-xl p-4">
                  <div className="text-2xl font-extrabold text-[#6DA7BF]">24/7</div>
                  <div className="text-xs text-slate-400 mt-1">UK &amp; Worldwide Support</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {abbPlatforms.map((plat, idx) => (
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
          3. OUR ABB SERVICES
      ========================================= */}
      <section className="py-20 bg-[#0A101A] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-[#6DA7BF]">
              <Settings2 className="w-3.5 h-3.5" />
              <span>Comprehensive Engineering Capabilities</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Our ABB PLC &amp; AC500 Engineering Services
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm font-light">
              From fresh Automation Builder software development and extreme-condition control panels to multi-protocol telecontrol and certified functional safety.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {abbServices.map((srv, i) => (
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
              Real-World Problems We Solve for ABB Automation Users
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm font-light">
              Plant engineers and infrastructure operators across the UK and worldwide trust MASK Control Systems to resolve persistent fieldbus faults, withstand harsh environments, and modernize legacy controllers.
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
              Our 6-Step ABB Automation Engineering Process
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
              Where Our ABB AC500 Solutions Are Deployed
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm font-light">
              We engineer ABB automation systems tailored to the exact regulatory and technical standards of your manufacturing or municipal infrastructure sector.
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
              Clear answers regarding our ABB AC500 PLC programming, extreme environmental hardware, and telecontrol integration services.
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
                  Why Choose MASK Control Systems for Your ABB Projects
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
            Need Expert ABB AC500 PLC Programming or Migration Support?
          </h2>

          <p className="text-slate-300 text-xs sm:text-sm font-light max-w-xl mx-auto leading-relaxed">
            Whether programming an extreme-environment AC500-XC installation, commissioning an AC500-S functional safety system, or resolving an urgent breakdown, our engineers are ready to support your operations.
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
