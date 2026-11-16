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
  Gauge,
  Factory,
  BarChart3,
  RefreshCw,
  FileCheck2,
  Calculator,
  BellRing,
  Network,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'Reduce Factory Downtime with Automation | MASK',
  description: 'How industrial automation cuts factory downtime and boosts output. Proven engineering methods: predictive maintenance, OEE tracking, and SCADA telemetry.',
  alternates: {
    canonical: 'https://maskcontrols.com/blog/industrial-automation-reduce-downtime-factory-output/',
  },
  openGraph: {
    title: 'Reduce Factory Downtime with Automation | MASK',
    description: 'How industrial automation cuts factory downtime and boosts output. Proven engineering methods: predictive maintenance, OEE tracking, and SCADA telemetry.',
    url: 'https://maskcontrols.com/blog/industrial-automation-reduce-downtime-factory-output/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'article',
    publishedTime: '2026-11-17T10:00:00.000Z',
    authors: ['MASK Controls Engineering Team'],
    images: [
      {
        url: 'https://maskcontrols.com/images/industrial-automation-reduce-downtime-factory-output.jpg',
        width: 1200,
        height: 675,
        alt: 'Industrial automation systems boosting factory output and reducing unplanned downtime in UK manufacturing',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Reduce Factory Downtime with Automation | MASK',
    description: 'How industrial automation cuts factory downtime and boosts output. Proven engineering methods: predictive maintenance, OEE tracking, and SCADA telemetry.',
    images: ['https://maskcontrols.com/images/industrial-automation-reduce-downtime-factory-output.jpg'],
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
      name: 'Reduce Factory Downtime with Automation',
      item: 'https://maskcontrols.com/blog/industrial-automation-reduce-downtime-factory-output/',
    },
  ],
};

const jsonLdArticle = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'How Industrial Automation Boosts Factory Output & Cuts Unplanned Downtime: An Engineering Blueprint',
  description: 'How industrial automation cuts factory downtime and boosts output. Proven engineering methods: predictive maintenance, OEE tracking, and SCADA telemetry.',
  image: 'https://maskcontrols.com/images/industrial-automation-reduce-downtime-factory-output.jpg',
  datePublished: '2026-11-17T10:00:00.000Z',
  dateModified: '2026-11-17T10:00:00.000Z',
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
    '@id': 'https://maskcontrols.com/blog/industrial-automation-reduce-downtime-factory-output/',
  },
};

const jsonLdFaq = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How does industrial automation directly reduce unplanned factory downtime?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Industrial automation reduces downtime by replacing manual visual checks with continuous automated sensor telemetry, predictive vibration and temperature monitoring, instant plain-text alarm diagnostics, and high-availability redundant PLC architectures that prevent single points of failure.',
      },
    },
    {
      '@type': 'Question',
      name: 'What typical OEE improvements can UK manufacturers expect after automation upgrades?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'UK manufacturing facilities upgrading from manual or semi-automated lines to coordinated PLC/SCADA systems typically see Overall Equipment Effectiveness (OEE) jump from 55% to 65% up to 80% to 88%, driven by eliminated micro-stops, automated product changeovers, and stabilized line throughput.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is predictive maintenance telemetry and how does it prevent motor burnouts?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Predictive maintenance utilizes IO-Link vibration sensors, winding RTDs, and variable frequency drive (VFD) current signature analysis. By detecting bearing raceway defects and thermal rise weeks before physical failure occurs, maintenance teams can schedule planned replacements during off-shifts.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does automated alarm rationalization improve operator response times?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'During a machine trip, legacy panels often generate hundreds of simultaneous cascade alarms (an alarm flood), overwhelming operators. Modern automation implements ISA-18.2 alarm rationalization, suppressing consequential secondary alarms and displaying only the primary root-cause failure with guided recovery instructions.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can automation be installed on brownfield machinery without replacing entire lines?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. MASK Control Systems specializes in brownfield modernization. We retrofit existing mechanical assets with modern control enclosures, smart sensors, high-efficiency VFDs, and Ethernet edge gateways, delivering modern OEE performance at a fraction of the cost of new mechanical lines.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the average payback period for downtime-reduction automation projects in the UK?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Depending on line speed and industry sector, most UK manufacturing plants achieve full return on investment (ROI) within 4 to 12 months simply through the value of recovered production hours and eliminated emergency callout costs.',
      },
    },
  ],
};

