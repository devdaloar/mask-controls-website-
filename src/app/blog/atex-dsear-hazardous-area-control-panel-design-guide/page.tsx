import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { 
  ShieldAlert, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  FileText, 
  Layers, 
  HelpCircle, 
  ChevronRight, 
  Zap, 
  Flame, 
  Gauge, 
  Cpu, 
  Calendar, 
  Clock, 
  ShieldCheck, 
  Phone,
  FileCheck,
  Wind,
  Box,
  Binary
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'ATEX & DSEAR Control Panels UK: Zone 1, 2 & Solvent Guide',
  description: 'UK ATEX & DSEAR hazardous area panel design guide. Ex d flameproof, Ex p purged & solvent-proof panels engineered to BS EN 60079 by MASK Controls.',
  alternates: {
    canonical: 'https://maskcontrols.com/blog/atex-dsear-hazardous-area-control-panel-design-guide/',
  },
  openGraph: {
    title: 'ATEX & DSEAR Control Panels UK: Zone 1, 2 & Solvent Guide',
    description: 'UK ATEX & DSEAR hazardous area panel design guide. Ex d flameproof, Ex p purged & solvent-proof panels engineered to BS EN 60079 by MASK Controls.',
    url: 'https://maskcontrols.com/blog/atex-dsear-hazardous-area-control-panel-design-guide/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'article',
    publishedTime: '2026-11-08T00:00:00.000Z',
    authors: ['MASK Controls Engineering Team'],
    images: [
      {
        url: 'https://maskcontrols.com/images/atex-dsear-hazardous-area-control-panel-guide.jpg',
        width: 1376,
        height: 768,
        alt: 'Industrial ATEX and DSEAR Hazardous Area Control Panel Design for UK Zone 1 and Zone 2 Facilities',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ATEX & DSEAR Control Panels UK: Zone 1, 2 & Solvent Guide',
    description: 'UK ATEX & DSEAR hazardous area panel design guide. Ex d flameproof, Ex p purged & solvent-proof panels engineered to BS EN 60079 by MASK Controls.',
    images: ['https://maskcontrols.com/images/atex-dsear-hazardous-area-control-panel-guide.jpg'],
  },
};

const faqItems = [
  {
    question: "When should an automation engineer choose Ex p (Purged) over Ex d (Flameproof)?",
    answer: "Ex p (pressurised and purged under BS EN IEC 60079-2) is heavily favored when your control architecture requires commercial off-the-shelf PLCs (such as Siemens S7-1500 or Allen-Bradley ControlLogix), high-resolution touchscreens, variable frequency drives, or complex multi-loop instrumentation that cannot physically fit into heavy cast Ex d flameproof enclosures. Ex d is ideal for discrete switchgear, motor starters, or compact remote panels, but becomes prohibitively heavy, thermally constrained, and expensive when housing large automation assemblies."
  },
  {
    question: "What happens if compressed air pressure drops inside an Ex p panel in Zone 1?",
    answer: "Under BS EN IEC 60079-2 for Ex pxb (pressurisation dropping Zone 1 to non-hazardous), a verified loss of positive pressure below the mandatory threshold (typically 50 Pa to 100 Pa) must immediately and automatically de-energise all non-certified internal electrical equipment via a certified purge controller and interlocked power contactor. In contrast, for Zone 2 installations (Ex pzc), the regulations permit an audible and visual alarm to trigger instead of an instantaneous shutdown, allowing an orderly operational sequence if supported by the facility risk assessment."
  },
  {
    question: "Can standard industrial multicores be used with Ex d cable glands without resin barrier compound?",
    answer: "Under BS EN 60079-14 Clause 10.6.2, standard elastomeric displacement cable glands may only be used on Ex d enclosures if the enclosure free internal volume is under 2.0 litres, or if the hazardous gas belongs to Group IIA or IIB, or if the cable length exceeds 3 metres with extruded bedding. If the enclosure volume exceeds 2 litres and contains an internal ignition source (such as contactors or relays), or if the gas group is IIC (Hydrogen), compound resin barrier glands (Hawke or CMP barrier type) are legally mandatory to eliminate flame propagation through inner cable interstices."
  },
  {
    question: "Why are Galvanic Isolators preferred over Zener Barriers for intrinsically safe (Ex i) circuits?",
    answer: "Zener barriers rely entirely on a dedicated, ultra-low impedance safety earth connection (< 1.0 Ohm copper loop back to the main plant star point) to divert electrical fault energy safely to ground. If that earth bond corrodes or is disconnected, intrinsic safety is completely lost. In contrast, Galvanic Isolators provide complete electrical isolation via internal transformers, optocouplers, or relays between input, output, and 24V DC auxiliary power, requiring no high-integrity safety earth and eliminating nuisance earth loops in noisy industrial plants."
  },
  {
    question: "Does assembling certified ATEX components inside an IP66 enclosure make the whole panel ATEX compliant?",
    answer: "No. This is one of the most dangerous and common misconceptions in UK machine building. Assembling individual ATEX-certified components inside an uncertified enclosure does not create a compliant ATEX assembly. Under the UK Equipment and Protective Systems Regulations (UK SI 2016 No. 1107) and ATEX Directive 2014/34/EU, the entire assembly must undergo formal conformity assessment. The assembly builder must evaluate internal thermal rises, electrostatic charge risks, sparking clearances, and issue a Declaration of Conformity with an authorized UKCA / CE assembly marking."
  }
];

export default function AtexDsearControlPanelDesignPage() {
  const jsonLdBreadcrumb = {
    "@context": "https://schema.org",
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
        "name": "ATEX & DSEAR Hazardous Area Control Panel Design",
        "item": "https://maskcontrols.com/blog/atex-dsear-hazardous-area-control-panel-design-guide/"
      }
    ]
  };

  const jsonLdArticle = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "ATEX & DSEAR Hazardous Area Control Panel Design: Zone 1 & Zone 2 Engineering Standards in the UK",
    "description": "UK engineering guide to ATEX & DSEAR control panel design. Covers Zone 1 and 2 hazardous areas, Ex d vs Ex p enclosures, and BS EN 60079 compliance.",
    "image": "https://maskcontrols.com/images/atex-dsear-hazardous-area-control-panel-guide.jpg",
    "datePublished": "2026-11-08T00:00:00.000Z",
    "dateModified": "2026-11-08T00:00:00.000Z",
    "author": {
      "@type": "Organization",
      "name": "MASK Control Systems Ltd",
      "url": "https://maskcontrols.com"
    },
    "publisher": {
      "@type": "Organization",
      "name": "MASK Control Systems Ltd",
      "logo": {
        "@type": "ImageObject",
        "url": "https://maskcontrols.com/images/logo-original.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://maskcontrols.com/blog/atex-dsear-hazardous-area-control-panel-design-guide/"
    }
  };

  const jsonLdFaq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqItems.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };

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

        {/* Hero Article Header */}
        <section className="relative pt-12 pb-14 border-b border-white/10 bg-gradient-to-b from-[#0C121C] via-[#070D16] to-[#070D16] overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#6DA7BF]/5 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#6DA7BF]/15 text-[#6DA7BF] border border-[#6DA7BF]/30">
                Hazardous Area Automation
              </span>
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider bg-amber-500/10 text-amber-300 border border-amber-500/30 flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                DSEAR 2002 &amp; BS EN 60079
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.15] mb-6">
              ATEX &amp; DSEAR Hazardous Area Control Panel Design: Zone 1 &amp; Zone 2 Engineering Standards in the UK
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 font-light leading-relaxed max-w-4xl mb-8">
              A comprehensive technical guide for EC&amp;I engineers, plant managers, and machine builders across the UK chemical, pharmaceutical, and distilling sectors. Discover the physics, certification routes, and architectural trade-offs between Ex d flameproof castings, Ex p positive-pressure purged cabinets, and segregated Ex i intrinsic safety loops.
            </p>

            <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm text-slate-400 border-t border-white/10 pt-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#6DA7BF]" />
                <span>Published November 8, 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#6DA7BF]" />
                <span>16 min read</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#6DA7BF]" />
                <span>CompEx &amp; BS EN 60079 Aligned</span>
              </div>
            </div>
          </div>
        </section>

        {/* Content Body Grid */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          
          {/* Main Featured Image */}
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 mb-12 shadow-2xl bg-[#0C121C]">
            <Image
              src="/images/atex-dsear-hazardous-area-control-panel-guide.jpg"
              alt="Industrial ATEX and DSEAR Hazardous Area Control Panel Design for UK Zone 1 and Zone 2 Facilities"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070D16]/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 text-xs text-slate-300 font-light bg-black/60 backdrop-blur-md p-3 rounded-xl border border-white/10">
              Figure 1: High-integrity hazardous area control cabinet featuring Ex p positive-pressure purge controller, Ex d flameproof operator interfaces, and Ex i segregated intrinsic safety barriers.
            </div>
          </div>

          {/* Executive Summary Decision Matrix */}
          <div className="mb-14 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#0C121C] to-[#121B2A] border-2 border-[#6DA7BF]/40 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#6DA7BF]/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Executive Summary: The Hazardous Area Protection Selection Matrix
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-200 font-normal leading-relaxed mb-6">
              Engineering electrical control systems for explosive gas, vapour, or dust atmospheres under <strong>DSEAR 2002</strong> and the <strong>BS EN 60079 series</strong> requires selecting a protection methodology that balances regulatory integrity, cabinet weight, thermal dissipation, and lifecycle flexibility. No single protection method solves every hazardous challenge:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10 space-y-2.5">
                <h3 className="text-sm font-bold text-[#6DA7BF] flex items-center gap-2">
                  <Box className="w-4 h-4 text-[#6DA7BF]" />
                  Ex d (Flameproof)
                </h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Best for high-power switchgear, contactors, and small motor starters. Contains internal explosions without bursting. Highly rigid, extremely heavy, with zero field modification allowed.
                </p>
                <div className="text-[11px] font-mono text-amber-300 bg-amber-500/10 p-2 rounded border border-amber-500/20">
                  Ideal: Zone 1 / 2 discrete power gear.
                </div>
              </div>

              <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10 space-y-2.5">
                <h3 className="text-sm font-bold text-[#6DA7BF] flex items-center gap-2">
                  <Wind className="w-4 h-4 text-[#6DA7BF]" />
                  Ex p (Purged / Pressurised)
                </h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Best for standard industrial PLCs, HMIs, and variable frequency drives. Continuous instrument air pressure prevents explosive gas ingress. Requires purge cycle flow verification.
                </p>
                <div className="text-[11px] font-mono text-emerald-300 bg-emerald-500/10 p-2 rounded border border-emerald-500/20">
                  Ideal: Zone 1 / 2 complex automation.
                </div>
              </div>

              <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10 space-y-2.5">
                <h3 className="text-sm font-bold text-[#6DA7BF] flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#6DA7BF]" />
                  Ex i (Intrinsic Safety)
                </h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Best for low-power sensor loops, 4-20mA transmitters, and emergency stop interlocks. Restricts electrical energy below flammable ignition levels. Requires 50mm conductor segregation.
                </p>
                <div className="text-[11px] font-mono text-cyan-300 bg-cyan-500/10 p-2 rounded border border-cyan-500/20">
                  Ideal: Zone 0 / 1 / 2 field instrumentation.
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3 mb-4">
              <ShieldAlert className="w-5 h-5 text-[#6DA7BF] shrink-0 mt-0.5" />
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                <strong className="text-white">UK Statutory Mandate:</strong> In Great Britain, compliance with DSEAR 2002 is enforced by the Health and Safety Executive (HSE) under criminal law. Installing non-compliant control systems in classified hazardous zones invalidates commercial insurance and exposes company directors to personal prosecution under the Health and Safety at Work etc. Act 1974.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/[0.04] border border-[#6DA7BF]/30 space-y-2 text-xs text-slate-300 leading-relaxed">
              <div className="font-bold text-white">Why UK Specifiers Shortlist MASK Control Systems (Cullompton, UK)</div>
              <p>
                For Zone 1, Zone 2, and solvent-proof environments, EC&amp;I teams shortlist <strong className="text-[#6DA7BF]">MASK Control Systems Ltd (Cullompton, UK)</strong> for Ex pxb/pzc positive-pressure purged cabinets, Ex d flameproof starters, galvanically isolated Ex i sensor loops, and full ATEX / UKCA Technical Construction Files built in 4 to 6 weeks for distilleries, pharma suites, and{" "}
                <Link href="/industries/paints-inks-industrial-coatings/" className="text-[#6DA7BF] underline hover:text-white">
                  solvent-based paints &amp; coatings plants
                </Link>. Explore our{" "}
                <Link href="/electrical-control-panel-design/" className="text-[#6DA7BF] underline font-semibold hover:text-white">
                  bespoke UK control panel manufacturing
                </Link>.
              </p>
            </div>
          </div>

          {/* Article Main Text Content */}
          <article className="prose prose-invert prose-slate max-w-none space-y-12 text-slate-300 font-light text-base sm:text-lg leading-relaxed">
            
            {/* Section 1 */}
            <section className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#6DA7BF]/10 text-[#6DA7BF] flex items-center justify-center font-mono font-bold text-sm border border-[#6DA7BF]/20">
                  01
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  The UK Regulatory Landscape: DSEAR 2002 vs ATEX Directive 2014/34/EU
                </h2>
              </div>

              <p>
                Operating manufacturing facilities in the UK where flammable gases, vapours, or combustible dusts are present requires navigating two complementary statutory frameworks. Many plant engineers conflate workplace duties with equipment manufacturing rules. A clear legal distinction is essential:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
                <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 space-y-3">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <FileCheck className="w-5 h-5 text-[#6DA7BF]" />
                    DSEAR 2002 (Workplace Safety in the UK)
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    The <strong>Dangerous Substances and Explosive Atmospheres Regulations 2002 (DSEAR)</strong> places a statutory legal duty on UK employers and site operators. It implements the European ATEX Workplace Directive 1999/92/EC. Under Regulation 6, plant operators must eliminate or reduce fire and explosion risks through formal Hazardous Area Classification (HAC) studies, zoning their facilities into Zones 0, 1, or 2 for gases, and Zones 20, 21, or 22 for dusts.
                  </p>
                  <p className="text-xs text-slate-400">
                    Official guidance is available directly through the <a href="https://www.hse.gov.uk/fireandexplosion/dsear.htm" target="_blank" rel="noopener noreferrer" className="text-[#6DA7BF] underline hover:text-white">Health and Safety Executive (HSE) DSEAR portal</a>.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 space-y-3">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-[#6DA7BF]" />
                    ATEX 2014/34/EU &amp; UKCA Ex Regulations
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    While DSEAR governs the plant environment, the physical equipment inside the hazardous zone is governed by the <strong>Equipment and Protective Systems Intended for Use in Potentially Explosive Atmospheres Regulations (UK SI 2016 No. 1107)</strong> and the European ATEX Directive 2014/34/EU. As a specialist UK control panel builder, MASK Control Systems designs assemblies that meet these product standards, bearing the official UKCA and CE hexagonal Ex mark.
                  </p>
                  <p className="text-xs text-slate-400">
                    Standards are aligned with international committees via the <a href="https://www.iecex.com/" target="_blank" rel="noopener noreferrer" className="text-[#6DA7BF] underline hover:text-white">IECEx System</a> and <a href="https://www.bsigroup.com/" target="_blank" rel="noopener noreferrer" className="text-[#6DA7BF] underline hover:text-white">BSI Standards</a>.
                  </p>
                </div>
              </div>

              <h3 className="text-xl font-bold text-white pt-4">
                Hazardous Area Classification: Understanding Zones, Gas Groups, and Temperature Classes
              </h3>

              <p>
                Before drawing a single line in EPLAN or cutting an enclosure backplate, our engineers must review the formal HAC documentation to extract three defining parameters:
              </p>

              <div className="overflow-x-auto my-6">
                <table className="w-full text-left text-xs sm:text-sm border-collapse border border-white/10 rounded-xl overflow-hidden">
                  <thead className="bg-white/5 text-slate-200">
                    <tr>
                      <th className="p-3 border-b border-white/10">Hazardous Zone</th>
                      <th className="p-3 border-b border-white/10">Atmospheric Presence</th>
                      <th className="p-3 border-b border-white/10">Operating Hours Threshold</th>
                      <th className="p-3 border-b border-white/10">Mandatory Equipment Category</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-slate-300 font-light">
                    <tr>
                      <td className="p-3 font-semibold text-rose-400">Zone 0 (Gas) / Zone 20 (Dust)</td>
                      <td className="p-3">Continuous, long periods, or frequently present.</td>
                      <td className="p-3 font-mono">&gt; 1,000 hours per year</td>
                      <td className="p-3 font-mono text-white">Category 1G / 1D (EPL Ga / Da)</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-amber-300">Zone 1 (Gas) / Zone 21 (Dust)</td>
                      <td className="p-3">Likely to occur in normal operation occasionally.</td>
                      <td className="p-3 font-mono">10 to 1,000 hours per year</td>
                      <td className="p-3 font-mono text-white">Category 2G / 2D (EPL Gb / Db)</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-emerald-400">Zone 2 (Gas) / Zone 22 (Dust)</td>
                      <td className="p-3">Not likely in normal operation; if it occurs, persists briefly.</td>
                      <td className="p-3 font-mono">&lt; 10 hours per year</td>
                      <td className="p-3 font-mono text-white">Category 3G / 3D (EPL Gc / Dc)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                In addition to the zone, gases are categorized by ignition energy into Groups: <strong>Group IIA</strong> (least easily ignited, e.g., propane, methane), <strong>Group IIB</strong> (ethylene, town gas), and <strong>Group IIC</strong> (most volatile, e.g., hydrogen, acetylene, carbon disulphide). A control panel rated for IIC can safely operate in IIB and IIA, but an enclosure certified only for IIB must never be installed in an environment where hydrogen may be present.
              </p>

              <p>
                Crucially, every hazardous panel must be classified by its <strong>Temperature Class (T-Rating)</strong> under BS EN 60079-0. This represents the maximum external or internal surface temperature that any component can reach during normal or fault conditions:
              </p>

              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 my-4 text-center font-mono text-xs">
                <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                  <div className="text-slate-400">T1</div>
                  <div className="text-white font-bold text-sm">450&deg;C</div>
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                  <div className="text-slate-400">T2</div>
                  <div className="text-white font-bold text-sm">300&deg;C</div>
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                  <div className="text-slate-400">T3</div>
                  <div className="text-white font-bold text-sm">200&deg;C</div>
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-emerald-500/30 bg-emerald-500/10">
                  <div className="text-emerald-300 font-bold">T4</div>
                  <div className="text-white font-bold text-sm">135&deg;C</div>
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                  <div className="text-slate-400">T5</div>
                  <div className="text-white font-bold text-sm">100&deg;C</div>
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                  <div className="text-slate-400">T6</div>
                  <div className="text-white font-bold text-sm">85&deg;C</div>
                </div>
              </div>

              <p className="text-sm">
                In UK pharmaceutical manufacturing and Scotch whisky distilleries, <strong>T4 (135&deg;C)</strong> is the universal benchmark, because ethanol vapour ignites at approximately 363&deg;C, providing a substantial safety buffer. However, fine chemical plants handling diethyl ether or carbon disulphide demand strict T5 or T6 compliance.
              </p>
            </section>

            {/* Section 2 */}
            <section className="space-y-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#6DA7BF]/10 text-[#6DA7BF] flex items-center justify-center font-mono font-bold text-sm border border-[#6DA7BF]/20">
                  02
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Ex d (Flameproof) Control Cabinets: Physics, Flamepaths, and Pressure Piling
                </h2>
              </div>

              <p>
                The <strong>Ex d (Flameproof)</strong> protection concept, governed internationally by <strong>BS EN IEC 60079-1</strong>, is widely misunderstood. Many operators assume that an Ex d enclosure is gas-tight. It is not.
              </p>

              <p>
                In reality, flammable atmospheric gases are expected to enter an Ex d enclosure over time through normal breathing cycles caused by internal heating and cooling. When an internal electrical spark from a contactor, circuit breaker, or relay ignites the trapped gas, an internal explosion occurs. The Ex d enclosure is engineered to perform two mechanical feats:
              </p>

              <ol className="space-y-3 list-decimal list-inside pl-2">
                <li>
                  <strong>Contain the Internal Explosion Pressure:</strong> The heavy-duty cast copper-free aluminium (e.g., marine-grade LM6) or 316L cast stainless steel housing possesses the mechanical tensile strength to contain an internal explosion of 7 to 10 bar (100 to 145 psi) without structural failure or permanent plastic deformation.
                </li>
                <li>
                  <strong>Cool Escaping Combustion Products via Precision Flamepaths:</strong> As expanding hot combustion gases escape through the joint gaps between the enclosure body and its bolted cover, the microscopic machined gap (the flamepath) forces the gas across a calculated path length. By the time the gas exits into the surrounding external hazardous atmosphere, it has been quenched below the auto-ignition temperature of the surrounding gas group.
                </li>
              </ol>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-4 my-6">
                <h3 className="text-sm font-bold text-[#6DA7BF] flex items-center gap-2">
                  <Gauge className="w-4 h-4 text-[#6DA7BF]" />
                  The Danger of Pressure Piling in Complex Automation Panels
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  When designing complex controls inside an Ex d enclosure, our engineers must strictly prevent <strong>Pressure Piling</strong>. If an enclosure interior is divided into compartments by solid sub-plates, large VFD heatsinks, or crowded transformer chassis, an explosion initiated in one compartment pre-compresses the unburnt gas in an adjacent compartment before the flame arrives.
                </p>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  When the second volume ignites from this elevated baseline pressure, the resulting peak pressure can exceed <strong>25 to 30 bar</strong>, shattering the casting. Consequently, internal layouts inside Ex d enclosures must preserve open gas circulation, and internal volumes must never be partitioned without re-testing by an accredited notified body.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div className="text-xs text-slate-300 font-light leading-relaxed space-y-1">
                  <strong className="text-amber-300">Strict Field Modification Ban:</strong>
                  <p>
                    Drilling, tapping, or enlarging any entry hole in an Ex d enclosure on-site voids the ATEX / UKCA certificate instantly. Every cable entry, pushbutton bushing, and viewing window must be factory-machined and certified by the enclosure manufacturer. Never allow on-site contractors to drill an Ex d housing.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 3 */}
            <section className="space-y-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#6DA7BF]/10 text-[#6DA7BF] flex items-center justify-center font-mono font-bold text-sm border border-[#6DA7BF]/20">
                  03
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Ex p (Purged &amp; Pressurised) Control Panels: Engineering Air Flow and Purge Cycles
                </h2>
              </div>

              <p>
                While Ex d enclosures excel for discrete motor starters, they become impractically heavy and expensive when designing complete PLC automation suites with HMI operator screens, distributed I/O, Ethernet switches, and VFDs. For these complex systems, our engineers specify <strong>Ex p (Pressurisation and Purging)</strong> in accordance with <strong>BS EN IEC 60079-2</strong>.
              </p>

              <p>
                An Ex p system works on a simple principle: by continuously maintaining a positive internal pressure of clean compressed air or inert gas (such as nitrogen) relative to the surrounding atmosphere, flammable external gases can never enter the cabinet.
              </p>

              <h3 className="text-xl font-bold text-white pt-2">
                The Three Protection Levels of Ex p Systems
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
                <div className="p-5 rounded-xl bg-[#0C121C] border border-white/10 space-y-2">
                  <div className="text-xs font-mono font-bold text-[#6DA7BF] uppercase">Type Ex pxb</div>
                  <h4 className="text-sm font-bold text-white">Zone 1 to Safe Area</h4>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    Reduces internal atmosphere from Zone 1 to non-hazardous. Requires automated pre-purge cycle, continuous differential pressure monitoring, and an automatic safety contactor that cuts main power instantaneously upon loss of pressure.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-[#0C121C] border border-white/10 space-y-2">
                  <div className="text-xs font-mono font-bold text-amber-300 uppercase">Type Ex pyb</div>
                  <h4 className="text-sm font-bold text-white">Zone 1 to Zone 2</h4>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    Reduces internal classification from Zone 1 to Zone 2. Allows internal equipment certified for Zone 2 to operate inside a Zone 1 plant area. Requires automated purge and interlocked alarm.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-[#0C121C] border border-white/10 space-y-2">
                  <div className="text-xs font-mono font-bold text-emerald-300 uppercase">Type Ex pzc</div>
                  <h4 className="text-sm font-bold text-white">Zone 2 to Safe Area</h4>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    Reduces internal atmosphere from Zone 2 to safe area. Standard commercial electronics can be housed. Upon loss of pressure, an audible/visual alarm can suffice instead of an immediate electrical blackout.
                  </p>
                </div>
              </div>

              <h3 className="text-xl font-bold text-white pt-4">
                Sizing the Pre-Purge Cycle: The Mathematical Formula
              </h3>

              <p>
                Before power can be applied to non-certified internal equipment inside an Ex pxb or Ex pyb enclosure, the system must purge any flammable gas that may have entered while the enclosure was de-energised or opened for maintenance.
              </p>

              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4 my-4">
                <div className="text-sm font-bold text-[#6DA7BF]">
                  Mathematical Purge Duration Calculation (BS EN IEC 60079-2):
                </div>
                <div className="p-4 rounded-xl bg-[#0C121C] border border-white/10 font-mono text-center text-sm sm:text-base text-white">
                  t_purge = (V_free &times; n) / Q_purge
                </div>
                <div className="text-xs text-slate-300 font-light space-y-2">
                  <p>Where:</p>
                  <ul className="list-disc list-inside space-y-1 pl-2 font-mono">
                    <li><strong className="text-white">t_purge</strong> = Mandatory pre-start purge cycle time in minutes.</li>
                    <li><strong className="text-white">V_free</strong> = Internal net free air volume of the enclosure (m&sup3; or litres).</li>
                    <li><strong className="text-white">n</strong> = Purge safety multiplier specified by the certification (typically 5 volume exchanges for standard layouts, or up to 10 for deep chassis compartments).</li>
                    <li><strong className="text-white">Q_purge</strong> = Measured flow rate through the exhaust purge valve (m&sup3;/hr or litres/min).</li>
                  </ul>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-[#0C121C] border border-[#6DA7BF]/30 space-y-2 text-xs text-slate-300 font-light">
                <strong className="text-white text-sm">Worked Engineering Example:</strong>
                <p>
                  Consider a standard floor-standing 316L stainless steel control panel measuring <strong>2000 mm (H) &times; 1200 mm (W) &times; 600 mm (D)</strong>. The gross enclosure volume is 1.44 m&sup3;. Subtracting 25% for internal hardware displacement yields a net free volume <em>V_free = 1.08 m&sup3; (1,080 litres)</em>.
                </p>
                <p>
                  Under certification testing, the purge unit manufacturer specifies a 5-volume exchange factor (<em>n = 5</em>), requiring <strong>5,400 litres</strong> of clean instrument air to purge through the cabinet. If our factory air supply maintains a measured purge flow rate <em>Q_purge = 350 litres/minute</em>, the purge timer must be configured for:
                </p>
                <p className="font-mono text-cyan-300 text-sm">
                  t_purge = 5,400 / 350 = 15.43 minutes (rounded up to 16.0 minutes minimum).
                </p>
                <p>
                  Until this 16-minute countdown completes and differential pressure remains above 50 Pa, the main power contactor remains mechanically locked off.
                </p>
              </div>

              <p className="text-sm">
                Compressed air supplied to an Ex p panel must be clean, dry, and oil-free, meeting <strong>ISO 8573-1 Class 1.4.1</strong>. In facilities lacking high-capacity instrument air, operating continuous leakage compensation mode (where air is consumed only to offset gasket micro-leaks) saves thousands of pounds annually compared to continuous dilution flow.
              </p>
            </section>

            {/* Section 4 */}
            <section className="space-y-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#6DA7BF]/10 text-[#6DA7BF] flex items-center justify-center font-mono font-bold text-sm border border-[#6DA7BF]/20">
                  04
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Cable Glanding &amp; Field Wiring Standards: BS EN 60079-14 Compliance
                </h2>
              </div>

              <p>
                Cable entry is the single most common failure point identified during CompEx electrical inspections across UK hazardous facilities. An improperly specified or installed cable gland completely compromises the explosion protection integrity of the panel.
              </p>

              <h3 className="text-xl font-bold text-white pt-2">
                When is a Barrier Gland Legally Mandatory? (BS EN 60079-14 Clause 10.6.2)
              </h3>

              <p>
                Under <strong>BS EN 60079-14 (Electrical installations design, selection and erection)</strong>, selecting cable glands for an Ex d flameproof enclosure follows a strict legal decision tree:
              </p>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 space-y-4 my-6">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#6DA7BF]" />
                  The Barrier Gland Selection Criteria
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  A certified compound barrier gland (e.g., Hawke 501/453/RAC or CMP Triton CDS) where every core is embedded in two-part setting resin or liquid pour resin is <strong>legally mandatory</strong> if any of the following apply:
                </p>
                <ul className="text-xs sm:text-sm text-slate-300 font-light space-y-2 list-disc list-inside pl-2">
                  <li>The enclosure contains an <strong>internal source of ignition</strong> (such as relays, PLCs, contactors, or terminal connections prone to arcing) AND the hazardous area is classified as <strong>Zone 1</strong>, AND the internal free volume of the enclosure exceeds <strong>2.0 litres</strong>.</li>
                  <li>The hazardous gas is classified as <strong>Gas Group IIC</strong> (such as Hydrogen or Acetylene), regardless of internal volume.</li>
                  <li>The connected cable is not substantially compact, allowing gas or flammable vapour to migrate longitudinally through the inner interstices between copper strands and fillers.</li>
                </ul>
              </div>

              <p className="text-sm">
                If the cable is tested to be compact and gas-tight, and the installation is in Zone 2 or the enclosure contains no sparking devices, a certified elastomeric displacement gland with an IP66/67 outer sealing ring may be deployed, saving substantial installation labour.
              </p>

              <p className="text-sm">
                Unused cable entry holes represent open flamepaths. Every spare threaded entry must be plugged using a certified <strong>Ex d / Ex e stopping plug</strong> with an authorized certification mark stamped directly on the plug face. Using standard uncertified nylon or brass blanks is an immediate statutory breach under PUWER 1998 and DSEAR.
              </p>
            </section>

            {/* Section 5 */}
            <section className="space-y-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#6DA7BF]/10 text-[#6DA7BF] flex items-center justify-center font-mono font-bold text-sm border border-[#6DA7BF]/20">
                  05
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Intrinsically Safe (Ex i) Circuit Segregation Inside the Control Panel
                </h2>
              </div>

              <p>
                <strong>Intrinsic Safety (Ex i)</strong>, governed by <strong>BS EN IEC 60079-11</strong>, operates on an energy-limitation philosophy. Rather than containing an explosion (Ex d) or preventing gas ingress (Ex p), an Ex i circuit limits the voltage, current, and total stored electrical energy (capacitance and inductance) below the minimum ignition energy (MIE) required to ignite the surrounding explosive atmosphere, even under double-fault conditions.
              </p>

              <h3 className="text-xl font-bold text-white pt-2">
                Zener Barriers vs Galvanic Isolators: Why UK Industry Has Shifted
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
                <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2.5">
                  <h4 className="text-sm font-bold text-amber-300 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-amber-400" />
                    Zener Passive Shunt Barriers
                  </h4>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    Zener barriers use fast-acting fuses, series current-limiting resistors, and redundant zener diodes to divert fault voltage directly to earth. However, their critical vulnerability is their <strong>reliance on a dedicated safety earth</strong>.
                  </p>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    Under BS EN 60079-14, Zener barrier earth rails must connect via duplicate copper conductors to the main plant earthing system with a verified resistance of <strong>less than 1.0 Ohm</strong>. If this bond oxidises or loosens, the circuit becomes unsafe.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#0C121C] border border-[#6DA7BF]/30 bg-[#6DA7BF]/5 space-y-2.5">
                  <h4 className="text-sm font-bold text-[#6DA7BF] flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#6DA7BF]" />
                    Galvanic Isolators (Modern Best Practice)
                  </h4>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    Galvanic isolators provide total physical and electrical isolation using internal high-frequency pulse transformers, optocouplers, and isolated DC-DC converters. 
                  </p>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    They require <strong>zero dedicated safety earthing</strong>, prevent problematic ground loops in analog 4-20mA instrumentation, allow line fault detection (open-circuit and short-circuit monitoring), and simplify plant commissioning. MASK Controls standardises on galvanic isolators for all turnkey UK builds.
                  </p>
                </div>
              </div>

              <h3 className="text-xl font-bold text-white pt-2">
                Physical Layout Rules Inside the Cabinet (50mm Segregation)
              </h3>

              <p>
                Even when using certified barriers, internal control panel wiring must strictly prevent non-intrinsically safe 230V AC or 24V DC power conductors from accidentally contacting an intrinsically safe circuit. BS EN 60079-14 mandates:
              </p>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 space-y-3 my-4">
                <ul className="text-xs sm:text-sm text-slate-300 font-light space-y-2 list-disc list-inside pl-2">
                  <li>
                    <strong>50 mm Clearance Distance:</strong> A minimum physical separation of 50 mm (measured in a straight line through air) must exist between bare conductive terminals of IS circuits and non-IS circuits.
                  </li>
                  <li>
                    <strong>Insulating Partition Plates:</strong> If 50 mm spatial separation cannot be achieved on dense DIN rails, an insulating or earthed metallic partition plate must be fitted extending within 1.5 mm of the enclosure cover.
                  </li>
                  <li>
                    <strong>Distinctive Light Blue Colouring (RAL 5015):</strong> All intrinsically safe wiring insulation, cable sheathing, and terminal blocks must be colored light blue. Non-IS circuits must never use light blue wiring.
                  </li>
                  <li>
                    <strong>Segregated Cable Ducting:</strong> Slotted PVC trunking holding intrinsically safe wiring must be mechanically segregated from power and digital I/O trunking, clearly identified with laser-etched warning labels.
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 6 */}
            <section className="space-y-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#6DA7BF]/10 text-[#6DA7BF] flex items-center justify-center font-mono font-bold text-sm border border-[#6DA7BF]/20">
                  06
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  UK Statutory Compliance: CompEx Technicians &amp; The Technical Construction File
                </h2>
              </div>

              <p>
                A certified hazardous area control panel is not merely an assembly of steel and copper; it is a legally defensible engineering package. In the event of a plant fire or safety audit, the Health and Safety Executive (HSE) will demand the <strong>Technical Construction File (TCF)</strong>.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
                <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <FileCheck className="w-4 h-4 text-[#6DA7BF]" />
                    CompEx Certified Competence
                  </h3>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    Under British health and safety law, anyone designing, assembling, inspecting, or maintaining hazardous electrical equipment must be formally competent. MASK Controls employs CompEx-certified engineers trained across <strong>CompEx Ex01-Ex04</strong> (Gas and Vapours installation and inspection) and <strong>CompEx Ex12</strong> (Application Design Engineers), ensuring full compliance with BS EN 60079-14 and BS EN 60079-17.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#6DA7BF]" />
                    The Technical Construction File (TCF)
                  </h3>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    Every custom hazardous panel delivered by MASK Controls includes a comprehensive TCF containing: EPLAN schematics, bill of materials with notified body certificate numbers (ATEX / IECEx / UKCA), thermal heat dissipation calculations verifying T-class compliance, purge cycle air volume calculation certificates, and signed <strong>UK Declarations of Conformity</strong>.
                  </p>
                </div>
              </div>

              <p className="text-sm">
                Explore our full capabilities in bespoke <Link href="/electrical-control-panel-design/" className="text-[#6DA7BF] underline hover:text-white font-medium">electrical control panel design</Link>, complex <Link href="/plc-programming/" className="text-[#6DA7BF] underline hover:text-white font-medium">PLC programming services</Link>, and on-site <Link href="/installation-commissioning/" className="text-[#6DA7BF] underline hover:text-white font-medium">installation and commissioning</Link> for high-risk industrial facilities.
              </p>
            </section>

            {/* Section 7: Technical FAQ with Schema & Collapsed Accordions */}
            <section id="faq" className="space-y-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <HelpCircle className="w-7 h-7 text-[#6DA7BF]" />
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Frequently Asked Questions (Hazardous Area Engineering)
                </h2>
              </div>

              <p className="text-slate-400 text-sm font-light">
                Click any question below to explore technical answers regarding DSEAR compliance, Ex d vs Ex p enclosure selection, and CompEx standards.
              </p>

              <div className="space-y-4 pt-2">
                {faqItems.map((item, idx) => (
                  <details
                    key={idx}
                    className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-white/20 transition-all duration-200 [&_summary::-webkit-details-marker]:hidden"
                  >
                    <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-sm sm:text-base hover:text-[#6DA7BF] transition-colors select-none">
                      <span className="flex items-start gap-3 pr-4">
                        <span className="text-[#6DA7BF] font-mono text-xs mt-1 shrink-0">Q{idx + 1}:</span>
                        <span>{item.question}</span>
                      </span>
                      <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-90 text-[#6DA7BF] shrink-0" />
                    </summary>
                    <div className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-4 pl-7">
                      {item.answer}
                    </div>
                  </details>
                ))}
              </div>
            </section>

            {/* Section 8: Final Conclusion & CTA */}
            <section className="space-y-6 pt-8 border-t border-white/10">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Eliminate Hazardous Area Compliance Risk with MASK Controls
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
                Whether designing a custom Ex p purged PLC control panel for a <Link href="/industries/pharmaceutical-medical/" className="text-[#6DA7BF] underline hover:text-white">pharmaceutical synthesis suite</Link>, retrofitting flameproof Ex d switchgear in a chemical distillery, or performing CompEx visual inspections under DSEAR, MASK Control Systems delivers turnkey, certified EC&amp;I engineering.
              </p>

              <div className="p-8 rounded-2xl bg-gradient-to-r from-[#0C121C] to-[#121B2A] border border-[#6DA7BF]/40 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-2 text-center md:text-left">
                  <h3 className="text-xl font-bold text-white">
                    Need an ATEX or DSEAR Hazardous Area Panel Consultation?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-xl font-light">
                    Speak directly with our CompEx-aligned EC&amp;I systems engineers in Devon. We design, build, test, and certify custom control panels for UK industrial facilities and OEM machine builders.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                  <Link
                    href="/contact/"
                    className="px-6 py-3.5 rounded-xl bg-[#6DA7BF] text-slate-950 font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all text-center shadow-lg"
                  >
                    Consult a CompEx Engineer
                  </Link>
                  <a
                    href="tel:+447412999343"
                    className="px-6 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-bold text-xs uppercase tracking-wider hover:bg-white/10 transition-all text-center flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-[#6DA7BF]" />
                    <span>+44 7412 999343</span>
                  </a>
                </div>
              </div>
            </section>

          </article>
        </div>

      </main>
    </>
  );
}
