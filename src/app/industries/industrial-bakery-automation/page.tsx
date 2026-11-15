import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { 
  ArrowRight, 
  Check, 
  Cpu, 
  Settings2, 
  Activity, 
  Layers, 
  Phone, 
  ChevronRight, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  Wrench, 
  Factory, 
  Workflow, 
  FileCheck2, 
  Gauge, 
  CheckCircle2, 
  AlertTriangle, 
  Zap, 
  Boxes, 
  HelpCircle, 
  Scale, 
  Droplets, 
  Package, 
  Flame,
  Thermometer,
  Shield,
  RotateCcw,
  SlidersHorizontal,
  Server,
  Croissant
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Industrial Bakery Automation: UK Control Systems',
  description: 'Bespoke UK industrial bakery control panels, multi-zone tunnel oven PID control, proofer humidity automation, and EN 1672-2 hygienic dough mixing systems.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/industrial-bakery-automation/',
  },
  openGraph: {
    title: 'Industrial Bakery Automation: UK Control Systems',
    description: 'Bespoke UK industrial bakery control panels, multi-zone tunnel oven PID control, proofer humidity automation, and EN 1672-2 hygienic dough mixing systems.',
    url: 'https://maskcontrols.com/industries/industrial-bakery-automation/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/industrial-bakery-automation.jpg',
        width: 1200,
        height: 630,
        alt: 'Industrial Bakery and Confectionery Automation Control Panel Systems UK',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Industrial Bakery Automation: UK Control Systems',
    description: 'Bespoke UK industrial bakery control panels, multi-zone tunnel oven PID control, proofer humidity automation, and EN 1672-2 hygienic dough mixing systems.',
    images: ['https://maskcontrols.com/images/industrial-bakery-automation.jpg'],
  },
};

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
          name: 'Industrial Bakery & Confectionery Automation',
          item: 'https://maskcontrols.com/industries/industrial-bakery-automation/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/industrial-bakery-automation/#service',
      name: 'Industrial Bakery & Confectionery Process Automation',
      serviceType: 'Industrial Automation & Control Systems Engineering',
      provider: {
        '@type': 'Organization',
        name: 'MASK Control Systems Limited',
        url: 'https://maskcontrols.com/',
        telephone: '+44 7412 999343',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Unit 11, Simmonds Place',
          addressLocality: 'Cullompton',
          addressRegion: 'Devon',
          postalCode: 'EX15 1BS',
          addressCountry: 'GB',
        },
      },
      areaServed: [
        { '@type': 'Country', name: 'United Kingdom' },
        { '@type': 'AdministrativeArea', name: 'Devon' },
        { '@type': 'AdministrativeArea', name: 'West Midlands' },
        { '@type': 'AdministrativeArea', name: 'Lancashire' },
        { '@type': 'AdministrativeArea', name: 'Yorkshire' },
        { '@type': 'AdministrativeArea', name: 'East Midlands' },
      ],
      description: 'Custom electrical control panels, multi-zone continuous tunnel oven PID automation, proofer psychrometric climate control, and EN 1672-2 dough mixing systems for UK industrial bakeries.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How does automated multi-zone tunnel oven control improve bake consistency and energy efficiency?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Industrial tunnel ovens feature 3 to 8 independent thermal zones spanning flash heat, core baking, and crust coloration. Our automation systems deploy precision modulating burner controllers, variable-speed exhaust damper actuators, and optical product pyrometers. By continuously balancing radiant heat and convective airflow against wire mesh belt throughput speeds, the system eliminates heat stratification and reduces gas consumption by 12% to 22% compared to mechanical damper setups.',
          },
        },
        {
          '@type': 'Question',
          name: 'How is dough gluten development monitored automatically during high-speed mixing?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Rather than relying on arbitrary batch timers, our mixer automation monitors real-time motor torque curves and energy absorption via high-frequency VFD telemetry. As flour hydrates and gluten proteins bond, torque increases to an identifiable peak. The PLC detects this inflection point, automatically switches speeds, and terminates mixing at optimal gluten viscoelasticity, eliminating batch-to-batch density variations caused by flour harvest differences.',
          },
        },
        {
          '@type': 'Question',
          name: 'What safety standards govern high-speed industrial bakery machinery in the UK?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'UK bakery machinery must conform to BS EN 1672-2 (hygiene requirements), BS EN 453 (dough mixers safety), and BS EN 746-2 (safety requirements for combustion and fuel handling on gas-fired ovens). Machine safeguarding is engineered to ISO 13849-1 Category 3 / PLd or Category 4 / PLe, incorporating dual-channel safety interlocks on mixer bowls, optical light curtains at pan feeding stations, and gas safety shut-off valve proving systems.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do you control humidity and temperature inside continuous spiral proofers?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Our proofer climate control systems utilize psychrometric wet-bulb and dry-bulb algorithms governing modulating steam injection valves, chilled water dehumidification coils, and ultrasonic foggers. This maintains tight environmental tolerances (typically 38°C dry bulb and 85% relative humidity) across all vertical spiral tiers, preventing dough skinning and ensuring uniform dough expansion before entering the oven.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can your control system execute rapid recipe changeovers between different bakery lines?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Built on the ISA-88 batch standard, our touchscreen recipe management system allows operators to switch products (such as white sandwich loaves to seeded artisanal boules or brioche) with a single touch. The PLC automatically resets ingredient scaling targets, mixer speed profiles, proofer dwell times, oven zone temperature setpoints, and slicer thickness settings in seconds.',
          },
        },
      ],
    },
  ],
};

export default function IndustrialBakeryAutomationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="min-h-screen bg-[#070D16] text-slate-100 selection:bg-[#6DA7BF] selection:text-[#070D16]">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="border-b border-white/10 bg-[#0C121C]/60 backdrop-blur-md sticky top-0 z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-xs text-slate-400">
            <Link href="/" className="hover:text-[#6DA7BF] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <Link href="/industries/" className="hover:text-[#6DA7BF] transition-colors">Industries</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <Link href="/industries/food-fmcg-automation/" className="hover:text-[#6DA7BF] transition-colors">Food &amp; FMCG</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-white font-medium truncate">Industrial Bakery &amp; Confectionery</span>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative pt-12 pb-16 md:pt-16 md:pb-20 border-b border-white/10 bg-gradient-to-b from-[#0C121C] via-[#070D16] to-[#070D16] overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#6DA7BF]/5 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#6DA7BF]/15 text-[#6DA7BF] border border-[#6DA7BF]/30 flex items-center gap-1.5">
                <Croissant className="w-3.5 h-3.5 text-[#6DA7BF]" />
                Commercial Bakery &amp; Confectionery
              </span>
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                EN 1672-2 &amp; ISO 13849 Cat 3 Aligned
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.15]">
                  Industrial Bakery &amp; Confectionery Automation: Multi-Zone Tunnel Ovens, Proofer Climate &amp; Continuous Mixing Control Panels
                </h1>

                <p className="text-lg sm:text-xl text-slate-300 font-light leading-relaxed">
                  Engineered for UK high-speed plant bakeries, biscuit manufacturers, and artisan confectionery producers. MASK Control Systems Ltd delivers turnkey industrial control panels, continuous dough mixing automation, precision proofer psychrometrics, and multi-zone tunnel oven burners that eliminate waste and accelerate line speed.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href="/contact/"
                    className="px-6 py-3.5 rounded-xl bg-[#6DA7BF] text-slate-950 font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all text-center shadow-lg flex items-center gap-2"
                  >
                    <span>Request Bakery Engineering Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href="tel:+447412999343"
                    className="px-6 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-bold text-xs uppercase tracking-wider hover:bg-white/10 transition-all text-center flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-[#6DA7BF]" />
                    <span>+44 7412 999343</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-[#0C121C]">
                  <Image
                    src="/images/industrial-bakery-automation.jpg"
                    alt="Industrial Bakery and Confectionery Automation Control Panel Systems UK"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 500px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070D16]/90 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10">
                    <p className="text-xs text-slate-300 font-light flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Custom industrial bakery control panels engineered in Cullompton, Devon.</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Engineering Benchmarks Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/10 not-prose">
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/5">
                <div className="text-2xl font-bold text-[#6DA7BF]">3 to 8 Zones</div>
                <div className="text-xs text-slate-400 mt-1">Independent Tunnel Oven Modulation</div>
              </div>
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/5">
                <div className="text-2xl font-bold text-emerald-400">&plusmn;1% RH</div>
                <div className="text-xs text-slate-400 mt-1">Proofer Psychrometric Humidity Loop</div>
              </div>
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/5">
                <div className="text-2xl font-bold text-amber-400">-18% Gas</div>
                <div className="text-xs text-slate-400 mt-1">Modulating Burner &amp; Damper Savings</div>
              </div>
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/5">
                <div className="text-2xl font-bold text-white">Cat 3 / PLd</div>
                <div className="text-xs text-slate-400 mt-1">ISO 13849 Bakery Functional Safety</div>
              </div>
            </div>

          </div>
        </section>

        {/* Executive Engineering Overview */}
        <section className="py-14 border-b border-white/10 bg-[#070D16]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#0C121C] to-[#0A1628] border border-[#6DA7BF]/30 shadow-xl relative overflow-hidden">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#6DA7BF]/10 text-[#6DA7BF] border border-[#6DA7BF]/20 shrink-0">
                  <Factory className="w-6 h-6" />
                </div>
                <div className="space-y-3">
                  <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    Synchronising High-Speed Bakeries from Ingredient Silo to Depanner
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                    Industrial commercial bakeries operate on razor-thin profit margins where line downtime, uneven loaf coloring, or inconsistent proofing volume instantly translates into tons of wasted dough. High-speed lines require absolute physical synchronisation: a momentary stutter in an intermediate proofer can cascade into a disastrous pileup at the oven mouth.
                  </p>
                  <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                    Headquartered in Cullompton, Devon, MASK Control Systems Ltd engineers turnkey control systems across the full bakery lifecycle. We deliver pneumatic ingredient batching, torque-curve spiral mixing, continuous spiral proofers, multi-zone gas/electric tunnel ovens, ambient cooling spirals, and automated packaging handshakes that maximize plant OEE and slash thermal energy consumption.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Bakery Automation Capabilities */}
        <section className="py-16 border-b border-white/10 bg-[#0C121C]/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6DA7BF]">Engineering Disciplines</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-2">
                Specialized Automation for UK Industrial Bakery Operations
              </h2>
              <p className="text-sm sm:text-base text-slate-400 font-light mt-3 leading-relaxed">
                From pneumatic raw ingredient intake through to high-speed slicing and flow-wrapping, our controls engineers implement deterministic automation tailored for commercial bakery machinery:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Feature 1 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#6DA7BF]/10 border border-[#6DA7BF]/20 flex items-center justify-center text-[#6DA7BF]">
                  <Scale className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Bulk Ingredient Weighing &amp; Silo Pneumatics</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Automated dense-phase pneumatic conveying for flour, sugar, and micro-ingredients. Features load-cell loss-in-weight batch hoppers, automated water temperature blending (chilled, mains, hot), and ATEX Zone 22 combustible flour dust safety interlocks.
                </p>
                <div className="pt-2 text-xs text-[#6DA7BF] font-semibold flex items-center gap-1">
                  <span>Batch Precision &plusmn;50g &amp; Dust Mitigation</span>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
                  <RotateCcw className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Continuous &amp; Batch Spiral Dough Mixing</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Real-time VFD torque and energy telemetry that identifies the exact inflection point of gluten development. Automates dual-speed motor transitions, bowl tilt discharge sequencing, and temperature sensor integration to prevent dough overheating.
                </p>
                <div className="pt-2 text-xs text-teal-400 font-semibold flex items-center gap-1">
                  <span>Gluten Curve Torque Recognition</span>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  <Droplets className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Continuous Spiral Proofer Climate Control</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Psychrometric wet-bulb and dry-bulb PID closed loops controlling modulating steam valves, chilled water dehumidification, and ultrasonic foggers. Maintains uniform 38°C / 85% RH across all spiral tiers, preventing dough skinning and collapse.
                </p>
                <div className="pt-2 text-xs text-blue-400 font-semibold flex items-center gap-1">
                  <span>Psychrometric Climate Precision &plusmn;1% RH</span>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                  <Flame className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Multi-Zone Gas &amp; Electric Tunnel Ovens</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Independent top and bottom burner modulation across 3 to 8 thermal zones. Integrates wire mesh belt VFD speed coordination, exhaust moisture damper modulation, BS EN 746-2 burner management, and automated optical crumb color pyrometry.
                </p>
                <div className="pt-2 text-xs text-amber-400 font-semibold flex items-center gap-1">
                  <span>Dynamic Thermal Profiling &amp; Gas Savings</span>
                </div>
              </div>

              {/* Feature 5 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                  <SlidersHorizontal className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Dough Dividers &amp; High-Speed Rounders</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  High-speed servo motion control for volumetric and vacuum dough dividing pistons. Features closed-loop weight feedback from downstream checkweighers, dynamic piston stroke auto-trimming, and oil-free cutting lubrication sequencing.
                </p>
                <div className="pt-2 text-xs text-purple-400 font-semibold flex items-center gap-1">
                  <span>Dynamic Servo Portion Auto-Trimming</span>
                </div>
              </div>

              {/* Feature 6 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Package className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Depanning, Ambient Cooling &amp; Packaging</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Automated vacuum needle and suction cup depanning cells. Multi-tier ambient cooling spiral tension regulation, automated pan return loops, high-speed blade bread slicers, and seamless PackML synchronization to flow-wrappers and baggers.
                </p>
                <div className="pt-2 text-xs text-emerald-400 font-semibold flex items-center gap-1">
                  <span>PackML &amp; Zero-Disruption Pan Circulation</span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Safety & Machinery Standards */}
        <section className="py-16 border-b border-white/10 bg-[#070D16]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              <div className="lg:col-span-6 space-y-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#6DA7BF]">Safety &amp; Compliance</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  EN 1672-2 Hygiene &amp; ISO 13849 Category 3/4 Functional Safety
                </h2>
                <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  Commercial bakery machinery presents significant mechanical and thermal hazards: high-torque rotating mixer arms, nip points on dough sheeters, and combustion hazards in direct-fired gas ovens.
                </p>
                <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  MASK Control Systems ensures complete protection for your operators while maintaining uninterrupted production speed:
                </p>

                <ul className="space-y-3 text-sm text-slate-300 font-light">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>BS EN 453 Mixer Safeguarding:</strong> Dual-channel interlock switches, automated slow-speed bowl inching with hold-to-run safety, and motor mechanical brake monitoring.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>BS EN 746-2 Gas Oven Combustion Safety:</strong> Automated pre-purge cycles, continuous flame scanner supervision, double-block-and-bleed safety shutoff valves, and high/low gas pressure interlocks.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Hygienic Electrical Cabinets:</strong> Grade 304/316L stainless steel enclosures with sloping tops, IP66 dust-tight protection, and anti-static cabling to eliminate flour dust ignition hazards.</span>
                  </li>
                </ul>

                <div className="pt-2">
                  <Link 
                    href="/electrical-control-panel-design/"
                    className="text-xs font-semibold text-[#6DA7BF] hover:underline flex items-center gap-1"
                  >
                    Explore our bespoke electrical control panel design services <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="p-6 sm:p-8 rounded-2xl bg-[#0C121C] border border-white/10 space-y-6">
                  <h3 className="text-lg font-bold text-white border-b border-white/10 pb-4 flex items-center justify-between">
                    <span>Industrial Bakery Compliance Matrix</span>
                    <Shield className="w-5 h-5 text-[#6DA7BF]" />
                  </h3>

                  <div className="space-y-4 text-xs sm:text-sm">
                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-semibold text-white flex items-center justify-between">
                        <span>BS EN 1672-2:2020 Hygiene Directive</span>
                        <span className="text-emerald-400 font-mono text-xs">Food Cleanability</span>
                      </div>
                      <p className="text-slate-400 font-light">Eliminates horizontal flour catch ledges, hollow pins, and provides washdown-ready electrical panels.</p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-semibold text-white flex items-center justify-between">
                        <span>BS EN 746-2 Combustion Safety</span>
                        <span className="text-teal-400 font-mono text-xs">Gas Oven Burners</span>
                      </div>
                      <p className="text-slate-400 font-light">Certified flame failure safeguarding and automatic fuel shutoff for direct gas-fired tunnel ovens.</p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-semibold text-white flex items-center justify-between">
                        <span>ISO 13849-1 (Cat 3 / PLd)</span>
                        <span className="text-blue-400 font-mono text-xs">Functional Safety</span>
                      </div>
                      <p className="text-slate-400 font-light">Integrated safety PLC architectures managing E-stops, interlocked guards, and optical light curtains.</p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-semibold text-white flex items-center justify-between">
                        <span>PackML (OMAC Guidelines)</span>
                        <span className="text-purple-400 font-mono text-xs">Line Sync</span>
                      </div>
                      <p className="text-slate-400 font-light">Standardised state machine handshakes synchronising depanning, cooling conveyors, and bagging.</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Software Architecture & Recipe Management */}
        <section className="py-16 border-b border-white/10 bg-[#0C121C]/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6DA7BF]">Control Architecture</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-2">
                PLC Platforms, Multi-Zone Recipe Control &amp; Energy Tracking
              </h2>
              <p className="text-sm sm:text-base text-slate-400 font-light mt-3 leading-relaxed">
                Whether retrofitting a 30-year-old tunnel oven or commissioning a high-capacity greenfield plant, we engineer scalable automation architectures:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 not-prose">
              
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-teal-500/20 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-base">Siemens SIMATIC S7-1500</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-teal-500/20 text-teal-300">S7-1500 &amp; ET 200SP</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  The standard platform across European commercial bakery machinery (Haas, Koenig, Mecatherm). Structured SCL blocks manage multi-zone burner loops, proofer humidity cascades, and high-speed PROFINET servo motor synchronization.
                </p>
                <div className="pt-2">
                  <Link href="/siemens-plc/" className="text-xs font-semibold text-[#6DA7BF] hover:underline flex items-center gap-1">
                    Explore Siemens capabilities <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-blue-500/20 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-base">Rockwell Automation</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-500/20 text-blue-300">GuardLogix 5380</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Ideal for large UK biscuit and snack plants standardising on Rockwell. Custom Add-On Instructions (AOIs) handle CIP cycle tracking, oven temperature setpoint ramp/soaks, and integrated CIP Safety over EtherNet/IP.
                </p>
                <div className="pt-2">
                  <Link href="/allen-bradley-plc/" className="text-xs font-semibold text-[#6DA7BF] hover:underline flex items-center gap-1">
                    Explore Rockwell capabilities <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-purple-500/20 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-base">OEE &amp; Energy Dashboards</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-purple-500/20 text-purple-300">Ignition &amp; Wonderware</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Real-time SCADA dashboards tracking kWh electricity and cubic metres of natural gas consumed per kilogram of finished baked product. Enables proactive predictive maintenance on burner nozzles and conveyor chain wear.
                </p>
                <div className="pt-2">
                  <Link href="/systems-integration/" className="text-xs font-semibold text-[#6DA7BF] hover:underline flex items-center gap-1">
                    Explore SCADA integration <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section className="py-16 border-b border-white/10 bg-[#070D16]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6DA7BF]">Technical Guidance</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-2">
                Frequently Asked Questions: Bakery Automation
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 font-light mt-2">
                Key questions asked by UK commercial bakery managers, operations directors, and maintenance leads:
              </p>
            </div>

            <div className="space-y-4 not-prose">
              
              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    How does automated multi-zone tunnel oven control improve bake consistency and energy efficiency?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  Industrial tunnel ovens feature 3 to 8 independent thermal zones spanning flash heat, core baking, and crust coloration. Our automation systems deploy precision modulating burner controllers, variable-speed exhaust damper actuators, and optical product pyrometers. By continuously balancing radiant heat and convective airflow against wire mesh belt throughput speeds, the system eliminates heat stratification and reduces gas consumption by 12% to 22% compared to mechanical damper setups.
                </div>
              </details>

              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    How is dough gluten development monitored automatically during high-speed mixing?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  Rather than relying on arbitrary batch timers, our mixer automation monitors real-time motor torque curves and energy absorption via high-frequency VFD telemetry. As flour hydrates and gluten proteins bond, torque increases to an identifiable peak. The PLC detects this inflection point, automatically switches speeds, and terminates mixing at optimal gluten viscoelasticity, eliminating batch-to-batch density variations caused by flour harvest differences.
                </div>
              </details>

              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    What safety standards govern high-speed industrial bakery machinery in the UK?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  UK bakery machinery must conform to BS EN 1672-2 (hygiene requirements), BS EN 453 (dough mixers safety), and BS EN 746-2 (safety requirements for combustion and fuel handling on gas-fired ovens). Machine safeguarding is engineered to ISO 13849-1 Category 3 / PLd or Category 4 / PLe, incorporating dual-channel safety interlocks on mixer bowls, optical light curtains at pan feeding stations, and gas safety shut-off valve proving systems.
                </div>
              </details>

              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    How do you control humidity and temperature inside continuous spiral proofers?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  Our proofer climate control systems utilize psychrometric wet-bulb and dry-bulb algorithms governing modulating steam injection valves, chilled water dehumidification coils, and ultrasonic foggers. This maintains tight environmental tolerances (typically 38°C dry bulb and 85% relative humidity) across all vertical spiral tiers, preventing dough skinning and ensuring uniform dough expansion before entering the oven.
                </div>
              </details>

              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    Can your control system execute rapid recipe changeovers between different bakery lines?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  Yes. Built on the ISA-88 batch standard, our touchscreen recipe management system allows operators to switch products (such as white sandwich loaves to seeded artisanal boules or brioche) with a single touch. The PLC automatically resets ingredient scaling targets, mixer speed profiles, proofer dwell times, oven zone temperature setpoints, and slicer thickness settings in seconds.
                </div>
              </details>

            </div>
          </div>
        </section>

        {/* High-Converting CTA Box */}
        <section className="py-16 bg-[#070D16]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0C121C] via-[#0A1628] to-[#070D16] border border-[#6DA7BF]/40 shadow-2xl relative overflow-hidden not-prose">
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#6DA7BF]/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="space-y-4 max-w-3xl">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#6DA7BF]/10 text-[#6DA7BF] border border-[#6DA7BF]/30">
                    Industrial Bakery &amp; Confectionery Engineering
                  </span>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                    Upgrade Your Bakery Line Speed, Oven Efficiency &amp; Batch Consistency
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                    Discuss your plant bakery line upgrade, tunnel oven control retrofit, or automated mixing requirements with our senior control systems engineers. We deliver bespoke electrical designs, proven PLC software, and seamless on-site commissioning across the UK.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 shrink-0">
                  <Link
                    href="/contact/"
                    className="px-8 py-4 rounded-xl bg-[#6DA7BF] text-slate-950 font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all text-center shadow-lg flex items-center justify-center gap-2"
                  >
                    <span>Request Engineering Proposal</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href="tel:+447412999343"
                    className="px-8 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-bold text-xs uppercase tracking-wider hover:bg-white/10 transition-all text-center flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-[#6DA7BF]" />
                    <span>+44 7412 999343</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}
