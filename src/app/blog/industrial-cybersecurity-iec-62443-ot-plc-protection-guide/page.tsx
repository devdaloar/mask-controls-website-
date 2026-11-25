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
  HelpCircle,
  Activity,
  Zap,
  Wrench,
  Compass,
  Check,
  Shield,
  FileCheck,
  Cpu,
  Workflow,
  Lock,
  Network,
  Share2,
  Database,
  Server,
  Layers,
  KeyRound,
  FileCode2,
  AlertOctagon
} from "lucide-react";

export const metadata: Metadata = {
  title: "Industrial Cybersecurity & IEC 62443 UK Guide",
  description: "UK engineering guide to IEC 62443, Purdue Model zones and conduits, OT firewall design, and protecting factory PLCs against cyber threats.",
  alternates: {
    canonical: "https://maskcontrols.com/blog/industrial-cybersecurity-iec-62443-ot-plc-protection-guide/"
  },
  openGraph: {
    title: "Industrial Cybersecurity & IEC 62443 UK Guide",
    description: "UK engineering guide to IEC 62443, Purdue Model zones and conduits, OT firewall design, and protecting factory PLCs against cyber threats.",
    url: "https://maskcontrols.com/blog/industrial-cybersecurity-iec-62443-ot-plc-protection-guide/",
    siteName: "MASK Control Systems Ltd",
    locale: "en_GB",
    type: "article",
    publishedTime: "2026-11-26T08:00:00.000Z",
    authors: ["MASK Controls Engineering Team"],
    images: [
      {
        url: "https://maskcontrols.com/images/industrial-cybersecurity-iec-62443-ot-plc-protection-guide.jpg",
        width: 1200,
        height: 675,
        alt: "Industrial Cybersecurity Control Panel Enclosure with DIN Rail Firewall and OT Network Switch"
      }
    ]
  }
};

const faqItems = [
  {
    question: "Can a standard corporate IT firewall protect our shop floor PLCs and SCADA networks?",
    answer: "No. Commercial IT firewalls inspect typical office protocols such as HTTPS, SMTP, and DNS, but they have zero visibility into industrial fieldbus payloads like Modbus TCP, PROFINET, or EtherNet/IP CIP. A corporate firewall sees port 502 or 44818 open and permits all traffic, allowing malicious or corrupted commands to alter register setpoints, force physical outputs, or flash unauthorized controller firmware. Furthermore, enterprise IT firewalls lack industrial DIN-rail form factors, 24V DC power inputs, and -40C to +75C operating temperature ratings needed in manufacturing control panels."
  },
  {
    question: "What is the core difference between IEC 62443 Security Levels SL 1 to SL 4?",
    answer: "IEC 62443-3-3 defines four distinct Security Levels (SL) based on threat actor capability and intent: SL 1 defends against casual or coincidental unauthorized access (unintentional errors and non-targeted malware); SL 2 defends against intentional violation using simple means with low resources and generic skills; SL 3 protects against intentional cyber attacks using sophisticated means with moderate resources and IACS-specific knowledge; and SL 4 protects against national-level nation-state actors with extensive resources and bespoke zero-day exploits. Most UK manufacturing operations aim for SL 2 across standard production lines and SL 3 for critical utility and safety control loops."
  },
  {
    question: "How do we secure legacy PLCs that do not support onboard passwords or encrypted communications?",
    answer: "Legacy controllers such as Siemens S7-300 or Rockwell SLC 500 cannot be modified with modern TLS encryption or CPU authentication chips. The primary engineering solution is 'Bump-in-the-Wire' (BITW) perimeter defense: placing a compact DIN-rail security router (such as a Siemens SCALANCE S615 or Phoenix Contact mGuard) directly in front of the legacy rack. The router enforces 1:1 Network Address Translation (NAT), restricts inbound communication exclusively to designated engineering workstations via MAC and IP whitelisting, and uses Deep Packet Inspection to drop all unapproved write commands."
  },
  {
    question: "How does Deep Packet Inspection (DPI) prevent malicious attacks on industrial fieldbuses?",
    answer: "Traditional stateful packet inspection only checks source IP, destination IP, and port number. Deep Packet Inspection decodes the application layer payload inside industrial packets. For example, in Modbus TCP, DPI inspects the Function Code: it can allow Function Code 03 (Read Holding Registers) for SCADA telemetry while actively blocking Function Code 06 or 16 (Preset Single or Multiple Registers) and Function Code 05 (Force Single Coil) from untrusted subnets. On Rockwell EtherNet/IP, DPI can allow CIP generic read tags while blocking controller firmware updates or mode changes."
  },
  {
    question: "What is the UK HSE's regulatory position on industrial cybersecurity in factories?",
    answer: "The UK Health and Safety Executive enforces Operational Guidance OG-0086 ('Cyber Security for Industrial Automation and Control Systems'). Under UK safety legislation, if a cyber security breach can lead to a loss of physical process control, machinery runaway, environmental discharge, or safety system failure, it is treated as a statutory health and safety risk. Plant operators must demonstrate adequate risk assessment under BS EN ISO 12100 and enforce technical defense-in-depth under IEC 62443, or face formal Improvement Notices and potential prosecution."
  },
  {
    question: "Why is an Industrial Demilitarized Zone (IDMZ) critical between Level 3 and Level 4?",
    answer: "The IDMZ (Purdue Model Level 3.5) creates a complete security airlock between corporate enterprise networks (Level 4/5) and shop floor operational control (Levels 0 to 3). Direct network traffic must never pass between IT and OT. Instead, intermediate jump servers, mirrored historians, and terminal servers terminate sessions inside the IDMZ. An enterprise user connects into the IDMZ via multi-factor authentication; the IDMZ then initiates an independent, monitored session into the OT zone, preventing lateral malware transmission and ransomware propagation."
  }
];

