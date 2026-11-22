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
  Droplets,
  RotateCw,
  FileCheck2,
  ShieldCheck,
  RefreshCw,
  Pipette,
  Check,
  X,
  HelpCircle,
  Clock,
  Building2,
  Boxes,
  Sliders,
  Scale,
  ThermometerSnowflake,
  Flame,
  Candy,
  Timer,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'Chocolate Automation UK | MASK Controls',
  description: 'Precision chocolate tempering, continuous enrobing, and confectionery batching automation for UK plants. Multi-zone cooling and BRCGS compliant controls.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/confectionery-chocolate-manufacturing/',
  },
  openGraph: {
    title: 'Chocolate Automation UK | MASK Controls',
    description: 'Precision chocolate tempering, continuous enrobing, and confectionery batching automation for UK plants. Multi-zone cooling and BRCGS compliant controls.',
    url: 'https://maskcontrols.com/industries/confectionery-chocolate-manufacturing/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/confectionery-chocolate-manufacturing.jpg',
        width: 1200,
        height: 675,
        alt: 'High-tech confectionery and automated chocolate enrobing line with multi-zone cooling tunnel',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chocolate Automation UK | MASK Controls',
    description: 'Precision chocolate tempering, continuous enrobing, and confectionery batching automation for UK plants. Multi-zone cooling and BRCGS compliant controls.',
    images: ['https://maskcontrols.com/images/confectionery-chocolate-manufacturing.jpg'],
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
          name: 'Food & FMCG Automation',
          item: 'https://maskcontrols.com/industries/food-fmcg-automation/',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Confectionery & Chocolate Manufacturing',
          item: 'https://maskcontrols.com/industries/confectionery-chocolate-manufacturing/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/confectionery-chocolate-manufacturing/#service',
      name: 'Confectionery & Chocolate Manufacturing Automation',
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
      serviceType: 'Chocolate Tempering Control, Continuous Enrobing Lines & Cooling Tunnels',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Confectionery Automation Engineering Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Multi-Stage Chocolate Tempering Automation & Beta-V Crystal Stabilization Skids',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'High-Speed Continuous Enrobing Line Controls with De-Tailing & Blower Modulation',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Multi-Zone Refrigerated Convection & Radiation Cooling Tunnel Automation',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'High-Precision Servo Multi-Piston Depositors for Gummies, Fondants & Pralines',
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
          name: 'How does MASK automate chocolate tempering to guarantee stable Form V crystals?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Our multi-stage thermal control algorithms regulate three distinct temperature zones within continuous tempering columns: complete decrystallization melting (45C to 50C), seed crystal formation cooling (27C to 28C), and stable Beta-V crystal conditioning (29C to 31.5C). PID feedback loops maintain water jacket temperatures to +/- 0.1C to eliminate fat bloom.',
          },
        },
        {
          '@type': 'Question',
          name: 'What controls prevent tailing and uneven coating on high-speed enrobing lines?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We integrate precision variable speed wire mesh drive inverters, synchronized adjustable bottom de-tailing rods, and closed-loop heated air blower blow-off nozzles. The PLC modulates air velocity and de-tailer rotation speed relative to belt transit speed to create crisp, uniform bases with zero tail strings.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do multi-zone cooling tunnels prevent thermal shock and condensation on finished bars?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Our automation architecture subdivides the cooling tunnel into four independent thermal and air velocity zones: gentle pre-cooling (14C to 16C), intense radiation crystallization (8C to 10C), stabilization (12C to 14C), and ambient exit re-warming (16C to 18C) to prevent moisture condensation upon factory floor emergence.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can MASK automation handle high-inclusion masses like hazelnuts, crisped rice, and fruit?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. We program custom multi-head rotary depositor and piston dosing blocks with wide sanitary porting, non-crushing rotary valves, and positive displacement lobe pump servo synchronization, guaranteeing uniform inclusion distribution without shearing whole nuts or fruit pieces.',
          },
        },
        {
          '@type': 'Question',
          name: 'How are recipe changeovers handled between dark, milk, and white chocolate masses?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We deploy automated jacketed hot water flushing and dry pigging cycles, coupled with ISA-88 recipe management on the HMI. Temperature setpoints, pump speeds, vibration table amplitudes, and blower velocities adjust automatically in a single button press.',
          },
        },
      ],
    },
  ],
};

