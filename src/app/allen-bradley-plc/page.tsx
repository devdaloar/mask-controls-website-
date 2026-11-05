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
  title: "Allen-Bradley PLC Programming & Rockwell Systems UK",
  description: "Expert Allen-Bradley ControlLogix, CompactLogix & Studio 5000 PLC programming, legacy SLC 500 migrations and emergency support across the UK.",
  alternates: {
    canonical: "https://maskcontrols.com/allen-bradley-plc/"
  },
  openGraph: {
    title: "Allen-Bradley PLC Programming & Rockwell Systems UK",
    description: "Expert Allen-Bradley ControlLogix, CompactLogix & Studio 5000 PLC programming, legacy SLC 500 migrations and emergency support across the UK.",
    url: "https://maskcontrols.com/allen-bradley-plc/",
    siteName: "MASK Control Systems Ltd",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "https://maskcontrols.com/images/allen-bradley-plc-systems.jpg",
        width: 1200,
        height: 630,
        alt: "Allen-Bradley PLC Programming & Rockwell Automation Systems - MASK Control Systems Ltd"
      }
    ]
  }
};

export default function AllenBradleyPlcPage() {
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
            "name": "Allen-Bradley PLC",
            "item": "https://maskcontrols.com/allen-bradley-plc/"
          }
        ]
      },
      {
        "@type": "Service",
        "name": "Allen-Bradley PLC Programming & Rockwell Automation Systems",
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
        "description": "Specialist Allen-Bradley ControlLogix, CompactLogix, Micro800 programming, Studio 5000 development, PanelView HMI integration, and legacy SLC 500/PLC-5 migrations.",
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
            "name": "Which Allen-Bradley and Rockwell platforms do you support?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We support the entire Rockwell Automation ecosystem, including ControlLogix 5570 and 5580, CompactLogix 5370 and 5380, GuardLogix integrated safety controllers, Micro800 series, and legacy SLC 500, MicroLogix, and PLC-5 systems."
            }
          },
          {
            "@type": "Question",
            "name": "Can you migrate legacy SLC 500 or PLC-5 systems to CompactLogix?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. We execute turnkey phased migrations from RSLogix 500 to Studio 5000 and CompactLogix 5380 platforms, utilizing 1492 wiring conversion modules to preserve existing field wiring and minimize scheduled downtime."
            }
          },
          {
            "@type": "Question",
            "name": "Do you design Rockwell PanelView HMIs and FactoryTalk SCADA?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. We develop intuitive operator interfaces on PanelView Plus 7 and PanelView 5000 terminals using FactoryTalk View Studio ME, as well as plantwide distributed SCADA architectures on FactoryTalk View SE."
            }
          },
          {
            "@type": "Question",
            "name": "How do you handle EtherNet/IP and Device Level Ring (DLR) redundancy?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We engineer robust EtherNet/IP networks configured in fault-tolerant Device Level Ring (DLR) topologies with Stratix managed industrial switches, guaranteeing uninterrupted communication even during cable breaks."
            }
          },
          {
            "@type": "Question",
            "name": "Do you provide emergency breakdown support for Allen-Bradley PLCs in the UK?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. From our engineering base in Cullompton, Devon, we provide rapid on-site troubleshooting across the UK, as well as secure remote dial-in via industrial VPN routers for immediate software diagnostics."
            }
          }
        ]
      }
    ]
  };

  const abServices = [
    {
      title: "ControlLogix & CompactLogix Programming",
      desc: "Custom PLC logic development using Studio 5000 Logix Designer, structured tag architectures, and user-defined data types (UDTs) optimized for high-speed deterministic execution.",
      image: "/images/CUSTOM PLC PROGRAMMING.jpg",
      alt: "Custom Allen-Bradley PLC Programming by MASK Control Systems",
      points: [
        "Structured programming in Ladder Logic (LL), Structured Text (ST), and Function Block Diagram (FBD)",
        "Creation of reusable Add-On Instructions (AOIs) and standard tag dictionaries",
        "Deterministic motion control utilizing Kinetix servo drives and CIP Motion",
        "Rigorous software commenting and revision tracking conforming to industrial standards"
      ]
    },
    {
      title: "GuardLogix Integrated Safety Engineering",
      desc: "Turnkey functional safety design uniting machine control and machinery safety into a unified processor, compliant with BS EN ISO 13849-1 and IEC 62061 standards.",
      image: "/images/PLC SYSTEM DESIGN & CONFIGURATION.jpg",
      alt: "Allen-Bradley GuardLogix Safety PLC Engineering",
      points: [
        "Elimination of cumbersome discrete safety relays through CIP Safety over EtherNet/IP",
        "SIL 2 / PLd and SIL 3 / PLe certified safety loop programming",
        "Safety zoning and emergency stop zone isolation for complex machinery",
        "Comprehensive safety verification and Sistema validation documentation"
      ]
    },
    {
      title: "Studio 5000 & Connected Components Workbench",
      desc: "Comprehensive engineering across modern Rockwell development environments, from micro standalone machines up to plantwide process control.",
      image: "/images/schneider-electric-plc-systems.jpg",
      alt: "Rockwell Studio 5000 Software Engineering Environment",
      points: [
        "Full Studio 5000 Logix Designer project management across all major firmware revisions",
        "Connected Components Workbench (CCW) programming for Micro800 controllers",
        "PowerFlex 525 and 755 variable frequency drive integration via Premier Integration",
        "Emulation and virtual testing with FactoryTalk Logix Echo reducing on-site commissioning time"
      ]
    },
    {
      title: "PanelView & FactoryTalk View Integration",
      desc: "Design of intuitive operator touchscreens and supervisory SCADA systems providing clear alarming, production metrics, and historical trend visibility.",
      image: "/images/HMI INTEGRATION.jpg",
      alt: "Rockwell PanelView and FactoryTalk View SCADA Integration",
      points: [
        "PanelView Plus 7 and PanelView 5000 high-resolution graphic screen engineering",
        "FactoryTalk View ME (Machine Edition) and SE (Site Edition) SCADA deployment",
        "Dynamic diagnostic alarm banners and audit trail event logging",
        "Recipe management and multi-tiered operator access security controls"
      ]
    },
    {
      title: "Legacy SLC 500 & PLC-5 Modernization",
      desc: "Planned, risk-free migration of obsolete legacy Allen-Bradley controllers to current CompactLogix 5380 and ControlLogix 5580 platforms.",
      image: "/images/PLC UPGRADES & MODIFICATIONS.jpg",
      alt: "Legacy Allen-Bradley PLC Migration to Modern CompactLogix",
      points: [
        "Phased cutovers executed during scheduled maintenance windows to safeguard production",
        "Accurate conversion of legacy RSLogix 5 and RSLogix 500 code to Studio 5000",
        "1492 wiring conversion hardware deployed to eliminate rewiring field terminals",
        "Removal of discontinued component failure risks and exorbitant spare part costs"
      ]
    },
    {
      title: "Emergency Diagnostics & 24/7 Breakdown Support",
      desc: "Rapid response fault finding, communication diagnostics, and ongoing maintenance support for Allen-Bradley automation systems nationwide.",
      image: "/images/FAULT FINDING & DIAGNOSTICS.jpg",
      alt: "Allen-Bradley PLC Fault Finding and Breakdown Support",
      points: [
        "Online controller tag and minor/major fault table interrogation for immediate diagnosis",
        "EtherNet/IP traffic analysis and physical fiber/copper cable validation",
        "Secure remote VPN dial-in for rapid triage without waiting for site travel",
        "Emergency on-site dispatch across the South West and nationwide UK coverage"
      ]
    }
  ];

  const abPlatforms = [
    {
      name: "ControlLogix 5580",
      type: "High-Availability Flagship",
      desc: "The ultimate industrial PAC for high-channel-count manufacturing, high-speed motion, and plantwide continuous batch operations.",
      features: ["Embedded gigabit EtherNet/IP port", "Up to 40 MB user memory", "High-availability redundant chassis options", "Built-in security with CIP Security"]
    },
    {
      name: "CompactLogix 5380",
      type: "High-Performance Modular",
      desc: "Engineered for mid-size to high-performance standalone machines and multi-axis packaging systems requiring compact form factors.",
      features: ["Dual configurable Ethernet ports (DLR / dual IP)", "High-speed backplane for fast I/O scan times", "Support for 5069 Compact I/O slice modules", "Direct drive parameter control via Premier Integration"]
    },
    {
      name: "GuardLogix Safety PACs",
      type: "Integrated Safety",
      desc: "Dual-core safety controllers executing both standard machine sequencing and safety-critical logic in a single unified architecture.",
      features: ["TUV certified for SIL 3 / PLe applications", "CIP Safety over standard EtherNet/IP cabling", "Dedicated safety task prioritizing e-stop loops", "Safe motion monitoring with Kinetix drives"]
    },
    {
      name: "Micro800 Series",
      type: "Compact & Cost-Effective",
      desc: "Economical micro-controllers designed for standalone automated skids, simple conveyors, and dedicated utility pumping stations.",
      features: ["Embedded USB, serial, and Ethernet connectivity", "Plug-in modules for custom analog and serial expansion", "Connected Components Workbench software", "Simple PTO motion control and pulse output"]
    }
  ];

  const applications = [
    {
      title: "Automated Packaging & Cartoning",
      desc: "High-speed product collation, multi-axis servo feed synchronisation, and carton sealing using CompactLogix and Kinetix drives."
    },
    {
      title: "Automotive & Tier Supplier Cells",
      desc: "Assembly station interlocking, robotic cell sequencing, tooling changeover, and traceability across Tier 1, 2, and 3 production lines."
    },
    {
      title: "Continuous Food & Beverage Processing",
      desc: "Batch recipe dosing, CIP washdown valve manifolds, temperature PID regulation, and bottling line synchronization."
    },
    {
      title: "Logistics, Warehousing & Material Handling",
      desc: "Palletiser sequencing, automated roller conveyors, sortation diverters, and automated guided vehicle (AGV) interfaces."
    },
    {
      title: "Aerospace Testing & Tooling Rigs",
      desc: "High-precision hydraulic actuator control, endurance test benches, load cell monitoring, and automated safety interlocks."
    },
    {
      title: "Special Purpose Machinery",
      desc: "Bespoke production machinery, automated assembly jigs, rotary indexing tables, and dedicated vision inspection stations."
    }
  ];

  const problemsSolved = [
    {
      problem: "Obsolete SLC 500 or PLC-5 Failures",
      detail: "Aging 1746 SLC or 1771 PLC-5 hardware with discontinued spare parts, battery leakage risks, and lack of modern Ethernet connectivity.",
      solution: "Engineered Migration to CompactLogix 5380",
      solutionDetail: "We translate legacy ladder logic into structured Studio 5000 code and deploy 1492 pre-wired adapter harnesses to cut replacement downtime to hours."
    },
    {
      problem: "Intermittent EtherNet/IP Network Trips",
      detail: "Unexpected line stoppages caused by packet collisions, multicast broadcast storms, or broken ring configurations on plant floors.",
      solution: "DLR Resilient Network Topology",
      solutionDetail: "We configure fault-tolerant Device Level Ring (DLR) architectures and Stratix managed switches with IGMP snooping to guarantee deterministic communications."
    },
    {
      problem: "Disorganized Code and Program Lockouts",
      detail: "Inherited machinery with unstructured ladder logic, missing tag descriptions, or password-protected routines that prevent maintenance changes.",
      solution: "Code Recovery, Refactoring & Tag Standardization",
      solutionDetail: "Our engineers unpack controller logic, establish clean tag dictionaries and UDTs, and supply fully annotated Studio 5000 project archives."
    },
    {
      problem: "Excessive Separate Safety Relays",
      detail: "Complex control panels jammed with dozens of hardwired safety relays, making safety circuit fault finding slow and hazardous.",
      solution: "GuardLogix Integrated Safety Architecture",
      solutionDetail: "We replace disparate safety relays with GuardLogix safety controllers and CIP Safety I/O, delivering instant diagnostic visibility for every door switch and e-stop."
    },
    {
      problem: "Uncoordinated Third-Party Hardware",
      detail: "Difficulty exchanging high-speed production handshakes between Rockwell controllers and third-party Siemens, Mitsubishi, or robot cells.",
      solution: "Universal Gateway & Protocol Bridging",
      solutionDetail: "We deploy industrial protocol gateways (Anybus, ProSoft) to bridge EtherNet/IP with Profinet, Modbus TCP, and OPC UA smoothly."
    }
  ];

  const ourApproach = [
    {
      step: "01",
      title: "Architecture & I/O Review",
      desc: "Comprehensive evaluation of existing field devices, cycle requirements, safety zones, and networking specifications."
    },
    {
      step: "02",
      title: "System & Panel Design",
      desc: "Developing complete Rockwell hardware topologies, EtherNet/IP IP schemas, and BS EN 61439 electrical CAD schematics."
    },
    {
      step: "03",
      title: "Software Engineering",
      desc: "Writing modular, documented PLC logic in Studio 5000 using standard AOIs alongside intuitive PanelView touchscreen screens."
    },
    {
      step: "04",
      title: "In-House FAT Simulation",
      desc: "Comprehensive offline simulation and rigorous Factory Acceptance Testing at our Devon panel workshop to verify every sequence."
    },
    {
      step: "05",
      title: "On-Site Commissioning & SAT",
      desc: "Physical machine testing, motion tuning, safety trip verification, and throughput optimization under live plant operating loads."
    },
    {
      step: "06",
      title: "Handover & 24/7 Support",
      desc: "Complete As-Built documentation handover, source project archives, maintenance training, and ongoing SLA technical support."
    }
  ];

  const faqs = [
    {
      q: "Which Allen-Bradley and Rockwell platforms do you support?",
      a: "We support the entire Rockwell Automation ecosystem, including ControlLogix 5570 and 5580, CompactLogix 5370 and 5380, GuardLogix integrated safety controllers, Micro800 series, and legacy SLC 500, MicroLogix, and PLC-5 systems."
    },
    {
      q: "Can you migrate legacy SLC 500 or PLC-5 systems to CompactLogix?",
      a: "Yes. We execute turnkey phased migrations from RSLogix 500 to Studio 5000 and CompactLogix 5380 platforms, utilizing 1492 wiring conversion modules to preserve existing field wiring and minimize scheduled downtime."
    },
    {
      q: "Do you design Rockwell PanelView HMIs and FactoryTalk SCADA?",
      a: "Yes. We develop intuitive operator interfaces on PanelView Plus 7 and PanelView 5000 terminals using FactoryTalk View Studio ME, as well as plantwide distributed SCADA architectures on FactoryTalk View SE."
    },
    {
      q: "How do you handle EtherNet/IP and Device Level Ring (DLR) redundancy?",
      a: "We engineer robust EtherNet/IP networks configured in fault-tolerant Device Level Ring (DLR) topologies with Stratix managed industrial switches, guaranteeing uninterrupted communication even during cable breaks."
    },
    {
      q: "Do you provide emergency breakdown support for Allen-Bradley PLCs in the UK?",
      a: "Yes. From our engineering base in Cullompton, Devon, we provide rapid on-site troubleshooting across the UK, as well as secure remote dial-in via industrial VPN routers for immediate software diagnostics."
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
                <span>Allen-Bradley &bull; Rockwell Automation Certified Engineering</span>
              </div>

              {/* Main Heading */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
                Allen-Bradley PLC Programming &amp;{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-[#6DA7BF]">
                  Rockwell Automation Systems
                </span>
              </h1>

              {/* Subheading */}
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light max-w-2xl">
                Expert Allen-Bradley ControlLogix, CompactLogix, and GuardLogix safety programming, Studio 5000 software engineering, PanelView HMI integration, and legacy SLC 500 modernization across the UK.
              </p>

              {/* Bullet Features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  "ControlLogix 5580 & CompactLogix 5380",
                  "Studio 5000 Logix Designer Development",
                  "GuardLogix SIL 3 / PLe Integrated Safety",
                  "PanelView Plus & FactoryTalk View SCADA",
                  "Fault-Tolerant EtherNet/IP & DLR Networks",
                  "Legacy SLC 500 & PLC-5 Turnkey Migrations"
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
                  src="/images/allen-bradley-plc-systems.jpg"
                  alt="Allen-Bradley Rockwell Automation Control Panel Engineering by MASK Control Systems"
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
                      <div className="text-xs font-bold text-white">EtherNet/IP &bull; Studio 5000</div>
                      <div className="text-[11px] text-slate-400">Rockwell Automation Specialist</div>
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
                <span>Industry Benchmark &bull; High Reliability</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                High-Performance Rockwell Automation Engineered for Maximum Plant Availability
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
                Allen-Bradley programmable controllers from Rockwell Automation are a dominant force in modern manufacturing, trusted worldwide for their deterministic cyclic performance, tag-based memory structure, and robust EtherNet/IP communications.
              </p>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-light">
                At MASK Control Systems, our senior controls engineers bring deep expertise in Rockwell platforms. From configuring high-speed CompactLogix packaging lines and GuardLogix safety cells to modernizing obsolete SLC 500 and PLC-5 panels, we build turnkey control solutions that maximize efficiency and minimize downtime.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-[#0C121C] border border-white/10 rounded-xl p-4">
                  <div className="text-2xl font-extrabold text-white">DLR Ring</div>
                  <div className="text-xs text-slate-400 mt-1">Fault-Tolerant Networking</div>
                </div>
                <div className="bg-[#0C121C] border border-white/10 rounded-xl p-4">
                  <div className="text-2xl font-extrabold text-[#6DA7BF]">24/7</div>
                  <div className="text-xs text-slate-400 mt-1">UK Emergency Support</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {abPlatforms.map((plat, idx) => (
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
          3. OUR ALLEN-BRADLEY SERVICES
      ========================================= */}
      <section className="py-20 bg-[#0A101A] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-[#6DA7BF]">
              <Settings2 className="w-3.5 h-3.5" />
              <span>Turnkey Rockwell Solutions</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Our Allen-Bradley PLC Engineering Services
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm font-light">
              From fresh Studio 5000 machine code development to plantwide FactoryTalk SCADA and obsolete hardware modernization, we deliver complete engineering lifecycle support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {abServices.map((srv, i) => (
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
              Real-World Problems We Solve for Rockwell PLC Users
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm font-light">
              Plant managers and maintenance teams across the UK rely on MASK Control Systems to resolve complex network faults, eliminate legacy obsolescence, and restore system reliability.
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
              Our 6-Step Allen-Bradley Engineering Process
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
              Where Our Rockwell Automation Systems Are Deployed
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm font-light">
              We engineer Allen-Bradley automation systems tailored to the exact regulatory and technical standards of your manufacturing sector.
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
              Clear answers regarding our Allen-Bradley PLC programming, hardware migration, and field support capabilities.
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
                  Why Choose MASK Control Systems for Your Rockwell PLC Projects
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
                    { title: "Schneider Electric PLC Systems", href: "/schneider-electric-plc/", desc: "Modicon M241, M251, M262 & M580 ePACs." },
                    { title: "Mitsubishi PLC Systems", href: "/mitsubishi-plc/", desc: "MELSEC iQ-R, iQ-F and FX series solutions." },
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
            Need Expert Allen-Bradley PLC Programming or Migration Support?
          </h2>

          <p className="text-slate-300 text-xs sm:text-sm font-light max-w-xl mx-auto leading-relaxed">
            Whether programming a high-speed CompactLogix machine, commissioning a GuardLogix safety cell, or modernizing an obsolete SLC 500 panel, our engineers are ready to support your operations.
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
