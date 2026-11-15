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
  Beer,
  Wine
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Brewing & Distilling Automation: UK Controls',
  description: 'Bespoke UK brewhouse control panels, ATEX milling safety, automated fermentation cooling loops, and recipe management for craft breweries and distilleries.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/brewing-distilling-automation/',
  },
  openGraph: {
    title: 'Brewing & Distilling Automation: UK Controls',
    description: 'Bespoke UK brewhouse control panels, ATEX milling safety, automated fermentation cooling loops, and recipe management for craft breweries and distilleries.',
    url: 'https://maskcontrols.com/industries/brewing-distilling-automation/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/brewing-distilling-automation.jpg',
        width: 1200,
        height: 630,
        alt: 'Craft Brewhouse and Distillery Automation Control Panel Systems UK',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Brewing & Distilling Automation: UK Controls',
    description: 'Bespoke UK brewhouse control panels, ATEX milling safety, automated fermentation cooling loops, and recipe management for craft breweries and distilleries.',
    images: ['https://maskcontrols.com/images/brewing-distilling-automation.jpg'],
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
          name: 'Brewing & Distilling Automation',
          item: 'https://maskcontrols.com/industries/brewing-distilling-automation/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/brewing-distilling-automation/#service',
      name: 'Brewing & Distilling Process Automation & Brewhouse Control Panels',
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
        { '@type': 'AdministrativeArea', name: 'Cornwall' },
        { '@type': 'AdministrativeArea', name: 'Somerset' },
        { '@type': 'AdministrativeArea', name: 'Yorkshire' },
        { '@type': 'AdministrativeArea', name: 'Scotland' },
      ],
      description: 'Custom electrical control panels, ATEX Zone 1/2 safety engineering, automated fermentation cellar cooling, and ISA-88 recipe management for UK craft breweries and artisan distilleries.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How does MASK Control Systems ensure DSEAR and ATEX compliance in distilleries?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Ethanol vapour emitted during distilling constitutes an explosive atmosphere classified under DSEAR as ATEX Zone 1 or Zone 2. We design intrinsically safe galvanic isolation barriers (Ex i) for all tank instrumentation, utilize flameproof Ex d or increased safety Ex e junction boxes in hazardous zones, and place main non-Ex control panels outside the classified boundary. In addition, grain milling areas are engineered to mitigate combustible dust ignition under ATEX Zone 21/22 guidelines.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can your brewhouse automation system execute multi-step infusion mashing automatically?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Our PLC automation systems execute fully automated multi-step temperature infusion profiles. The controller manages strike water blending valves, rakes speed and elevation VFDs, underlet water additions, and recirculation vorlauf cycles. Transitioning between beta-amylase holds, alpha-amylase conversion rests, and mash-out temperatures occurs with sub-degree accuracy, guaranteeing consistent extract efficiency and fermentability batch after batch.',
          },
        },
        {
          '@type': 'Question',
          name: 'How is automated cut switching handled in commercial spirit distillation?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'In batch pot stills and continuous columns, automated spirit cut sequencing between foreshots (heads), hearts (potable product), and feints (tails) is achieved via high-precision vapor temperature transmitters, inline Coriolis mass flowmeters, and pneumatic three-way sanitary divert valves. The system automatically routes fractions to separate spirit receivers based on predefined recipe criteria, while providing manual override options for distillers sensory evaluation.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can fermentation cellar temperatures be controlled and monitored remotely?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Our fermentation control architecture regulates multi-zone glycol jacket solenoid valves for each conical fermenter and conditioning tank. Head brewers can monitor gravity attenuation, execute programmed diacetyl rest temperature ramps, and adjust cooling setpoints remotely via smartphone or tablet through a secure, encrypted SCADA interface with automated alarm notifications for temperature deviations.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does your software assist with HMRC duty audit trails and compliance logging?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Our SCADA and batch logging architectures automatically record exact liquor volumes, grain bill weights, fermentation profiles, and spirit yield proofs. These records are stored in tamper-evident relational databases with automated reporting modules specifically formatted to simplify HMRC excise duty verification and traceability audits.',
          },
        },
      ],
    },
  ],
};

