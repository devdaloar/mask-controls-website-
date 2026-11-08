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
  Thermometer,
  Compass,
  Check,
  Shield,
  FileCheck,
  Sliders,
  Cpu,
  Workflow,
  Scale,
  Binary,
  Lock,
  Cable,
  Fan,
  Wind,
  Droplets,
  Layers
} from "lucide-react";

export const metadata: Metadata = {
  title: "Control Panel Thermal Sizing: UK Cooling Guide",
  description: "UK engineering guide to control panel thermal management. Calculate component heat dissipation, size filter fans and AC units, and prevent condensation.",
  alternates: {
    canonical: "https://maskcontrols.com/blog/control-panel-thermal-management-cooling-guide/"
  },
  openGraph: {
    title: "Control Panel Thermal Sizing: UK Cooling Guide",
    description: "UK engineering guide to control panel thermal management. Calculate component heat dissipation, size filter fans and AC units, and prevent condensation.",
    url: "https://maskcontrols.com/blog/control-panel-thermal-management-cooling-guide/",
    siteName: "MASK Control Systems Ltd",
    locale: "en_GB",
    type: "article",
    publishedTime: "2026-11-08T08:00:00.000Z",
    authors: ["MASK Controls Engineering Team"],
    images: [
      {
        url: "https://maskcontrols.com/images/control-panel-thermal-management-cooling-guide.jpg",
        width: 1200,
        height: 675,
        alt: "Industrial Control Panel Thermal Management and Enclosure Cooling Unit Installation"
      }
    ]
  }
};

const faqItems = [
  {
    question: "What is the maximum internal operating temperature permitted inside an industrial control panel?",
    answer: "Under BS EN 61439-1 and BS EN 60204-1, the standard maximum design limit for internal enclosure air temperature is 35 degrees Celsius (95 degrees Fahrenheit). While many programmable logic controllers (PLCs) and variable frequency drives (VFDs) carry maximum ambient operating ratings of 50 or 55 degrees Celsius, operating components continuously above 40 degrees Celsius severely degrades internal electrolytic capacitors and power semiconductors. According to the Arrhenius rule of chemical kinetics, every 10 degrees Celsius rise above 35 degrees Celsius halves the operational lifespan of industrial electronic assemblies."
  },
  {
    question: "How do you calculate the required airflow (CFM or m3/h) for enclosure filter fans?",
    answer: "Required airflow depends on total internal heat dissipation wattage (Pv) and the allowable temperature differential (Delta T) between desired internal cabinet temperature (Ti) and maximum external ambient factory temperature (Tu). The formula is: Airflow V (m3/h) = (3.1 x Pv) / Delta T. For Imperial CFM, the formula is: CFM = (3.16 x Pv) / Delta T (in degrees Fahrenheit). A safety margin of 10 to 15 percent must be added to compensate for static backpressure caused by dirty filter mats and internal wiring obstructions."
  },
  {
    question: "When must an enclosure air conditioner be specified instead of forced-air filter fans?",
    answer: "An active closed-loop enclosure air conditioner is strictly required under three specific conditions: 1) When the external ambient plant temperature equals or exceeds the desired internal cabinet temperature (Delta T is zero or negative, making fan cooling physically impossible); 2) When the environment contains airborne conductive dust, corrosive chemical fumes, oil mists, or heavy humidity requiring an IP54, IP55, or IP65 sealed enclosure boundary; and 3) In washdown food manufacturing zones where external air cannot be permitted to penetrate the cabinet."
  },
  {
    question: "Why do industrial control panels require anti-condensation heaters even in hot factories?",
    answer: "Condensation occurs when the temperature of the internal metal enclosure surfaces drops below the ambient dew point, typically during night shifts, scheduled weekend plant shutdowns, or seasonal cooling cycles. When warm, humid factory air cools rapidly, moisture precipitates directly onto circuit boards, causing dendritic shorts and galvanic corrosion on 24V DC terminal blocks. Controlled anti-condensation PTC heaters, paired with electronic hygrostats set to 60-65% relative humidity, maintain internal cabinet temperature 3 to 5 degrees Celsius above the dew point regardless of ambient fluctuations."
  },
  {
    question: "How does enclosure mounting style affect effective heat dissipation surface area under BS EN 61439-1?",
    answer: "Heat radiating naturally through enclosure walls depends entirely on unobstructed surface exposure. BS EN 61439-1 defines specific formulas for Effective Surface Area (A): A free-standing enclosure with all sides exposed radiates heat across all faces (A = 1.8H(W+D) + 1.4WD). A wall-mounted enclosure loses rear radiation (A = 1.4W(H+D) + 1.8HD). An enclosure fitted into a corner or flush recess loses two or three surfaces, reducing passive thermal radiation by 35 to 55 percent and necessitating significantly larger active cooling equipment."
  },
  {
    question: "Are compressed air vortex coolers cost-effective compared to mechanical enclosure air conditioners?",
    answer: "Vortex coolers offer low initial capital cost, zero moving parts, and compact footprint for hazardous ATEX Zone 1/21 locations. However, their operating cost is extraordinarily high because they consume continuous plant compressed air. A typical 35 CFM vortex cooler operating 16 hours daily consumes approximately 8.5 kW of compressor power, resulting in annual UK electricity operating costs exceeding 2,200 to 3,500 pounds per cabinet. In non-hazardous industrial environments, a closed-loop mechanical air conditioner (consuming only 400 to 800 Watts) achieves full payback within 6 to 9 months."
  }
];

