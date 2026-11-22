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
  Flame,
  ThermometerSnowflake,
  Timer,
  Sliders,
  Scale,
  Eye,
  Crosshair,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'Glass Container Automation UK | MASK Controls',
  description: 'IS machine electronic timing, forehearth temperature PID control, servo gob shearing, and annealing lehr automation for UK glass container plants.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/glass-bottle-container-manufacturing/',
  },
  openGraph: {
    title: 'Glass Container Automation UK | MASK Controls',
    description: 'IS machine electronic timing, forehearth temperature PID control, servo gob shearing, and annealing lehr automation for UK glass container plants.',
    url: 'https://maskcontrols.com/industries/glass-bottle-container-manufacturing/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/glass-bottle-container-manufacturing.jpg',
        width: 1200,
        height: 675,
        alt: 'High-speed glass bottle forming IS machine and annealing lehr automation system',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Glass Container Automation UK | MASK Controls',
    description: 'IS machine electronic timing, forehearth temperature PID control, servo gob shearing, and annealing lehr automation for UK glass container plants.',
    images: ['https://maskcontrols.com/images/glass-bottle-container-manufacturing.jpg'],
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
          name: 'Glass Bottle & Container Manufacturing',
          item: 'https://maskcontrols.com/industries/glass-bottle-container-manufacturing/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/glass-bottle-container-manufacturing/#service',
      name: 'Glass Bottle & Container Manufacturing Automation',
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
      serviceType: 'IS Machine Electronic Timing, Forehearth Temperature Regulation & Annealing Lehr Automation',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Glass Manufacturing Engineering Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Individual Section (IS) Machine Electronic Timing System (ETS) Upgrades',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Forehearth Multi-Zone Tri-Air Gas Combustion & Optical Pyrometry Controls',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'High-Speed Servo Gob Shear & Delivery Trough Motion Synchronization',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Continuous Annealing Lehr Thermal Gradient & Heat Recovery SCADA Systems',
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
          name: 'How does an Electronic Timing System (ETS) outperform mechanical timing drums on IS machines?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Legacy mechanical timing drums rely on rotating cams and pneumatic pilot valves that suffer mechanical wear, timing jitter, and complex manual adjustments. Our digital ETS delivers microsecond-level solenoid valve pulsing (within +/- 0.5 ms), independent degree-based timing per mechanism, on-the-fly timing adjustments from the HMI, and instant recipe storage across multiple bottle geometries.',
          },
        },
        {
          '@type': 'Question',
          name: 'How is precise thermal homogeneity maintained in molten glass forehearths?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We employ multi-zone PID cascade temperature control loops pairing tri-level immersion thermocouples and non-contact optical infrared pyrometers. The PLC modulates gas-air ratio control valves and cooling air damper actuators to eliminate thermal striations, holding molten glass viscosity within +/- 0.5 degrees Celsius at 1,150 degrees Celsius.',
          },
        },
        {
          '@type': 'Question',
          name: 'What controls ensure smooth ware transfer from dead plate to the cross conveyor?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We engineer multi-axis servo ware pushers with customized S-curve acceleration profiles and dead-plate pneumatic air cushions. Pusher fingers gently accelerate hot, malleable glass bottles without deformation or tipping, synchronizing perfectly with cross-conveyor pocket chains at speeds up to 600 containers per minute.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do automated lehr controls eliminate internal glass stress and checks?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Our automation platform regulates 6 to 10 distinct heating, soaking, and controlled cooling zones inside the annealing lehr. Variable speed recirculation blowers and modulated electric/gas burner elements follow strict ASTM stress relief thermal curves, eliminating residual tensile stress and preventing thermal shock breakage.',
          },
        },
        {
          '@type': 'Question',
          name: 'What functional safety and burner standards govern glass manufacturing automation?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'All control architectures comply with BS EN 13042 (Safety requirements for hollow glass manufacturing machinery) and BS EN 746-2 (Industrial thermo-processing equipment - combustion and fuel handling systems) alongside BS EN ISO 13849-1 Cat 4 / PLe for emergency stops, safety light curtains, and burner flame safeguard management.',
          },
        },
      ],
    },
  ],
};

