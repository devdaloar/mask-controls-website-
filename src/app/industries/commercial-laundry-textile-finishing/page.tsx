import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ShieldAlert,
  Cpu,
  Layers,
  Activity,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Phone,
  Mail,
  ChevronDown,
  Gauge,
  Factory,
  Cog,
  Wrench,
  Binary,
  Workflow,
  Sparkles,
  BarChart3,
  Zap,
  RotateCw,
  FileCheck2,
  ShieldCheck,
  RefreshCw,
  Check,
  X,
  HelpCircle,
  Clock,
  Building2,
  Boxes,
  Sliders,
  Scale,
  Droplets,
  Waves,
  Timer,
  Shirt,
  Wind,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'Commercial Laundry Automation UK | MASK Controls',
  description: 'Continuous tunnel batch washers, automated rail bag sorting, stenter frame controls, and BS EN ISO 10472 safety for UK industrial laundry facilities.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/commercial-laundry-textile-finishing/',
  },
  openGraph: {
    title: 'Commercial Laundry Automation UK | MASK Controls',
    description: 'Continuous tunnel batch washers, automated rail bag sorting, stenter frame controls, and BS EN ISO 10472 safety for UK industrial laundry facilities.',
    url: 'https://maskcontrols.com/industries/commercial-laundry-textile-finishing/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/commercial-laundry-textile-finishing.jpg',
        width: 1200,
        height: 675,
        alt: 'High-speed commercial continuous batch tunnel washer and automated overhead rail bag sorting system',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Commercial Laundry Automation UK | MASK Controls',
    description: 'Continuous tunnel batch washers, automated rail bag sorting, stenter frame controls, and BS EN ISO 10472 safety for UK industrial laundry facilities.',
    images: ['https://maskcontrols.com/images/commercial-laundry-textile-finishing.jpg'],
  },
};

/* =========================================================================
   STRUCTURED DATA (JSON-LD)
   ========================================================================= */
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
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
          name: 'Industries',
          item: 'https://maskcontrols.com/industries/',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Systems Integration',
          item: 'https://maskcontrols.com/systems-integration/',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Commercial Laundry & Textile Finishing',
          item: 'https://maskcontrols.com/industries/commercial-laundry-textile-finishing/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/commercial-laundry-textile-finishing/#service',
      name: 'Commercial Laundry & Textile Finishing Automation',
      provider: {
        '@type': 'EngineeringService',
        name: 'MASK Control Systems Ltd',
        url: 'https://maskcontrols.com/',
        telephone: '+44 7412 999343',
        email: 'sales@maskcontrols.com',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Unit 11, Simmonds Place, Kingsmill Industrial Estate, Saunders Way',
          addressLocality: 'Cullompton',
          addressRegion: 'Devon',
          postalCode: 'EX15 1BS',
          addressCountry: 'GB',
        },
      },
      serviceType: 'Continuous Batch Tunnel Washer Controls, Overhead Rail Bag Sorting & Flatwork Ironer Automation',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Commercial Laundry Automation Engineering Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Continuous Batch Washer (CBW) Multi-Chamber Temperature & Water Recycling Automation',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Automated Overhead Monorail Sling / Bag Storage, Sorting & RFID Tracking Systems',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'High-Speed Multi-Roll Chest Ironers, Feeders, Cross-Folders & Robotic Stackers',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Textile Stenter Frames, Weft Straightening & Chemical Dosing Manifold Integration',
            },
          },
        ],
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How does continuous batch tunnel washer automation reduce water and energy consumption?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Our automation architecture subdivides the continuous batch washer into 10 to 18 distinct counter-current compartments. Fresh rinse water enters at the clean discharge end and cascades backwards to wash increasingly dirty linen before feeding pre-wash chambers. Integrated plate heat exchangers capture thermal energy from wastewater drains to preheat incoming water, slashing thermal energy use by up to 40% and cutting fresh water consumption below 4.5 litres per kilogram of processed linen.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do automated overhead sling bag systems track and sort laundry without operator error?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We deploy motorized overhead monorail transport systems equipped with RFID transponders and barcode readers at load stations. Each 50 kg to 100 kg sling bag is dynamically routed across pneumatic track switch points, storage loops, and weigh-stations. The supervisory control system dispatches sorted categories (hospitality, NHS healthcare, workwear) directly to designated tunnel washer hopper pockets on demand.',
          },
        },
        {
          '@type': 'Question',
          name: 'What controls prevent linen jamming and tearing across high-speed flatwork ironer lines?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We synchronize multi-axis servo drives between vacuum spread-feeder tables, heated chest ironer rolls, and automated cross-folders via Profinet IRT. Optical edge-detection arrays and non-contact infrared moisture sensors dynamically modulate ironer roll speed relative to incoming moisture content, while automatic reject diverters reject stained or torn linen without slowing production.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does MASK ensure strict biocontamination standards (RABC) for healthcare linen?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'For NHS healthcare and cleanroom laundry operations, our control software implements BS EN 14065 Risk Analysis and Biocontamination Control (RABC) and HTM 01-04 compliance. Thermal disinfection holds linen at verified temperature-time plateaus (e.g., 71 degrees Celsius for 3 minutes or 65 degrees Celsius for 10 minutes) with tamper-evident batch logs recording exact thermal profiles and chemical disinfectant titration.',
          },
        },
        {
          '@type': 'Question',
          name: 'What functional safety standards govern commercial laundry and textile finishing machinery?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'All installations comply strictly with BS EN ISO 10472 (Safety requirements for industrial laundry machinery, Parts 1 through 6) and BS EN ISO 13849-1 Cat 4 / PLe. We engineer finger-guard safety trip bars on ironer inlets, interlocked safety light curtains on extraction presses, pneumatic emergency dump valves, and grab-wire emergency stop cords along entire overhead bag rail corridors.',
          },
        },
      ],
    },
  ],
};

export default function CommercialLaundryTextileFinishingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* =========================================
          HERO SECTION (ENTERPRISE B2B ARCHITECTURE)
      ========================================= */}
      <section className="relative bg-[#070D16] text-white pt-28 pb-20 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src="/images/commercial-laundry-textile-finishing.jpg"
            alt="High-speed commercial continuous batch tunnel washer and automated overhead rail bag sorting system"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070D16] via-[#070D16]/90 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                <Shirt className="w-3.5 h-3.5 text-cyan-400" />
                <span>Commercial Laundry &bull; Tunnel Washers &amp; Overhead Rail Automation</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
                Commercial Laundry &amp; Textile Finishing Automation Systems
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-[#6DA7BF]" />
                  15 min read
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  BS EN ISO 10472 &amp; BS EN 14065 RABC
                </span>
                <span className="flex items-center gap-1.5">
                  <Droplets className="w-4 h-4 text-cyan-400" />
                  &lt; 4.5 L/kg Water Consumption
                </span>
              </div>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
                Turnkey process automation, control panels, and supervisory SCADA for high-volume commercial laundries, healthcare linen plants, and textile finishing mills across the UK. Continuous batch tunnel washers (CBW), automated overhead monorail sling sorting, high-tonnage hydraulic cake presses, flatwork ironer synchronization, and BS EN 14065 thermal disinfection auditing.
              </p>

              {/* 4 KPI Metric Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-white tracking-tight">2,000 kg/h</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Tunnel Output</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-cyan-400 tracking-tight">&lt; 4.5 L/kg</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Water Efficiency</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-emerald-400 tracking-tight">40% Recov.</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Thermal Energy</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-[#6DA7BF] tracking-tight">Cat 4 / PLe</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Machine Safety</div>
                </div>
              </div>

              {/* Action CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <Link
                  href="/contact/"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#6DA7BF] text-[#070D16] font-bold text-sm hover:bg-[#89bdd2] transition-colors shadow-lg shadow-[#6DA7BF]/20"
                >
                  <span>Request Technical Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:+447412999343"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-white/20 bg-white/[0.05] text-white font-semibold text-sm hover:bg-white/10 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#6DA7BF]" />
                  <span>Call Lead Engineer: +44 7412 999343</span>
                </a>
              </div>
            </div>

            {/* Right Engineering Specs Floating Card */}
            <div className="lg:col-span-4">
              <div className="bg-[#0D1522]/90 border border-white/15 rounded-2xl p-6 backdrop-blur-md shadow-2xl relative">
                <div className="flex items-center gap-2 text-cyan-400 mb-4 pb-3 border-b border-white/10">
                  <Cog className="w-5 h-5" />
                  <h3 className="font-bold text-sm tracking-wide text-white uppercase">
                    Engineering Specifications
                  </h3>
                </div>

                <dl className="space-y-3.5 text-xs">
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Safety Standard:</dt>
                    <dd className="text-white font-mono font-semibold">BS EN ISO 10472 / ISO 13849-1</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Safety Integrity:</dt>
                    <dd className="text-emerald-400 font-mono font-semibold">Cat 4 / PLe Functional Safety</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Tunnel Washer Size:</dt>
                    <dd className="text-cyan-400 font-mono font-semibold">10 to 18 Compartments CBW</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Bag Rail Intralogistics:</dt>
                    <dd className="text-white font-mono font-semibold">Overhead Monorail RFID Track</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Water Consumption:</dt>
                    <dd className="text-cyan-400 font-mono font-semibold">&lt; 4.5 Litres / kg Linen</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Healthcare Hygiene:</dt>
                    <dd className="text-emerald-400 font-mono font-semibold">BS EN 14065 RABC / HTM 01-04</dd>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <dt className="text-slate-400 font-medium">Fieldbus / Telemetry:</dt>
                    <dd className="text-white font-mono font-semibold">Profinet, Ethernet/IP, OPC UA</dd>
                  </div>
                </dl>

                <div className="mt-6 pt-4 border-t border-white/10 text-center">
                  <Link
                    href="/systems-integration/"
                    className="inline-flex items-center gap-1.5 text-xs text-[#6DA7BF] hover:underline font-semibold"
                  >
                    <span>Part of Systems Integration Hub</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 1: CORE TECHNICAL CAPABILITIES
      ========================================= */}
      <section className="py-20 bg-[#0B121E] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#6DA7BF] mb-3">
              Industrial Laundry Engineering
            </h2>
            <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              End-to-End Automation for Commercial Laundries &amp; Textile Processing
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              From automated overhead sling sorting and continuous batch tunnel washing to high-speed ironing, automatic garment folding, and biocontamination disinfection validation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-cyan-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
                <RotateCw className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Continuous Batch Tunnel Washers (CBW) &amp; Extraction Presses
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Automated multi-chamber tunnel batch washers executing counter-current water recycling. Synchronized high-tonnage hydraulic extraction presses (up to 50 bar) dewater linen cakes in 90 to 120 seconds, transferring directly to automated shuttle batch dryers.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>Up to 2,000 kg/hr throughput per tunnel washer</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>Independent temperature zoning (60 &deg;C to 85 &deg;C)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>Hydraulic press cake transfer shuttle coordination</span>
                </li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-blue-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                <Boxes className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Overhead Monorail Bag Rail Sorting &amp; RFID Tracking
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Pneumatically switched overhead sling storage networks dispatching 50 kg to 100 kg bags automatically. Integrated RFID transponders and optical scanners categorize linen types, customer accounts, and soiled weight profiles to balance washer loading.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                  <span>Zero floor forklift or manual cart congestion</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                  <span>Automated load hopper drop-station sequencing</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                  <span>Anti-collision optical buffer track spacing</span>
                </li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-[#6DA7BF]/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-[#6DA7BF]/10 border border-[#6DA7BF]/20 flex items-center justify-center text-[#6DA7BF] mb-6 group-hover:scale-110 transition-transform">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Multi-Roll Flatwork Ironers &amp; Automated Folders
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                High-speed chest ironers with electronic servo tension synchronization connecting spread-feeder tables, ironer rolls, and automated lateral/cross-folders. Non-contact moisture sensing dynamically modulates drive speeds to eliminate damp spots.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] flex-shrink-0" />
                  <span>Up to 1,200 large sheets per hour finishing rate</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] flex-shrink-0" />
                  <span>Automatic stained/torn linen bypass reject gates</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] flex-shrink-0" />
                  <span>Robotic bundle stacking and strapping conveyor feed</span>
                </li>
              </ul>
            </div>

            {/* Card 4 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-teal-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 mb-6 group-hover:scale-110 transition-transform">
                <Droplets className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Water Recycling &amp; Thermal Energy Recovery Skids
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Counter-current wash water filtration and multi-pass shell-and-tube or plate heat exchangers reclaiming latent thermal energy from wastewater drains. Preheats incoming cold mains water, reducing fresh boiler steam requirements by up to 40%.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 flex-shrink-0" />
                  <span>Water consumption slashed below 4.5 L/kg linen</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 flex-shrink-0" />
                  <span>Automated backwashing lint screen filtration</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 flex-shrink-0" />
                  <span>Thermal energy capture lowers plant boiler load</span>
                </li>
              </ul>
            </div>

            {/* Card 5 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-purple-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
                <Wind className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Textile Stenter Frames &amp; Weft Straightening
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Multi-zone continuous textile finishing stenter frames. Closed-loop circulating air temperature PID control (up to 220 &deg;C), optical fabric edge-guiding, automatic weft straighteners, and moisture-controlled exhaust air volume damper modulation.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                  <span>Optical fabric edge-tracking with servo width adjusting</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                  <span>Closed-loop residual moisture drying regulation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                  <span>Automated chemical padder immersion level control</span>
                </li>
              </ul>
            </div>

            {/* Card 6 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-red-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                BS EN ISO 10472 &amp; Healthcare RABC Validation
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Certified machine safety adhering to BS EN ISO 10472 Parts 1 through 6, paired with BS EN 14065 Risk Analysis and Biocontamination Control (RABC) compliance for NHS healthcare linen processing. Tamper-evident thermal disinfection time-temperature logging.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                  <span>Finger-guard safety interlocks on ironer nip entries</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                  <span>Thermal disinfection audit logging (71 &deg;C for 3 min)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                  <span>Emergency grab-wire cords along overhead monorail tracks</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 2: CONTROL PLATFORMS & HARDWARE
      ========================================= */}
      <section className="py-20 bg-[#070D16] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/[0.05] border border-white/10 text-xs font-mono text-cyan-400">
                <Cpu className="w-3.5 h-3.5" />
                <span>Heavy Duty Washroom Automation</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                Moisture-Resistant Hardware Built for Extreme Humidity
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Industrial laundry wash floors operate in continuous high humidity, elevated steam temperatures, and airborne lint dust. We build IP66 Grade 304 and 316 stainless steel control enclosures with sealed positive-pressure cooling and fieldbus networks connecting wash tunnels, presses, and finishing lines.
              </p>
              <div className="space-y-3.5 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white text-sm block">Siemens S7-1500 &amp; ET 200SP Remote I/O</strong>
                    <span className="text-slate-400 text-xs">High-speed Profinet communication orchestrating multi-chamber tunnel batch transfers and chemical dosing manifolds.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white text-sm block">Rockwell GuardLogix 5580 &amp; Kinetix 5700</strong>
                    <span className="text-slate-400 text-xs">Deterministic CIP Motion and integrated safety across high-speed flatwork ironers, feeders, and cross-folders.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white text-sm block">Endress+Hauser &amp; Prominent Chemical Dosing</strong>
                    <span className="text-slate-400 text-xs">Electromagnetic flow meters and precision peristaltic dosing pumps delivering exact micro-volumes of detergents and souring agents.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-[#0B121E] border border-white/15 rounded-2xl p-7 shadow-xl">
                <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                  <Binary className="w-4 h-4 text-[#6DA7BF]" />
                  <span>Laundry Automation Technical Specifications</span>
                </h3>
                <div className="space-y-3 text-xs">
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Tunnel Washer Output</div>
                      <div className="text-slate-400 text-[11px]">Continuous batch processing rate</div>
                    </div>
                    <span className="font-mono text-cyan-400 font-medium">1,200 to 2,000 kg / hr</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Water Consumption Target</div>
                      <div className="text-slate-400 text-[11px]">Counter-current recycling ratio</div>
                    </div>
                    <span className="font-mono text-emerald-400 font-medium">&lt; 4.5 Litres / kg Linen</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Extraction Press Pressure</div>
                      <div className="text-slate-400 text-[11px]">Hydraulic cake dewatering ram</div>
                    </div>
                    <span className="font-mono text-cyan-400 font-medium">Up to 50 Bar Proportional</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Biocontamination Compliance</div>
                      <div className="text-slate-400 text-[11px]">NHS healthcare laundry standard</div>
                    </div>
                    <span className="font-mono text-emerald-400 font-medium">BS EN 14065 RABC / HTM 01-04</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Control Panel Ingress Protection</div>
                      <div className="text-slate-400 text-[11px]">Washroom moisture &amp; lint barrier</div>
                    </div>
                    <span className="font-mono text-white font-medium">Grade 304 Stainless IP66 Sealed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 3: ARCHITECTURE COMPARISON TABLE
      ========================================= */}
      <section className="py-20 bg-[#0B121E] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#6DA7BF] mb-3">
              Performance Benchmark
            </h2>
            <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Continuous Batch Tunnel Washer vs Standalone Washer-Extractors
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              Why high-capacity UK healthcare, hospitality, and workwear laundry plants are migrating from manual washer-extractors to fully automated continuous tunnel systems.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/15 bg-white/[0.02]">
                  <th className="py-4 px-4 font-bold text-white uppercase tracking-wider">Operational Parameter</th>
                  <th className="py-4 px-4 font-bold text-red-400 uppercase tracking-wider">Standalone Washer-Extractors</th>
                  <th className="py-4 px-4 font-bold text-cyan-400 uppercase tracking-wider">MASK Automated Continuous Tunnel Washer</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Water Consumption</td>
                  <td className="py-4 px-4 text-slate-400">12 to 18 Litres per kilogram of linen (single-fill drain cycles)</td>
                  <td className="py-4 px-4 text-cyan-300 font-semibold">&lt; 4.5 Litres per kilogram of linen (continuous counter-current reuse)</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Thermal Energy Requirement</td>
                  <td className="py-4 px-4 text-slate-400">High; hot rinse water is discarded straight to the drain without heat recovery</td>
                  <td className="py-4 px-4 text-cyan-300 font-semibold">40% reduction (plate heat exchangers preheat fresh water from drain heat)</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Labor &amp; Material Handling</td>
                  <td className="py-4 px-4 text-slate-400">Heavy manual loading/unloading of individual drums; forklift trolley clutter</td>
                  <td className="py-4 px-4 text-cyan-300 font-semibold">Automated overhead monorail bag dispatch; zero manual linen hauling</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Throughput &amp; Cycle Consistency</td>
                  <td className="py-4 px-4 text-slate-400">45 to 60 minute batch cycles prone to operator delays between loads</td>
                  <td className="py-4 px-4 text-cyan-300 font-semibold">Deterministic 90 to 120 second cake transfers delivering continuous flow</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Disinfection Audit Verification</td>
                  <td className="py-4 px-4 text-slate-400">Manual log sheets with potential operator recording errors</td>
                  <td className="py-4 px-4 text-cyan-300 font-semibold">Automated BS EN 14065 RABC &amp; HTM 01-04 digital time-temperature audit logs</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Chemical Dosing Precision</td>
                  <td className="py-4 px-4 text-slate-400">Manual chemical cup pouring or basic timer pumps with dosing drift</td>
                  <td className="py-4 px-4 text-cyan-300 font-semibold">Electromagnetic flow meter feedback delivering milliliter-accurate dosing</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 4: TECHNICAL FAQS
      ========================================= */}
      <section className="py-20 bg-[#070D16] text-white border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#6DA7BF] mb-3">
              Engineering Knowledge Base
            </h2>
            <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Commercial Laundry &amp; Textile Automation FAQs
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              Technical answers regarding tunnel washers, overhead bag rails, flatwork ironers, and healthcare RABC compliance.
            </p>
          </div>

          <div className="space-y-6">
            {/* FAQ 1 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>How does continuous batch tunnel washer automation reduce water and energy consumption?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Our automation architecture subdivides the continuous batch washer into 10 to 18 distinct counter-current compartments. Fresh rinse water enters at the clean discharge end and cascades backwards to wash increasingly dirty linen before feeding pre-wash chambers. Integrated plate heat exchangers capture thermal energy from wastewater drains to preheat incoming water, slashing thermal energy use by up to 40% and cutting fresh water consumption below 4.5 litres per kilogram of processed linen.
              </p>
            </div>

            {/* FAQ 2 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>How do automated overhead sling bag systems track and sort laundry without operator error?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                We deploy motorized overhead monorail transport systems equipped with RFID transponders and barcode readers at load stations. Each 50 kg to 100 kg sling bag is dynamically routed across pneumatic track switch points, storage loops, and weigh-stations. The supervisory control system dispatches sorted categories (hospitality, NHS healthcare, workwear) directly to designated tunnel washer hopper pockets on demand.
              </p>
            </div>

            {/* FAQ 3 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>What controls prevent linen jamming and tearing across high-speed flatwork ironer lines?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                We synchronize multi-axis servo drives between vacuum spread-feeder tables, heated chest ironer rolls, and automated cross-folders via Profinet IRT. Optical edge-detection arrays and non-contact infrared moisture sensors dynamically modulate ironer roll speed relative to incoming moisture content, while automatic reject diverters reject stained or torn linen without slowing production.
              </p>
            </div>

            {/* FAQ 4 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>How does MASK ensure strict biocontamination standards (RABC) for healthcare linen?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                For NHS healthcare and cleanroom laundry operations, our control software implements BS EN 14065 Risk Analysis and Biocontamination Control (RABC) and HTM 01-04 compliance. Thermal disinfection holds linen at verified temperature-time plateaus (e.g., 71 degrees Celsius for 3 minutes or 65 degrees Celsius for 10 minutes) with tamper-evident batch logs recording exact thermal profiles and chemical disinfectant titration.
              </p>
            </div>

            {/* FAQ 5 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>What functional safety standards govern commercial laundry and textile finishing machinery?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                All installations comply strictly with BS EN ISO 10472 (Safety requirements for industrial laundry machinery, Parts 1 through 6) and BS EN ISO 13849-1 Cat 4 / PLe. We engineer finger-guard safety trip bars on ironer inlets, interlocked safety light curtains on extraction presses, pneumatic emergency dump valves, and grab-wire emergency stop cords along entire overhead bag rail corridors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 5: BOTTOM CALL TO ACTION
      ========================================= */}
      <section className="py-20 bg-[#0B121E] text-white border-t border-white/10 relative overflow-hidden">
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            Transform Your Washroom with High-Efficiency Automation
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Speak directly with our senior industrial laundry and textile automation engineers to evaluate tunnel washer retrofits, overhead bag rail sorting, or flatwork ironer synchronization.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/contact/"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-[#6DA7BF] text-[#070D16] font-bold text-base hover:bg-[#89bdd2] transition-colors shadow-lg shadow-[#6DA7BF]/20"
            >
              <span>Request Technical Consultation</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="tel:+447412999343"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border border-white/20 bg-white/[0.05] text-white font-semibold text-base hover:bg-white/10 transition-colors"
            >
              <Phone className="w-5 h-5 text-[#6DA7BF]" />
              <span>Call Lead Engineer: +44 7412 999343</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-mono pt-4">
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#6DA7BF]" />
              24/7 UK Engineering Support
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              BS EN ISO 10472 &amp; BS EN 14065 Compliant
            </span>
            <span className="flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-cyan-400" />
              Devon Workshop &amp; UK-Wide Field Service
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