export default function ControlPanelThermalManagementPage() {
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
            "name": "Control Panel Thermal Sizing Guide",
            "item": "https://maskcontrols.com/blog/control-panel-thermal-management-cooling-guide/"
          }
        ]
      },
      {
        "@type": "BlogPosting",
        "headline": "Industrial Control Panel Thermal Management: Heat Dissipation Calculations & Enclosure Cooling Sizing",
        "description": "UK engineering guide to control panel thermal management. Calculate component heat dissipation, size filter fans and AC units, and prevent condensation.",
        "image": "https://maskcontrols.com/images/control-panel-thermal-management-cooling-guide.jpg",
        "datePublished": "2026-11-08T08:00:00.000Z",
        "dateModified": "2026-11-08T08:00:00.000Z",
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
          "@id": "https://maskcontrols.com/blog/control-panel-thermal-management-cooling-guide/"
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
              <Thermometer className="w-3.5 h-3.5 text-[#6DA7BF]" />
              <span>Thermal Engineering &amp; Panel Build Standards</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.15] mb-6">
              Industrial Control Panel Thermal Management: Heat Dissipation Calculations &amp; Enclosure Cooling Sizing
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 font-light leading-relaxed max-w-4xl mb-8">
              A comprehensive technical guide for electrical designers, panel builders, and plant engineers. Master internal component wattage calculations, effective surface area formulas under BS EN 61439-1, filter fan CFM sizing, closed-loop refrigeration selection, and psychrometric condensation elimination.
            </p>

            <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm text-slate-400 border-t border-white/10 pt-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#6DA7BF]" />
                <span>Published November 8, 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#6DA7BF]" />
                <span>15 min read</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#6DA7BF]" />
                <span>BS EN 61439-1 &amp; BS EN 60204-1 Compliant</span>
              </div>
            </div>
          </div>
        </section>

        {/* Content Body Grid */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          
          {/* Main Featured Image */}
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 mb-12 shadow-2xl bg-[#0C121C]">
            <Image
              src="/images/control-panel-thermal-management-cooling-guide.jpg"
              alt="Industrial Control Panel Thermal Management and Enclosure Cooling Unit Installation"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070D16]/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 text-xs text-slate-300 font-light bg-black/60 backdrop-blur-md p-3 rounded-xl border border-white/10">
              Figure 1: High-capacity enclosure air conditioning unit installed on a steel machinery control cabinet housing heavy-duty variable frequency drives and digital automation switchgear.
            </div>
          </div>

          {/* =========================================================
              EXECUTIVE SUMMARY BOX (Clean Decision Framework)
          ========================================================= */}
          <div className="mb-14 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#0C121C] to-[#121B2A] border-2 border-[#6DA7BF]/40 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#6DA7BF]/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Executive Summary: Thermal Management &amp; Sizing Framework
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-200 font-normal leading-relaxed mb-6">
              Thermal overload represents the single largest cause of intermittent PLC processor crashes, erratic fieldbus dropouts, and premature VFD semiconductor failures in modern manufacturing facilities. Electrical switchgear efficiency produces parasitic heat loss that must be balanced against external ambient air temperature:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10 space-y-2.5">
                <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider font-bold">Approach 1</div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Wind className="w-4 h-4 text-[#6DA7BF]" />
                  Natural Convection
                </h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Suitable when internal heat loss is very low (under 150-250W) and enclosure surface area is large. Heat radiates passively through steel walls. Only effective if ambient factory temperature stays at least 15 degrees Celsius below desired internal temperature.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10 space-y-2.5">
                <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider font-bold">Approach 2</div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Fan className="w-4 h-4 text-[#6DA7BF]" />
                  Forced Filter Fans
                </h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Ideal for clean, non-hazardous ambient environments where ambient air is at least 5 to 10 degrees Celsius cooler than desired internal cabinet air (Delta T &gt;= 5C). Economical upfront hardware cost but requires regular filter mat replacement to maintain CFM flow.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10 space-y-2.5">
                <div className="text-xs font-mono text-[#6DA7BF] uppercase tracking-wider font-bold">Approach 3</div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Thermometer className="w-4 h-4 text-[#6DA7BF]" />
                  Closed-Loop Air Conditioners
                </h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Mandatory when ambient factory temperatures exceed 35 degrees Celsius, or in harsh, dusty, oily, or wet washdown environments requiring sealed IP54 to IP66 enclosure boundaries. Internal air is hermetically recirculated, cooled, and dehumidified.
                </p>
              </div>
            </div>

            <div className="text-xs sm:text-sm text-slate-300 bg-white/5 p-4 rounded-xl border border-white/10 flex items-start gap-3">
              <Scale className="w-5 h-5 text-[#6DA7BF] shrink-0 mt-0.5" />
              <div>
                <strong>The Arrhenius Lifespan Rule:</strong> Operating industrial electronics at 45 degrees Celsius instead of 35 degrees Celsius halves component lifespan. Electrolytic capacitors inside VFDs dry out, reducing a 10-year design life to under 5 years. Effective thermal sizing is not an aesthetic accessory; it is fundamental machine reliability engineering.
              </div>
            </div>
          </div>

          {/* Article Main Text Stream */}
          <article className="space-y-14 text-slate-300 leading-relaxed font-light text-base sm:text-lg">

            {/* Section 1 */}
            <section className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#6DA7BF]/10 text-[#6DA7BF] flex items-center justify-center font-mono font-bold text-sm border border-[#6DA7BF]/20">
                  01
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Component Heat Loss: Empirical Heat Dissipation Values
                </h2>
              </div>

              <p>
                Every electrical and electronic device installed inside a control panel exhibits electrical resistance and switching inefficiency, converting a fraction of electrical throughput into parasitic thermal energy. Calculating the cumulative internal heat loss (Pv in Watts) requires aggregating the individual thermal contributions of all active hardware:
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm border-collapse border border-white/10 rounded-xl overflow-hidden">
                  <thead className="bg-[#0C121C] text-white font-bold border-b border-white/10">
                    <tr>
                      <th className="p-4">Component Category</th>
                      <th className="p-4">Typical Efficiency Rating</th>
                      <th className="p-4">Empirical Heat Loss Rule of Thumb</th>
                      <th className="p-4">Example Real-World Dissipation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-light text-slate-300">
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-white">Variable Frequency Drives (VFD) / Inverters</td>
                      <td className="p-4">97.0% to 97.5%</td>
                      <td className="p-4">2.5% to 3.0% of nominal motor kW rating</td>
                      <td className="p-4 font-mono text-[#6DA7BF]">15 kW drive &rarr; 410W to 450W heat loss</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-white">Servo Drives (Multi-Axis)</td>
                      <td className="p-4">96.0% to 97.0%</td>
                      <td className="p-4">3.0% to 4.0% of rated drive power</td>
                      <td className="p-4 font-mono text-[#6DA7BF]">7.5 kW servo drive &rarr; 260W heat loss</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-white">24V DC Switch-Mode Power Supplies (SMPS)</td>
                      <td className="p-4">88.0% to 94.0%</td>
                      <td className="p-4">6.0% to 12.0% of output wattage</td>
                      <td className="p-4 font-mono text-[#6DA7BF]">24V 20A (480W) PSU &rarr; 45W to 55W heat loss</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-white">Programmable Logic Controllers (PLC Racks + I/O)</td>
                      <td className="p-4">N/A (Direct consumption)</td>
                      <td className="p-4">100% of consumed electrical power converts to heat</td>
                      <td className="p-4 font-mono text-[#6DA7BF]">Modular S7-1500 / GuardLogix rack &rarr; 35W to 65W</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-white">Line Reactors / Harmonic Chokes</td>
                      <td className="p-4">98.5% to 99.0%</td>
                      <td className="p-4">1.0% to 1.5% of connected motor rating</td>
                      <td className="p-4 font-mono text-[#6DA7BF]">15 kW input choke &rarr; 150W to 180W heat loss</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-white">Electromechanical Contactors &amp; Relays</td>
                      <td className="p-4">Coil holding power</td>
                      <td className="p-4">5W to 15W per active coil; 2W to 5W per main contact pole</td>
                      <td className="p-4 font-mono text-[#6DA7BF]">Bank of 6 motor contactors &rarr; 60W to 90W heat loss</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-white">Control Transformers (400V to 230V / 110V)</td>
                      <td className="p-4">92.0% to 95.0%</td>
                      <td className="p-4">5.0% to 8.0% of VA capacity rating</td>
                      <td className="p-4 font-mono text-[#6DA7BF]">1,000 VA control transformer &rarr; 65W to 80W heat loss</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-white">Soft Starters</td>
                      <td className="p-4">Internal bypass: 99.5%<br />Non-bypass: 98.0%</td>
                      <td className="p-4">With bypass: 5W to 15W<br />Continuous thyristor conduction: 3W per Ampere</td>
                      <td className="p-4 font-mono text-[#6DA7BF]">45A continuous soft starter &rarr; 135W heat loss</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Zap className="w-5 h-5 text-[#6DA7BF]" />
                  Worked Industrial Example: A Typical 3-Drive Packaging Panel
                </h3>
                <p className="text-sm text-slate-300 font-light leading-relaxed">
                  Consider a standard UK machinery control cabinet housing: 2x 7.5kW VFDs, 1x 15kW VFD, 1x 24V 20A power supply, 1x Safety PLC with 48 I/O channels, 1x 15kW line choke, 4x motor contactors, and 1x 500VA control transformer:
                </p>
                <ul className="text-xs text-slate-300 font-mono space-y-1 bg-white/5 p-4 rounded-xl">
                  <li>Pv(VFDs) = (2 &times; 225W) + 420W = 870 Watts</li>
                  <li>Pv(Choke) = 160 Watts</li>
                  <li>Pv(Power Supply) = 50 Watts</li>
                  <li>Pv(PLC System) = 45 Watts</li>
                  <li>Pv(Contactors) = 40 Watts</li>
                  <li>Pv(Transformer) = 35 Watts</li>
                  <li className="text-[#6DA7BF] font-bold pt-2 border-t border-white/10">Total Internal Heat Dissipation (Pv) = 1,200 Watts</li>
                </ul>
              </div>
            </section>

            {/* Section 2 */}
            <section className="space-y-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#6DA7BF]/10 text-[#6DA7BF] flex items-center justify-center font-mono font-bold text-sm border border-[#6DA7BF]/20">
                  02
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Enclosure Effective Surface Area (BS EN 61439-1)
                </h2>
              </div>

              <p>
                Before determining whether active cooling equipment is required, electrical engineers must calculate how much thermal energy the enclosure can passively transfer through its steel skin to the ambient environment. Under <strong>BS EN 61439-1</strong> and <strong>IEC TR 60890</strong>, the Effective Heat Dissipation Area (A in square metres) varies dramatically based on mounting orientation:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#6DA7BF]" />
                    Free-Standing Enclosure (All Faces Exposed)
                  </h3>
                  <div className="p-3 bg-white/5 rounded-lg font-mono text-xs text-[#6DA7BF]">
                    A = 1.8 &times; H &times; (W + D) + 1.4 &times; W &times; D
                  </div>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    Maximum possible thermal radiation. Air circulates freely around front, rear, left, right, and top surfaces.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#6DA7BF]" />
                    Wall-Mounted Enclosure (Rear Surface Blocked)
                  </h3>
                  <div className="p-3 bg-white/5 rounded-lg font-mono text-xs text-[#6DA7BF]">
                    A = 1.4 &times; W &times; (H + D) + 1.8 &times; H &times; D
                  </div>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    Rear surface has zero convective air circulation. Effective surface area drops by approximately 22%.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#6DA7BF]" />
                    Suitcase / End-of-Row Enclosure (One Side Obstructed)
                  </h3>
                  <div className="p-3 bg-white/5 rounded-lg font-mono text-xs text-[#6DA7BF]">
                    A = 1.4 &times; D &times; (H + W) + 1.8 &times; H &times; W
                  </div>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    Common in multi-bay suites where bayed panels block thermal radiation through side panels.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-2">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#6DA7BF]" />
                    Recessed / Alcove Enclosure (Rear and Both Sides Blocked)
                  </h3>
                  <div className="p-3 bg-white/5 rounded-lg font-mono text-xs text-[#6DA7BF]">
                    A = 1.4 &times; W &times; H + 0.7 &times; W &times; D + D &times; H
                  </div>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    Severely choked passive cooling. Effective radiation area drops by 45% or more; passive cooling is virtually impossible.
                  </p>
                </div>
              </div>

              <h3 className="text-xl font-bold text-white pt-4">
                Heat Dissipation Capacity Formula (Passive Convection)
              </h3>

              <p>
                The passive thermal dissipation capacity of an enclosure (Qs in Watts) is calculated as:
              </p>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-3 font-mono text-xs sm:text-sm">
                <div className="text-base font-bold text-[#6DA7BF]">Qs = k &times; A &times; (Ti - Tu)</div>
                <div className="text-slate-300 font-light space-y-1">
                  <div><strong>k:</strong> Heat transfer coefficient (W/m&sup2;&middot;K). Standard sheet steel (RAL 7035 painted): <strong>k = 5.5 W/m&sup2;&middot;K</strong>. Stainless steel (brushed finish): <strong>k = 4.5 W/m&sup2;&middot;K</strong>. Polycarbonate / GRP: <strong>k = 3.5 W/m&sup2;&middot;K</strong>.</div>
                  <div><strong>A:</strong> Effective surface area in m&sup2; (calculated above).</div>
                  <div><strong>Ti:</strong> Target internal enclosure temperature (typically 35 degrees Celsius).</div>
                  <div><strong>Tu:</strong> Maximum external ambient factory temperature (e.g., 25 degrees Celsius).</div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs sm:text-sm text-slate-200">
                <strong>Critical Engineering Reality:</strong> If total internal heat loss (Pv) exceeds passive dissipation (Qs), internal cabinet temperature will continue climbing until catastrophic thermal shutdown occurs. The net cooling shortfall that active cooling must remove is: <strong>Qc = Pv - Qs</strong>.
              </div>
            </section>

            {/* Section 3 */}
            <section className="space-y-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#6DA7BF]/10 text-[#6DA7BF] flex items-center justify-center font-mono font-bold text-sm border border-[#6DA7BF]/20">
                  03
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Forced-Air Filter Fan Sizing: Mathematical CFM Formulas
                </h2>
              </div>

              <p>
                When ambient factory air is reliably cooler than the internal cabinet design limit (Delta T &gt;= 5&deg;C) and airborne particulate levels permit an IP54 enclosure rating, forced ventilation filter fans provide the most cost-effective active thermal solution.
              </p>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 space-y-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Fan className="w-5 h-5 text-[#6DA7BF]" />
                  The Universal Airflow Calculation Formula
                </h3>

                <p className="text-sm text-slate-300 font-light leading-relaxed">
                  The volume of air (V) required to evacuate net thermal wattage depends on the specific heat capacity and density of air at standard sea level:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                    <div className="text-xs font-mono text-[#6DA7BF] font-bold">Metric Units (m&sup3;/h)</div>
                    <div className="font-mono text-sm text-white font-bold">V = (3.1 &times; Qc) / &Delta;T</div>
                    <p className="text-xs text-slate-400 font-light">Where Qc is net cooling deficit in Watts, and &Delta;T is temperature difference (Ti - Tu) in Kelvin or &deg;C.</p>
                  </div>

                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                    <div className="text-xs font-mono text-[#6DA7BF] font-bold">Imperial Units (CFM)</div>
                    <div className="font-mono text-sm text-white font-bold">CFM = (3.16 &times; Qc) / &Delta;T(&deg;F)</div>
                    <p className="text-xs text-slate-400 font-light">Where &Delta;T is in degrees Fahrenheit (1 &deg;C = 1.8 &deg;F). 1 m&sup3;/h equals approximately 0.589 CFM.</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#121B2A] border border-white/10 text-xs text-slate-300 space-y-2">
                  <div className="font-bold text-white flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-400" />
                    The Dirty Filter De-Rating Factor (Static Pressure Loss)
                  </div>
                  <p className="font-light leading-relaxed">
                    Manufacturer catalog airflow ratings (free-blowing air) assume zero resistance. In real-world panels, the combination of an inlet filter mat, an exhaust louvre, internal wire ducting, and dust accumulation creates static backpressure. Always apply an operational de-rating multiplier of <strong>1.25x to 1.35x</strong> to the calculated CFM to ensure adequate ventilation over the full maintenance filter cycle.
                  </p>
                </div>
              </div>

              <h3 className="text-xl font-bold text-white pt-4">
                Airflow Direction Best Practice: Positive Pressure vs Extraction
              </h3>

              <p>
                A frequent panel builder mistake is installing the powered fan at the top of the cabinet in suction (extraction) mode. This creates negative internal pressure, drawing untreated factory dust and oily moisture through every unsealed door gasket, cable gland, and push-button cutout:
              </p>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-3">
                <h4 className="text-base font-bold text-emerald-400 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  Recommended Standard: Positive Pressure Ventilation
                </h4>
                <p className="text-sm text-slate-300 font-light leading-relaxed">
                  Install the powered filter fan at the <strong>bottom third</strong> of the cabinet blowing inward. Install a passive louvre exhaust at the <strong>highest point</strong> diagonally opposite. This maintains positive internal pressure, forcing air outward through minor enclosure seams and utilizing natural thermal buoyancy (hot air naturally ascends to the upper exhaust).
                </p>
              </div>
            </section>

            {/* Section 4 */}
            <section className="space-y-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#6DA7BF]/10 text-[#6DA7BF] flex items-center justify-center font-mono font-bold text-sm border border-[#6DA7BF]/20">
                  04
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Closed-Loop Air Conditioning Sizing (DIN 3168 / EN 14511)
                </h2>
              </div>

              <p>
                When ambient plant air reaches 35 degrees Celsius or higher, &Delta;T drops to zero or becomes negative. Under these conditions, blowing 38 degree factory air into a cabinet will <em>accelerate</em> component overheating. A closed-loop enclosure air conditioning unit becomes physically mandatory:
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm border-collapse border border-white/10 rounded-xl overflow-hidden">
                  <thead className="bg-[#0C121C] text-white font-bold border-b border-white/10">
                    <tr>
                      <th className="p-4">Operating Environment</th>
                      <th className="p-4">External Ambient (Tu)</th>
                      <th className="p-4">Enclosure Ingress Protection</th>
                      <th className="p-4">Recommended Cooling Architecture</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-light text-slate-300">
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-white">Clean Assembly / Warehouse</td>
                      <td className="p-4">&lt; 25&deg;C</td>
                      <td className="p-4">IP54</td>
                      <td className="p-4 font-mono text-emerald-400">Natural Convection or Filter Fan</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-white">Standard Machine Shop / Plastics</td>
                      <td className="p-4">25&deg;C to 32&deg;C</td>
                      <td className="p-4">IP54 / IP55</td>
                      <td className="p-4 font-mono text-[#6DA7BF]">High-CFM Filter Fans or Air-to-Air Exchanger</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-white">Foundry, Bakery, Glass, High-Heat</td>
                      <td className="p-4">35&deg;C to 50&deg;C</td>
                      <td className="p-4">IP55 / IP56 Sealed</td>
                      <td className="p-4 font-mono text-[#6DA7BF]">Closed-Loop Industrial Air Conditioner (Side/Roof)</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-white">Food Washdown / Dairy / Beverage</td>
                      <td className="p-4">15&deg;C to 30&deg;C (High humidity)</td>
                      <td className="p-4">IP66 / IP69K 316L Stainless</td>
                      <td className="p-4 font-mono text-[#6DA7BF]">Air-to-Water Exchanger or Hygienic Sloped AC</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="p-5 rounded-2xl bg-[#0C121C] border border-white/10 space-y-3 font-mono text-xs sm:text-sm">
                <div className="text-base font-bold text-white">Air Conditioner Cooling Capacity Formula:</div>
                <div className="text-base text-[#6DA7BF] font-bold">Qk = Pv - [k &times; A &times; (Ti - Tu)]</div>
                <div className="text-xs text-slate-400 font-light leading-relaxed">
                  Notice that when external ambient (Tu) is hotter than internal target (Ti), the bracketed term becomes negative, meaning heat actively penetrates inward through the steel walls. The air conditioner must possess enough refrigeration capacity to evacuate both internal component heat loss (Pv) AND incoming external radiant transmission.
                </div>
              </div>
            </section>

            {/* Section 5 */}
            <section className="space-y-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#6DA7BF]/10 text-[#6DA7BF] flex items-center justify-center font-mono font-bold text-sm border border-[#6DA7BF]/20">
                  05
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  The Condensation Trap: Psychrometric Charts &amp; Dew Point
                </h2>
              </div>

              <p>
                In the UK climate, condensation causes more catastrophic electronic equipment failures than pure overheating. When moisture condenses on circuit boards, 24V DC logic tracks experience galvanic migration, producing intermittent bus faults and short circuits across terminal arrays.
              </p>

              <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 space-y-4">
                <div className="flex items-center gap-2 text-white font-bold text-lg">
                  <Droplets className="w-5 h-5 text-[#6DA7BF]" />
                  <h3>How the Dew Point Destroys Electronics</h3>
                </div>

                <p className="text-sm text-slate-300 font-light leading-relaxed">
                  Warm air can hold significantly more gaseous water vapour than cold air. If a control panel operates at 35 degrees Celsius with 70% relative humidity, its internal dew point is approximately 28.5 degrees Celsius. If an oversized air conditioner blasts cold air directly onto internal components, or if the factory cooling system drops cabinet wall temperature below 28.5 degrees Celsius during a night shift, air instantly reaches saturation (100% RH) and liquid water condenses directly onto copper traces.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                    <h4 className="text-sm font-bold text-white">The AC Temperature Setpoint Rule</h4>
                    <p className="text-xs text-slate-400 font-light leading-relaxed">
                      Never set enclosure air conditioner thermostats below <strong>32 to 35 degrees Celsius</strong>. Setting an AC unit to 20 or 22 degrees Celsius creates an extreme temperature differential across cabinet walls, causing aggressive condensation on external and internal steel surfaces while needlessly consuming electrical power.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                    <h4 className="text-sm font-bold text-white">Anti-Condensation Strip Heaters</h4>
                    <p className="text-xs text-slate-400 font-light leading-relaxed">
                      Install PTC convection strip heaters at the lowest point of the enclosure, controlled by an electronic <strong>hygrostat</strong> set to 60-65% relative humidity. During winter shutdowns, the heater activates, keeping internal air temperature slightly above the ambient dew point to guarantee condensation cannot precipitate.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 6 */}
            <section className="space-y-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#6DA7BF]/10 text-[#6DA7BF] flex items-center justify-center font-mono font-bold text-sm border border-[#6DA7BF]/20">
                  06
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Operating Cost Comparison: Filter Fans vs AC vs Vortex Coolers
                </h2>
              </div>

              <p>
                Selecting enclosure cooling requires evaluating total lifecycle operational cost, combining upfront procurement expenditure with annual electrical utility draw:
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm border-collapse border border-white/10 rounded-xl overflow-hidden">
                  <thead className="bg-[#0C121C] text-white font-bold border-b border-white/10">
                    <tr>
                      <th className="p-4">Cooling Technology</th>
                      <th className="p-4">Initial Capital Cost (BOM)</th>
                      <th className="p-4">Electrical Power Consumption</th>
                      <th className="p-4">Estimated UK Annual Running Cost</th>
                      <th className="p-4">Maintenance Requirements</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-light text-slate-300">
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-emerald-400">Forced-Air Filter Fans</td>
                      <td className="p-4">&pound;180 to &pound;350</td>
                      <td className="p-4">40W to 120W (AC/EC motor)</td>
                      <td className="p-4 font-mono">&pound;60 to &pound;160 / year</td>
                      <td className="p-4">Quarterly filter mat cleaning or replacement</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-[#6DA7BF]">Closed-Loop Enclosure Air Conditioner</td>
                      <td className="p-4">&pound;1,200 to &pound;2,800</td>
                      <td className="p-4">450W to 950W (cycling compressor)</td>
                      <td className="p-4 font-mono">&pound;450 to &pound;950 / year</td>
                      <td className="p-4">Annual condenser coil vacuuming; condensate drain check</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02]">
                      <td className="p-4 font-bold text-rose-400">Pneumatic Vortex Cooler</td>
                      <td className="p-4">&pound;450 to &pound;750</td>
                      <td className="p-4">Consumes 25 to 35 CFM compressed air (~7.5 to 9.5 kW compressor load)</td>
                      <td className="p-4 font-mono font-bold text-rose-400">&pound;2,400 to &pound;3,600 / year</td>
                      <td className="p-4">Zero moving parts; requires 5-micron pre-filtered dry air</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm text-slate-300">
                <strong>Engineering Takeaway on Vortex Coolers:</strong> While pneumatic vortex tubes appear inexpensive initially, their reliance on factory compressed air makes them financial energy drains for standard continuous machinery. Reserve vortex cooling exclusively for ATEX hazardous zones or high-vibration gantry cranes where mechanical refrigeration compressors cannot survive.
              </div>
            </section>

            {/* Section 7: Technical FAQ with Schema & Collapsed Accordions */}
            <section id="faq" className="space-y-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <HelpCircle className="w-7 h-7 text-[#6DA7BF]" />
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Frequently Asked Questions (Control Panel Thermal Management)
                </h2>
              </div>

              <p className="text-slate-400 text-sm font-light">
                Click any question below to explore technical answers regarding enclosure thermal sizing, cooling equipment selection, and BS EN 61439-1 calculations.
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
                Eliminate Overheating Trips &amp; Premature Component Failure
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
                Whether retrofitting active cooling onto overcrowded plant cabinets or engineering brand-new motor control centres with full thermal dissipation certification under BS EN 61439-1, MASK Control Systems provides turnkey electrical panel design and manufacturing across the UK.
              </p>

              <div className="p-8 rounded-2xl bg-gradient-to-r from-[#0C121C] to-[#121B2A] border border-[#6DA7BF]/40 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-2 text-center md:text-left">
                  <h3 className="text-xl font-bold text-white">
                    Need a Control Panel Thermal Audit or Cooling Sizing Calculation?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-xl font-light">
                    Speak directly with our senior thermal and electrical design engineers in Devon. We build, program, and commission bespoke control panels for UK manufacturers and OEMs.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                  <Link
                    href="/contact/"
                    className="px-6 py-3.5 rounded-xl bg-[#6DA7BF] text-slate-950 font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all text-center shadow-lg"
                  >
                    Consult a Thermal Engineer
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
