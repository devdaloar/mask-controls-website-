import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Calendar,
  Clock,
  ArrowRight,
  ChevronRight,
  ChevronDown,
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
  Layers,
  Sparkles,
  Zap,
  Activity,
  Workflow,
  HelpCircle,
  Lock,
  BarChart3,
  RefreshCw,
  FileCheck2,
  Calculator,
  Compass,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: '6 Legacy PLC Migration Benefits UK | MASK Controls',
  description: 'Discover 6 key benefits of legacy PLC migration for UK plants. Eliminate obsolescence, reduce downtime, boost cybersecurity, and cut energy costs.',
  alternates: {
    canonical: 'https://maskcontrols.com/blog/legacy-plc-migration-benefits-uk-manufacturers/',
  },
  openGraph: {
    title: '6 Legacy PLC Migration Benefits UK | MASK Controls',
    description: 'Discover 6 key benefits of legacy PLC migration for UK plants. Eliminate obsolescence, reduce downtime, boost cybersecurity, and cut energy costs.',
    url: 'https://maskcontrols.com/blog/legacy-plc-migration-benefits-uk-manufacturers/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'article',
    publishedTime: '2026-11-16T12:00:00.000Z',
    authors: ['MASK Controls Engineering Team'],
    images: [
      {
        url: 'https://maskcontrols.com/images/legacy-plc-migration-benefits-uk-manufacturers.jpg',
        width: 1200,
        height: 675,
        alt: 'Industrial legacy PLC migration showing modernization of control racks in a UK manufacturing plant',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '6 Legacy PLC Migration Benefits UK | MASK Controls',
    description: 'Discover 6 key benefits of legacy PLC migration for UK plants. Eliminate obsolescence, reduce downtime, boost cybersecurity, and cut energy costs.',
    images: ['https://maskcontrols.com/images/legacy-plc-migration-benefits-uk-manufacturers.jpg'],
  },
};

/* =========================================================================
   STRUCTURED DATA (JSON-LD)
   ========================================================================= */
const jsonLdBreadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://maskcontrols.com/',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Blog',
      item: 'https://maskcontrols.com/blog/',
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Legacy PLC Migration Benefits',
      item: 'https://maskcontrols.com/blog/legacy-plc-migration-benefits-uk-manufacturers/',
    },
  ],
};

const jsonLdArticle = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: '6 Key Benefits of Legacy PLC Migration for UK Manufacturers: Operational ROI & Risk Mitigation',
  description: 'Discover 6 key benefits of legacy PLC migration for UK plants. Eliminate obsolescence, reduce downtime, boost cybersecurity, and cut energy costs.',
  image: 'https://maskcontrols.com/images/legacy-plc-migration-benefits-uk-manufacturers.jpg',
  datePublished: '2026-11-16T12:00:00.000Z',
  dateModified: '2026-11-16T12:00:00.000Z',
  author: {
    '@type': 'Organization',
    name: 'MASK Controls Engineering Team',
    url: 'https://maskcontrols.com/',
  },
  publisher: {
    '@type': 'Organization',
    name: 'MASK Control Systems Ltd',
    logo: {
      '@type': 'ImageObject',
      url: 'https://maskcontrols.com/images/mask-logo.png',
    },
  },
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://maskcontrols.com/blog/legacy-plc-migration-benefits-uk-manufacturers/',
  },
};

const jsonLdFaq = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What are the main financial risks of delaying a legacy PLC migration?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Delaying migration exposes UK manufacturers to catastrophic unplanned downtime costing between £10,000 and £85,000 per hour. Grey-market replacement cards carry extortionate markups of 500% to 1000% with no warranty, while lead times can exceed 8 to 12 weeks, halting production lines indefinitely.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can an existing control panel enclosure be retained during a PLC upgrade?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. In the majority of brownfield migration projects, MASK Control Systems designs custom swing frames, adapter wiring assemblies, or 3D CAD backplates to fit modern Siemens S7-1500 or Allen-Bradley ControlLogix hardware directly into your existing enclosure, avoiding costly field rewiring and civil works.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does legacy PLC migration resolve OT cybersecurity risks and NIS2 regulations?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Legacy PLCs lack encrypted communications, user authentication, and signed firmware, leaving them vulnerable to malware and network intrusion. Modern controllers feature hardware-level cryptographic chips, role-based access control, TLS encryption, and IEC 62443 compliance required by UK cybersecurity standards and corporate insurers.',
      },
    },
    {
      '@type': 'Question',
      name: 'What cutover strategies guarantee minimal factory downtime during migration?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We employ phased swing-arm pre-wiring, digital twin factory simulation (FAT), and parallel communication gateways. By validating 100% of the converted logic and SCADA tags prior to site delivery, physical on-site cutovers are completed within standard weekend shutdowns or 24 to 48-hour planned turnarounds.',
      },
    },
    {
      '@type': 'Question',
      name: 'Which legacy PLC platforms are most urgent for migration in UK factories today?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The most urgent platforms facing complete obsolescence and discontinued support include Rockwell Allen-Bradley SLC 500, PLC-5, MicroLogix; Siemens SIMATIC S5 and early S7-200/S7-300; Mitsubishi MELSEC A-Series and FX1N; and Omron C200H and CQM1 series.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does MASK Control Systems provide full software ownership after migration?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. MASK Control Systems provides 100% uncompiled, unencrypted source code, complete tag databases, network architecture diagrams, and comprehensive electrical schematics. You are never locked into proprietary licensing or dependent on single-source support contracts.',
      },
    },
  ],
};

export default function LegacyPlcMigrationBenefitsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />

      <main className="min-h-screen bg-[#070D16] text-slate-200">
        {/* =========================================================================
            BREADCRUMB NAVIGATION (STICKY BRANDED BAR)
            ========================================================================= */}
        <nav aria-label="Breadcrumb" className="border-b border-white/10 bg-[#0C121C]/60 backdrop-blur-md sticky top-0 z-30">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center gap-2 text-xs text-slate-400">
            <Link href="/" className="hover:text-[#6DA7BF] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <Link href="/blog/" className="hover:text-[#6DA7BF] transition-colors">
              Blog
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-white font-medium truncate">Legacy PLC Migration Benefits</span>
          </div>
        </nav>

        {/* =========================================================================
            HERO ARTICLE HEADER (MATCHING MASK DESIGN SYSTEM)
            ========================================================================= */}
        <section className="relative pt-12 pb-14 border-b border-white/10 bg-gradient-to-b from-[#0C121C] via-[#070D16] to-[#070D16] overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#6DA7BF]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#6DA7BF]/15 text-[#6DA7BF] border border-[#6DA7BF]/30 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5" />
                PLC Modernization &amp; Migration
              </span>
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                Operational ROI &amp; Risk Mitigation
              </span>
            </div>

            {/* H1 Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.15] mb-6">
              6 Key Benefits of Legacy PLC Migration for UK Manufacturers: Operational ROI &amp; Risk Mitigation
            </h1>

            {/* Sub-headline */}
            <p className="text-lg sm:text-xl text-slate-300 font-light leading-relaxed max-w-4xl mb-8">
              Operating obsolete programmable controllers like Allen-Bradley SLC 500 or Siemens S5 is a ticking operational timebomb. Discover how UK engineering directors eliminate catastrophic obsolescence, slash unplanned downtime, protect facilities against cyber threats, and unlock smart factory data.
            </p>

            {/* Meta Information Bar */}
            <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm text-slate-400 border-t border-white/10 pt-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#6DA7BF]" />
                <span>Published November 16, 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#6DA7BF]" />
                <span>12 min read</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#6DA7BF]" />
                <span>IEC 62443 &amp; BS EN 60204-1 Aligned</span>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            CONTENT BODY (MAX-W-5XL BRANDED CONTAINER)
            ========================================================================= */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20">
          
          {/* Main Featured Image with Caption Overlay */}
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 mb-12 shadow-2xl bg-[#0C121C]">
            <Image
              src="/images/legacy-plc-migration-benefits-uk-manufacturers.jpg"
              alt="Industrial legacy PLC migration showing modernization of control racks in a UK manufacturing plant"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070D16]/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 text-xs text-slate-300 font-light bg-black/60 backdrop-blur-md p-3.5 rounded-xl border border-white/10">
              Figure 1: High-integrity PLC modernization replacing obsolete I/O racks with high-speed deterministic Ethernet, modern diagnostics, and integrated SIL3 failsafe safety.
            </div>
          </div>

          {/* Executive Summary Decision Box */}
          <div className="mb-14 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#0C121C] to-[#121B2A] border-2 border-[#6DA7BF]/40 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#6DA7BF]/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-6 h-6 text-[#6DA7BF]" />
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Executive Summary: The Cost of Doing Nothing
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-200 font-normal leading-relaxed mb-4">
              Across British manufacturing facilities in automotive, food processing, chemicals, and pharmaceuticals, thousands of critical production lines still run on legacy controllers installed between 1995 and 2008. While these systems once proved indestructible, OEM end-of-life notices have transformed them into high-stakes operational risks.
            </p>
            <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
              When a legacy CPU, power supply, or analog card fails today, plants no longer face a routine maintenance fix. They face emergency secondary broker auctions, counterfeit electronic components, astronomical downtime costs (£10,000 to £85,000+ per hour), and insurers questioning OT safety compliance. Proactive PLC migration is no longer an optional capital project; it is an existential business continuity imperative.
            </p>
          </div>

          {/* Table of Contents Grid */}
          <div className="mb-14 p-6 sm:p-7 rounded-2xl bg-[#0C121C]/80 border border-white/10">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#6DA7BF] mb-4 flex items-center gap-2">
              <Workflow className="w-4 h-4 text-[#6DA7BF]" />
              Inside This Guide: 6 Strategic ROI Drivers
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <a href="#benefit-1" className="p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-[#6DA7BF]/40 transition-colors flex items-center justify-between group">
                <span className="text-slate-200 group-hover:text-[#6DA7BF] font-medium">1. Eliminate Obsolescence &amp; Grey-Market Scarcity</span>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-[#6DA7BF] transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#benefit-2" className="p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-[#6DA7BF]/40 transition-colors flex items-center justify-between group">
                <span className="text-slate-200 group-hover:text-[#6DA7BF] font-medium">2. Mitigate Crippling Unplanned Downtime</span>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-[#6DA7BF] transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#benefit-3" className="p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-[#6DA7BF]/40 transition-colors flex items-center justify-between group">
                <span className="text-slate-200 group-hover:text-[#6DA7BF] font-medium">3. OT Cybersecurity &amp; UK NIS Compliance</span>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-[#6DA7BF] transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#benefit-4" className="p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-[#6DA7BF]/40 transition-colors flex items-center justify-between group">
                <span className="text-slate-200 group-hover:text-[#6DA7BF] font-medium">4. Unlock IIoT, OEE &amp; Cloud SCADA Telemetry</span>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-[#6DA7BF] transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#benefit-5" className="p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-[#6DA7BF]/40 transition-colors flex items-center justify-between group">
                <span className="text-slate-200 group-hover:text-[#6DA7BF] font-medium">5. Boost Motor Efficiency &amp; Carbon Reduction</span>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-[#6DA7BF] transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#benefit-6" className="p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-[#6DA7BF]/40 transition-colors flex items-center justify-between group">
                <span className="text-slate-200 group-hover:text-[#6DA7BF] font-medium">6. Overcome Retiring Engineering Skill Gaps</span>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-[#6DA7BF] transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* -------------------------------------------------------------------
              BENEFIT 1
              ------------------------------------------------------------------- */}
          <section id="benefit-1" className="mb-14 scroll-mt-20">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-9 h-9 rounded-xl bg-[#6DA7BF]/15 border border-[#6DA7BF]/30 text-[#6DA7BF] font-bold flex items-center justify-center text-base">
                1
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Eliminate Obsolescence Risk &amp; Grey-Market Component Scarcity
              </h2>
            </div>

            <p className="text-slate-300 font-light leading-relaxed mb-6">
              The primary catalyst for PLC migration across UK manufacturing is hardware obsolescence. Global automation vendors such as Siemens, Rockwell Automation (Allen-Bradley), Mitsubishi Electric, and Schneider Electric enforce disciplined product lifecycles. Once a platform enters &quot;Discontinued&quot; or &quot;Silver Series&quot; status, factory spare manufacturing ceases permanently.
            </p>

            <div className="my-6 p-6 rounded-2xl bg-amber-500/[0.06] border border-amber-500/30 text-slate-300 text-sm">
              <div className="flex items-center gap-2 text-amber-300 font-bold mb-3">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                Critical Obsolescence Watchlist for UK Industrial Facilities:
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-300 text-xs sm:text-sm">
                <li className="p-2.5 rounded-lg bg-black/40 border border-white/5">
                  <strong className="text-white block">Rockwell Automation:</strong> SLC 500, PLC-5, MicroLogix 1000/1200/1500, PanelView Standard.
                </li>
                <li className="p-2.5 rounded-lg bg-black/40 border border-white/5">
                  <strong className="text-white block">Siemens:</strong> SIMATIC S5 (100U/115U/135U/155U), S7-200, early S7-300/400.
                </li>
                <li className="p-2.5 rounded-lg bg-black/40 border border-white/5">
                  <strong className="text-white block">Mitsubishi Electric:</strong> MELSEC A-Series, FX1N, FX2N, AnS micro PLCs.
                </li>
                <li className="p-2.5 rounded-lg bg-black/40 border border-white/5">
                  <strong className="text-white block">Schneider / Modicon:</strong> TSX Quantum, TSX Premium, Micro 07 series.
                </li>
                <li className="p-2.5 rounded-lg bg-black/40 border border-white/5 sm:col-span-2">
                  <strong className="text-white block">Omron:</strong> Sysmac C200H, C1000H, CQM1, CPM2A series.
                </li>
              </ul>
            </div>

            <p className="text-slate-300 font-light leading-relaxed mb-4">
              Relying on legacy hardware forces engineering managers into a dangerous dependence on secondary brokers and refurbished online sellers. This creates three acute business liabilities:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
              <div className="p-5 rounded-xl bg-[#0C121C] border border-white/10 space-y-2">
                <div className="text-rose-400 font-bold text-sm">Extreme Markups</div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Obsolete analog cards and power supplies regularly command 500% to 1,200% over original catalog list prices as global stocks shrink.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-[#0C121C] border border-white/10 space-y-2">
                <div className="text-rose-400 font-bold text-sm">Degraded Silicon</div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Used cards sourced from overseas dismantlers carry aged electrolytic capacitors, thermal solder fatigue, and zero OEM warranty.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-[#0C121C] border border-white/10 space-y-2">
                <div className="text-rose-400 font-bold text-sm">Procurement Delays</div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  When an unstocked I/O card burns out, sourcing an identical replacement can take 4 to 12 weeks, during which your line sits completely halted.
                </p>
              </div>
            </div>

            <p className="text-slate-300 font-light leading-relaxed">
              By executing a planned modernization to active architectures like <Link href="/siemens-plc/" className="text-[#6DA7BF] hover:underline font-medium">Siemens SIMATIC S7-1500</Link> or <Link href="/allen-bradley-plc/" className="text-[#6DA7BF] hover:underline font-medium">Allen-Bradley ControlLogix 5580</Link>, your plant benefits from guaranteed 10 to 15-year active commercial support, off-the-shelf distributor availability, and full manufacturer warranty.
            </p>
          </section>

          {/* -------------------------------------------------------------------
              BENEFIT 2
              ------------------------------------------------------------------- */}
          <section id="benefit-2" className="mb-14 scroll-mt-20">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-9 h-9 rounded-xl bg-[#6DA7BF]/15 border border-[#6DA7BF]/30 text-[#6DA7BF] font-bold flex items-center justify-center text-base">
                2
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Mitigate Crippling Unplanned Downtime &amp; Preserve Revenue
              </h2>
            </div>

            <p className="text-slate-300 font-light leading-relaxed mb-6">
              Unplanned downtime is the single greatest destroyer of manufacturing gross margin. In UK food and beverage processing, high-speed packaging, tier-1 automotive manufacturing, and continuous chemical batch operations, an unscheduled stoppage causes immediate financial losses:
            </p>

            {/* Downtime Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="p-5 rounded-xl bg-[#0C121C] border border-rose-500/30 text-center">
                <div className="text-slate-400 text-xs font-mono uppercase mb-1">Food &amp; Beverage</div>
                <div className="text-2xl sm:text-3xl font-black text-rose-400 mb-1">£8k to £25k</div>
                <div className="text-xs text-slate-400 font-light">Per hour (product spoilage &amp; CIP purge)</div>
              </div>
              <div className="p-5 rounded-xl bg-[#0C121C] border border-rose-500/30 text-center">
                <div className="text-slate-400 text-xs font-mono uppercase mb-1">Automotive Tier-1</div>
                <div className="text-2xl sm:text-3xl font-black text-rose-400 mb-1">£35k to £95k</div>
                <div className="text-xs text-slate-400 font-light">Per hour (OEM stoppage penalties)</div>
              </div>
              <div className="p-5 rounded-xl bg-[#0C121C] border border-rose-500/30 text-center">
                <div className="text-slate-400 text-xs font-mono uppercase mb-1">Chemicals &amp; Plastics</div>
                <div className="text-2xl sm:text-3xl font-black text-rose-400 mb-1">£20k to £60k</div>
                <div className="text-xs text-slate-400 font-light">Per hour (cured polymer waste &amp; cleanout)</div>
              </div>
            </div>

            <p className="text-slate-300 font-light leading-relaxed mb-4">
              When a legacy controller crashes, fault-finding is notoriously sluggish. Engineers must search for vintage laptops running Windows 98 or XP, connect through fragile RS-232 serial adapters, and navigate archaic ladder logic without descriptive rung comments.
            </p>
            <p className="text-slate-300 font-light leading-relaxed">
              In contrast, modern automation systems incorporate onboard web servers, granular diagnostic buffers, and millisecond-accurate timestamping. When a field sensor faults or an MCC contactor trips, modern controllers instantly report the exact channel, device tag, and failure condition directly to the HMI or remote engineering smartphone, turning hours of forensic searching into a 5-minute component swap.
            </p>
          </section>

          {/* -------------------------------------------------------------------
              BENEFIT 3
              ------------------------------------------------------------------- */}
          <section id="benefit-3" className="mb-14 scroll-mt-20">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-9 h-9 rounded-xl bg-[#6DA7BF]/15 border border-[#6DA7BF]/30 text-[#6DA7BF] font-bold flex items-center justify-center text-base">
                3
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Hardened OT Cybersecurity &amp; Compliance with UK NIS Regulations
              </h2>
            </div>

            <p className="text-slate-300 font-light leading-relaxed mb-6">
              When legacy PLCs were engineered in the 1990s, plant floors were completely isolated from corporate IT networks and the internet. Today, operational technology (OT) is interconnected with manufacturing execution systems (MES), ERP databases, and remote vendor diagnostics.
            </p>

            <div className="p-6 sm:p-7 rounded-2xl bg-[#0C121C] border border-white/10 mb-6">
              <div className="flex items-center gap-2.5 text-white font-bold text-base sm:text-lg mb-3">
                <Lock className="w-5 h-5 text-[#6DA7BF]" />
                The Severe Vulnerabilities of Vintage Control Racks
              </div>
              <p className="text-slate-300 text-sm font-light leading-relaxed mb-5">
                Controllers like Rockwell SLC 500 or Siemens S5 lack fundamental security controls. Any device on the factory network can overwrite registers, force I/O bits, copy proprietary recipe logic, or upload corrupt bytecode without password authentication or cryptographic verification.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-4 rounded-xl bg-rose-500/[0.05] border border-rose-500/20 text-rose-300 space-y-1">
                  <span className="font-bold text-rose-400 block mb-1">Legacy Architecture Vulnerabilities:</span>
                  <div>• Clear-text communication protocols</div>
                  <div>• Zero role-based access control (RBAC)</div>
                  <div>• Vulnerable to Man-in-the-Middle (MitM)</div>
                  <div>• Hardcoded default engineering passwords</div>
                  <div>• Unsigned firmware update mechanisms</div>
                </div>
                <div className="p-4 rounded-xl bg-emerald-500/[0.05] border border-emerald-500/20 text-emerald-300 space-y-1">
                  <span className="font-bold text-emerald-400 block mb-1">Modern Architecture Defences:</span>
                  <div>• IEC 62443 certified controller security</div>
                  <div>• TLS-encrypted communications (OPC UA / CIP Security)</div>
                  <div>• Hardware secure boot &amp; crypto chips</div>
                  <div>• Granular user privileges and audit logs</div>
                  <div>• Compliance with UK NIS Regulations</div>
                </div>
              </div>
            </div>

            <p className="text-slate-300 font-light leading-relaxed">
              Major UK industrial insurance underwriters increasingly audit factory OT environments before renewing business interruption coverage. Migrating to modern secure controllers guarantees compliance with cybersecurity mandates and prevents ransomware from spreading across production equipment.
            </p>
          </section>

          {/* -------------------------------------------------------------------
              BENEFIT 4
              ------------------------------------------------------------------- */}
          <section id="benefit-4" className="mb-14 scroll-mt-20">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-9 h-9 rounded-xl bg-[#6DA7BF]/15 border border-[#6DA7BF]/30 text-[#6DA7BF] font-bold flex items-center justify-center text-base">
                4
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Unlock IIoT, Real-Time OEE Metrics &amp; Seamless SCADA Integration
              </h2>
            </div>

            <p className="text-slate-300 font-light leading-relaxed mb-6">
              Data is the cornerstone of modern industrial optimization. Continuous improvement managers depend on Overall Equipment Effectiveness (OEE) tracking, predictive vibration analysis, and energy monitoring to stay competitive.
            </p>

            <p className="text-slate-300 font-light leading-relaxed mb-6">
              Legacy controllers isolate this data in proprietary silos. Protocols such as Allen-Bradley Data Highway Plus (DH+), Remote I/O (RIO), Siemens PROFIBUS DP, or Modbus RTU communicate at slow serial speeds and cannot publish data directly to IP-based plant dashboards without clunky hardware protocol gateways.
            </p>

            <div className="my-6 p-6 sm:p-7 rounded-2xl bg-[#0C121C] border border-[#6DA7BF]/30 flex flex-col sm:flex-row items-center gap-6">
              <div className="shrink-0 p-4 rounded-2xl bg-[#6DA7BF]/15 border border-[#6DA7BF]/30 text-[#6DA7BF]">
                <BarChart3 className="w-10 h-10" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white mb-2">Modern Fieldbus &amp; Cloud Edge Connectivity</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Modern PLC processors include native multi-port gigabit Ethernet, supporting <strong>PROFINET</strong>, <strong>EtherNet/IP</strong>, <strong>Modbus TCP</strong>, <strong>OPC UA</strong>, and lightweight <strong>MQTT</strong>. Controllers publish live cycle times, reject counts, motor torque profiles, and thermal metrics directly to SQL historians, Ignition SCADA, or cloud IoT dashboards without third-party converters.
                </p>
              </div>
            </div>

            <p className="text-slate-300 font-light leading-relaxed">
              Explore how MASK Control Systems integrates live telemetry into modern systems via our specialized <Link href="/systems-integration/" className="text-[#6DA7BF] hover:underline font-medium">Systems Integration Services</Link> and secure <Link href="/remote-monitoring/" className="text-[#6DA7BF] hover:underline font-medium">Remote Monitoring Solutions</Link>.
            </p>
          </section>

          {/* -------------------------------------------------------------------
              BENEFIT 5
              ------------------------------------------------------------------- */}
          <section id="benefit-5" className="mb-14 scroll-mt-20">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-9 h-9 rounded-xl bg-[#6DA7BF]/15 border border-[#6DA7BF]/30 text-[#6DA7BF] font-bold flex items-center justify-center text-base">
                5
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Boost Motor Efficiency &amp; Reduce Industrial Carbon Footprint
              </h2>
            </div>

            <p className="text-slate-300 font-light leading-relaxed mb-6">
              With UK industrial electricity tariffs remaining high, energy consumption represents one of the largest controllable operating expenses. Vintage control cabinets frequently run motors via direct-on-line (DOL) contactors or antiquated star-delta starters that draw heavy inrush currents and run fans and pumps at constant 100% speed.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="p-5 rounded-xl bg-[#0C121C] border border-white/10 space-y-2">
                <div className="flex items-center gap-2 font-bold text-emerald-400 text-sm">
                  <Zap className="w-4 h-4 text-emerald-400" />
                  Dynamic Demand Profiling
                </div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Modern PLCs coordinate networked Variable Speed Drives (VFDs) to match exact real-time process demand, slashing motor electricity consumption by 20% to 45% under Affinity Law physics.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-[#0C121C] border border-white/10 space-y-2">
                <div className="flex items-center gap-2 font-bold text-emerald-400 text-sm">
                  <FileCheck2 className="w-4 h-4 text-emerald-400" />
                  SECR &amp; Carbon Accounting
                </div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Integrated smart energy transducers feed real-time kWh metrics per manufactured batch directly into plant management reporting, satisfying UK Streamlined Energy and Carbon Reporting (SECR) legal mandates.
                </p>
              </div>
            </div>

            <p className="text-slate-300 font-light leading-relaxed">
              To guarantee electromagnetic compatibility and protect digital instrumentation from high-frequency noise during drive upgrades, consult our engineering guide on <Link href="/blog/vfd-emc-noise-mitigation-grounding-shielding-guide/" className="text-[#6DA7BF] hover:underline font-medium">VFD EMC Noise Mitigation &amp; Shielding</Link>.
            </p>
          </section>

          {/* -------------------------------------------------------------------
              BENEFIT 6
              ------------------------------------------------------------------- */}
          <section id="benefit-6" className="mb-14 scroll-mt-20">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-9 h-9 rounded-xl bg-[#6DA7BF]/15 border border-[#6DA7BF]/30 text-[#6DA7BF] font-bold flex items-center justify-center text-base">
                6
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Overcome Retiring Engineering Skill Gaps &amp; Tooling Friction
              </h2>
            </div>

            <p className="text-slate-300 font-light leading-relaxed mb-6">
              The UK manufacturing sector faces a well-documented engineering demographic shortage. The generation of controls engineers and electrical technicians who mastered DOS-based programming, custom serial pinouts, and obsolete instruction sets (such as STEP 5 Statement List or RSLogix 500 memory addressing) are rapidly retiring.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/10 text-center">
                <div className="font-bold text-white text-sm mb-1">Siemens TIA Portal</div>
                <div className="text-xs text-slate-400 font-light">Unified programming for safety, drives, and cloud telemetry</div>
              </div>
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/10 text-center">
                <div className="font-bold text-white text-sm mb-1">Rockwell Studio 5000</div>
                <div className="text-xs text-slate-400 font-light">Tag-based architecture with CIP safety and integrated motion</div>
              </div>
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/10 text-center">
                <div className="font-bold text-white text-sm mb-1">Schneider EcoStruxure</div>
                <div className="text-xs text-slate-400 font-light">Object-oriented modular logic with cyber-resilient firmware</div>
              </div>
            </div>

            <p className="text-slate-300 font-light leading-relaxed">
              Modernizing to standard IEC 61131-3 platforms expands your engineering support talent pool exponentially. Any competent modern controls engineer or certified systems integrator can connect via standard laptops, run diagnostics, adjust code, or deliver secure remote VPN assistance within minutes.
            </p>
          </section>

          {/* -------------------------------------------------------------------
              TCO COMPARISON TABLE
              ------------------------------------------------------------------- */}
          <section className="mb-14 scroll-mt-20">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-4 flex items-center gap-3">
              <Calculator className="w-6 h-6 text-[#6DA7BF]" />
              Total Cost of Ownership (TCO): Retaining Legacy vs Modern Migration
            </h2>
            <p className="text-slate-300 font-light leading-relaxed mb-6">
              Evaluating an automation upgrade requires looking beyond initial capital expenditure (CapEx) to consider cumulative operating expenditures (OpEx) and catastrophic downtime risks over a 5-year operating window:
            </p>

            <div className="overflow-x-auto rounded-2xl border border-white/10 shadow-2xl mb-4 bg-[#0C121C]">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.03] text-xs font-mono uppercase tracking-wider text-slate-200">
                    <th className="p-4 sm:p-5">Operational Category</th>
                    <th className="p-4 sm:p-5 text-rose-300">Retaining Legacy PLC System</th>
                    <th className="p-4 sm:p-5 text-emerald-300">Modernized MASK Architecture</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-300 font-light">
                  <tr>
                    <td className="p-4 sm:p-5 font-semibold text-white">Spare Parts Sourcing</td>
                    <td className="p-4 sm:p-5 text-rose-300">Unregulated brokers, 500% to 1000% markups, 4 to 12 week lead times</td>
                    <td className="p-4 sm:p-5 text-emerald-300">Off-the-shelf UK stock, next-day delivery, standard list pricing</td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-semibold text-white">Cybersecurity &amp; Compliance</td>
                    <td className="p-4 sm:p-5 text-rose-300">Unencrypted plaintext, no access logs, high insurance audit non-compliance risk</td>
                    <td className="p-4 sm:p-5 text-emerald-300">Hardware secure-boot, encrypted TLS / CIP Security, IEC 62443 aligned</td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-semibold text-white">Mean Time to Repair (MTTR)</td>
                    <td className="p-4 sm:p-5 text-rose-300">4 to 16 hours (manual multimeter tracing, missing ladder comments)</td>
                    <td className="p-4 sm:p-5 text-emerald-300">15 to 30 minutes (plain-text HMI alarms, web server diagnostics)</td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-semibold text-white">Engineering Support Access</td>
                    <td className="p-4 sm:p-5 text-rose-300">Shrinking pool of semi-retired contractors charging premium emergency callout rates</td>
                    <td className="p-4 sm:p-5 text-emerald-300">Vast national pool of qualified engineers, full unencrypted open code ownership</td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-semibold text-white">Factory Data &amp; Analytics</td>
                    <td className="p-4 sm:p-5 text-rose-300">Isolated serial silos, manual paper clipboards, no live OEE metrics</td>
                    <td className="p-4 sm:p-5 text-emerald-300">Native OPC UA / MQTT, automated real-time cloud SCADA &amp; ERP reporting</td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-semibold text-white">Safety System Integration</td>
                    <td className="p-4 sm:p-5 text-rose-300">Complex discrete safety relays requiring extensive interlock rewiring</td>
                    <td className="p-4 sm:p-5 text-emerald-300">Integrated Fail-Safe Safety PLC (SIL3 / PLe) over safety fieldbus</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-xs text-slate-400 font-light italic">
              Table 1: 5-year Total Cost of Ownership comparison between obsolete legacy controllers and modern industrial automation infrastructure.
            </p>
          </section>

          {/* -------------------------------------------------------------------
              ZERO-DOWNTIME MIGRATION METHODOLOGY
              ------------------------------------------------------------------- */}
          <section className="mb-14 scroll-mt-20">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-4 flex items-center gap-3">
              <RefreshCw className="w-6 h-6 text-[#6DA7BF]" />
              How MASK Control Systems Executes Zero-Downtime Cutover
            </h2>
            <p className="text-slate-300 font-light leading-relaxed mb-6">
              The primary concern voiced by plant directors is the fear of prolonged production stoppage during site cutover. At MASK Control Systems Ltd, our phased migration methodology guarantees seamless execution:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                <div className="flex items-center gap-2 font-bold text-white text-sm">
                  <span className="w-6 h-6 rounded-full bg-[#6DA7BF]/20 text-[#6DA7BF] flex items-center justify-center text-xs">1</span>
                  Code Audit &amp; Logic Translation
                </div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  We extract your existing program, resolve obsolete timer formats and indirect memory registers, and convert the logic into clean, modular IEC 61131-3 code with full tag documentation.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                <div className="flex items-center gap-2 font-bold text-white text-sm">
                  <span className="w-6 h-6 rounded-full bg-[#6DA7BF]/20 text-[#6DA7BF] flex items-center justify-center text-xs">2</span>
                  Digital Twin Simulation &amp; FAT
                </div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Before visiting your plant, the complete hardware rack is tested at our UK workshop against simulated I/O, emergency stops, and SCADA communication, achieving 100% logic verification prior to dispatch.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                <div className="flex items-center gap-2 font-bold text-white text-sm">
                  <span className="w-6 h-6 rounded-full bg-[#6DA7BF]/20 text-[#6DA7BF] flex items-center justify-center text-xs">3</span>
                  Swing-Arm Wiring Harness Adapters
                </div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Where existing field wiring is intact, we design pre-wired harness adapters or custom 3D CAD backplates that drop directly into the footprint of your old rack, avoiding days of field termination tracing.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                <div className="flex items-center gap-2 font-bold text-white text-sm">
                  <span className="w-6 h-6 rounded-full bg-[#6DA7BF]/20 text-[#6DA7BF] flex items-center justify-center text-xs">4</span>
                  Weekend Shutdown Commissioning
                </div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Physical cutover is scheduled during standard 24 to 48-hour weekend windows. Our senior automation engineers remain on site for first-production shift support, ensuring smooth Monday startup.
                </p>
              </div>
            </div>

            <p className="text-slate-300 font-light leading-relaxed">
              For an in-depth technical walkthrough on step-by-step conversion techniques for SLC 500 and Siemens S5, explore our companion technical guide: <Link href="/blog/legacy-plc-migration-strategy-guide/" className="text-[#6DA7BF] hover:underline font-medium">Legacy PLC Migration Strategy &amp; Implementation</Link>.
            </p>
          </section>

          {/* -------------------------------------------------------------------
              COLLAPSIBLE FAQS (GROUP-OPEN ROTATING CHEVRON)
              ------------------------------------------------------------------- */}
          <section className="mb-14 scroll-mt-20">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-6 flex items-center gap-3">
              <HelpCircle className="w-6 h-6 text-[#6DA7BF]" />
              Frequently Asked Questions: Legacy PLC Migration
            </h2>

            <div className="space-y-4">
              <details className="group rounded-2xl border border-white/10 bg-[#0C121C]/60 p-6 transition-all duration-300 hover:border-white/20 open:bg-[#0C121C] open:border-[#6DA7BF]/40">
                <summary className="flex cursor-pointer items-center justify-between font-bold text-white list-none text-base sm:text-lg">
                  <span>What are the main financial risks of delaying a legacy PLC migration?</span>
                  <ChevronDown className="w-5 h-5 text-[#6DA7BF] transition-transform duration-300 group-open:rotate-180 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  Delaying migration exposes UK manufacturers to catastrophic unplanned downtime costing between £10,000 and £85,000 per hour. Grey-market replacement cards carry extortionate markups of 500% to 1000% with no warranty, while lead times can exceed 8 to 12 weeks, halting production lines indefinitely.
                </div>
              </details>

              <details className="group rounded-2xl border border-white/10 bg-[#0C121C]/60 p-6 transition-all duration-300 hover:border-white/20 open:bg-[#0C121C] open:border-[#6DA7BF]/40">
                <summary className="flex cursor-pointer items-center justify-between font-bold text-white list-none text-base sm:text-lg">
                  <span>Can an existing control panel enclosure be retained during a PLC upgrade?</span>
                  <ChevronDown className="w-5 h-5 text-[#6DA7BF] transition-transform duration-300 group-open:rotate-180 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  Yes. In the majority of brownfield migration projects, MASK Control Systems designs custom swing frames, adapter wiring assemblies, or 3D CAD backplates to fit modern Siemens S7-1500 or Allen-Bradley ControlLogix hardware directly into your existing enclosure, avoiding costly field rewiring and civil works.
                </div>
              </details>

              <details className="group rounded-2xl border border-white/10 bg-[#0C121C]/60 p-6 transition-all duration-300 hover:border-white/20 open:bg-[#0C121C] open:border-[#6DA7BF]/40">
                <summary className="flex cursor-pointer items-center justify-between font-bold text-white list-none text-base sm:text-lg">
                  <span>How does legacy PLC migration resolve OT cybersecurity risks and NIS2 regulations?</span>
                  <ChevronDown className="w-5 h-5 text-[#6DA7BF] transition-transform duration-300 group-open:rotate-180 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  Legacy PLCs lack encrypted communications, user authentication, and signed firmware, leaving them vulnerable to malware and network intrusion. Modern controllers feature hardware-level cryptographic chips, role-based access control, TLS encryption, and IEC 62443 compliance required by UK cybersecurity standards and corporate insurers.
                </div>
              </details>

              <details className="group rounded-2xl border border-white/10 bg-[#0C121C]/60 p-6 transition-all duration-300 hover:border-white/20 open:bg-[#0C121C] open:border-[#6DA7BF]/40">
                <summary className="flex cursor-pointer items-center justify-between font-bold text-white list-none text-base sm:text-lg">
                  <span>What cutover strategies guarantee minimal factory downtime during migration?</span>
                  <ChevronDown className="w-5 h-5 text-[#6DA7BF] transition-transform duration-300 group-open:rotate-180 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  We employ phased swing-arm pre-wiring, digital twin factory simulation (FAT), and parallel communication gateways. By validating 100% of the converted logic and SCADA tags prior to site delivery, physical on-site cutovers are completed within standard weekend shutdowns or 24 to 48-hour planned turnarounds.
                </div>
              </details>

              <details className="group rounded-2xl border border-white/10 bg-[#0C121C]/60 p-6 transition-all duration-300 hover:border-white/20 open:bg-[#0C121C] open:border-[#6DA7BF]/40">
                <summary className="flex cursor-pointer items-center justify-between font-bold text-white list-none text-base sm:text-lg">
                  <span>Which legacy PLC platforms are most urgent for migration in UK factories today?</span>
                  <ChevronDown className="w-5 h-5 text-[#6DA7BF] transition-transform duration-300 group-open:rotate-180 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  The most urgent platforms facing complete obsolescence and discontinued support include Rockwell Allen-Bradley SLC 500, PLC-5, MicroLogix; Siemens SIMATIC S5 and early S7-200/S7-300; Mitsubishi MELSEC A-Series and FX1N; and Omron C200H and CQM1 series.
                </div>
              </details>

              <details className="group rounded-2xl border border-white/10 bg-[#0C121C]/60 p-6 transition-all duration-300 hover:border-white/20 open:bg-[#0C121C] open:border-[#6DA7BF]/40">
                <summary className="flex cursor-pointer items-center justify-between font-bold text-white list-none text-base sm:text-lg">
                  <span>Does MASK Control Systems provide full software ownership after migration?</span>
                  <ChevronDown className="w-5 h-5 text-[#6DA7BF] transition-transform duration-300 group-open:rotate-180 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  Yes. MASK Control Systems provides 100% uncompiled, unencrypted source code, complete tag databases, network architecture diagrams, and comprehensive electrical schematics. You are never locked into proprietary licensing or dependent on single-source support contracts.
                </div>
              </details>
            </div>
          </section>

          {/* -------------------------------------------------------------------
              CALL TO ACTION (CTA) CARD
              ------------------------------------------------------------------- */}
          <section className="my-16 p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0C121C] via-[#0E1A29] to-[#0C121C] border-2 border-[#6DA7BF]/40 shadow-2xl relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#6DA7BF]/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10 text-center max-w-2xl mx-auto space-y-6">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-[#6DA7BF]/15 text-[#6DA7BF] border border-[#6DA7BF]/30">
                <ShieldCheck className="w-4 h-4" />
                Zero-Downtime Turnkey Migration
              </span>
              
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                Plan Your UK Factory PLC Migration with MASK Control Systems
              </h2>
              
              <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
                Protect your plant against catastrophic obsolescence and unbudgeted downtime. Our Devon and UK-wide controls engineering team provides comprehensive plant audits, digital twin simulation, and rapid turnkey cutover.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                <Link
                  href="/contact/"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#6DA7BF] hover:bg-[#5b95ac] text-[#070D16] font-bold text-sm tracking-wide transition-all shadow-lg shadow-[#6DA7BF]/20 hover:scale-[1.02]"
                >
                  Request a Free On-Site PLC Audit
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:+447412999343"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-white font-semibold text-sm border border-white/10 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#6DA7BF]" />
                  +44 7412 999343
                </a>
              </div>

              <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  100% Code Ownership
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Weekend Shutdown Support
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  UK-Wide Commissioning
                </span>
              </div>
            </div>
          </section>

        </div>
      </main>
    </>
  );
}
