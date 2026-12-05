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
  Code2,
  Terminal,
  Lock
} from "lucide-react";
import { industriesList } from "@/data/navigation";

export const metadata: Metadata = {
  title: "Phoenix Contact PLC Programming & PLCnext Automation UK",
  description: "Expert Phoenix Contact PLCnext controller programming, Axioline I/O, SafetyBridge, and custom control panels across the UK and worldwide.",
  alternates: {
    canonical: "https://maskcontrols.com/phoenix-contact-plc/"
  },
  openGraph: {
    title: "Phoenix Contact PLC Programming & PLCnext Automation UK",
    description: "Expert Phoenix Contact PLCnext controller programming, Axioline I/O, SafetyBridge, and custom control panels across the UK and worldwide.",
    url: "https://maskcontrols.com/phoenix-contact-plc/",
    siteName: "MASK Control Systems Ltd",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "https://maskcontrols.com/images/phoenix-contact-plc-systems.jpg",
        width: 1200,
        height: 630,
        alt: "Phoenix Contact PLCnext Automation and Axioline Control Panels - MASK Control Systems Ltd"
      }
    ]
  }
};

export default function PhoenixContactPlcPage() {
  const phoenixFaqs = [
    {
      q: "Which Phoenix Contact PLC hardware and controller series do you support?",
      a: "We program the complete Phoenix Contact controller range, specializing in the modern PLCnext Control ecosystem (AXC F 1152, AXC F 2152, AXC F 3152, and BPC Industrial Box PCs), RFC high-performance controllers, and legacy ILC (Inline Controller) platforms. We also engineer remote I/O configurations across Axioline F, Axioline Smart Elements, Axioline E (IP67), and Inline modular I/O terminals."
    },
    {
      q: "What is PLCnext Technology and how does it differ from traditional proprietary PLCs?",
      a: "PLCnext Technology combines deterministic real-time IEC 61131-3 logic execution with an open Yocto Linux operating system. This allows automation engineers to execute traditional ladder and structured text synchronously alongside high-level programming languages such as C++, Python, C#, and MATLAB Simulink, as well as containerized Docker microservices, all on a single unified controller with native OPC UA and cloud connectivity."
    },
    {
      q: "What is SafetyBridge Technology and how does it save hardware costs?",
      a: "SafetyBridge Technology from Phoenix Contact allows functional safety signals (up to SIL3 according to IEC 62061 and PL e according to ISO 13849-1) to be transmitted safely over standard non-safety industrial networks such as Profinet, Modbus TCP, or Ethernet. This eliminates the requirement for expensive dedicated safety PLCs or dedicated safety fieldbuses, significantly reducing overall hardware expenditure."
    },
    {
      q: "Can Phoenix Contact PLCnext controllers communicate with existing plantwide networks like Siemens or Rockwell?",
      a: "Yes. PLCnext controllers are engineered for open multi-protocol interoperability. They support simultaneous communication across Profinet (controller and device), EtherNet/IP, Modbus TCP, OPC UA, MQTT, and CANopen. This makes Phoenix Contact controllers ideal for edge gateways, data concentrators, and supervisory controllers operating across heterogeneous factory environments."
    },
    {
      q: "Do you design and manufacture custom BS EN 61439 control panels using Phoenix Contact hardware?",
      a: "Yes. At our dedicated manufacturing workshop in Devon, UK, we design and build bespoke electrical control enclosures fully compliant with BS EN 61439 and BS 7671 standards. We incorporate Phoenix Contact PLCnext CPUs, Axioline slice I/O, QUINT power supplies, push-in terminal blocks, surge protection, and industrial managed network switches."
    },
    {
      q: "Where do you provide Phoenix Contact PLC engineering, commissioning, and breakdown services?",
      a: "We provide rapid on-site emergency troubleshooting, modifications, and commissioning across the UK from our Devon engineering headquarters. Furthermore, we provide remote VPN telemetry, turnkey software engineering, and certified control panel manufacturing for international clients worldwide."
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
            "name": "Phoenix Contact PLC",
            "item": "https://maskcontrols.com/phoenix-contact-plc/"
          }
        ]
      },
      {
        "@type": "Service",
        "name": "Phoenix Contact PLC Programming & PLCnext Automation Systems",
        "provider": {
          "@type": "Organization",
          "name": "MASK Control Systems Limited",
          "url": "https://maskcontrols.com",
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.9",
            "reviewCount": "32",
            "bestRating": "5",
            "worstRating": "1"
          }
        },
        "description": "Specialist Phoenix Contact PLCnext Control programming, Axioline I/O systems, SafetyBridge functional safety, C++ / Python edge computing integration, and BS EN 61439 control panel builds across the UK and worldwide.",
        "areaServed": [
          { "@type": "Country", "name": "United Kingdom" },
          { "@type": "AdministrativeArea", "name": "Worldwide" }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": phoenixFaqs.map((faq) => ({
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

  const phoenixServices = [
    {
      title: "PLCnext Control Software Engineering",
      desc: "Turnkey software programming in PLCnext Engineer. We develop structured, deterministic automation code complying with IEC 61131-3 standards in Structured Text (ST), Ladder Diagram (LD), and Function Block Diagram (FBD).",
      image: "/images/phoenix-contact-plc-systems.jpg",
      alt: "Phoenix Contact PLCnext Control Software Programming by MASK Control Systems",
      points: [
        "AXC F 1152, AXC F 2152, and AXC F 3152 multi-core CPU architectures",
        "Real-time task synchronization between deterministic and asynchronous tasks",
        "Integrated HTML5 eHMI web visualizations for browser-based diagnostics",
        "100% unencrypted, fully annotated source code transferred to client"
      ]
    },
    {
      title: "OT/IT Convergence, Python & Docker Edge Apps",
      desc: "Harnessing the open Linux core of PLCnext. We integrate high-level software languages (C++, Python, C#), RESTful APIs, Node-RED flows, and Docker containerized services alongside real-time machine sequencing.",
      image: "/images/hero-automation.jpg",
      alt: "PLCnext Linux Edge Computing, Docker Containerization and Python Integration",
      points: [
        "Native OPC UA server and client architecture with pub/sub profiles",
        "Direct SQL database logging and MQTT messaging to AWS and Azure cloud",
        "Edge machine learning, computer vision, and predictive maintenance algorithms",
        "Zero-latency exchange between IEC 61131-3 variables and Linux applications"
      ]
    },
    {
      title: "Axioline F & Smart Elements I/O Architecture",
      desc: "Ultra-fast remote and local I/O configurations. We deploy Axioline F backplane systems featuring sub-microsecond local bus update times, push-in terminal connections, and compact Smart Element density.",
      image: "/images/phoenix-contact-plc-systems.jpg",
      alt: "Phoenix Contact Axioline F Remote I/O and Smart Elements Integration",
      points: [
        "Axioline F modular I/O for extreme vibration resistance up to 5g",
        "Axioline Smart Elements for maximum component density in compact spaces",
        "Axioline E series IP67 field-mounted I/O for decentralized machinery",
        "Multi-network bus couplers for Profinet, EtherCAT, Modbus TCP, and EtherNet/IP"
      ]
    },
    {
      title: "SafetyBridge Technology (SIL3 / PL e)",
      desc: "Certified network-independent functional safety design. We implement SafetyBridge Technology to transmit safe digital and analog signals across standard industrial networks without dedicated safety PLCs.",
      image: "/images/safety-plc-vs-safety-relay-guide.jpg",
      alt: "Phoenix Contact SafetyBridge Functional Safety SIL3 and PL e Engineering",
      points: [
        "Full compliance with ISO 13849-1 (PL e) and IEC 62061 (SIL3)",
        "No dedicated safety master PLC required, drastically lowering CAPEX",
        "Decentralized safe logic execution within Axioline safety terminals",
        "Comprehensive safety matrix documentation, SISTEMA calculations, and FAT validation"
      ]
    },
    {
      title: "BS EN 61439 Control Panel Manufacturing",
      desc: "Bespoke industrial electrical enclosures engineered at our UK workshop. We incorporate Phoenix Contact controllers, QUINT power supplies, surge protection, and laser-tagged push-in terminals.",
      image: "/images/Custom Electrical Control Panel Design & Manufacturing.jpg",
      alt: "Custom Phoenix Contact Control Panel Manufacturing to BS EN 61439 Standards",
      points: [
        "In-house electrical CAD schematics drafted in Eplan and AutoCAD Electrical",
        "QUINT Power 4th-generation power supplies with selective fuse breaking (SFB)",
        "Surge protection devices (Type 1/2) and industrial managed Ethernet switches",
        "Rigorous 100% point-to-point Factory Acceptance Testing (FAT) prior to dispatch"
      ]
    },
    {
      title: "24/7 Breakdown, Diagnostics & Site Support",
      desc: "Rapid diagnostic callouts across the United Kingdom and global remote VPN technical support. Our controls engineers trace fieldbus communication faults, hardware anomalies, and real-time task overruns.",
      image: "/images/hero-automation.jpg",
      alt: "Emergency Phoenix Contact PLC Breakdown Diagnostics and Site Engineering Support",
      points: [
        "Rapid emergency response covering England, Wales, Scotland, and worldwide",
        "Network packet capture, Wireshark analysis, and Profinet diagnostic tracing",
        "Secure mGuard VPN router configuration for instant remote telemetry",
        "Preventative maintenance service contracts and lifecycle obsolescence reviews"
      ]
    }
  ];

  const phoenixPlatforms = [
    {
      name: "PLCnext Control AXC F 2152",
      focus: "Standard Modular Edge Controller",
      models: "AXC F 2152 • Dual-Core ARM Cortex-A9",
      desc: "The universal automation platform for mid-sized machinery. Features dual independent Ethernet interfaces, real-time Linux, Profinet controller/device, and seamless expansion with up to 63 Axioline F modules.",
      features: [
        "Dual-core 800 MHz ARM Cortex-A9 processor with 512 MB RAM",
        "Integrated Trusted Platform Module (TPM) for certified IEC 62443 cybersecurity",
        "Simultaneous execution of IEC 61131-3, C++, Python, and Docker containers",
        "Built-in SD card memory slot for project persistence and data logging"
      ]
    },
    {
      name: "PLCnext Control AXC F 3152",
      focus: "High-Performance Computing & Multi-Protocol Gateway",
      models: "AXC F 3152 • Quad-Core Intel Atom",
      desc: "Engineered for compute-intensive industrial processing and large-scale data handling. Delivers high throughput for complex math, continuous database logging, and high-density distributed I/O islands.",
      features: [
        "Quad-core Intel Atom 1.33 GHz processor with 2 GB DDR3 RAM",
        "Three independent Gigabit Ethernet network interfaces with hardware routing",
        "Direct connection to corporate IT infrastructure, cloud brokers, and SCADA",
        "Supports up to 63 Axioline local bus slices with microsecond cycle times"
      ]
    },
    {
      name: "PLCnext Control AXC F 1152",
      focus: "Compact Edge & Distributed Sub-Station Controller",
      models: "AXC F 1152 • Dual-Core ARM Cortex-A9",
      desc: "Compact DIN-rail controller tailored for space-restricted enclosures, pumping skids, solar monitoring stations, and decentralized machine modules requiring smart edge connectivity.",
      features: [
        "Extremely slim footprint with dual Ethernet ports and integrated switch",
        "Optimal price-to-performance ratio for distributed IoT nodes",
        "Full support for PLCnext Store software applications and libraries",
        "Direct Modbus TCP, OPC UA, and MQTT data streaming to remote telemetry"
      ]
    },
    {
      name: "Axioline I/O & Safety Systems",
      focus: "Fast Modular I/O & Integrated Functional Safety",
      models: "Axioline F • Smart Elements • Axioline E • SafetyBridge",
      desc: "Industry-leading I/O architecture delivering unmatched data throughput and tool-free push-in terminal technology. Eliminates dedicated safety buses while guaranteeing SIL3 / PL e safety.",
      features: [
        "Sub-microsecond local bus cycle speeds for high-speed digital inspection",
        "Vibration resistance up to 5g continuous and shock resistance up to 30g",
        "SafetyBridge terminals communicate safety packets across standard networks",
        "Smart Elements design reduces enclosure space requirements by up to 75%"
      ]
    }
  ];

  const problemSolutions = [
    {
      problem: "Proprietary Automation Vendor Lock-In & License Costs",
      solution: "Open PLCnext Technology with Zero Software Licensing Traps",
      detail: "Traditional PLC manufacturers lock clients into expensive proprietary programming suites and restrictive hardware. Phoenix Contact PLCnext provides an open, Linux-based foundation where engineering software is free, standard languages like C++ and Python are native, and clients retain complete freedom over their control architecture."
    },
    {
      problem: "The Divide Between Factory-Floor OT and Enterprise IT",
      solution: "Synchronous Deterministic Control and IT Microservices",
      detail: "Factory managers struggle to extract real-time process data into enterprise databases and cloud platforms without adding complex external PCs or gateways. PLCnext executes deterministic machine logic synchronously alongside Python scripts, Docker containers, and OPC UA/MQTT brokers directly inside the PLC."
    },
    {
      problem: "Excessive Costs of Dedicated Safety PLCs on Distributed Machinery",
      solution: "Decentralized SafetyBridge Functional Safety over Standard Fieldbus",
      detail: "Implementing SIL3 / PL e safety across multi-station conveyor lines usually requires costly safety-rated PLCs and dedicated safety fieldbuses. Phoenix Contact SafetyBridge allows safe communication to travel over standard Profinet or Modbus networks, drastically lowering hardware capital expense."
    },
    {
      problem: "Intermittent Communication Failures in High-Vibration Environments",
      solution: "Axioline F Ruggedized Push-In Terminal Architecture",
      detail: "Screw-terminal I/O blocks frequently vibrate loose on stamping presses, vibratory feeders, and mobile equipment. Axioline F features spring-loaded push-in connections and 5g continuous vibration resistance, guaranteeing zero maintenance downtime and permanent electrical integrity."
    }
  ];

  const engineeringProcessSteps = [
    {
      num: "01",
      title: "OT/IT Architecture & Functional Specification",
      desc: "We analyze your machinery requirements, network topologies, and cybersecurity parameters to design an optimal hybrid control architecture utilizing PLCnext Control and Axioline I/O."
    },
    {
      num: "02",
      title: "Electrical CAD & Enclosure Engineering",
      desc: "Our design team produces comprehensive multi-sheet electrical schematics in Eplan and AutoCAD Electrical, incorporating Phoenix Contact QUINT power supplies, surge protection, and safety loops."
    },
    {
      num: "03",
      title: "PLCnext Software & Edge Application Development",
      desc: "We program deterministic machine control in PLCnext Engineer (IEC 61131-3) and engineer custom Linux edge services (Python, Docker, REST, MQTT) for cloud and SCADA integration."
    },
    {
      num: "04",
      title: "UK Workshop Panel Build & Rig Simulation",
      desc: "Enclosures are fabricated in our Devon workshop with laser-etched wire tagging, neat slotted trunking, and rigorous Factory Acceptance Testing (FAT) on live simulation hardware."
    },
    {
      num: "05",
      title: "On-Site Installation & Hot Commissioning",
      desc: "Our site engineers wire field instrumentation, calibrate analog sensors, verify SafetyBridge emergency stop loops, and tune performance on client production lines across the UK and worldwide."
    },
    {
      num: "06",
      title: "Handover, Training & 100% Code Ownership",
      desc: "We transfer complete unencrypted source code, as-built electrical schematics, PLCnext Engineer project archives, and provide ongoing 24/7 technical breakdown support."
    }
  ];

  const technicalComparison = [
    {
      feature: "Target Application",
      axc1152: "Compact edge skids, distributed I/O nodes",
      axc2152: "Standard machine automation, packaging",
      axc3152: "High-performance processing, edge computing",
      rfc4072: "High-end automotive, plantwide SCADA"
    },
    {
      feature: "Processor & Cores",
      axc1152: "Dual-core ARM Cortex-A9 (800 MHz)",
      axc2152: "Dual-core ARM Cortex-A9 (800 MHz)",
      axc3152: "Quad-core Intel Atom (1.33 GHz)",
      rfc4072: "Quad-core Intel Core i5 (2.4 GHz)"
    },
    {
      feature: "System Memory (RAM)",
      axc1152: "512 MB DDR3",
      axc2152: "512 MB DDR3",
      axc3152: "2 GB DDR3",
      rfc4072: "4 GB DDR3"
    },
    {
      feature: "Network Interfaces",
      axc1152: "2x 100 Mbps (integrated switch)",
      axc2152: "2x 100 Mbps (integrated switch)",
      axc3152: "3x 1000 Mbps Gigabit (independent IP)",
      rfc4072: "3x 1000 Mbps Gigabit + Profinet IRT"
    },
    {
      feature: "Supported Languages",
      axc1152: "IEC 61131-3, C++, Python, Node-RED",
      axc2152: "IEC 61131-3, C++, Python, C#, Docker",
      axc3152: "IEC 61131-3, C++, Python, C#, Docker",
      rfc4072: "IEC 61131-3, C++, C#, MATLAB, Docker"
    },
    {
      feature: "Max Axioline Slices",
      axc1152: "Up to 63 local bus slices",
      axc2152: "Up to 63 local bus slices",
      axc3152: "Up to 63 local bus slices",
      rfc4072: "Distributed fieldbus I/O islands"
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
          <span className="text-[#6DA7BF] font-medium">Phoenix Contact PLC</span>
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
                <span>PLCnext Technology &bull; Open Industrial Automation</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Phoenix Contact PLC &amp;{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6DA7BF] to-cyan-200">
                  PLCnext Automation
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Specialist Phoenix Contact PLCnext Control programming, Axioline modular I/O architecture, SafetyBridge functional safety, high-level C++ and Python edge applications, and custom BS EN 61439 control panels. Engineered in the UK and commissioned for industrial clients across the UK and worldwide.
              </p>

              {/* Core Feature Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm text-slate-200">
                {[
                  "PLCnext AXC F 1152, 2152 & 3152 programming",
                  "Axioline F & Axioline Smart Elements high-speed I/O",
                  "SafetyBridge Technology certified to SIL3 and PL e",
                  "Synchronous IEC 61131-3, C++, Python & Docker apps",
                  "Native OPC UA, MQTT, Profinet & Modbus TCP fieldbus",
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
                  <span>Request a PLCnext Engineering Quote</span>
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
                  src="/images/phoenix-contact-plc-systems.jpg"
                  alt="Phoenix Contact PLCnext Control Panel with Axioline I/O and QUINT Power Supplies - MASK Control Systems Ltd"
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
                        PLCnext AXC F 2152 &bull; Edge Automation Panel
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        Real-Time Linux &bull; Axioline F &bull; SafetyBridge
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

      {/* Section 1: Technology Overview & The Power of PLCnext */}
      <section className="py-16 md:py-24 border-b border-white/10 bg-[#0A0F18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="text-xs uppercase tracking-widest text-[#6DA7BF] font-bold">
              1. INDUSTRIAL ARCHITECTURE OVERVIEW
            </h2>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white">
              The Evolution of Open Industrial Automation with PLCnext
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Phoenix Contact has revolutionized industrial control with PLCnext Technology. By merging deterministic real-time control with open-source computing, PLCnext eliminates the historical divide between operational technology (OT) and information technology (IT).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-slate-300 text-sm sm:text-base leading-relaxed">
            <div className="space-y-4 p-6 rounded-2xl bg-[#0C121C] border border-white/5">
              <h4 className="text-lg font-bold text-white flex items-center gap-2">
                <Terminal className="w-5 h-5 text-[#6DA7BF]" />
                Simultaneous Deterministic &amp; High-Level Languages
              </h4>
              <p>
                Unlike conventional PLCs that force engineers into rigid, vendor-locked ladder environments, PLCnext executes IEC 61131-3 logic synchronously alongside C++, Python, C#, and Docker microservices. The underlying patented execution synchronization manager (ESM) ensures that standard Linux tasks share memory variables deterministically with real-time PLC tasks without jitter.
              </p>
              <p>
                At MASK Control Systems, our control software engineers exploit this open capability to develop advanced algorithmic controls, local web-based SCADA dashboards, and automated edge telemetry pipelines that communicate directly with enterprise IT infrastructure.
              </p>
            </div>

            <div className="space-y-4 p-6 rounded-2xl bg-[#0C121C] border border-white/5">
              <h4 className="text-lg font-bold text-white flex items-center gap-2">
                <Lock className="w-5 h-5 text-[#6DA7BF]" />
                Cybersecurity by Design (IEC 62443 Compliance)
              </h4>
              <p>
                With industrial cyber threats rising dramatically, Phoenix Contact controllers are built from the silicon up for certified network security. Each PLCnext CPU contains a dedicated Trusted Platform Module (TPM) security chip, role-based user management, signed firmware validation, and an internal stateful firewall certified to IEC 62443 standards.
              </p>
              <p>
                Our panel builds integrate secure network zoning, managed Ethernet switches (FL SWITCH), and mGuard industrial security routers, providing bulletproof defense for critical water utilities, energy networks, and manufacturing facilities across the UK and worldwide.
              </p>
            </div>
          </div>

          {/* Phoenix Hardware Families Grid */}
          <div className="space-y-6 pt-4">
            <h4 className="text-xl font-bold text-white text-center">
              Phoenix Contact Automation Hardware Supported by MASK
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {phoenixPlatforms.map((plat, idx) => (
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

      {/* Section 2: Core Phoenix Contact Engineering Services */}
      <section className="py-16 md:py-24 border-b border-white/10 bg-[#070D16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="text-xs uppercase tracking-widest text-[#6DA7BF] font-bold">
              2. OUR ENGINEERING SERVICES
            </h2>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white">
              End-to-End Phoenix Contact &amp; PLCnext Integration
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              From fresh PLCnext Engineer control software development to bespoke control cabinet manufacturing, SafetyBridge engineering, and emergency breakdown callouts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {phoenixServices.map((srv, i) => (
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
              Phoenix Contact Controller Hardware Comparison
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Evaluating CPU specifications, network interfaces, memory capacity, and programming language capabilities across the Phoenix Contact controller lineup.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0C121C] shadow-xl">
            <table className="w-full text-left text-xs sm:text-sm text-slate-300">
              <thead className="bg-[#121A27] text-white border-b border-white/10 uppercase text-[11px] tracking-wider font-bold">
                <tr>
                  <th className="py-4 px-6 text-[#6DA7BF]">Technical Spec</th>
                  <th className="py-4 px-6">PLCnext AXC F 1152</th>
                  <th className="py-4 px-6">PLCnext AXC F 2152</th>
                  <th className="py-4 px-6">PLCnext AXC F 3152</th>
                  <th className="py-4 px-6">RFC 4072 High-End</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {technicalComparison.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-6 font-bold text-white whitespace-nowrap">
                      {row.feature}
                    </td>
                    <td className="py-4 px-6 text-slate-300">{row.axc1152}</td>
                    <td className="py-4 px-6 text-slate-200 font-medium">{row.axc2152}</td>
                    <td className="py-4 px-6 text-slate-300">{row.axc3152}</td>
                    <td className="py-4 px-6 text-slate-300">{row.rfc4072}</td>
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
              Real-World Challenges We Solve for Phoenix Contact Users
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Industrial facilities face unique operational bottlenecks. Here is how our engineering team applies Phoenix Contact innovations to eliminate downtime and reduce capital expenditure.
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
              Our 6-Step Phoenix Contact Engineering Process
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Every control panel build and software integration follows a disciplined engineering workflow designed to ensure safety compliance, transparent delivery, and flawless commissioning.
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
              Where Our Phoenix Contact Solutions Are Deployed
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              We engineer Phoenix Contact automation systems tailored to the cybersecurity, environmental, and precision standards of critical industries across the UK and worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Water & Critical Infrastructure",
                desc: "Remote telemetry pumping stations, storm water tanks, and municipal wastewater treatment compliant with WIMES specifications using cybersecure PLCnext controllers and DNP3/Modbus protocols.",
                icon: Gauge
              },
              {
                title: "Renewable Energy & Power Grids",
                desc: "Sub-station monitoring, solar farm string combiner telemetry, and battery energy storage systems (BESS) integrating Axioline I/O and IEC 61850 grid protocols.",
                icon: Zap
              },
              {
                title: "Automotive & EV Battery Lines",
                desc: "High-speed assembly conveyors, torque tracking stations, and robotic safety cells coordinating multi-vendor tooling via Profinet IRT and SafetyBridge Technology.",
                icon: Factory
              },
              {
                title: "High-Speed Packaging & Logistics",
                desc: "Automated sortation lines, high-speed case erectors, and palletizing stations powered by Axioline F fast I/O buses and integrated edge vision cameras.",
                icon: Package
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
              Frequently Asked Questions About Phoenix Contact Systems
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Clear technical answers regarding our Phoenix Contact PLCnext programming capabilities, Axioline I/O architecture, SafetyBridge, and custom control panel manufacturing.
            </p>
          </div>

          <div className="space-y-4">
            {phoenixFaqs.map((faq, idx) => (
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
                MASK Control Systems Limited operates an integrated engineering facility in Cullompton, Devon. We bridge the gap between world-class electrical panel design, open PLCnext software craftsmanship, and reliable ongoing field support.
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
                    title: "Hybrid OT & IT Software Architecture",
                    desc: "We write deterministic IEC 61131-3 logic alongside Python, C++, Docker containers, and cloud brokers."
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
                    <div className="text-slate-400">Development Tools</div>
                    <div className="font-bold text-white">PLCnext Engineer, Eclipse, VS</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                    <div className="text-slate-400">Supported Fieldbuses</div>
                    <div className="font-bold text-[#6DA7BF]">Profinet, EtherNet/IP, Modbus</div>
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
                  Call our engineers directly to discuss your Phoenix Contact PLC programming, panel manufacturing, or system modernization requirements.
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
            <span>Ready to Automate with Phoenix Contact?</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Need Expert Phoenix Contact PLC &amp;{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6DA7BF] to-cyan-200">
              PLCnext Engineering?
            </span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Whether programming a multi-core AXC F 3152 controller, deploying Axioline Smart Elements, designing SafetyBridge functional safety, or manufacturing a custom BS EN 61439 control cabinet, MASK Control Systems delivers dependable engineering across the UK and worldwide.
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
            <span>&bull; Turnkey Software in PLCnext Engineer</span>
            <span>&bull; 100% Unlocked Source Code</span>
            <span>&bull; Emergency UK &amp; Global Support</span>
          </div>

        </div>
      </section>

    </div>
  );
}