export default function ConfectioneryChocolateManufacturingPage() {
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
            src="/images/confectionery-chocolate-manufacturing.jpg"
            alt="High-tech confectionery and automated chocolate enrobing line with multi-zone cooling tunnel"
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
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs font-semibold uppercase tracking-wider text-amber-300">
                <Candy className="w-3.5 h-3.5 text-amber-400" />
                <span>Confectionery Process Automation &bull; Form V Tempering &amp; Multi-Zone Cooling</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
                Confectionery &amp; Chocolate Manufacturing Automation Systems
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-[#6DA7BF]" />
                  16 min read
                </span>
                <span className="text-slate-600">&bull;</span>
                <span className="flex items-center gap-1.5 text-amber-300">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  BRCGS Issue 9 &amp; EHEDG
                </span>
                <span className="text-slate-600">&bull;</span>
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <ShieldCheck className="w-4 h-4" />
                  &plusmn;0.1&deg;C PID Stability
                </span>
              </div>

              <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed max-w-3xl">
                Turnkey process automation, continuous chocolate enrobing lines, precision multi-stage tempering systems, and refrigerated cooling tunnel controls for UK confectionery manufacturers. Engineered for tight &plusmn;0.1&deg;C polymorphic crystal stabilization, high-yield deposit accuracy, and zero product fat bloom.
              </p>

              {/* Technical Capability Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
                  <span className="block text-xl font-bold text-amber-400 font-mono">&plusmn;0.1&deg;C</span>
                  <span className="text-[11px] text-slate-400">Tempering Stability</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
                  <span className="block text-xl font-bold text-white font-mono">2,500 kg/h</span>
                  <span className="text-[11px] text-slate-400">Enrobing Capacity</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
                  <span className="block text-xl font-bold text-emerald-400 font-mono">BRCGS 9</span>
                  <span className="text-[11px] text-slate-400">EHEDG Food Certified</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
                  <span className="block text-xl font-bold text-[#6DA7BF] font-mono">&lt; 0.2%</span>
                  <span className="text-[11px] text-slate-400">Depositor Giveaway</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  href="/contact/"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#6DA7BF] text-[#070D16] font-bold text-sm hover:bg-[#5b95ad] transition-all shadow-lg shadow-[#6DA7BF]/20"
                >
                  <span>Request Confectionery Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:+447412999343"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 text-white font-semibold text-sm hover:bg-white/15 transition-all border border-white/10"
                >
                  <Phone className="w-4 h-4 text-[#6DA7BF]" />
                  <span>Call Lead Engineer: +44 7412 999343</span>
                </a>
              </div>
            </div>

            {/* Quick Specs Card */}
            <div className="lg:col-span-4">
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-amber-500/30 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl" />
                <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                  <Gauge className="w-5 h-5 text-amber-400" />
                  Engineering Specifications
                </h3>
                <ul className="space-y-3 text-xs text-slate-300">
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Tempering Stability:</span>
                    <span className="font-semibold text-white">&plusmn;0.1&deg;C Multi-Stage Thermal Regulation</span>
                  </li>
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Line Configuration:</span>
                    <span className="font-semibold text-amber-300">600mm to 1600mm Sanitary Wire Mesh</span>
                  </li>
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Cooling Tunnels:</span>
                    <span className="font-semibold text-emerald-400">4-Zone Convection &amp; Radiation Control</span>
                  </li>
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Dosing Precision:</span>
                    <span className="font-semibold text-white">&plusmn;0.2% Volumetric Servo Multi-Piston</span>
                  </li>
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Wetted Metallurgy:</span>
                    <span className="font-semibold text-white">304 &amp; 316L Food-Grade Stainless Steel</span>
                  </li>
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Software Architecture:</span>
                    <span className="font-semibold text-white">Siemens S7-1500 / Rockwell GuardLogix</span>
                  </li>
                  <li className="flex justify-between py-1.5">
                    <span className="text-slate-400">Hygiene Standard:</span>
                    <span className="font-semibold text-white">EHEDG Type EL Class II &amp; BRCGS Issue 9</span>
                  </li>
                </ul>

                <div className="mt-6 pt-4 border-t border-white/10 text-center">
                  <Link
                    href="/industries/food-fmcg-automation/"
                    className="text-xs font-semibold text-[#6DA7BF] hover:text-white inline-flex items-center gap-1 transition-colors"
                  >
                    <span>Part of Food &amp; FMCG Automation Hub</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          EXECUTIVE OVERVIEW (LIVING ISLAND DESIGN)
      ========================================= */}
      <section className="py-16 bg-[#0B1320] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 rounded-2xl bg-gradient-to-r from-amber-950/20 via-[#0C121C] to-[#070D16] border border-amber-500/20">
            <div className="flex flex-col lg:flex-row gap-8 items-start justify-between">
              <div className="space-y-4 max-w-4xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-mono font-semibold">
                  <Candy className="w-3.5 h-3.5 text-amber-400" />
                  EXECUTIVE ENGINEERING SUMMARY
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Polymorphic Cocoa Butter Crystallization, Enrobing Precision &amp; Thermal Balance
                </h2>
                <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  Industrial chocolate and confectionery processing is governed by unforgiving physics and rheology. Cocoa butter contains six distinct polymorphic crystal forms, yet only Form V (&beta;) yields the desirable glossy snap, smooth melt-in-mouth mouthfeel, and resistance to grey fat bloom. A temperature deviation of just 0.5&deg;C during tempering or an uncontrolled humidity surge in cooling tunnels invalidates entire production batches.
                </p>
                <p className="text-sm text-slate-400 font-light leading-relaxed">
                  MASK Control Systems delivers complete turnkey automation architectures for British chocolate makers, confectionery producers, and commercial bakery enrobing lines. We combine Siemens S7-1500 and Rockwell Allen-Bradley PLC platforms with multi-stage jacketed water heating circuits, servo-synchronized chocolate curtain enrobers, dynamic de-tailers, and multi-zone humidity-controlled cooling tunnels. From liquid mass delivery to automated robotic pick-and-place cartoning, our systems deliver immaculate surface finish, zero bottom webbing, and maximum plant uptime.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-auto shrink-0">
                <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center">
                  <span className="block text-2xl font-bold text-amber-400 font-mono">Form V</span>
                  <span className="text-xs text-slate-300">Crystal Guarantee</span>
                </div>
                <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center">
                  <span className="block text-2xl font-bold text-emerald-400 font-mono">Zero</span>
                  <span className="text-xs text-slate-300">Fat Bloom Defects</span>
                </div>
                <Link
                  href="/contact/"
                  className="px-5 py-3 rounded-xl bg-[#6DA7BF] hover:bg-[#5b95ad] text-[#070D16] font-bold text-xs text-center transition-all"
                >
                  Book Line Survey
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 1: CORE CONFECTIONERY ARCHITECTURES
      ========================================= */}
      <section className="py-20 bg-[#070D16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              Process Unit Operations
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
              Integrated Automation for Chocolate &amp; Confectionery
            </h2>
            <p className="text-slate-400 text-sm mt-3 font-light">
              Engineering thermal stability, enrober belt synchronization, and controlled cooling crystallization.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-amber-500/40 transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Flame className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">
                Continuous Multi-Stage Tempering Skids
              </h3>
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                Automated continuous column temperers with triple-jacketed temperature control. Scraped-surface heat exchangers driven by sanitary variable speed drives gently shear the chocolate mass through cooling and re-heating zones, generating maximum stable Beta-V seed crystals with automated tempermeter interface.
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 pt-2 border-t border-white/5">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>Triple-Stage Heating &amp; Cooling Cascade</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>Digital Temper Index (TI) Feedback Integration</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>Automated Night Mode Standby Recirculation</span>
                </li>
              </ul>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-amber-500/40 transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Droplets className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">
                Precision Enrobing &amp; De-Tailing Systems
              </h3>
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                Sanitary wire mesh enrobing lines with dual-curtain flow manifolds, bottom-licker rollers, and high-frequency variable vibration tables. The PLC coordinates blower nozzle air volume and synchronized de-tailing wire rotation to eliminate bottom webbing and weight variations across biscuits and bars.
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 pt-2 border-t border-white/5">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Independent Top &amp; Bottom Curtain Modulation</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Servo-Synchronized High-Speed De-Tailer</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Heated Stainless Sump with Continuous Filtration</span>
                </li>
              </ul>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-amber-500/40 transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <ThermometerSnowflake className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">
                4-Zone Refrigerated Cooling Tunnels
              </h3>
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                Cooling tunnels engineered with independent top convection, bottom cold-water contact bed cooling, and radiant heat absorption plates. Automated dehumidification loops keep relative humidity below 50% RH, preventing moisture condensation and sugar bloom upon plant emergence.
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 pt-2 border-t border-white/5">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                  <span>Independent 4-Stage Zone Thermal Control</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                  <span>Continuous Dew Point &amp; Humidity Regulation</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                  <span>Automated Pneumatic Belt Tracking &amp; Tensioning</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 2: PROCESS ENGINEERING DEEP DIVE
      ========================================= */}
      <section className="py-20 bg-[#0C121C] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs font-semibold text-amber-300">
                <Workflow className="w-3.5 h-3.5" />
                <span>Thermal Fluid Dynamics</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                Jacketed Pipe Heating &amp; Servo Multi-Piston Depositors
              </h2>
              <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
                Confectionery production demands zero thermal cold spots. Solidified chocolate inside transport pipes or deposit nozzles creates devastating blockages that shut down plants for days. MASK engineers fail-safe thermal loop controls:
              </p>

              <div className="space-y-4 pt-2">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 font-bold text-xs">
                    H2O
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Closed-Loop Jacketed Water Manifolds (45&deg;C to 50&deg;C)</h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Multi-zone electric water heaters and recirculation pumps maintaining jacketed 316 stainless pipe runs at precise holding temperatures. Secondary redundant backup heaters prevent mass freezing during planned shutdowns.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 font-bold text-xs">
                    SRV
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Servo Piston Gummy &amp; Praline Depositors</h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Multi-nozzle servo piston blocks delivering high-accuracy spot dosing into polycarbonate moulds or starch mogul trays. Individual nozzle suck-back sequences eliminate drip tails and product contamination.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 font-bold text-xs">
                    HMI
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">ISA-88 Batch Recipe Management on Touch HMI</h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Centralized recipe storage allowing operators to switch between dark chocolate, milk couverture, and white caramel coatings in one touch. Automated temperature ramps prevent thermal shock to the mass.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="p-8 rounded-2xl bg-[#070D16] border border-amber-500/30 relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl" />
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                  <FileCheck2 className="w-5 h-5 text-amber-400" />
                  Confectionery Compliance Pack
                </h3>

                <ul className="space-y-3.5 text-xs text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>BRCGS Issue 9 Food Contact Material Documentation</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>EHEDG Type EL Class II Dry Clean &amp; Washdown Architecture</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Automated Temperature Deviation Alarm Audit Logs</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>CE / UKCA Certified Machinery Safety Guarding Dossier</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Comprehensive EPLAN 3D Electrical Schematics &amp; IO Schedules</span>
                  </li>
                </ul>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <Link
                    href="/contact/"
                    className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs uppercase tracking-wider text-center block transition-colors shadow-lg shadow-amber-500/20"
                  >
                    Request Confectionery Scope Review
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 3: ENGINEERING CHALLENGES & SOLUTIONS
      ========================================= */}
      <section className="py-20 bg-[#070D16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              Problem &bull; Engineered Solution
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
              Solving Critical Confectionery Production Hurdles
            </h2>
            <p className="text-slate-400 text-sm mt-3 font-light">
              How MASK Control Systems eliminates fat bloom, nozzle dripping, and conveyor thermal shock.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Challenge 1 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-amber-500/30 transition-all space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold text-sm">
                  01
                </div>
                <h3 className="text-base font-bold text-white">
                  Fat Bloom Caused by Tempering Temperature Drift
                </h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                <strong className="text-slate-300">Hazard:</strong> If tempered chocolate warms by just 0.5&deg;C above 32&deg;C, Form V crystals melt, allowing unstable Form IV crystals to dominate. Days later, grey powdery fat bloom ruins product appearance.
              </p>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-300 space-y-1">
                <span className="font-semibold text-emerald-400 block">MASK Engineered Solution:</span>
                <span>Split-range PID temperature controllers managing chilled glycol and hot water heating valves simultaneously. The system maintains mass temperature strictly to &plusmn;0.1&deg;C with automatic re-melt diversion upon setpoint deviation.</span>
              </div>
            </div>

            {/* Challenge 2 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-amber-500/30 transition-all space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold text-sm">
                  02
                </div>
                <h3 className="text-base font-bold text-white">
                  Bottom Webbing &amp; Uneven Enrobing Coverage
                </h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                <strong className="text-slate-300">Hazard:</strong> Excess chocolate trailing behind coated centers creates messy feet and bottom webbing that jams automatic packaging wrappers and causes weight non-compliance.
              </p>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-300 space-y-1">
                <span className="font-semibold text-emerald-400 block">MASK Engineered Solution:</span>
                <span>Servo-driven de-tailing rollers synchronized to conveyor speed, paired with closed-loop blower pressure modulation. Ultrasonic level sensors adjust pump circulation to keep liquid curtain thickness consistent across full line width.</span>
              </div>
            </div>

            {/* Challenge 3 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-amber-500/30 transition-all space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold text-sm">
                  03
                </div>
                <h3 className="text-base font-bold text-white">
                  Sugar Bloom from Cooling Tunnel Condensation
                </h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                <strong className="text-slate-300">Hazard:</strong> Sub-cooling chocolate bars below the room dew point causes ambient water vapor to condense on product surfaces at the tunnel exit. The water dissolves sugar crystals, drying into gritty sugar bloom.
              </p>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-300 space-y-1">
                <span className="font-semibold text-emerald-400 block">MASK Engineered Solution:</span>
                <span>Automated psychrometric dew point tracking at the tunnel exit. A final tempering zone elevates chocolate surface temperature safely above room dew point while desiccant wheel dehumidifiers maintain internal tunnel air below 45% RH.</span>
              </div>
            </div>

            {/* Challenge 4 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-amber-500/30 transition-all space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold text-sm">
                  04
                </div>
                <h3 className="text-base font-bold text-white">
                  Volumetric Dosing Variations in High-Speed Depositors
                </h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                <strong className="text-slate-300">Hazard:</strong> Viscosity changes from ambient temperature swings cause inconsistent depositor piston filling, resulting in underweight rejects and severe product giveaway.
              </p>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-300 space-y-1">
                <span className="font-semibold text-emerald-400 block">MASK Engineered Solution:</span>
                <span>Servo motor driven rotary valve dosing blocks with electronic suck-back. The PLC correlates downstream dynamic checkweigher weight feedback to dynamically adjust depositor piston stroke volume in real time.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 4: REGULATORY COMPLIANCE MATRIX
      ========================================= */}
      <section className="py-20 bg-[#0C121C] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              Confectionery Governance
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
              Statutory Food Hygiene &amp; Machine Safety Standards
            </h2>
            <p className="text-slate-400 text-sm mt-3 font-light">
              Every MASK confectionery processing installation satisfies UK food safety standards and international machinery directives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-[#070D16] border border-white/10 hover:border-amber-500/40 transition-all space-y-3">
              <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Standard 1</span>
              <h3 className="text-base font-bold text-white">BRCGS Issue 9</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                HACCP temperature monitoring, allergen segregation (dairy/nuts), and foreign body metal detection reject logging.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#070D16] border border-white/10 hover:border-amber-500/40 transition-all space-y-3">
              <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Standard 2</span>
              <h3 className="text-base font-bold text-white">EHEDG Guidelines</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                Doc 8 &amp; 13: Hygienic design of machinery for dry confectionery processing, avoiding stagnant dead zones and crevice corrosion.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#070D16] border border-white/10 hover:border-amber-500/40 transition-all space-y-3">
              <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Standard 3</span>
              <h3 className="text-base font-bold text-white">BS EN 1672-2</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                Food processing machinery hygiene requirements. Self-draining design, food-safe silicone gaskets, and accessible wipe-down surfaces.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#070D16] border border-white/10 hover:border-amber-500/40 transition-all space-y-3">
              <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Standard 4</span>
              <h3 className="text-base font-bold text-white">ISO 13849-1 (SIL 3)</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                Safety-related parts of control systems. High-integrity interlocking on enrober hood enclosures and guillotine cutter stations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 5: TECHNICAL FAQS (ACCORDION)
      ========================================= */}
      <section className="py-20 bg-[#070D16] border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              Engineering Support
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
              Frequently Asked Technical Questions
            </h2>
            <p className="text-slate-400 text-sm mt-3 font-light">
              Common engineering queries on continuous tempering, de-tailer adjustments, and cooling tunnel dew point control.
            </p>
          </div>

          <div className="space-y-4">
            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-amber-400 transition-colors">
                <span>How does MASK automate chocolate tempering to guarantee stable Form V crystals?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-amber-400 shrink-0" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                Our multi-stage thermal control algorithms regulate three distinct temperature zones within continuous tempering columns: complete decrystallization melting (45&deg;C to 50&deg;C), seed crystal formation cooling (27&deg;C to 28&deg;C), and stable Beta-V crystal conditioning (29&deg;C to 31.5&deg;C). PID feedback loops maintain water jacket temperatures to &plusmn;0.1&deg;C to eliminate fat bloom.
              </div>
            </details>

            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-amber-400 transition-colors">
                <span>What controls prevent tailing and uneven coating on high-speed enrobing lines?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-amber-400 shrink-0" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                We integrate precision variable speed wire mesh drive inverters, synchronized adjustable bottom de-tailing rods, and closed-loop heated air blower blow-off nozzles. The PLC modulates air velocity and de-tailer rotation speed relative to belt transit speed to create crisp, uniform bases with zero tail strings.
              </div>
            </details>

            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-amber-400 transition-colors">
                <span>How do multi-zone cooling tunnels prevent thermal shock and condensation on finished bars?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-amber-400 shrink-0" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                Our automation architecture subdivides the cooling tunnel into four independent thermal and air velocity zones: gentle pre-cooling (14&deg;C to 16&deg;C), intense radiation crystallization (8&deg;C to 10&deg;C), stabilization (12&deg;C to 14&deg;C), and ambient exit re-warming (16&deg;C to 18&deg;C) to prevent moisture condensation upon factory floor emergence.
              </div>
            </details>

            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-amber-400 transition-colors">
                <span>Can MASK automation handle high-inclusion masses like hazelnuts, crisped rice, and fruit?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-amber-400 shrink-0" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                Yes. We program custom multi-head rotary depositor and piston dosing blocks with wide sanitary porting, non-crushing rotary valves, and positive displacement lobe pump servo synchronization, guaranteeing uniform inclusion distribution without shearing whole nuts or fruit pieces.
              </div>
            </details>

            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-amber-400 transition-colors">
                <span>How are recipe changeovers handled between dark, milk, and white chocolate masses?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-amber-400 shrink-0" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                We deploy automated jacketed hot water flushing and dry pigging cycles, coupled with ISA-88 recipe management on the HMI. Temperature setpoints, pump speeds, vibration table amplitudes, and blower velocities adjust automatically in a single button press.
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 6: CONSULTATION CTA
      ========================================= */}
      <section className="py-20 bg-gradient-to-b from-[#0C121C] to-[#070D16] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Candy className="w-3.5 h-3.5" />
            Discuss Your Confectionery or Chocolate Processing Line
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Consult Directly with Our UK Confectionery Automation Engineers
          </h2>

          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto font-light leading-relaxed">
            From new continuous tempering skids to enrober line retrofits, multi-zone cooling tunnels, and servo depositors, our experienced controls specialists are ready to assist.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/contact/"
              className="px-8 py-4 rounded-xl bg-[#6DA7BF] text-[#070D16] font-bold text-sm hover:bg-[#5b95ad] transition-all shadow-xl shadow-[#6DA7BF]/20 flex items-center gap-2"
            >
              <span>Schedule Engineering Scope Review</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href="tel:+447412999343"
              className="px-8 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-sm hover:bg-white/10 transition-all flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#6DA7BF]" />
              <span>+44 7412 999343</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