export default function IndustrialCybersecurityPage() {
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
            "name": "Industrial Cybersecurity & IEC 62443 Guide",
            "item": "https://maskcontrols.com/blog/industrial-cybersecurity-iec-62443-ot-plc-protection-guide/"
          }
        ]
      },
      {
        "@type": "BlogPosting",
        "headline": "Industrial Cybersecurity & IEC 62443: Protecting UK Factory OT & PLC Networks",
        "description": "UK engineering guide to IEC 62443, Purdue Model zones and conduits, OT firewall design, and protecting factory PLCs against cyber threats.",
        "image": "https://maskcontrols.com/images/industrial-cybersecurity-iec-62443-ot-plc-protection-guide.jpg",
        "datePublished": "2026-11-26T08:00:00.000Z",
        "dateModified": "2026-11-26T08:00:00.000Z",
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
          "@id": "https://maskcontrols.com/blog/industrial-cybersecurity-iec-62443-ot-plc-protection-guide/"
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
              <Shield className="w-3.5 h-3.5 text-[#6DA7BF]" />
              <span>OT Cybersecurity & IEC 62443 Standards</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight mb-6">
              Industrial Cybersecurity & IEC 62443: Protecting UK Factory OT & PLC Networks
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 font-light leading-relaxed mb-8 max-w-4xl">
              A comprehensive engineering blueprint for UK plant managers and electrical leads. Discover how to segment Purdue Model zones and conduits, deploy deep packet inspection firewalls, eliminate unmanaged vendor remote access, and comply with UK HSE OG-0086 standards.
            </p>

            <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm text-slate-400 border-t border-white/10 pt-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#6DA7BF]" />
                <span>26 November 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#6DA7BF]" />
                <span>12 min read</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#6DA7BF]" />
                <span>IEC 62443-3-3 & HSE OG-0086 Certified Principles</span>
              </div>
            </div>
          </div>
        </section>

        {/* Content Body Grid */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          
          {/* Main Featured Image */}
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 mb-12 shadow-2xl bg-[#0C121C]">
            <Image
              src="/images/industrial-cybersecurity-iec-62443-ot-plc-protection-guide.jpg"
              alt="Industrial Cybersecurity Control Panel Enclosure with DIN Rail Firewall and OT Network Switch"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070D16]/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 text-xs text-slate-300 font-light bg-black/60 backdrop-blur-md p-3 rounded-xl border border-white/10">
              Figure 1: High-specification British industrial control panel fitted with DIN rail cybersecurity firewalls, managed OT switches, and segmented Purdue Model fieldbuses to prevent unauthorized PLC register alteration.
            </div>
          </div>

          {/* =========================================================
              EXECUTIVE SUMMARY BOX (The IT vs OT Reality)
          ========================================================= */}
          <div className="mb-14 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#0C121C] to-[#121B2A] border-2 border-[#6DA7BF]/40 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#6DA7BF]/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Executive Summary: The Fundamental IT vs OT Cybersecurity Paradox
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-200 font-normal leading-relaxed mb-6">
              For decades, factory automation relied on the assumption of physical isolation (the so-called air gap). Today, digital transformation, IIoT telemetry, cloud SCADA, and remote OEM support have permanently connected operational technology (OT) to enterprise IT networks. Applying standard corporate IT policies directly to the plant floor is disastrous:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10 space-y-2.5">
                <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider font-bold">Priority Inversion</div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#6DA7BF]" />
                  AIC vs CIA Triad
                </h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Enterprise IT prioritises Confidentiality, Integrity, and Availability. Operational Technology enforces Availability, Integrity, and Confidentiality. A dropped packet in IT is an email delayed; in OT, it is a synchronous web-break or thermal runaway.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10 space-y-2.5">
                <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider font-bold">Patching Reality</div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <AlertOctagon className="w-4 h-4 text-[#6DA7BF]" />
                  Deterministic Uptime
                </h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  IT servers are rebooted monthly for operating system security patches. A continuous process PLC in a chemical, food, or steel facility cannot be rebooted without hours of line sanitisation and thousands of pounds in lost batch materials.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10 space-y-2.5">
                <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider font-bold">Standard Framework</div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#6DA7BF]" />
                  IEC 62443 Compliance
                </h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  ISO 27001 governs corporate information security. The international gold standard for manufacturing systems is IEC 62443, mandating strict physical and logical network zones, conduits, and operational risk tiers.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs sm:text-sm text-amber-200">
              <strong>Crucial Engineering Rule:</strong> Never route corporate office LAN cables directly into a shop-floor PLC switch without an intermediary Industrial DMZ (IDMZ) and stateful industrial firewall enforcing Deep Packet Inspection.
            </div>
          </div>

          {/* Section 1: The Purdue Model in Modern UK Facilities */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-6 flex items-center gap-3">
              <Layers className="w-6 h-6 text-[#6DA7BF]" />
              1. The Purdue Enterprise Reference Architecture (ISA-95 / IEC 62443)
            </h2>

            <p className="text-slate-300 leading-relaxed mb-6 font-light">
              The foundational concept of industrial cybersecurity is structural segmentation. The Purdue Model divides a manufacturing enterprise into hierarchical levels, establishing distinct security perimeters (Zones) and tightly restricted communication paths (Conduits).
            </p>

            <div className="space-y-4 mb-8">
              <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-[#6DA7BF]/20 text-[#6DA7BF] font-mono text-xs flex items-center justify-center font-bold">L0/L1</span>
                    Level 0 & Level 1: Field Process & Basic Control
                  </h3>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">Critical Deterministic Zone</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Contains physical field instrumentation (sensors, pneumatic valves, 4-20mA transmitters) and direct control hardware: PLCs, PACs, servo drives, and Variable Frequency Drives (VFDs). Communication protocols include PROFINET IO, EtherNet/IP, Modbus TCP, and EtherCAT. This zone must never possess a default internet gateway or direct routable path outside its local cell subnet.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-[#6DA7BF]/20 text-[#6DA7BF] font-mono text-xs flex items-center justify-center font-bold">L2</span>
                    Level 2: Area Supervisory Control
                  </h3>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-medium">Operator Interaction Zone</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Houses local touchscreens, operator interface panels (HMIs), engineering workstations, and alarm management systems. Communication into Level 1 is restricted strictly to necessary tag polling and setpoint downloads. USB ports and unauthenticated external drives must be mechanically or cryptographically disabled.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-[#6DA7BF]/20 text-[#6DA7BF] font-mono text-xs flex items-center justify-center font-bold">L3</span>
                    Level 3: Site Operations & Manufacturing Operations Management (MOM/MES)
                  </h3>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 font-medium">Plant Operational Core</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Contains site-wide SCADA servers, batch recipe managers, local process historians, and asset health monitoring platforms. This layer aggregates data from multiple Level 2 production cells.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#6DA7BF]/[0.06] border-2 border-[#6DA7BF]/40">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-[#6DA7BF] text-slate-950 font-mono text-xs flex items-center justify-center font-bold">L3.5</span>
                    Level 3.5: The Industrial Demilitarized Zone (IDMZ)
                  </h3>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#6DA7BF]/20 text-[#6DA7BF] border border-[#6DA7BF]/30 font-bold">Mandatory Security Airlock</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-200 font-normal leading-relaxed">
                  The linchpin of industrial defense. No traffic is allowed to bridge directly between Level 3 (OT) and Level 4 (IT). All data exchange occurs via intermediate mirror servers inside the IDMZ (such as a replica SQL database, OPC UA proxy, or secure Remote Desktop jump box). Even if corporate office laptops are compromised by ransomware, the infection cannot cross the IDMZ boundary into machine controls.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-slate-700 text-slate-200 font-mono text-xs flex items-center justify-center font-bold">L4/5</span>
                    Level 4 & Level 5: Corporate Enterprise & Cloud
                  </h3>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-500/10 text-slate-400 border border-slate-500/20 font-medium">Enterprise IT Network</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Enterprise Resource Planning (ERP like SAP or Oracle), corporate email, internet access, and cloud analytics. Any access from this zone into plant operations must terminate at the IDMZ.
                </p>
              </div>
            </div>
          </section>

          {/* Section 2: Industrial Firewalls & Deep Packet Inspection */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-6 flex items-center gap-3">
              <Cpu className="w-6 h-6 text-[#6DA7BF]" />
              2. Industrial Firewalls & Deep Packet Inspection (DPI)
            </h2>

            <p className="text-slate-300 leading-relaxed mb-6 font-light">
              Many plant engineering teams install a commercial IT firewall inside an enclosure and assume the plant is safe. However, standard stateful inspection stops at Layer 4 (Transport layer, TCP/UDP ports). In industrial networks, cyber attacks rarely use obscure exploit ports: they use legitimate industrial commands sent over valid ports to cause physical destruction.
            </p>

            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 mb-8 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Lock className="w-5 h-5 text-[#6DA7BF]" />
                How Deep Packet Inspection Protects PLC Fieldbuses
              </h3>
              <p className="text-sm text-slate-300 font-light leading-relaxed">
                Industrial security appliances (such as Siemens SCALANCE S615, Phoenix Contact mGuard, Moxa EDR series, or Hirschmann Eagle) perform deep packet inspection by disassembling the industrial protocol header and data payload in real time:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2">
                  <h4 className="text-xs font-mono text-[#6DA7BF] uppercase font-bold">Modbus TCP Inspection (Port 502)</h4>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    A standard firewall permits all traffic on port 502. An industrial DPI firewall permits Function Code 03 (Read Holding Registers) from the plant historian while actively dropping Function Code 06 (Write Single Register) or Function Code 16 (Write Multiple Registers) coming from outside the authorised engineering workstation.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2">
                  <h4 className="text-xs font-mono text-[#6DA7BF] uppercase font-bold">EtherNet/IP CIP Inspection (Port 44818)</h4>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    DPI firewalls inspect the Common Industrial Protocol (CIP) service codes. SCADA systems are allowed to read process tags, but CIP commands attempting to force digital outputs, change the PLC operating mode (Run to Stop), or initiate a remote firmware upload are instantly blocked and logged.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: Eliminating Rogue Vendor Remote Access */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-6 flex items-center gap-3">
              <KeyRound className="w-6 h-6 text-[#6DA7BF]" />
              3. Taming Third-Party OEM Remote Access & Rogue Modems
            </h2>

            <p className="text-slate-300 leading-relaxed mb-6 font-light">
              One of the largest attack vectors across UK manufacturing plants is unmanaged third-party vendor access. Packaging machinery from Italy, robotics skids from Germany, and chiller packages from the US frequently arrive with pre-installed 4G cellular modems or consumer software (TeamViewer, AnyDesk) installed on vendor laptops.
            </p>

            <div className="p-6 rounded-2xl bg-gradient-to-r from-red-500/10 via-amber-500/10 to-transparent border border-red-500/30 mb-8 space-y-4">
              <div className="flex items-center gap-3 text-red-400 font-bold text-base sm:text-lg">
                <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                The Danger of Shadow Remote Access
              </div>
              <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                Cellular modems bypass all corporate firewalls, intrusion detection, and IDMZ boundaries. If an overseas machine builder suffers a cyber intrusion, attackers can pivot directly through their remote maintenance connection straight into your factory floor PLC bus.
              </p>
            </div>

            <div className="space-y-4 mb-8">
              <h3 className="text-lg font-bold text-white">The MASK Controls Blueprint for Secure Remote Maintenance:</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-bold text-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#6DA7BF]" />
                    Hardwired Panel Key Switches
                  </div>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    Fit an industrial 2-position key switch on the exterior door of the control panel wired to the digital input of the industrial VPN router (such as an IXON, Secomea, or SCALANCE S). Remote access is physically disabled until an authorised plant shift manager turns the key, granting a defined 2-hour maintenance window.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-bold text-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#6DA7BF]" />
                    Zero Trust Network Access (ZTNA)
                  </div>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    Vendors must never receive a full subnet layer 2 bridge. Access is restricted exclusively to the specific PLC IP address and specific programming port required for their equipment.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-bold text-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#6DA7BF]" />
                    Mandatory Multi-Factor Authentication (MFA)
                  </div>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    All outbound connections from the factory gateway to the secure cloud portal require hardware security keys or authenticator apps. Static passwords and shared credentials are strictly prohibited.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-bold text-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#6DA7BF]" />
                    Complete Video & Command Audit Trails
                  </div>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    Sessions are recorded with comprehensive connection logs showing exact timestamp, engineer identity, modified PLC tags, and program upload/download timestamps.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 4: Hardening Legacy PLCs */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-6 flex items-center gap-3">
              <Wrench className="w-6 h-6 text-[#6DA7BF]" />
              4. Practical Hardening Strategies for Legacy PLCs
            </h2>

            <p className="text-slate-300 leading-relaxed mb-6 font-light">
              In an ideal world, every controller on the plant floor would be a modern Siemens S7-1500 with TLS-encrypted communications, certified boot integrity, and hardware cryptographic processors. In the real world, UK factories rely on thousands of legacy Siemens S7-300, Rockwell SLC 500, PLC-5, and Omron CJ2 controllers that have operated reliably for 15 to 25 years.
            </p>

            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 mb-8 space-y-4">
              <h3 className="text-lg font-bold text-white">4 Cost-Effective Steps to Defend Legacy Controllers:</h3>

              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-black/40 border border-white/10 flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#6DA7BF]/20 text-[#6DA7BF] text-xs font-mono font-bold flex items-center justify-center flex-shrink-0 mt-0.5">1</span>
                  <div>
                    <h4 className="text-sm font-bold text-white mb-1">Bump-in-the-Wire (BITW) Security Isolation</h4>
                    <p className="text-xs text-slate-300 font-light leading-relaxed">
                      Install a DIN-rail security appliance directly ahead of the legacy Ethernet communications processor (such as a CP 343-1 or 1756-ENBT). The router creates an impenetrable micro-segment, blocking all broadcasts and unsolicited discovery requests.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-black/40 border border-white/10 flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#6DA7BF]/20 text-[#6DA7BF] text-xs font-mono font-bold flex items-center justify-center flex-shrink-0 mt-0.5">2</span>
                  <div>
                    <h4 className="text-sm font-bold text-white mb-1">Disable Insecure Embedded Services</h4>
                    <p className="text-xs text-slate-300 font-light leading-relaxed">
                      Legacy PLC communication modules often have unauthenticated web servers, Telnet daemons, and FTP servers enabled by default for diagnostic convenience. Audit the hardware configuration in Step 7 or RSLogix and uncheck every protocol except the required industrial fieldbus.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-black/40 border border-white/10 flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#6DA7BF]/20 text-[#6DA7BF] text-xs font-mono font-bold flex items-center justify-center flex-shrink-0 mt-0.5">3</span>
                  <div>
                    <h4 className="text-sm font-bold text-white mb-1">Turn Keyswitches to RUN (Not REM)</h4>
                    <p className="text-xs text-slate-300 font-light leading-relaxed">
                      Most older PLCs possess a physical 3-position keyswitch: RUN, REM (Remote), and PROG/STOP. In RUN position, the controller physically disallows remote program downloads, edits, or memory clears over the network. Keep production controllers locked in RUN mode and lock the physical key in the control room safe.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-black/40 border border-white/10 flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#6DA7BF]/20 text-[#6DA7BF] text-xs font-mono font-bold flex items-center justify-center flex-shrink-0 mt-0.5">4</span>
                  <div>
                    <h4 className="text-sm font-bold text-white mb-1">Air-Gapped Golden Image Backups</h4>
                    <p className="text-xs text-slate-300 font-light leading-relaxed">
                      Maintain verified, offline binary backups of all PLC logic, HMI runtime files, and VFD parameter files on encrypted, write-protected USB drives stored in a physical fireproof cabinet. In the event of a ransomware attack, recovering in hours rather than weeks depends entirely on uninfected offline backups.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 5: UK Regulatory Framework (HSE OG-0086 & NIS Regulations) */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-6 flex items-center gap-3">
              <FileCheck className="w-6 h-6 text-[#6DA7BF]" />
              5. UK Health & Safety Executive OG-0086 & NIS Regulations
            </h2>

            <p className="text-slate-300 leading-relaxed mb-6 font-light">
              In the United Kingdom, cybersecurity on the factory floor is no longer solely an IT concern: it is governed directly by statutory Health and Safety law. The UK Health and Safety Executive (HSE) enforces Operational Guidance <strong>OG-0086: Cyber Security for Industrial Automation and Control Systems (IACS)</strong>.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Shield className="w-5 h-5 text-[#6DA7BF]" />
                  HSE OG-0086 Statutory Compliance
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Under the Health and Safety at Work etc. Act 1974 and the Management of Health and Safety at Work Regulations 1999, employers must identify all foreseeable risks to plant and personnel. If an automated machine could inflict fatal crush injuries, toxic release, or fire due to a compromised PLC or safety network, failure to implement adequate cyber defenses is a criminal breach of safety duty.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <FileCode2 className="w-5 h-5 text-[#6DA7BF]" />
                  The UK NIS Regulations 2018
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  The Network and Information Systems (NIS) Regulations apply to designated Operators of Essential Services (OES) across energy, water, transport, and healthcare, with expanding scope into critical supply chains and food production. Penalties for non-compliance and unmitigated incidents reach up to £17 million.
                </p>
              </div>
            </div>
          </section>

          {/* Technical Comparison Table: IEC 62443 Security Levels */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-6 flex items-center gap-3">
              <Network className="w-6 h-6 text-[#6DA7BF]" />
              6. Technical Comparison: IEC 62443 Security Levels (SL 1 to SL 4)
            </h2>

            <p className="text-slate-300 leading-relaxed mb-6 font-light">
              IEC 62443 categorises security objectives into Target Security Levels (SL-T), Achieved Security Levels (SL-A), and Capability Security Levels (SL-C). Use the following reference matrix to determine the appropriate tier for your plant assets:
            </p>

            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0C121C] shadow-2xl mb-8">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-white/5 border-b border-white/10 text-white font-mono uppercase tracking-wider text-xs">
                  <tr>
                    <th className="py-4 px-4 sm:px-6">Security Level</th>
                    <th className="py-4 px-4 sm:px-6">Threat Actor Profile</th>
                    <th className="py-4 px-4 sm:px-6">Attack Vector</th>
                    <th className="py-4 px-4 sm:px-6">Typical Countermeasures</th>
                    <th className="py-4 px-4 sm:px-6">UK Plant Application</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-300 font-light">
                  <tr className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-4 sm:px-6 font-mono font-bold text-[#6DA7BF]">SL 1</td>
                    <td className="py-4 px-4 sm:px-6 text-white font-medium">Casual / Coincidental</td>
                    <td className="py-4 px-4 sm:px-6">Operator configuration error, infected USB stick, generic worm spreading on office LAN.</td>
                    <td className="py-4 px-4 sm:px-6">Basic VLAN separation, default password changes, USB port disabling, basic endpoint antivirus.</td>
                    <td className="py-4 px-4 sm:px-6">Non-critical auxiliary systems (packaging conveyors, raw material silo level logging).</td>
                  </tr>
                  <tr className="hover:bg-white/[0.02] transition-colors bg-white/[0.01]">
                    <td className="py-4 px-4 sm:px-6 font-mono font-bold text-[#6DA7BF]">SL 2</td>
                    <td className="py-4 px-4 sm:px-6 text-white font-medium">Intentional (Low Resources)</td>
                    <td className="py-4 px-4 sm:px-6">Disgruntled employee, opportunistic script kiddie using automated scanning tools.</td>
                    <td className="py-4 px-4 sm:px-6">Purdue Model zoning, IDMZ deployment, industrial firewalls with basic stateful inspection, role-based access (RBAC).</td>
                    <td className="py-4 px-4 sm:px-6">Standard automated manufacturing cells, CNC production lines, bottling and canning halls.</td>
                  </tr>
                  <tr className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-4 sm:px-6 font-mono font-bold text-[#6DA7BF]">SL 3</td>
                    <td className="py-4 px-4 sm:px-6 text-white font-medium">Intentional (Sophisticated)</td>
                    <td className="py-4 px-4 sm:px-6">Organised cybercrime syndicates targeting intellectual property or demanding massive ransomware payouts.</td>
                    <td className="py-4 px-4 sm:px-6">Deep Packet Inspection (DPI), 802.1X port authentication, encrypted fieldbus traffic, multi-factor authentication, physical key interlocks.</td>
                    <td className="py-4 px-4 sm:px-6">Critical batch reactors, pharmaceutical formulation skids, main electrical distribution MCCs.</td>
                  </tr>
                  <tr className="hover:bg-white/[0.02] transition-colors bg-white/[0.01]">
                    <td className="py-4 px-4 sm:px-6 font-mono font-bold text-[#6DA7BF]">SL 4</td>
                    <td className="py-4 px-4 sm:px-6 text-white font-medium">Nation-State / Advanced Persistent Threat (APT)</td>
                    <td className="py-4 px-4 sm:px-6">State-sponsored actors using bespoke zero-day exploits aimed at catastrophic national infrastructure shutdown.</td>
                    <td className="py-4 px-4 sm:px-6">Complete hardware air-gaps, unidirectional optical data diodes, SIL 3 hardwired emergency safety interlocks independent of software.</td>
                    <td className="py-4 px-4 sm:px-6">National power grid generation, major chemical/nuclear hazards (COMAH top-tier sites).</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Actionable Engineering Checklist */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-6 flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-[#6DA7BF]" />
              7. Actionable 6-Step OT Cybersecurity Implementation Checklist
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-white font-bold text-sm">
                  <span className="w-5 h-5 rounded-full bg-[#6DA7BF] text-slate-950 text-xs flex items-center justify-center font-bold">1</span>
                  Comprehensive Asset Discovery
                </div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Map every connected device on the shop floor: MAC address, IP address, firmware version, PLC model, and physical switch port location. You cannot protect what you do not know exists.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-white font-bold text-sm">
                  <span className="w-5 h-5 rounded-full bg-[#6DA7BF] text-slate-950 text-xs flex items-center justify-center font-bold">2</span>
                  Segment Purdue Zones & Conduits
                </div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Eliminate flat shop-floor networks. Break production areas into discrete VLANs and enforce conduit rules so that a broadcast storm or compromise on Packaging Line 1 cannot infect Line 2.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-white font-bold text-sm">
                  <span className="w-5 h-5 rounded-full bg-[#6DA7BF] text-slate-950 text-xs flex items-center justify-center font-bold">3</span>
                  Deploy an Industrial DMZ (IDMZ)
                </div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Establish a hardened Level 3.5 buffer zone. Ensure enterprise ERP queries access replica databases in the IDMZ rather than polling live shop-floor SCADA processors directly.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-white font-bold text-sm">
                  <span className="w-5 h-5 rounded-full bg-[#6DA7BF] text-slate-950 text-xs flex items-center justify-center font-bold">4</span>
                  Lock Down Remote Vendor Tunnels
                </div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Remove all unmanaged 4G dongles and third-party remote control desktop software. Route all vendor access through MFA-secured VPN gateways equipped with physical cabinet key switches.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-white font-bold text-sm">
                  <span className="w-5 h-5 rounded-full bg-[#6DA7BF] text-slate-950 text-xs flex items-center justify-center font-bold">5</span>
                  Enforce Physical & Port Security
                </div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Fit physical RJ45 port blockouts on unused managed switch ports. Lock control panel doors with restricted key cylinders. Keep PLC processor keyswitches in RUN mode.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-white font-bold text-sm">
                  <span className="w-5 h-5 rounded-full bg-[#6DA7BF] text-slate-950 text-xs flex items-center justify-center font-bold">6</span>
                  Air-Gapped Golden Backups
                </div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Create scheduled, verified offline backups of PLC logic, HMI projects, drive parameters, and switch configurations on dedicated write-protected physical media stored off-site.
                </p>
              </div>
            </div>
          </section>

          {/* =========================================================
              FAQ SECTION (Schema-Validated)
          ========================================================= */}
          <section className="mb-16 pt-8 border-t border-white/10">
            <div className="flex items-center gap-3 mb-8">
              <HelpCircle className="w-6 h-6 text-[#6DA7BF]" />
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Frequently Asked Questions: OT Cybersecurity & IEC 62443
              </h2>
            </div>

            <div className="space-y-4">
              {faqItems.map((item, idx) => (
                <div 
                  key={idx}
                  className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#6DA7BF]/40 transition-colors"
                >
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                    {item.question}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* =========================================================
              CALL TO ACTION (Direct B2B Lead Conversion)
          ========================================================= */}
          <section className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0C121C] via-[#121B2A] to-[#070D16] border-2 border-[#6DA7BF]/40 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#6DA7BF]/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10 max-w-3xl">
              <span className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider font-bold mb-2 block">
                Turnkey Engineering & Control Panel Integration
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight mb-4 leading-tight">
                Hardening Your Factory Automation Against Cyber Threats
              </h2>
              <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed mb-8">
                MASK Control Systems Ltd designs, builds, and commissions fully segmented, IEC 62443-compliant industrial control panels, Form 4 MCCs, and OT network architectures across the UK. Whether you require a comprehensive OT cybersecurity audit, industrial firewall installation, or legacy PLC hardening, our engineering team provides complete turnkey solutions.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/contact/"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#6DA7BF] hover:bg-[#5b95ad] text-slate-950 font-bold text-sm transition-all shadow-lg hover:shadow-[#6DA7BF]/25"
                >
                  <span>Request an OT Cybersecurity Audit</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                
                <a
                  href="tel:+447412999343"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold text-sm border border-white/10 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#6DA7BF]" />
                  <span>Call +44 7412 999343</span>
                </a>
              </div>
            </div>
          </section>

        </div>
      </main>
    </>
  );
}