export default function IndustrialAutomationReduceDowntimePage() {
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
            <span className="text-white font-medium truncate">Reduce Factory Downtime</span>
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
                <Gauge className="w-3.5 h-3.5" />
                Operational OEE &amp; Productivity
              </span>
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                Downtime Reduction Blueprint
              </span>
            </div>

            {/* H1 Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.15] mb-6">
              How Industrial Automation Boosts Factory Output &amp; Cuts Unplanned Downtime: An Engineering Blueprint
            </h1>

            {/* Sub-headline */}
            <p className="text-lg sm:text-xl text-slate-300 font-light leading-relaxed max-w-4xl mb-8">
              Unplanned downtime drains thousands of pounds per hour from UK manufacturing plants. Discover 5 battle-tested automation engineering strategies that eliminate bottlenecks, implement predictive maintenance telemetry, and elevate Overall Equipment Effectiveness (OEE) above 85%.
            </p>

            {/* Meta Information Bar */}
            <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm text-slate-400 border-t border-white/10 pt-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#6DA7BF]" />
                <span>Published November 17, 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#6DA7BF]" />
                <span>13 min read</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#6DA7BF]" />
                <span>ISA-18.2 &amp; IEC 61508 Aligned</span>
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
              src="/images/industrial-automation-reduce-downtime-factory-output.jpg"
              alt="Industrial automation systems boosting factory output and reducing unplanned downtime in UK manufacturing"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070D16]/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 text-xs text-slate-300 font-light bg-black/60 backdrop-blur-md p-3.5 rounded-xl border border-white/10">
              Figure 1: High-throughput automated packaging line with real-time OEE digital dashboards, automated robotic handling, and precision motion synchronization.
            </div>
          </div>

          {/* Executive Summary Decision Box */}
          <div className="mb-14 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#0C121C] to-[#121B2A] border-2 border-[#6DA7BF]/40 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#6DA7BF]/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-6 h-6 text-[#6DA7BF]" />
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Executive Overview: The Financial Reality of Industrial Downtime
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-200 font-normal leading-relaxed mb-4">
              In modern competitive manufacturing, profitability is determined at the margins of machine availability and line synchronization. In sectors such as food and beverage, specialty chemical synthesis, high-speed cartoning, and automotive components, an unscheduled stoppage does not merely pause production; it triggers product spoilage, expensive manual clean-in-place (CIP) purges, missed dispatch deadlines, and contractual delay penalties.
            </p>
            <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
              Industrial automation is not merely about replacing human labour; it is an engineering discipline designed to eliminate variability. By deploying high-speed deterministic controllers, intelligent sensor telemetry, automated alarm rationalization, and redundant network architectures, UK plant managers can convert unpredictable firefighting into predictable, highly profitable production uptime.
            </p>
          </div>

          {/* Quick Navigation Anchor Box */}
          <div className="mb-14 p-6 sm:p-7 rounded-2xl bg-[#0C121C]/80 border border-white/10">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#6DA7BF] mb-4 flex items-center gap-2">
              <Workflow className="w-4 h-4 text-[#6DA7BF]" />
              Inside This Guide: 5 Strategic Engineering Pillars
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <a href="#pillar-1" className="p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-[#6DA7BF]/40 transition-colors flex items-center justify-between group">
                <span className="text-slate-200 group-hover:text-[#6DA7BF] font-medium">1. Eliminating Bottlenecks with Multi-Axis Coordination</span>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-[#6DA7BF] transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#pillar-2" className="p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-[#6DA7BF]/40 transition-colors flex items-center justify-between group">
                <span className="text-slate-200 group-hover:text-[#6DA7BF] font-medium">2. Predictive Maintenance Telemetry &amp; IO-Link</span>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-[#6DA7BF] transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#pillar-3" className="p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-[#6DA7BF]/40 transition-colors flex items-center justify-between group">
                <span className="text-slate-200 group-hover:text-[#6DA7BF] font-medium">3. Real-Time OEE Metrics &amp; Alarm Rationalization</span>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-[#6DA7BF] transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#pillar-4" className="p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-[#6DA7BF]/40 transition-colors flex items-center justify-between group">
                <span className="text-slate-200 group-hover:text-[#6DA7BF] font-medium">4. Rapid Fault Localization &amp; Web Diagnostics</span>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-[#6DA7BF] transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#pillar-5" className="p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-[#6DA7BF]/40 transition-colors flex items-center justify-between group md:col-span-2">
                <span className="text-slate-200 group-hover:text-[#6DA7BF] font-medium">5. High-Availability PLC Redundancy &amp; Ethernet Ring Topologies</span>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-[#6DA7BF] transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* -------------------------------------------------------------------
              PILLAR 1
              ------------------------------------------------------------------- */}
          <section id="pillar-1" className="mb-14 scroll-mt-20">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-9 h-9 rounded-xl bg-[#6DA7BF]/15 border border-[#6DA7BF]/30 text-[#6DA7BF] font-bold flex items-center justify-center text-base">
                1
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Eliminating Bottlenecks Through Coordinated Multi-Axis Control
              </h2>
            </div>

            <p className="text-slate-300 font-light leading-relaxed mb-6">
              A factory line is only as fast as its slowest mechanical transition. In unoptimized packaging, filling, or palletizing lines, micro-stoppages (stoppages under 2 minutes caused by conveyor misalignments, sensor chatter, or manual buffer overflows) account for up to 60% of lost production capacity over a single shift.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                <div className="flex items-center gap-2 font-bold text-rose-400 text-sm">
                  <AlertTriangle className="w-4 h-4" />
                  The Uncoordinated Legacy Line
                </div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Conveyors run at fixed speeds via basic contactors. Upstream machines flood downstream accumulation tables, triggering frequent stop-start stress on gearboxes, repeated can/bottle collisions, and constant operator intervention.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                <div className="flex items-center gap-2 font-bold text-emerald-400 text-sm">
                  <CheckCircle2 className="w-4 h-4" />
                  The Automated Coordinated Line
                </div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Dynamic Variable Frequency Drives (VFDs) communicate over PROFINET or EtherNet/IP with microsecond synchronization. Conveyor speeds automatically ramp up and down based on laser accumulation sensors, maintaining smooth laminar material flow and zero micro-collisions.
                </p>
              </div>
            </div>

            <p className="text-slate-300 font-light leading-relaxed">
              Explore how MASK Control Systems designs integrated motor control and conveyor synchronization into custom switchgear on our <Link href="/electrical-control-panel-design/" className="text-[#6DA7BF] hover:underline font-medium">Electrical Control Panel Design</Link> service page.
            </p>
          </section>

          {/* -------------------------------------------------------------------
              PILLAR 2
              ------------------------------------------------------------------- */}
          <section id="pillar-2" className="mb-14 scroll-mt-20">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-9 h-9 rounded-xl bg-[#6DA7BF]/15 border border-[#6DA7BF]/30 text-[#6DA7BF] font-bold flex items-center justify-center text-base">
                2
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Predictive Maintenance Telemetry: Shifting from Reactive to Proactive
              </h2>
            </div>

            <p className="text-slate-300 font-light leading-relaxed mb-6">
              Traditional preventive maintenance relies on calendar schedules or runtime hours. Technicians replace bearings or lubricate pumps regardless of whether the component requires attention, or worse, components seize unexpectedly midway through a critical production run.
            </p>

            <p className="text-slate-300 font-light leading-relaxed mb-6">
              Modern automation deploys <strong>IO-Link digital instrumentation</strong> and drive telemetry directly into the PLC processor to capture real-time mechanical health indicators:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="p-5 rounded-xl bg-[#0C121C] border border-white/10 text-center space-y-2">
                <div className="text-emerald-400 font-bold text-sm">Vibration Spectral Analysis</div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  High-frequency MEMS sensors on motor bearing housings detect micro-inch raceway spalling and imbalance up to 6 weeks before audible noise or physical failure.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-[#0C121C] border border-white/10 text-center space-y-2">
                <div className="text-emerald-400 font-bold text-sm">Motor Current Signature</div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Smart VFDs monitor subtle variations in stator current waveforms, flagging broken rotor bars, gearbox tooth wear, and pump cavitation during normal operation.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-[#0C121C] border border-white/10 text-center space-y-2">
                <div className="text-emerald-400 font-bold text-sm">Continuous Thermal Profiling</div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Contactless infrared and PT100 RTD sensors monitor terminal blocks, busbars, and winding insulation, alerting engineers to loose connections before an arc event develops.
                </p>
              </div>
            </div>

            <p className="text-slate-300 font-light leading-relaxed">
              By routing predictive telemetry into cloud SCADA dashboards, maintenance managers schedule component swaps during planned weekend sanitization windows, eliminating catastrophic midday breakdowns.
            </p>
          </section>

          {/* -------------------------------------------------------------------
              PILLAR 3
              ------------------------------------------------------------------- */}
          <section id="pillar-3" className="mb-14 scroll-mt-20">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-9 h-9 rounded-xl bg-[#6DA7BF]/15 border border-[#6DA7BF]/30 text-[#6DA7BF] font-bold flex items-center justify-center text-base">
                3
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Real-Time OEE Metrics &amp; Automated Alarm Rationalization
              </h2>
            </div>

            <p className="text-slate-300 font-light leading-relaxed mb-6">
              Overall Equipment Effectiveness (OEE) is the gold standard manufacturing metric, multiplying <strong>Availability</strong>, <strong>Performance</strong>, and <strong>Quality</strong>. In paper-based or unintegrated facilities, OEE is calculated manually at the end of the shift, reporting losses hours after they occurred.
            </p>

            <div className="p-6 sm:p-7 rounded-2xl bg-[#0C121C] border border-white/10 mb-6">
              <div className="flex items-center gap-2.5 text-white font-bold text-base sm:text-lg mb-3">
                <BellRing className="w-5 h-5 text-[#6DA7BF]" />
                Ending the Crisis of &quot;Alarm Floods&quot; Under ISA-18.2
              </div>
              <p className="text-slate-300 text-sm font-light leading-relaxed mb-4">
                When a downstream sealer trips on a legacy packaging line, upstream accumulators, checkweighers, and conveyors immediately fault in cascade, generating 150 alarms within 5 seconds. Operators face screen paralysis trying to decipher the root cause.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-4 rounded-xl bg-rose-500/[0.05] border border-rose-500/20 text-rose-300 space-y-1">
                  <span className="font-bold text-rose-400 block mb-1">Unmanaged Alarm Floods:</span>
                  <div>• 100+ alarms flashing simultaneously</div>
                  <div>• Operators silence horn without reading</div>
                  <div>• Root cause hidden behind secondary trips</div>
                  <div>• Extended MTTR (30 to 90 minutes)</div>
                </div>
                <div className="p-4 rounded-xl bg-emerald-500/[0.05] border border-emerald-500/20 text-emerald-300 space-y-1">
                  <span className="font-bold text-emerald-400 block mb-1">ISA-18.2 Rationalized Alarms:</span>
                  <div>• Suppressed secondary cascade alarms</div>
                  <div>• Flashing red primary root cause display</div>
                  <div>• Step-by-step graphical recovery prompt</div>
                  <div>• Rapid MTTR recovery (under 4 minutes)</div>
                </div>
              </div>
            </div>

            <p className="text-slate-300 font-light leading-relaxed">
              Explore how MASK Control Systems implements modern supervisory control via our dedicated <Link href="/systems-integration/" className="text-[#6DA7BF] hover:underline font-medium">Systems Integration</Link> and SCADA development capabilities.
            </p>
          </section>

          {/* -------------------------------------------------------------------
              PILLAR 4
              ------------------------------------------------------------------- */}
          <section id="pillar-4" className="mb-14 scroll-mt-20">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-9 h-9 rounded-xl bg-[#6DA7BF]/15 border border-[#6DA7BF]/30 text-[#6DA7BF] font-bold flex items-center justify-center text-base">
                4
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Rapid Fault Localization &amp; Web-Based Controller Diagnostics
              </h2>
            </div>

            <p className="text-slate-300 font-light leading-relaxed mb-6">
              When a machine trips, Mean Time to Repair (MTTR) is divided into two distinct phases: <strong>Time to Diagnose</strong> (typically 80% of total outage duration) and <strong>Time to Fix</strong> (20%).
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                <div className="flex items-center gap-2 font-bold text-white text-sm">
                  <Cpu className="w-4 h-4 text-[#6DA7BF]" />
                  Embedded Web Server Diagnostics
                </div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Modern controllers (Siemens S7-1500, Allen-Bradley GuardLogix) host secure HTTPS web servers. Technicians connect via standard tablet or mobile browser to view live hardware backplane LED states and physical terminal voltages without opening enclosure doors.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                <div className="flex items-center gap-2 font-bold text-white text-sm">
                  <Network className="w-4 h-4 text-[#6DA7BF]" />
                  Secure Remote VPN Telemetry
                </div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Through hardened industrial cellular routers and encrypted VPN tunnels, MASK Control Systems senior automation engineers connect to your plant network within minutes of a callout, diagnosing complex interlock traps without travel delays.
                </p>
              </div>
            </div>

            <p className="text-slate-300 font-light leading-relaxed">
              Discover how remote diagnostics protect continuous manufacturing facilities via our <Link href="/remote-monitoring/" className="text-[#6DA7BF] hover:underline font-medium">Remote Monitoring Solutions</Link>.
            </p>
          </section>

          {/* -------------------------------------------------------------------
              PILLAR 5
              ------------------------------------------------------------------- */}
          <section id="pillar-5" className="mb-14 scroll-mt-20">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-9 h-9 rounded-xl bg-[#6DA7BF]/15 border border-[#6DA7BF]/30 text-[#6DA7BF] font-bold flex items-center justify-center text-base">
                5
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                High-Availability Redundancy &amp; Ethernet Ring Topologies
              </h2>
            </div>

            <p className="text-slate-300 font-light leading-relaxed mb-6">
              In continuous 24/7 processing environments (e.g. municipal water treatment, chemical batching, automated cold storage), single points of electrical failure cannot be tolerated. Modern industrial network engineering employs high-availability architectures:
            </p>

            <div className="space-y-4 mb-6">
              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-[#6DA7BF]/20 text-[#6DA7BF] font-bold flex items-center justify-center shrink-0 mt-0.5 text-xs">
                  A
                </div>
                <div>
                  <h3 className="text-base font-bold text-white mb-1">Device Level Ring (DLR) &amp; MRP Ring Topologies</h3>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    By wiring field Ethernet devices in a closed physical ring under Media Redundancy Protocol (MRP) or EtherNet/IP DLR, a severed Cat6 cable or broken fiber strand automatically switches communication direction in under 10 milliseconds, preventing line stoppages.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-[#6DA7BF]/20 text-[#6DA7BF] font-bold flex items-center justify-center shrink-0 mt-0.5 text-xs">
                  B
                </div>
                <div>
                  <h3 className="text-base font-bold text-white mb-1">Hot-Standby Dual Processor Synchronization</h3>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Critical utilities run dual redundant PLC processors (e.g. Siemens S7-1500R/H or ControlLogix Redundancy) linked via high-speed dedicated fiber optic cables. If the primary processor suffers a power failure, the secondary processor assumes bumpless control in zero clock cycles.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* -------------------------------------------------------------------
              ROI & PAYBACK MATRIX TABLE
              ------------------------------------------------------------------- */}
          <section className="mb-14 scroll-mt-20">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-4 flex items-center gap-3">
              <Calculator className="w-6 h-6 text-[#6DA7BF]" />
              Downtime Cost Analysis &amp; Automation Payback Matrix
            </h2>
            <p className="text-slate-300 font-light leading-relaxed mb-6">
              Calculating the financial return of downtime-reduction automation in typical UK manufacturing sectors:
            </p>

            <div className="overflow-x-auto rounded-2xl border border-white/10 shadow-2xl mb-4 bg-[#0C121C]">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.03] text-xs font-mono uppercase tracking-wider text-slate-200">
                    <th className="p-4 sm:p-5">Manufacturing Sector</th>
                    <th className="p-4 sm:p-5 text-rose-300">Avg Cost of Downtime / Hr</th>
                    <th className="p-4 sm:p-5 text-emerald-300">Automation Intervention</th>
                    <th className="p-4 sm:p-5 text-white">Estimated Payback Period</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-300 font-light">
                  <tr>
                    <td className="p-4 sm:p-5 font-semibold text-white">High-Speed Bottling &amp; Canning</td>
                    <td className="p-4 sm:p-5 text-rose-300">£12,000 to £35,000</td>
                    <td className="p-4 sm:p-5 text-emerald-300">Conveyor dynamic VFD synchronization &amp; accumulation control</td>
                    <td className="p-4 sm:p-5 font-bold text-emerald-400">3 to 6 Months</td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-semibold text-white">Automotive Tier-2 Sub-Assembly</td>
                    <td className="p-4 sm:p-5 text-rose-300">£25,000 to £70,000</td>
                    <td className="p-4 sm:p-5 text-emerald-300">Legacy SLC 500 PLC migration &amp; CIP safety integration</td>
                    <td className="p-4 sm:p-5 font-bold text-emerald-400">4 to 8 Months</td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-semibold text-white">Continuous Polymer Extrusion</td>
                    <td className="p-4 sm:p-5 text-rose-300">£18,000 to £45,000</td>
                    <td className="p-4 sm:p-5 text-emerald-300">Predictive motor vibration telemetry &amp; temperature regulation</td>
                    <td className="p-4 sm:p-5 font-bold text-emerald-400">5 to 9 Months</td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-semibold text-white">Commercial Bakery &amp; Confectionery</td>
                    <td className="p-4 sm:p-5 text-rose-300">£10,000 to £28,000</td>
                    <td className="p-4 sm:p-5 text-emerald-300">ISA-18.2 alarm rationalization &amp; automated CIP sequencing</td>
                    <td className="p-4 sm:p-5 font-bold text-emerald-400">4 to 7 Months</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-xs text-slate-400 font-light italic">
              Table 1: Economic payback analysis demonstrating capital recovery through prevented unscheduled outages.
            </p>
          </section>

          {/* -------------------------------------------------------------------
              COLLAPSIBLE FAQS (GROUP-OPEN ROTATING CHEVRON)
              ------------------------------------------------------------------- */}
          <section className="mb-14 scroll-mt-20">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-6 flex items-center gap-3">
              <HelpCircle className="w-6 h-6 text-[#6DA7BF]" />
              Frequently Asked Questions: Automation Downtime Mitigation
            </h2>

            <div className="space-y-4">
              <details className="group rounded-2xl border border-white/10 bg-[#0C121C]/60 p-6 transition-all duration-300 hover:border-white/20 open:bg-[#0C121C] open:border-[#6DA7BF]/40">
                <summary className="flex cursor-pointer items-center justify-between font-bold text-white list-none text-base sm:text-lg">
                  <span>How does industrial automation directly reduce unplanned factory downtime?</span>
                  <ChevronDown className="w-5 h-5 text-[#6DA7BF] transition-transform duration-300 group-open:rotate-180 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  Industrial automation reduces downtime by replacing manual visual checks with continuous automated sensor telemetry, predictive vibration and temperature monitoring, instant plain-text alarm diagnostics, and high-availability redundant PLC architectures that prevent single points of failure.
                </div>
              </details>

              <details className="group rounded-2xl border border-white/10 bg-[#0C121C]/60 p-6 transition-all duration-300 hover:border-white/20 open:bg-[#0C121C] open:border-[#6DA7BF]/40">
                <summary className="flex cursor-pointer items-center justify-between font-bold text-white list-none text-base sm:text-lg">
                  <span>What typical OEE improvements can UK manufacturers expect after automation upgrades?</span>
                  <ChevronDown className="w-5 h-5 text-[#6DA7BF] transition-transform duration-300 group-open:rotate-180 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  UK manufacturing facilities upgrading from manual or semi-automated lines to coordinated PLC/SCADA systems typically see Overall Equipment Effectiveness (OEE) jump from 55% to 65% up to 80% to 88%, driven by eliminated micro-stops, automated product changeovers, and stabilized line throughput.
                </div>
              </details>

              <details className="group rounded-2xl border border-white/10 bg-[#0C121C]/60 p-6 transition-all duration-300 hover:border-white/20 open:bg-[#0C121C] open:border-[#6DA7BF]/40">
                <summary className="flex cursor-pointer items-center justify-between font-bold text-white list-none text-base sm:text-lg">
                  <span>What is predictive maintenance telemetry and how does it prevent motor burnouts?</span>
                  <ChevronDown className="w-5 h-5 text-[#6DA7BF] transition-transform duration-300 group-open:rotate-180 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  Predictive maintenance utilizes IO-Link vibration sensors, winding RTDs, and variable frequency drive (VFD) current signature analysis. By detecting bearing raceway defects and thermal rise weeks before physical failure occurs, maintenance teams can schedule planned replacements during off-shifts.
                </div>
              </details>

              <details className="group rounded-2xl border border-white/10 bg-[#0C121C]/60 p-6 transition-all duration-300 hover:border-white/20 open:bg-[#0C121C] open:border-[#6DA7BF]/40">
                <summary className="flex cursor-pointer items-center justify-between font-bold text-white list-none text-base sm:text-lg">
                  <span>How does automated alarm rationalization improve operator response times?</span>
                  <ChevronDown className="w-5 h-5 text-[#6DA7BF] transition-transform duration-300 group-open:rotate-180 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  During a machine trip, legacy panels often generate hundreds of simultaneous cascade alarms (an alarm flood), overwhelming operators. Modern automation implements ISA-18.2 alarm rationalization, suppressing consequential secondary alarms and displaying only the primary root-cause failure with guided recovery instructions.
                </div>
              </details>

              <details className="group rounded-2xl border border-white/10 bg-[#0C121C]/60 p-6 transition-all duration-300 hover:border-white/20 open:bg-[#0C121C] open:border-[#6DA7BF]/40">
                <summary className="flex cursor-pointer items-center justify-between font-bold text-white list-none text-base sm:text-lg">
                  <span>Can automation be installed on brownfield machinery without replacing entire lines?</span>
                  <ChevronDown className="w-5 h-5 text-[#6DA7BF] transition-transform duration-300 group-open:rotate-180 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  Yes. MASK Control Systems specializes in brownfield modernization. We retrofit existing mechanical assets with modern control enclosures, smart sensors, high-efficiency VFDs, and Ethernet edge gateways, delivering modern OEE performance at a fraction of the cost of new mechanical lines.
                </div>
              </details>

              <details className="group rounded-2xl border border-white/10 bg-[#0C121C]/60 p-6 transition-all duration-300 hover:border-white/20 open:bg-[#0C121C] open:border-[#6DA7BF]/40">
                <summary className="flex cursor-pointer items-center justify-between font-bold text-white list-none text-base sm:text-lg">
                  <span>What is the average payback period for downtime-reduction automation projects in the UK?</span>
                  <ChevronDown className="w-5 h-5 text-[#6DA7BF] transition-transform duration-300 group-open:rotate-180 shrink-0 ml-4" />
                </summary>
                <div className="mt-4 pt-4 border-t border-white/10 text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  Depending on line speed and industry sector, most UK manufacturing plants achieve full return on investment (ROI) within 4 to 12 months simply through the value of recovered production hours and eliminated emergency callout costs.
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
                <TrendingUp className="w-4 h-4" />
                Maximize Production Availability &amp; OEE
              </span>
              
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                Eliminate Costly Factory Downtime with MASK Control Systems
              </h2>
              
              <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
                Stop losing valuable production hours to avoidable machinery trips and obsolete controls. Speak directly with our UK automation engineers to schedule an on-site line throughput and OEE audit.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                <Link
                  href="/contact/"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#6DA7BF] hover:bg-[#5b95ac] text-[#070D16] font-bold text-sm tracking-wide transition-all shadow-lg shadow-[#6DA7BF]/20 hover:scale-[1.02]"
                >
                  Book an On-Site OEE &amp; Automation Audit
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
                  ISA-18.2 Alarm Design
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Predictive IO-Link Telemetry
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Guaranteed Payback Under 12 Mo
                </span>
              </div>
            </div>
          </section>

        </div>
      </main>
    </>
  );
}
