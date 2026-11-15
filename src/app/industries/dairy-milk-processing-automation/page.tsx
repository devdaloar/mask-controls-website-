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
  Server
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Dairy & Milk Automation: UK Control Systems',
  description: 'Bespoke UK control panel design and PLC automation for dairy processing, pasteurisation skids, automated CIP systems, and EHEDG-compliant facilities.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/dairy-milk-processing-automation/',
  },
  openGraph: {
    title: 'Dairy & Milk Automation: UK Control Systems',
    description: 'Bespoke UK control panel design and PLC automation for dairy processing, pasteurisation skids, automated CIP systems, and EHEDG-compliant facilities.',
    url: 'https://maskcontrols.com/industries/dairy-milk-processing-automation/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/dairy-milk-processing-automation.jpg',
        width: 1200,
        height: 630,
        alt: 'Hygienic Stainless Steel IP69K Control Panel for Dairy and Milk Processing Automation',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dairy & Milk Automation: UK Control Systems',
    description: 'Bespoke UK control panel design and PLC automation for dairy processing, pasteurisation skids, automated CIP systems, and EHEDG-compliant facilities.',
    images: ['https://maskcontrols.com/images/dairy-milk-processing-automation.jpg'],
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
          name: 'Dairy & Milk Processing Automation',
          item: 'https://maskcontrols.com/industries/dairy-milk-processing-automation/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/dairy-milk-processing-automation/#service',
      name: 'Dairy & Milk Processing Automation & Hygienic Control Panels',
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
        { '@type': 'AdministrativeArea', name: 'Somerset' },
        { '@type': 'AdministrativeArea', name: 'Cornwall' },
        { '@type': 'AdministrativeArea', name: 'Dorset' },
        { '@type': 'AdministrativeArea', name: 'Cheshire' },
        { '@type': 'AdministrativeArea', name: 'Gloucestershire' },
      ],
      description: 'Turnkey electrical control panel design, PLC programming, pasteurisation skid control, and automated Clean-In-Place (CIP) systems for UK dairy processors and creameries.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How does automated pasteurisation control comply with UK food safety regulations?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Our pasteurisation control systems integrate dual-redundant calibrated temperature transmitters, magnetic flow meters, and legal flow diversion valves (FDV) governed by safety-rated PLC logic. If the milk temperature falls below statutory pasteurisation thresholds (typically 72°C for 15 seconds in HTST systems), the diversion valve automatically activates in less than 500 milliseconds, returning milk to the balance tank. Every batch cycle is digitally timestamped and recorded in tamper-proof audit logs compliant with BRCGS Issue 9 and Food Standards Agency requirements.',
          },
        },
        {
          '@type': 'Question',
          name: 'What enclosure specifications are required for dairy washdown environments?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Dairy washdown environments require IP69K rated enclosures fabricated from AISI Grade 316L stainless steel with a fine surface roughness (Ra < 0.8 µm). Cabinets feature a 30-degree integrated sloped roof to prevent fluid and microbial pooling, external wall mounting standoffs (minimum 50mm clearance), blue FDA-compliant antimicrobial silicone seals, and hygienic stainless steel cable glands without exposed threads.',
          },
        },
        {
          '@type': 'Question',
          name: 'How can automated Clean-In-Place (CIP) reduce water and chemical consumption in dairies?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Traditional timer-based CIP flushes run for fixed durations regardless of vessel cleanliness, wasting thousands of litres of heated water and caustic/acid wash. Our automated CIP systems utilise real-time inductive conductivity sensors, turbidity meters, and flow monitors. The PLC dynamically switches between pre-rinse, caustic wash, acid cycle, and final rinse only when exact chemical concentrations and optical clarity parameters are satisfied, routinely cutting chemical and water usage by 25% to 35%.',
          },
        },
        {
          '@type': 'Question',
          name: 'Which PLC platforms do you recommend for UK milk processing plants?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We primarily design around Siemens SIMATIC S7-1500 and ET 200SP I/O, which is the dominant standard across European and UK dairy equipment manufacturers (Tetra Pak, GEA, SPX Flow). For facilities standardising on North American architectures, we engineer equivalent Rockwell Automation CompactLogix and ControlLogix solutions. All systems feature IO-Link master modules for direct digital telemetry from hygienic instrumentation.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can MASK Control Systems retrofit older dairy skids during weekend changeover windows?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. With fresh milk arriving daily, dairy processors cannot afford prolonged downtime. We perform complete electrical and software pre-commissioning at our Devon workshop, conduct comprehensive Factory Acceptance Testing (FAT), and utilize pre-wired swing-arm terminal adapters. On-site installation and cutover are typically completed over scheduled weekend maintenance windows without compromising Monday morning milk intake.',
          },
        },
      ],
    },
  ],
};