export default function BrewingDistillingAutomationPage() {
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
            <span className="text-white font-medium truncate">Brewing &amp; Distilling Automation</span>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative pt-12 pb-16 md:pt-16 md:pb-20 border-b border-white/10 bg-gradient-to-b from-[#0C121C] via-[#070D16] to-[#070D16] overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#6DA7BF]/5 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#6DA7BF]/15 text-[#6DA7BF] border border-[#6DA7BF]/30 flex items-center gap-1.5">
                <Beer className="w-3.5 h-3.5 text-[#6DA7BF]" />
                Brewery &amp; Distillery Engineering
              </span>
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider bg-amber-500/10 text-amber-300 border border-amber-500/30 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                DSEAR &amp; ATEX Zone 2 Compliant
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.15]">
                  Craft Brewing &amp; Distilling Automation: Brewhouse Control Panels, ATEX Milling &amp; Fermentation Systems
                </h1>

                <p className="text-lg sm:text-xl text-slate-300 font-light leading-relaxed">
                  Engineered for UK craft breweries, whisky distilleries, and artisan gin producers. MASK Control Systems Ltd delivers custom brewhouse control panels, ATEX-compliant ethanol vapor safety, multi-zone glycol cellar refrigeration, and automated batch recipe management that guarantee repeatable product quality and energy efficiency.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href="/contact/"
                    className="px-6 py-3.5 rounded-xl bg-[#6DA7BF] text-slate-950 font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all text-center shadow-lg flex items-center gap-2"
                  >
                    <span>Request Brewhouse Consultation</span>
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
                    src="/images/brewing-distilling-automation.jpg"
                    alt="Craft Brewhouse and Distillery Automation Control Panel Systems UK"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 500px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070D16]/90 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10">
                    <p className="text-xs text-slate-300 font-light flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Turnkey brewhouse and cellar automation engineered in Cullompton, Devon.</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Engineering Benchmarks Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/10 not-prose">
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/5">
                <div className="text-2xl font-bold text-[#6DA7BF]">ATEX 1/2</div>
                <div className="text-xs text-slate-400 mt-1">Ethanol Vapor Hazardous Area Safety</div>
              </div>
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/5">
                <div className="text-2xl font-bold text-emerald-400">&plusmn;0.2&deg;C</div>
                <div className="text-xs text-slate-400 mt-1">Multi-Zone Cellar Glycol Precision</div>
              </div>
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/5">
                <div className="text-2xl font-bold text-amber-400">ISA-88</div>
                <div className="text-xs text-slate-400 mt-1">Automated Batch Recipe Architecture</div>
              </div>
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/5">
                <div className="text-2xl font-bold text-white">HMRC Duty</div>
                <div className="text-xs text-slate-400 mt-1">Automated Batch Volume Audit Logs</div>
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
                  <Wine className="w-6 h-6" />
                </div>
                <div className="space-y-3">
                  <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    Balancing Brewing Craft with Rigorous Control Engineering
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                    Craft brewing and artisan spirit distillation are rooted in artisanal recipes, but scaling production profitably requires uncompromising repeatability. Inconsistent mash conversion temperatures degrade fermentability; erratic boil vigor wastes expensive steam; and runaway fermentation temperatures ruin delicate ester profiles. Furthermore, ethanol vapors in distilleries and combustible grain dust in malt mills introduce severe regulatory obligations under DSEAR.
                  </p>
                  <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                    MASK Control Systems Ltd delivers turnkey electrical design, ATEX hazardous area integration, and PLC/SCADA programming specifically tailored for UK beverage producers. From multi-vessel brewhouses (HLT, Mash Tun, Lauter Tun, Kettle, Whirlpool) to spirit pot stills and automated cellar tank farms, we engineer solutions that empower head brewers and distillers with complete process control.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Brewhouse & Distillery Automation Capabilities */}
        <section className="py-16 border-b border-white/10 bg-[#0C121C]/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6DA7BF]">Process Automation Scope</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-2">
                Turnkey Control for Brewhouse, Distilling &amp; Cellar Operations
              </h2>
              <p className="text-sm sm:text-base text-slate-400 font-light mt-3 leading-relaxed">
                From malt intake and grain hydration through to spirit distillation and kegging, our engineering team implements deterministic automation designed around your specific craft recipes:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Feature 1 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#6DA7BF]/10 border border-[#6DA7BF]/20 flex items-center justify-center text-[#6DA7BF]">
                  <Flame className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Malt Intake &amp; ATEX Zone 21/22 Grinding</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Dry grain handling creates combustible dust hazards. We engineer ATEX-rated malt augers, de-stoner interlocks, and two-roller/four-roller mill speed controls with integrated magnetic metal traps, spark detection, and explosion relief monitoring compliant with DSEAR.
                </p>
                <div className="pt-2 text-xs text-[#6DA7BF] font-semibold flex items-center gap-1">
                  <span>Combustible Dust DSEAR Compliance</span>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                  <Thermometer className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Mash &amp; Lauter Tun Automation</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Automated strike water temperature blending via modulating steam valves and hygienic flowmeters. Features variable-speed rakes height and rotation VFDs, differential pressure differential vorlauf recirculation monitoring, and automated sparge water sequencing.
                </p>
                <div className="pt-2 text-xs text-amber-400 font-semibold flex items-center gap-1">
                  <span>Extract Yield &amp; Wort Clarity Optimization</span>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Wort Kettle &amp; Whirlpool Management</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Dynamic steam jacket modulating pressure control ensuring vigorous rolling boil while eliminating boil-overs via optical foam sensors. Automates multi-stage hop addition dosers, whirlpool spin timing, trub settling rests, and counterflow heat exchanger cooling.
                </p>
                <div className="pt-2 text-xs text-red-400 font-semibold flex items-center gap-1">
                  <span>Energy Recovery &amp; DMS Evaporation Control</span>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  <Activity className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Cellar Glycol &amp; Fermentation Control</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Individual dual-zone glycol solenoid valve regulation for 10 to 50+ conical Unitanks. Supports custom fermentation curves, programmed diacetyl rest temperature steps, cold crash cooling schedules, and real-time cellar manifold pressure telemetry.
                </p>
                <div className="pt-2 text-xs text-blue-400 font-semibold flex items-center gap-1">
                  <span>Multi-Zone Jacket Precision &plusmn;0.2&deg;C</span>
                </div>
              </div>

              {/* Feature 5 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                  <Droplets className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Distillery Pot Still &amp; Column Automation</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Precision steam boiler modulation for wash stills and spirit stills. Automates dephlegmator reflux temperature, condenser cooling water flow, and automated pneumatic divert cut switching between foreshots, hearts, and feints based on vapor temperature and alcohol proof.
                </p>
                <div className="pt-2 text-xs text-purple-400 font-semibold flex items-center gap-1">
                  <span>Automated Spirit Cut Switching &amp; Proof Tracking</span>
                </div>
              </div>

              {/* Feature 6 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <RotateCcw className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Automated Brewhouse CIP &amp; Sanitisation</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Dedicated skid control for 2-tank and 3-tank CIP sets (hot caustic, acid neutraliser, cold sanitiser). Features automatic recovery rinse logic, conductivity verification, and pump frequency regulation to ensure turbulent pipe cleaning velocities.
                </p>
                <div className="pt-2 text-xs text-emerald-400 font-semibold flex items-center gap-1">
                  <span>Chemical Recovery &amp; Hygiene Validation</span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ATEX & Safety Engineering */}
        <section className="py-16 border-b border-white/10 bg-[#070D16]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              <div className="lg:col-span-6 space-y-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#6DA7BF]">Hazardous Area Safety</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  DSEAR &amp; ATEX Zone 1/2 Certified Engineering for UK Distilleries
                </h2>
                <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  Distilling ethanol creates flammable vapor concentrations that can easily ignite from electrical sparks, hot surfaces, or electrostatic discharges. The Health and Safety Executive (HSE) enforces strict compliance under the Dangerous Substances and Explosive Atmospheres Regulations (DSEAR 2002).
                </p>
                <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  MASK Control Systems ensures complete legal compliance through certified engineering practices:
                </p>

                <ul className="space-y-3 text-sm text-slate-300 font-light">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Intrinsically Safe Circuits (Ex i):</strong> Field sensors located on still heads, condensers, and spirit safes are isolated using Pepperl+Fuchs galvanic isolator barriers, limiting electrical energy below ignition levels.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Purged &amp; Pressurised Enclosures (Ex p):</strong> Where HMIs or controls must reside in spirit room areas, we design positive-pressure inert air purge systems with automatic power cutoffs upon pressure loss.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Earthing &amp; Static Bonding Audits:</strong> Comprehensive bonding of stainless pipework, spirit pumps, and transfer hoses to eliminate static accumulation during high-volume spirit transfers.</span>
                  </li>
                </ul>

                <div className="pt-2">
                  <Link 
                    href="/atex-dsear-hazardous-area-control-panel-design-guide/"
                    className="text-xs font-semibold text-[#6DA7BF] hover:underline flex items-center gap-1"
                  >
                    Read our complete engineering guide on ATEX &amp; DSEAR panel design <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="p-6 sm:p-8 rounded-2xl bg-[#0C121C] border border-white/10 space-y-6">
                  <h3 className="text-lg font-bold text-white border-b border-white/10 pb-4 flex items-center justify-between">
                    <span>Brewery &amp; Distillery Compliance Matrix</span>
                    <Shield className="w-5 h-5 text-[#6DA7BF]" />
                  </h3>

                  <div className="space-y-4 text-xs sm:text-sm">
                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-semibold text-white flex items-center justify-between">
                        <span>DSEAR 2002 Statutory Regulation</span>
                        <span className="text-emerald-400 font-mono text-xs">UK Legal Standard</span>
                      </div>
                      <p className="text-slate-400 font-light">Mandatory hazardous area classification and risk mitigation for flammable spirit storage and grain milling.</p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-semibold text-white flex items-center justify-between">
                        <span>BS EN 60079 Explosive Atmospheres</span>
                        <span className="text-teal-400 font-mono text-xs">Ex Equipment Build</span>
                      </div>
                      <p className="text-slate-400 font-light">Certified Ex d, Ex e, and Ex i electrical equipment selection for gas (Zone 1/2) and dust (Zone 21/22).</p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-semibold text-white flex items-center justify-between">
                        <span>ISA-88 Batch Recipe Standard</span>
                        <span className="text-blue-400 font-mono text-xs">Modular Software</span>
                      </div>
                      <p className="text-slate-400 font-light">Standardised batch control architecture separating equipment phases from specific product recipes.</p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-semibold text-white flex items-center justify-between">
                        <span>HMRC Notice 197 / Spirits Duty</span>
                        <span className="text-purple-400 font-mono text-xs">Audit Traceability</span>
                      </div>
                      <p className="text-slate-400 font-light">Automated digital logging of production volumes, temperature compensation, and spirit transfer records.</p>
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
                PLC Platforms, Remote SCADA &amp; Cloud Recipe Control
              </h2>
              <p className="text-sm sm:text-base text-slate-400 font-light mt-3 leading-relaxed">
                We engineer scalable automation platforms matching your brewery or distillery budget and expansion goals:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 not-prose">
              
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-teal-500/20 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-base">Siemens TIA Portal</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-teal-500/20 text-teal-300">S7-1500 &amp; ET 200SP</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Standard platform for high-throughput commercial breweries. Features modular SCL function blocks for PID steam valves, PROFINET remote I/O on brewhouse skids, and seamless WinCC Unified touchscreen HMI graphics.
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
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-500/20 text-blue-300">CompactLogix 5380</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Engineered using Studio 5000 Logix Designer. Ideal for modular brewhouses requiring expandable POINT I/O, EtherNet/IP valve manifolds, and intuitive Ladder logic diagnostics for internal maintenance teams.
                </p>
                <div className="pt-2">
                  <Link href="/allen-bradley-plc/" className="text-xs font-semibold text-[#6DA7BF] hover:underline flex items-center gap-1">
                    Explore Rockwell capabilities <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-purple-500/20 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-base">Ignition SCADA &amp; Cloud</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-purple-500/20 text-purple-300">Web &amp; Mobile Access</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Real-time web-based SCADA dashboards accessible from any tablet or phone. View cellar tank temperatures, receive automated fermentation alerts, log energy usage per barrel, and export HMRC audit reports.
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
                Frequently Asked Questions: Brewing &amp; Distilling
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 font-light mt-2">
                Expert answers regarding DSEAR compliance, automated mashing, and spirit cut regulation:
              </p>
            </div>

            <div className="space-y-4 not-prose">
              
              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    How does MASK Control Systems ensure DSEAR and ATEX compliance in distilleries?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  Ethanol vapour emitted during distilling constitutes an explosive atmosphere classified under DSEAR as ATEX Zone 1 or Zone 2. We design intrinsically safe galvanic isolation barriers (Ex i) for all tank instrumentation, utilize flameproof Ex d or increased safety Ex e junction boxes in hazardous zones, and place main non-Ex control panels outside the classified boundary. In addition, grain milling areas are engineered to mitigate combustible dust ignition under ATEX Zone 21/22 guidelines.
                </div>
              </details>

              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    Can your brewhouse automation system execute multi-step infusion mashing automatically?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  Yes. Our PLC automation systems execute fully automated multi-step temperature infusion profiles. The controller manages strike water blending valves, rakes speed and elevation VFDs, underlet water additions, and recirculation vorlauf cycles. Transitioning between beta-amylase holds, alpha-amylase conversion rests, and mash-out temperatures occurs with sub-degree accuracy, guaranteeing consistent extract efficiency and fermentability batch after batch.
                </div>
              </details>

              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    How is automated cut switching handled in commercial spirit distillation?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  In batch pot stills and continuous columns, automated spirit cut sequencing between foreshots (heads), hearts (potable product), and feints (tails) is achieved via high-precision vapor temperature transmitters, inline Coriolis mass flowmeters, and pneumatic three-way sanitary divert valves. The system automatically routes fractions to separate spirit receivers based on predefined recipe criteria, while providing manual override options for distillers sensory evaluation.
                </div>
              </details>

              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    Can fermentation cellar temperatures be controlled and monitored remotely?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  Yes. Our fermentation control architecture regulates multi-zone glycol jacket solenoid valves for each conical fermenter and conditioning tank. Head brewers can monitor gravity attenuation, execute programmed diacetyl rest temperature ramps, and adjust cooling setpoints remotely via smartphone or tablet through a secure, encrypted SCADA interface with automated alarm notifications for temperature deviations.
                </div>
              </details>

              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    Does your software assist with HMRC duty audit trails and compliance logging?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  Yes. Our SCADA and batch logging architectures automatically record exact liquor volumes, grain bill weights, fermentation profiles, and spirit yield proofs. These records are stored in tamper-evident relational databases with automated reporting modules specifically formatted to simplify HMRC excise duty verification and traceability audits.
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
                    Bespoke Brewhouse &amp; Distillery Engineering
                  </span>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                    Upgrade Your Brewhouse Efficiency, Cellar Control &amp; Spirit Yield
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                    Discuss your brewery expansion, new distillery installation, or brewhouse control panel upgrade with our senior EC&amp;I engineers. We deliver bespoke electrical designs, ATEX/DSEAR compliance, and seamless on-site commissioning across the UK.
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