export default function GlassBottleContainerManufacturingPage() {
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
            src="/images/glass-bottle-container-manufacturing.jpg"
            alt="High-speed glass bottle forming IS machine and annealing lehr automation system"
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
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                <span>Thermal &amp; Forming Automation &bull; IS Machines &amp; Forehearth PID Controls</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
                Glass Bottle &amp; Container Manufacturing Automation Systems
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-[#6DA7BF]" />
                  16 min read
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  BS EN 13042 &amp; BS EN 746-2 Combustion
                </span>
                <span className="flex items-center gap-1.5">
                  <Timer className="w-4 h-4 text-cyan-400" />
                  &plusmn;0.5 ms ETS Valve Resolution
                </span>
              </div>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
                Precision automation for UK glass container manufacturing plants. Individual Section (IS) machine electronic timing retrofits, forehearth multi-zone combustion control, high-speed servo gob shear synchronization, continuous annealing lehr thermal gradient monitoring, and cold-end vision reject coordination.
              </p>

              {/* 4 KPI Metric Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-white tracking-tight">600 bpm</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Line Throughput</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-amber-400 tracking-tight">&plusmn;0.5 &deg;C</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Forehearth Stability</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-cyan-400 tracking-tight">&plusmn;0.5 ms</div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">Valve Pulse Accuracy</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                  <div className="text-xl sm:text-2xl font-black text-emerald-400 tracking-tight">SIL 3 / PLe</div>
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
                <div className="flex items-center gap-2 text-amber-400 mb-4 pb-3 border-b border-white/10">
                  <Cog className="w-5 h-5" />
                  <h3 className="font-bold text-sm tracking-wide text-white uppercase">
                    Engineering Specifications
                  </h3>
                </div>

                <dl className="space-y-3.5 text-xs">
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Safety Standard:</dt>
                    <dd className="text-white font-mono font-semibold">BS EN 13042 / ISO 13849-1</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Safety Integrity:</dt>
                    <dd className="text-emerald-400 font-mono font-semibold">SIL 3 / PLe Functional Safety</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Timing Resolution:</dt>
                    <dd className="text-cyan-400 font-mono font-semibold">Digital ETS &plusmn;0.5 ms</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Throughput Target:</dt>
                    <dd className="text-white font-mono font-semibold">250 to 600 Bottles / Min</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Thermal Homogeneity:</dt>
                    <dd className="text-amber-400 font-mono font-semibold">&plusmn;0.5&deg;C at 1,150&deg;C Forehearth</dd>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-white/5">
                    <dt className="text-slate-400 font-medium">Lehr Zones:</dt>
                    <dd className="text-white font-mono font-semibold">6 to 10 Regulated Zones</dd>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <dt className="text-slate-400 font-medium">Burner Safety:</dt>
                    <dd className="text-emerald-400 font-mono font-semibold">BS EN 746-2 / DSEAR</dd>
                  </div>
                </dl>

                <div className="mt-6 pt-4 border-t border-white/10 text-center">
                  <Link
                    href="/industries/food-fmcg-automation/"
                    className="inline-flex items-center gap-1.5 text-xs text-[#6DA7BF] hover:underline font-semibold"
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
          SECTION 1: CORE TECHNICAL CAPABILITIES
      ========================================= */}
      <section className="py-20 bg-[#0B121E] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#6DA7BF] mb-3">
              Hot-End to Cold-End Engineering
            </h2>
            <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Precision Control Systems for Hollow Glass Container Production
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              Engineered to operate continuously under severe ambient heat, airborne sulfur vapor, and relentless 24/7 manufacturing schedules across UK container glass works.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-amber-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 transition-transform">
                <Flame className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Forehearth Combustion &amp; Multi-Zone Temperature PID
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Tri-zone cascade temperature control regulating equalising, cooling, and conditioning sections. Modulated combustion air dampers and premix gas manifolds pair with dual-wavelength optical pyrometers, ensuring flawless molten glass viscosity before gob shearing.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span>&plusmn;0.5 &deg;C thermal stability across forehearth width</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span>BS EN 746-2 automatic burner flame safeguarding</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span>Automated gas-air ratio cross-limiting safety loops</span>
                </li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-cyan-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
                <Timer className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                IS Machine Electronic Timing System (ETS) Retrofits
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Replacing mechanical timing drums with solid-state multi-section valve control manifolds. Each individual section features independent degree-based timing for blank mold closing, plunger movement, invert, finish cooling, blowhead, and takeout mechanisms.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>Sub-millisecond (&plusmn;0.5 ms) solenoid valve firing</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>On-the-fly timing adjustments without machine stops</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>Digital storage of 200+ bottle recipe parameters</span>
                </li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-[#6DA7BF]/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-[#6DA7BF]/10 border border-[#6DA7BF]/20 flex items-center justify-center text-[#6DA7BF] mb-6 group-hover:scale-110 transition-transform">
                <Crosshair className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Servo Gob Shear &amp; Feeder Mechanism Motion
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                High-torque water-cooled brushless servo drives orchestrating plunger oscillation, revolving tube rotation, and parallel shear blade cuts. Real-time motion interpolation synchronizes delivery scoops and troughs to feed gobs into section molds with zero impact damage.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] flex-shrink-0" />
                  <span>Up to 250 gob cuts per minute with zero blade overlap wear</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] flex-shrink-0" />
                  <span>Dynamic gob weight regulation via servo tube height</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6DA7BF] flex-shrink-0" />
                  <span>Synchronized shear spray lubrication timing</span>
                </li>
              </ul>
            </div>

            {/* Card 4 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-purple-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
                <Workflow className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Servo Ware Pushers &amp; Dead-Plate Transfer
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Two-axis and three-axis servo pusher heads that sweep freshly blown, 550 &deg;C malleable glass containers from machine dead plates onto the high-speed cross conveyor. Precision S-curve kinematics prevent thermal deformation, checking, or container tip-overs.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                  <span>Smooth motion profile avoiding soft glass wobble</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                  <span>Dead-plate pneumatic flotation air pressure regulation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                  <span>Instant synchronization with cross-conveyor speed</span>
                </li>
              </ul>
            </div>

            {/* Card 5 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-emerald-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-110 transition-transform">
                <ThermometerSnowflake className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Continuous Annealing Lehr Thermal Gradient Control
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Multi-zone continuous lehr tunnel temperature regulation executing controlled annealing, soaking, and slow cooling curves. High-efficiency internal recirculation blowers and burner modulation relieve internal mechanical stress, preventing catastrophic bottle shattering.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>6 to 10 independent closed-loop thermal zones</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>VFD-driven lehr belt speed matching production rate</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>Thermal energy heat recovery integration</span>
                </li>
              </ul>
            </div>

            {/* Card 6 */}
            <div className="bg-[#101A2B] border border-white/10 rounded-2xl p-7 hover:border-red-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 mb-6 group-hover:scale-110 transition-transform">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Cold-End Inspection &amp; High-Speed Reject Gates
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Integration with multi-camera sidewall, check, finish, and bottom optical inspection units. Downstream high-speed pneumatic and blow-off reject gates instantly divert defective containers to cullet return flumes without bottlenecking line conveyance.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                  <span>Inspection sync up to 600 containers per minute</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                  <span>Defect traceability mapped back to origin IS section</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                  <span>Automatic cullet return conveyor interlocks</span>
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
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/[0.05] border border-white/10 text-xs font-mono text-amber-400">
                <Cpu className="w-3.5 h-3.5" />
                <span>Harsh High-Heat Control Architecture</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                Engineered for Extreme Thermal Loads &amp; Uninterrupted Operation
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                The hot-end environment of a container glass plant exposes electrical systems to ambient temperatures exceeding 60 &deg;C, severe thermal radiation, and corrosive lubricant mists. We build custom Form 4 stainless steel control enclosures with closed-loop water chillers, isolated remote I/O, and fiber-optic communication rings.
              </p>
              <div className="space-y-3.5 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white text-sm block">Siemens S7-1500F &amp; ET 200SP Remote I/O</strong>
                    <span className="text-slate-400 text-xs">High-speed fail-safe automation with Profinet fiber-optic ring redundancy immune to high-current electromagnetic noise.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white text-sm block">Eurotherm &amp; Honeywell Precision Temperature Loops</strong>
                    <span className="text-slate-400 text-xs">Dedicated high-accuracy multi-loop temperature controllers with dual pyrometer overshoot suppression.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white text-sm block">Rockwell GuardLogix 5580 &amp; Kinetix 5700 Motion</strong>
                    <span className="text-slate-400 text-xs">CIP Safety and coordinated high-speed servo axes for precise gob shearing and multi-axis pusher sweep kinematics.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-[#0B121E] border border-white/15 rounded-2xl p-7 shadow-xl">
                <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                  <Binary className="w-4 h-4 text-[#6DA7BF]" />
                  <span>Glass Automation Technical Specifications</span>
                </h3>
                <div className="space-y-3 text-xs">
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">IS Timing Resolution</div>
                      <div className="text-slate-400 text-[11px]">Solenoid valve firing accuracy</div>
                    </div>
                    <span className="font-mono text-cyan-400 font-medium">&plusmn;0.5 ms digital pulse</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Forehearth Pyrometry</div>
                      <div className="text-slate-400 text-[11px]">Molten glass surface temperature</div>
                    </div>
                    <span className="font-mono text-amber-400 font-medium">AMETEK Land / Keller IR (0.1 &deg;C)</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Burner Management Standard</div>
                      <div className="text-slate-400 text-[11px]">Industrial thermal processing safety</div>
                    </div>
                    <span className="font-mono text-emerald-400 font-medium">BS EN 746-2 / DSEAR SIL 3</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Machine Safety Compliance</div>
                      <div className="text-slate-400 text-[11px]">Hollow glass machine safety standard</div>
                    </div>
                    <span className="font-mono text-emerald-400 font-medium">BS EN 13042 / ISO 13849-1 Cat 4</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Enclosure Cooling Tech</div>
                      <div className="text-slate-400 text-[11px]">High ambient thermal dissipation</div>
                    </div>
                    <span className="font-mono text-cyan-400 font-medium">Air-to-water heat exchangers IP65</span>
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
              Electronic Timing Systems (ETS) vs Mechanical Timing Drums
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              Why glass packaging manufacturers throughout the UK and Europe are migrating legacy pneumatic cam drums to high-precision digital ETS platforms.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/15 bg-white/[0.02]">
                  <th className="py-4 px-4 font-bold text-white uppercase tracking-wider">Operational Parameter</th>
                  <th className="py-4 px-4 font-bold text-red-400 uppercase tracking-wider">Legacy Mechanical Timing Drum</th>
                  <th className="py-4 px-4 font-bold text-cyan-400 uppercase tracking-wider">MASK Digital Electronic Timing System (ETS)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Valve Pulse Timing Jitter</td>
                  <td className="py-4 px-4 text-slate-400">&plusmn;15 to 30 ms (mechanical backlash, wear, thermal expansion)</td>
                  <td className="py-4 px-4 text-cyan-300 font-semibold">&plusmn;0.5 ms deterministic solid-state electronic firing</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Timing Adjustment Method</td>
                  <td className="py-4 px-4 text-slate-400">Manual spanner adjustments of mechanical cams while machine is stopped</td>
                  <td className="py-4 px-4 text-cyan-300 font-semibold">Instant degree-based timing modifications on touchscreen HMI on-the-fly</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Job Changeover Time</td>
                  <td className="py-4 px-4 text-slate-400">2 to 4 hours per machine during mold and timing resets</td>
                  <td className="py-4 px-4 text-cyan-300 font-semibold">&lt; 5 minutes instant recipe recall for all valve degree profiles</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Container Defect Rate</td>
                  <td className="py-4 px-4 text-slate-400">3.5% to 6% (hot checks, uneven wall thickness, settle blow drift)</td>
                  <td className="py-4 px-4 text-cyan-300 font-semibold">&lt; 1.2% (repeatable parison formation and cooling consistency)</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Section Isolation Capability</td>
                  <td className="py-4 px-4 text-slate-400">Cumbersome manual clutch disconnects risking line desynchronization</td>
                  <td className="py-4 px-4 text-cyan-300 font-semibold">Single-touch section pause and safe maintenance jog mode per section</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">Safety System Integration</td>
                  <td className="py-4 px-4 text-slate-400">Basic emergency stops with slow pneumatic bleed-down times</td>
                  <td className="py-4 px-4 text-cyan-300 font-semibold">BS EN 13042 Cat 4 / PLe, dual-channel monitored pneumatic dump valves</td>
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
              Glass Container Manufacturing Automation FAQs
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              Technical answers regarding electronic timing retrofits, forehearth combustion control, ware transfer, and functional safety.
            </p>
          </div>

          <div className="space-y-6">
            {/* FAQ 1 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-amber-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>How does an Electronic Timing System (ETS) outperform mechanical timing drums on IS machines?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Legacy mechanical timing drums rely on rotating cams and pneumatic pilot valves that suffer mechanical wear, timing jitter, and complex manual adjustments. Our digital ETS delivers microsecond-level solenoid valve pulsing (within +/- 0.5 ms), independent degree-based timing per mechanism, on-the-fly timing adjustments from the HMI, and instant recipe storage across multiple bottle geometries.
              </p>
            </div>

            {/* FAQ 2 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-amber-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>How is precise thermal homogeneity maintained in molten glass forehearths?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                We employ multi-zone PID cascade temperature control loops pairing tri-level immersion thermocouples and non-contact optical infrared pyrometers. The PLC modulates gas-air ratio control valves and cooling air damper actuators to eliminate thermal striations, holding molten glass viscosity within +/- 0.5 degrees Celsius at 1,150 degrees Celsius.
              </p>
            </div>

            {/* FAQ 3 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-amber-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>What controls ensure smooth ware transfer from dead plate to the cross conveyor?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                We engineer multi-axis servo ware pushers with customized S-curve acceleration profiles and dead-plate pneumatic air cushions. Pusher fingers gently accelerate hot, malleable glass bottles without deformation or tipping, synchronizing perfectly with cross-conveyor pocket chains at speeds up to 600 containers per minute.
              </p>
            </div>

            {/* FAQ 4 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-amber-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>How do automated lehr controls eliminate internal glass stress and checks?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                Our automation platform regulates 6 to 10 distinct heating, soaking, and controlled cooling zones inside the annealing lehr. Variable speed recirculation blowers and modulated electric/gas burner elements follow strict ASTM stress relief thermal curves, eliminating residual tensile stress and preventing thermal shock breakage.
              </p>
            </div>

            {/* FAQ 5 */}
            <div className="bg-[#0B121E] border border-white/10 rounded-xl p-6 hover:border-amber-500/30 transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>What functional safety and burner standards govern glass manufacturing automation?</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-8">
                All control architectures comply with BS EN 13042 (Safety requirements for hollow glass manufacturing machinery) and BS EN 746-2 (Industrial thermo-processing equipment - combustion and fuel handling systems) alongside BS EN ISO 13849-1 Cat 4 / PLe for emergency stops, safety light curtains, and burner flame safeguard management.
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
            Upgrade Your Glass Forming Line to Digital Precision
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Consult directly with our specialist glass automation engineers to evaluate IS machine electronic timing retrofits, forehearth combustion upgrades, or annealing lehr thermal optimization.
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
              BS EN 13042 &amp; BS EN 746-2 Compliant
            </span>
            <span className="flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-amber-400" />
              Devon Workshop &amp; UK-Wide Field Service
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