export default function DairyMilkProcessingAutomationPage() {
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
            <span className="text-white font-medium truncate">Dairy &amp; Milk Processing</span>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative pt-12 pb-16 md:pt-16 md:pb-20 border-b border-white/10 bg-gradient-to-b from-[#0C121C] via-[#070D16] to-[#070D16] overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#6DA7BF]/5 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#6DA7BF]/15 text-[#6DA7BF] border border-[#6DA7BF]/30">
                Dairy &amp; Creamery Sector
              </span>
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                EHEDG &amp; BS EN 1672-2 Compliant
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.15]">
                  Dairy &amp; Milk Processing Automation: Hygienic Control Panels, Pasteurisation &amp; CIP Systems
                </h1>

                <p className="text-lg sm:text-xl text-slate-300 font-light leading-relaxed">
                  Engineered specifically for UK creameries, milk processing dairies, and cheese manufacturers. MASK Control Systems Ltd delivers bespoke IP69K stainless steel control panels, automated Clean-In-Place (CIP) sequencing, and fail-safe pasteurisation skid control that eliminate bacterial contamination risks and maximize plant throughput.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href="/contact/"
                    className="px-6 py-3.5 rounded-xl bg-[#6DA7BF] text-slate-950 font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all text-center shadow-lg flex items-center gap-2"
                  >
                    <span>Request Dairy Engineering Consultation</span>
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
                    src="/images/dairy-milk-processing-automation.jpg"
                    alt="Hygienic Stainless Steel IP69K Control Panel for Dairy and Milk Processing Automation"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 500px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070D16]/90 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10">
                    <p className="text-xs text-slate-300 font-light flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                      <span>Custom 316L sloped-roof hygienic control panel engineered in Cullompton, Devon.</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Engineering Benchmarks Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/10 not-prose">
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/5">
                <div className="text-2xl font-bold text-[#6DA7BF]">IP69K</div>
                <div className="text-xs text-slate-400 mt-1">Grade 316L Washdown Enclosures</div>
              </div>
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/5">
                <div className="text-2xl font-bold text-emerald-400">&lt; 500ms</div>
                <div className="text-xs text-slate-400 mt-1">Legal Diversion Valve Fail-Safe</div>
              </div>
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/5">
                <div className="text-2xl font-bold text-teal-400">-30%</div>
                <div className="text-xs text-slate-400 mt-1">Average CIP Chemical &amp; Water Savings</div>
              </div>
              <div className="p-4 rounded-xl bg-[#0C121C] border border-white/5">
                <div className="text-2xl font-bold text-white">BRCGS 9</div>
                <div className="text-xs text-slate-400 mt-1">Automated Audit Trail Generation</div>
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
                    Engineering Dairy Reliability in the Heart of the UK Milk Shed
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                    The UK dairy processing sector operates under unforgiving conditions: raw milk arrives daily from farms and must be received, tested, chilled, and processed within strict microbiological holding windows. At the same time, high-pressure chemical washdowns with 80°C hot water and caustic solutions present an aggressive environment for electrical control enclosures and field sensors.
                  </p>
                  <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                    Headquartered in Cullompton, Devon, amidst the South West’s leading agricultural region, MASK Control Systems Ltd bridges the gap between high-purity sanitary process mechanicals and advanced electrical automation. We engineer turnkey systems for milk intake bays, HTST/UHT pasteurisation skids, automated cream separators, cheese vats, cold tank storage telemetry, and multi-circuit Clean-In-Place (CIP) installations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Dairy Automation Capabilities */}
        <section className="py-16 border-b border-white/10 bg-[#0C121C]/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6DA7BF]">Technical Capabilities</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-2">
                Specialized Process Automation for Modern UK Dairies
              </h2>
              <p className="text-sm sm:text-base text-slate-400 font-light mt-3 leading-relaxed">
                From raw milk tanker reception through to aseptic packaging, our control engineers build deterministic, recipe-driven automation designed around international hygiene directives.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Feature 1 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#6DA7BF]/10 border border-[#6DA7BF]/20 flex items-center justify-center text-[#6DA7BF]">
                  <Thermometer className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">HTST &amp; UHT Pasteurisation Skid Control</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Precision PID temperature cascades for plate and tubular heat exchangers. Features dual-redundant 4-wire PT100 sensors, magnetic flow meter monitoring, and legal Flow Diversion Valve (FDV) interlocks that divert product to balance tanks in sub-500ms if pasteurisation temperature parameters drop.
                </p>
                <div className="pt-2 text-xs text-[#6DA7BF] font-semibold flex items-center gap-1">
                  <span>BRCGS &amp; FSA Legal Audit Compliance</span>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
                  <RotateCcw className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Automated Multi-Circuit CIP Systems</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Eliminate manual chemical dosing and arbitrary timer flushes. Our multi-circuit Clean-In-Place systems utilize toroidal conductivity transmitters and turbidity sensors to optimize pre-rinse, hot caustic wash, acid de-scaling, and final RO sanitiser cycles, cutting water and chemical bills by 25% to 35%.
                </p>
                <div className="pt-2 text-xs text-teal-400 font-semibold flex items-center gap-1">
                  <span>Dynamic Conductivity &amp; Temperature Verification</span>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  <Droplets className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Raw Milk Intake &amp; Silo Farm Telemetry</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Automated tanker offloading manifolds with air-elimination chambers, custody-transfer flowmeters, and automated sampling triggers. Silo telemetry integrates hydrostatic hygienic level probes, multi-point temperature stratification sensors, and automated high-level anti-overfill safety cutouts.
                </p>
                <div className="pt-2 text-xs text-blue-400 font-semibold flex items-center gap-1">
                  <span>Continuous Level &amp; Cold Chain Logging</span>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                  <SlidersHorizontal className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Cream Separators &amp; Homogeniser VFDs</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Variable speed drive control for high-inertia centrifugal separators with automated bowl de-sludge timing. Homogeniser control integrates two-stage hydraulic pressure regulation, anti-cavitation inlet pressure interlocks, and synchronous motor load monitoring.
                </p>
                <div className="pt-2 text-xs text-purple-400 font-semibold flex items-center gap-1">
                  <span>Cavitation Suppression &amp; Fat Standardisation</span>
                </div>
              </div>

              {/* Feature 5 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                  <Workflow className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Cheese Vat &amp; Fermentation Skids</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Recipe management for artisanal and industrial cheese makers. Automates warm water jacket heating profiles, starter culture dosing, automated cutting speed ramps, curd cooking temperature holds, and whey drainage valve sequences with high repeatability.
                </p>
                <div className="pt-2 text-xs text-amber-400 font-semibold flex items-center gap-1">
                  <span>Recipe Precision &amp; Batch Traceability</span>
                </div>
              </div>

              {/* Feature 6 */}
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-[#6DA7BF]/40 transition-all space-y-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Package className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Bottling &amp; End-of-Line Packaging</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  High-speed integration between liquid filling skids, induction cap sealers, sleeve labellers, and case packers. Compliant with PackML standards to ensure seamless handshakes between upstream processing and downstream robotic palletising cells.
                </p>
                <div className="pt-2 text-xs text-emerald-400 font-semibold flex items-center gap-1">
                  <span>PackML &amp; High-Speed Servo Synchronization</span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Hygienic Panel Design Specs */}
        <section className="py-16 border-b border-white/10 bg-[#070D16]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              <div className="lg:col-span-6 space-y-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#6DA7BF]">Hygienic Hardware Engineering</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  IP69K Grade 316L Stainless Steel Control Enclosures Built for Washdown
                </h2>
                <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  Standard industrial control panels quickly deteriorate in dairy processing rooms. Caustic clean-in-place chemicals pit standard steel, while high-pressure washdown water penetrates standard foam gaskets, causing catastrophic short circuits and downtime.
                </p>
                <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  Every washdown control panel engineered by MASK adheres to stringent EHEDG Doc 8 and BS EN 1672-2 guidelines:
                </p>

                <ul className="space-y-3 text-sm text-slate-300 font-light">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>30-Degree Sloped Roof:</strong> Enclosures feature an integrated forward pitch of 30° to guarantee rapid drainage of wash water and eliminate flat surfaces where foreign objects or bacteria can collect.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Grade 316L Stainless Steel:</strong> Corrosion-resistant austenitic stainless steel with a fine grain surface finish (Ra &lt; 0.8 µm), resisting chloride pitting from sanitising agents.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>FDA Blue Silicone Gaskets:</strong> Continuous, seamless blue silicone seals that are easily inspectable for microbial contamination and fully resistant to 80°C washdown at 100 bar.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Hygienic Wall Stand-Off Mounts:</strong> 50mm to 100mm circular standoffs ensure clear separation between the cabinet rear and tiled factory walls, allowing 360-degree high-pressure jet cleaning.</span>
                  </li>
                </ul>

                <div className="pt-2">
                  <Link 
                    href="/ip66-vs-ip69k-hygienic-control-panel-design-guide/"
                    className="text-xs font-semibold text-[#6DA7BF] hover:underline flex items-center gap-1"
                  >
                    Read our technical guide on IP66 vs IP69K hygienic enclosure design <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="p-6 sm:p-8 rounded-2xl bg-[#0C121C] border border-white/10 space-y-6">
                  <h3 className="text-lg font-bold text-white border-b border-white/10 pb-4 flex items-center justify-between">
                    <span>Dairy Compliance Matrix</span>
                    <Shield className="w-5 h-5 text-[#6DA7BF]" />
                  </h3>

                  <div className="space-y-4 text-xs sm:text-sm">
                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-semibold text-white flex items-center justify-between">
                        <span>EHEDG Guidelines (Doc 8, 13, 44)</span>
                        <span className="text-emerald-400 font-mono text-xs">Certified Build</span>
                      </div>
                      <p className="text-slate-400 font-light">Eliminates crevices, horizontal flat surfaces, and dead-legs in sanitary instrument mountings.</p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-semibold text-white flex items-center justify-between">
                        <span>BS EN 1672-2:2020 Hygiene Directive</span>
                        <span className="text-teal-400 font-mono text-xs">Standard Aligned</span>
                      </div>
                      <p className="text-slate-400 font-light">Full compliance with UK machinery safety hygiene zones, splash areas, and cleanability criteria.</p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-semibold text-white flex items-center justify-between">
                        <span>BRCGS Food Safety Issue 9</span>
                        <span className="text-blue-400 font-mono text-xs">Automated Logs</span>
                      </div>
                      <p className="text-slate-400 font-light">Electronic records, digital sign-offs, and batch archive data protection for audit traceability.</p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="font-semibold text-white flex items-center justify-between">
                        <span>3-A Sanitary Standards (63-04)</span>
                        <span className="text-purple-400 font-mono text-xs">Flow &amp; Level</span>
                      </div>
                      <p className="text-slate-400 font-light">Tri-clamp sanitary process connections and electropolished wetted stainless steel parts.</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* PLC, SCADA & Digital Architecture */}
        <section className="py-16 border-b border-white/10 bg-[#0C121C]/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6DA7BF]">Control Architecture</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-2">
                Multi-Vendor PLC, IO-Link &amp; SCADA Integration
              </h2>
              <p className="text-sm sm:text-base text-slate-400 font-light mt-3 leading-relaxed">
                Whether expanding an existing dairy plant or building a greenfield processing facility, we support the UK dairy industry&apos;s leading control platforms:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 not-prose">
              
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-teal-500/20 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-base">Siemens SIMATIC S7-1500</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-teal-500/20 text-teal-300">UK Industry Standard</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  The primary platform across European milk processing lines (Tetra Pak, GEA, Krones). We program in TIA Portal using structured SCL function blocks for recipe management, PID heating loops, and PROFINET communication to distributed ET 200SP hygienic I/O islands.
                </p>
                <div className="pt-2">
                  <Link href="/siemens-plc/" className="text-xs font-semibold text-[#6DA7BF] hover:underline flex items-center gap-1">
                    Explore Siemens capabilities <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-blue-500/20 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-base">Rockwell Automation Logix</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-500/20 text-blue-300">Compact &amp; ControlLogix</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Engineered using Studio 5000 Logix Designer with custom Add-On Instructions (AOIs) for CIP sequencing, pasteurisation valve matrices, and EtherNet/IP communication to hygienic valve manifolds (Festo / Bürkert) and PowerFlex variable speed drives.
                </p>
                <div className="pt-2">
                  <Link href="/allen-bradley-plc/" className="text-xs font-semibold text-[#6DA7BF] hover:underline flex items-center gap-1">
                    Explore Rockwell capabilities <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-purple-500/20 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-base">Hygienic IO-Link &amp; SCADA</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-purple-500/20 text-purple-300">Modern Digital Telemetry</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Replace messy point-to-point analog wiring with IP69K IO-Link master blocks mounted directly on the processing skid. Enables real-time diagnostics, remote sensor recalibration, and seamless Ignition SCADA or Wonderware dashboard integration.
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
                Frequently Asked Questions: Dairy Automation
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 font-light mt-2">
                Key questions asked by UK dairy plant managers, engineering directors, and project leaders:
              </p>
            </div>

            <div className="space-y-4 not-prose">
              
              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    How does automated pasteurisation control comply with UK food safety regulations?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  Our pasteurisation control systems integrate dual-redundant calibrated temperature transmitters, magnetic flow meters, and legal flow diversion valves (FDV) governed by safety-rated PLC logic. If the milk temperature falls below statutory pasteurisation thresholds (typically 72°C for 15 seconds in HTST systems), the diversion valve automatically activates in less than 500 milliseconds, returning milk to the balance tank. Every batch cycle is digitally timestamped and recorded in tamper-proof audit logs compliant with BRCGS Issue 9 and Food Standards Agency requirements.
                </div>
              </details>

              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    What enclosure specifications are required for dairy washdown environments?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  Dairy washdown environments require IP69K rated enclosures fabricated from AISI Grade 316L stainless steel with a fine surface roughness (Ra &lt; 0.8 µm). Cabinets feature a 30-degree integrated sloped roof to prevent fluid and microbial pooling, external wall mounting standoffs (minimum 50mm clearance), blue FDA-compliant antimicrobial silicone seals, and hygienic stainless steel cable glands without exposed threads.
                </div>
              </details>

              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    How can automated Clean-In-Place (CIP) reduce water and chemical consumption in dairies?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  Traditional timer-based CIP flushes run for fixed durations regardless of vessel cleanliness, wasting thousands of litres of heated water and caustic/acid wash. Our automated CIP systems utilise real-time inductive conductivity sensors, turbidity meters, and flow monitors. The PLC dynamically switches between pre-rinse, caustic wash, acid cycle, and final rinse only when exact chemical concentrations and optical clarity parameters are satisfied, routinely cutting chemical and water usage by 25% to 35%.
                </div>
              </details>

              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    Which PLC platforms do you recommend for UK milk processing plants?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  We primarily design around Siemens SIMATIC S7-1500 and ET 200SP I/O, which is the dominant standard across European and UK dairy equipment manufacturers (Tetra Pak, GEA, SPX Flow). For facilities standardising on North American architectures, we engineer equivalent Rockwell Automation CompactLogix and ControlLogix solutions. All systems feature IO-Link master modules for direct digital telemetry from hygienic instrumentation.
                </div>
              </details>

              <details className="group border border-white/10 rounded-xl bg-[#0C121C] p-5 transition-colors hover:border-[#6DA7BF]/40">
                <summary className="font-bold text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#6DA7BF] shrink-0" />
                    Can MASK Control Systems retrofit older dairy skids during weekend changeover windows?
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                </summary>
                <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-6">
                  Yes. With fresh milk arriving daily, dairy processors cannot afford prolonged downtime. We perform complete electrical and software pre-commissioning at our Devon workshop, conduct comprehensive Factory Acceptance Testing (FAT), and utilize pre-wired swing-arm terminal adapters. On-site installation and cutover are typically completed over scheduled weekend maintenance windows without compromising Monday morning milk intake.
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
                    Devon Headquarters : UK-Wide Support
                  </span>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                    Upgrade Your Dairy Automation, Pasteurisation &amp; CIP Efficiency
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                    Discuss your milk processing line, creamery expansion, or hygienic control panel requirements with our senior EC&amp;I engineering team. We deliver turnkey designs, FAT-tested software, and reliable UK-wide on-site commissioning.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 shrink-0">
                  <Link
                    href="/contact/"
                    className="px-8 py-4 rounded-xl bg-[#6DA7BF] text-slate-950 font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all text-center shadow-lg flex items-center justify-center gap-2"
                  >
                    <span>Request Technical Proposal</span>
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
