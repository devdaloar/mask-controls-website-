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
  Eye,
  Scissors,
  Shield,
  Thermometer,
} from 'lucide-react';

/* =========================================================================
   METADATA (STRICT RULES: TITLE <= 60 CHARS, DESC <= 155 CHARS, NO EM DASHES)
   ========================================================================= */
export const metadata: Metadata = {
  title: 'Meat & Poultry Automation UK | MASK Controls',
  description: 'IP69K washdown automation for UK meat, poultry, and seafood processors. High-speed portioning, hygienic deboning, and BRCGS compliant control panels.',
  alternates: {
    canonical: 'https://maskcontrols.com/industries/meat-poultry-seafood-processing/',
  },
  openGraph: {
    title: 'Meat & Poultry Automation UK | MASK Controls',
    description: 'IP69K washdown automation for UK meat, poultry, and seafood processors. High-speed portioning, hygienic deboning, and BRCGS compliant control panels.',
    url: 'https://maskcontrols.com/industries/meat-poultry-seafood-processing/',
    siteName: 'MASK Control Systems Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://maskcontrols.com/images/meat-poultry-seafood-processing.jpg',
        width: 1200,
        height: 675,
        alt: 'Hygienic meat, poultry and seafood processing plant with IP69K washdown control systems',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Meat & Poultry Automation UK | MASK Controls',
    description: 'IP69K washdown automation for UK meat, poultry, and seafood processors. High-speed portioning, hygienic deboning, and BRCGS compliant control panels.',
    images: ['https://maskcontrols.com/images/meat-poultry-seafood-processing.jpg'],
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
          name: 'Meat, Poultry & Seafood Processing',
          item: 'https://maskcontrols.com/industries/meat-poultry-seafood-processing/',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://maskcontrols.com/industries/meat-poultry-seafood-processing/#service',
      name: 'Meat, Poultry & Seafood Processing Automation',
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
      serviceType: 'IP69K Washdown Automation, Hygienic Conveyors & High-Yield Portioning',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Meat and Poultry Processing Automation Engineering Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'IP69K Stainless Steel 316L Sloped-Roof Control Enclosures with Blue Antimicrobial Seals',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'High-Speed Dynamic Vision Portioning & Robotic Deboning Line Control Systems',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Integrated Dual-Energy X-Ray Bone Detection & Dynamic High-Speed Rejection Gate SCADA',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'EHEDG Type EL Class I & BRCGS Issue 9 Certified Machine Safety Interlocks (Cat 4 / SIL 3)',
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
          name: 'How do MASK control panels withstand daily 100-bar caustic washdown?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We manufacture bespoke enclosures from laser-welded AISI 316L stainless steel with a fine grain finish (Ra < 0.8 µm), 30-degree sloped roofs to prevent pooling, continuous blue antimicrobial FDA-compliant silicone gaskets, and IP69K hygienic cable glands. Internal anti-condensation heating prevents internal moisture buildup.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does automated portioning control minimize product giveaway on poultry and meat lines?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Our PLC architectures integrate multi-head 3D optical laser scanners with high-speed servo cutting blades. The system reconstructs a 3D volumetric profile of each primal or fillet in sub-5 milliseconds, calculating exact cutting positions to hit target package weights with +/- 0.5g precision.',
          },
        },
        {
          '@type': 'Question',
          name: 'What functional safety systems protect operators around bandsaws, slicers, and skinning machines?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We deploy Category 4 / SIL 3 / PLe fail-safe safety PLCs interfacing with RFID-coded non-contact interlocks on all access panels, pneumatic fast-braking actuators on blades, light curtains with washdown hygienic enclosures, and emergency stop circuits that completely de-energize mechanical power in under 150 milliseconds.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can MASK automation integrate foreign body X-ray and metal detection reject validation?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. In full compliance with BRCGS Issue 9 and major UK supermarket codes of practice, our systems feature locked reject bins, optical confirmation sensors that verify defective product has physically dropped off the belt, and automated test-puck challenge routines requiring regular supervisor validation.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does automated conveyor tracking handle high humidity and cold room temperatures down to -2C?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We utilize IP69K stainless steel hygienic servo gearmotors without external fan cowls, internal stator anti-condensation algorithms, and food-grade synthetic polyalphaolefin (PAO) lubricants rated for low temperature operations, preventing mechanical binding and bearing corrosion.',
          },
        },
      ],
    },
  ],
};

export default function MeatPoultrySeafoodProcessingPage() {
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
            src="/images/meat-poultry-seafood-processing.jpg"
            alt="Hygienic meat, poultry and seafood processing plant with IP69K washdown control systems"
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
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-xs font-semibold uppercase tracking-wider text-red-300">
                <ShieldCheck className="w-3.5 h-3.5 text-red-400" />
                <span>Hygienic Process Automation &bull; IP69K Washdown &amp; BRCGS Issue 9</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
                Meat, Poultry &amp; Seafood Processing Automation &amp; IP69K Systems
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-[#6DA7BF]" />
                  16 min read
                </span>
                <span className="text-slate-600">&bull;</span>
                <span className="flex items-center gap-1.5 text-red-300">
                  <CheckCircle2 className="w-4 h-4 text-red-400" />
                  EHEDG &amp; BS EN 1672-2
                </span>
                <span className="text-slate-600">&bull;</span>
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <ShieldCheck className="w-4 h-4" />
                  Cat 4 / SIL 3 Safety Interlocks
                </span>
              </div>

              <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed max-w-3xl">
                Turnkey hygienic automation, IP69K washdown control panels, and high-speed portioning systems for UK primary and secondary meat, poultry, and seafood processors. Engineered to endure 100-bar caustic chemical sanitization, eliminate bacterial harborage, and deliver high-yield throughput under BRCGS Issue 9 standards.
              </p>

              {/* Technical Capability Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
                  <span className="block text-xl font-bold text-red-400 font-mono">IP69K</span>
                  <span className="text-[11px] text-slate-400">100 Bar Caustic Wash</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
                  <span className="block text-xl font-bold text-white font-mono">&plusmn;0.5g</span>
                  <span className="text-[11px] text-slate-400">Dynamic Checkweigh</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
                  <span className="block text-xl font-bold text-emerald-400 font-mono">BRCGS 9</span>
                  <span className="text-[11px] text-slate-400">EHEDG &amp; FSA Aligned</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
                  <span className="block text-xl font-bold text-[#6DA7BF] font-mono">120 Cuts/min</span>
                  <span className="text-[11px] text-slate-400">High-Yield Portioning</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  href="/contact/"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#6DA7BF] text-[#070D16] font-bold text-sm hover:bg-[#5b95ad] transition-all shadow-lg shadow-[#6DA7BF]/20"
                >
                  <span>Request Food Automation Consultation</span>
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
              <div className="p-6 rounded-2xl bg-[#0C121C] border border-red-500/30 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-full blur-2xl" />
                <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                  <Gauge className="w-5 h-5 text-red-400" />
                  Engineering Specifications
                </h3>
                <ul className="space-y-3 text-xs text-slate-300">
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Hygiene Standard:</span>
                    <span className="font-semibold text-white">EHEDG Type EL Class I / BS EN 1672-2</span>
                  </li>
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Ingress Rating:</span>
                    <span className="font-semibold text-red-300">IP69K / NEMA 4X (100 Bar / 80&deg;C)</span>
                  </li>
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Cabinet Design:</span>
                    <span className="font-semibold text-emerald-400">316L Stainless (30&deg; Sloped Tops)</span>
                  </li>
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Weighing Precision:</span>
                    <span className="font-semibold text-white">&plusmn;0.5g Dynamic at 120 Packs/min</span>
                  </li>
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Foreign Body Reject:</span>
                    <span className="font-semibold text-white">Integrated Dual-Energy X-Ray &amp; Metal</span>
                  </li>
                  <li className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Safety Integrity:</span>
                    <span className="font-semibold text-white">Cat 4 / SIL 3 / PLe Interlocks</span>
                  </li>
                  <li className="flex justify-between py-1.5">
                    <span className="text-slate-400">Operating Temperature:</span>
                    <span className="font-semibold text-white">-2&deg;C Cold Room to +40&deg;C Ambient</span>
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
          <div className="p-8 rounded-2xl bg-gradient-to-r from-red-950/20 via-[#0C121C] to-[#070D16] border border-red-500/20">
            <div className="flex flex-col lg:flex-row gap-8 items-start justify-between">
              <div className="space-y-4 max-w-4xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 text-red-300 text-xs font-mono font-semibold">
                  <Factory className="w-3.5 h-3.5 text-red-400" />
                  EXECUTIVE ENGINEERING SUMMARY
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Withstanding Chemical Deluge, Preventing Listeria &amp; Maximizing Protein Yield
                </h2>
                <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  Protein processing facilities present the most aggressive operating environment in modern manufacturing. Daily deep-cleaning cycles expose automation hardware to 100-bar high-pressure water jets at 80&deg;C, combined with highly corrosive chlorinated alkaline detergents and peracetic acid disinfectants. Standard industrial panels fail within weeks from water ingress, seal degradation, and internal PCB short-circuits.
                </p>
                <p className="text-sm text-slate-400 font-light leading-relaxed">
                  MASK Control Systems delivers specialized IP69K hygienic automation systems engineered specifically for British abattoirs, poultry cutting plants, fish processing factories, and ready-to-eat cooked meat suites. We combine seamless 316L stainless steel enclosures with sloped roofs, IP69K stainless hygienic servo motors, high-speed 3D laser vision portioning, automated reject verification, and SIL 3 machine guarding. Our systems eliminate microbiological harborage, withstand aggressive washdowns, and deliver sub-millimeter cutting accuracy that cuts product giveaway to near zero.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-auto shrink-0">
                <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center">
                  <span className="block text-2xl font-bold text-red-400 font-mono">100 Bar</span>
                  <span className="text-xs text-slate-300">Chemical Washdown</span>
                </div>
                <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center">
                  <span className="block text-2xl font-bold text-emerald-400 font-mono">&lt; 0.5%</span>
                  <span className="text-xs text-slate-300">Target Giveaway</span>
                </div>
                <Link
                  href="/contact/"
                  className="px-5 py-3 rounded-xl bg-[#6DA7BF] hover:bg-[#5b95ad] text-[#070D16] font-bold text-xs text-center transition-all"
                >
                  Book Washdown Survey
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 1: CORE PROCESSING ARCHITECTURES
      ========================================= */}
      <section className="py-20 bg-[#070D16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              Process Unit Operations
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
              Turnkey Automation for Primary &amp; Secondary Meat Lines
            </h2>
            <p className="text-slate-400 text-sm mt-3 font-light">
              Coordinating hygienic conveyor transport, dynamic weighing, portioning, and multi-lane rejection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-red-500/40 transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">
                <Scissors className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">
                3D Laser Vision Portioning &amp; Slicing
              </h3>
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                High-speed portioning cells utilizing dual 3D laser scanners that calculate the exact volume and density distribution of irregular meat primals, beef steaks, and chicken breast fillets in milliseconds. High-speed servo blades execute dynamic thickness cuts to achieve exact target weights.
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 pt-2 border-t border-white/5">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400" />
                  <span>Sub-5ms 3D Volumetric Reconstruction</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400" />
                  <span>Fixed-Weight &amp; Fixed-Thickness Modes</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400" />
                  <span>Up to 120 Dynamic Cuts Per Minute</span>
                </li>
              </ul>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-red-500/40 transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Scale className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">
                Dynamic High-Speed In-Line Checkweighing
              </h3>
              <p className="text-xs text-slate-400 font-light leading-relaxed">
                Multi-lane IP69K checkweighers equipped with hermetically sealed electromagnetic force compensation (EMFC) load cells. Integrated digital filtering isolates plant vibrations and belt noise to deliver &plusmn;0.5g accuracy at continuous line speeds of 120 packs per minute.
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 pt-2 border-t border-white/5">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>EMFC Hermetic Washdown Load Cells</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Automatic Weight Trend Slicer Feedback</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Full Average Weight Legislation (e-mark) Logs</span>
                </li>
              </ul>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-red-500/40 transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">
                X-Ray Bone Detection &amp; Reject Validation
              </h3>
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                Supermarket compliance requires rigorous detection of calcified bone fragments, stainless steel, glass, and dense plastics. Our PLC systems interface directly with dual-energy X-ray inspection systems, coordinating high-speed pneumatic reject flippers with locked reject bins.
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 pt-2 border-t border-white/5">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Dual-Energy Bone &amp; Metal Contaminant Rejection</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Fail-Safe Optical Reject Confirmation Sensors</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>BRCGS Issue 9 Test-Puck Challenge Routine SCADA</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 2: HYGIENIC MECHANICAL & ELECTRICAL DESIGN
      ========================================= */}
      <section className="py-20 bg-[#0C121C] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-xs font-semibold text-red-300">
                <Shield className="w-3.5 h-3.5" />
                <span>Sanitary Engineering Standards</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                EHEDG &amp; IP69K Hygienic Panel Engineering
              </h2>
              <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
                Bacterial harborage (including Listeria monocytogenes and Salmonella) thrives in microscopic crevices, unsealed joints, and horizontal enclosure tops. MASK engineers control systems strictly adhering to BS EN 1672-2 and EHEDG guidelines:
              </p>

              <div className="space-y-4 pt-2">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center shrink-0 font-bold text-xs">
                    30&deg;
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">30-Degree Sloped Hygienic Enclosure Roofs</h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Eliminates flat horizontal surfaces where washdown water, meat juices, or cleaning chemicals can pool. Forward-sloped roofs direct runoff away from door openings during sanitation.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-[#6DA7BF]/20 text-[#6DA7BF] flex items-center justify-center shrink-0 font-bold text-xs">
                    FDA
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Replaceable Blue Antimicrobial Silicone Gaskets</h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Continuous, jointless blue silicone seals engineered to withstand repeated hot caustic and acidic chemical deluge without embrittlement. Blue coloration allows instant visual detection of seal degradation.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 font-bold text-xs">
                    IP69K
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Hygienic Solid Standoff Wall Mounts</h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Enclosures are mounted 300mm away from factory walls on solid stainless steel standoffs, enabling 360-degree washdown lance access with zero hidden back-panel grime accumulation.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="p-8 rounded-2xl bg-[#070D16] border border-red-500/30 relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-full blur-2xl" />
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                  <FileCheck2 className="w-5 h-5 text-red-400" />
                  BRCGS Issue 9 Verification Suite
                </h3>

                <ul className="space-y-3.5 text-xs text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>IP69K High-Pressure High-Temperature Test Certification</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>FDA &amp; EC 1935/2004 Food Contact Material Compliance Logs</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Fail-Safe Critical Control Point (CCP) Reject Diverter Telemetry</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Category 4 / SIL 3 Machinery Risk Assessment &amp; Sistema Dossier</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Comprehensive EPLAN 3D Electrical Drawings &amp; Spare Parts Guides</span>
                  </li>
                </ul>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <Link
                    href="/contact/"
                    className="w-full py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white font-bold text-xs uppercase tracking-wider text-center block transition-colors shadow-lg shadow-red-500/20"
                  >
                    Request Washdown Panel Audit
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
              Overcoming Harsh Wet Factory Realities
            </h2>
            <p className="text-slate-400 text-sm mt-3 font-light">
              How MASK Control Systems eliminates water ingress, blade safety hazards, and thermal condensation in cold meat suites.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Challenge 1 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-red-500/30 transition-all space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-red-500/10 text-red-400 flex items-center justify-center font-bold text-sm">
                  01
                </div>
                <h3 className="text-base font-bold text-white">
                  Internal Enclosure Condensation in Cold Rooms (+2&deg;C)
                </h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                <strong className="text-slate-300">Hazard:</strong> Control panels located in chilled packaging rooms (+2&deg;C to +4&deg;C) generate internal heat from VFDs and power supplies. When doors open during maintenance, warm moist air causes rapid condensation, leading to short-circuits.
              </p>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-300 space-y-1">
                <span className="font-semibold text-emerald-400 block">MASK Engineered Solution:</span>
                <span>Thermostatically controlled internal semiconductor heaters paired with closed-loop air-to-air heat exchangers. We maintain internal cabinet temperature strictly above dew point without drawing in humid external room air.</span>
              </div>
            </div>

            {/* Challenge 2 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-red-500/30 transition-all space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-red-500/10 text-red-400 flex items-center justify-center font-bold text-sm">
                  02
                </div>
                <h3 className="text-base font-bold text-white">
                  Operator Amputation Hazards Around Slicers &amp; Deboners
                </h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                <strong className="text-slate-300">Hazard:</strong> High-speed circular and reciprocating blades present extreme risks of traumatic amputations during product blockages or routine sanitation procedures.
              </p>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-300 space-y-1">
                <span className="font-semibold text-emerald-400 block">MASK Engineered Solution:</span>
                <span>Category 4 / PLe dual-channel safety circuits utilizing RFID-coded magnetic door switches. Integrated zero-speed monitoring relays prevent guard unlocking until cutting blades come to a complete mechanical standstill.</span>
              </div>
            </div>

            {/* Challenge 3 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-red-500/30 transition-all space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-red-500/10 text-red-400 flex items-center justify-center font-bold text-sm">
                  03
                </div>
                <h3 className="text-base font-bold text-white">
                  High Product Giveaway on Irregular Fillet Cuts
                </h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                <strong className="text-slate-300">Hazard:</strong> Fixed-stroke slicing causes significant weight overpack giveaway on thick portions, costing high-volume processors tens of thousands of pounds monthly in lost yield.
              </p>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-300 space-y-1">
                <span className="font-semibold text-emerald-400 block">MASK Engineered Solution:</span>
                <span>Real-time optical 3D surface scanning linked via high-speed EtherCAT to servo slicer infeeds. Blade velocity and angle adapt dynamically to primal curvature, holding pack weights to &plusmn;0.5g tolerances.</span>
              </div>
            </div>

            {/* Challenge 4 */}
            <div className="p-6 rounded-2xl bg-[#0C121C] border border-white/10 hover:border-red-500/30 transition-all space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-red-500/10 text-red-400 flex items-center justify-center font-bold text-sm">
                  04
                </div>
                <h3 className="text-base font-bold text-white">
                  Chemical Deterioration of Modular Belts &amp; Cabling
                </h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                <strong className="text-slate-300">Hazard:</strong> Caustic detergents and chlorine sanitizers rapidly embrittle standard PVC conveyor belts and polyurethane sensor jackets, causing cracking and electrical signal corruption.
              </p>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-300 space-y-1">
                <span className="font-semibold text-emerald-400 block">MASK Engineered Solution:</span>
                <span>Heavy-duty food-grade blue polypropylene modular belting paired with TPE-jacketed hygienic washdown cables routed inside fully sealed stainless conduit runs with drainage weep holes.</span>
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
              Food Safety Governance
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
              UK &amp; European Food Hygiene Directives
            </h2>
            <p className="text-slate-400 text-sm mt-3 font-light">
              Every MASK processing line satisfies British Retail Consortium, FSA, and international sanitary equipment standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-[#070D16] border border-white/10 hover:border-red-500/40 transition-all space-y-3">
              <span className="text-xs font-mono font-bold text-red-400 uppercase tracking-wider">Standard 1</span>
              <h3 className="text-base font-bold text-white">BRCGS Issue 9</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                Global standard for food safety. Critical control point logging, foreign body management, and hygienic facility zoning.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#070D16] border border-white/10 hover:border-red-500/40 transition-all space-y-3">
              <span className="text-xs font-mono font-bold text-red-400 uppercase tracking-wider">Standard 2</span>
              <h3 className="text-base font-bold text-white">EHEDG Guidelines</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                European Hygienic Engineering &amp; Design Group Doc 8 &amp; 13: cleanability of food machinery, welding criteria, and seal geometry.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#070D16] border border-white/10 hover:border-red-500/40 transition-all space-y-3">
              <span className="text-xs font-mono font-bold text-red-400 uppercase tracking-wider">Standard 3</span>
              <h3 className="text-base font-bold text-white">BS EN 1672-2</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                Food processing machinery hygiene requirements. Eliminating sharp corners (minimum 3mm internal radius) and soil traps.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#070D16] border border-white/10 hover:border-red-500/40 transition-all space-y-3">
              <span className="text-xs font-mono font-bold text-red-400 uppercase tracking-wider">Standard 4</span>
              <h3 className="text-base font-bold text-white">ISO 13849-1 (SIL 3)</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                Safety-related parts of control systems. High-reliability Category 4 architecture for high-risk meat cutting machinery.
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
              Common engineering queries on IP69K washdown panels, high-speed checkweighing, and BRCGS reject verification.
            </p>
          </div>

          <div className="space-y-4">
            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-red-400 transition-colors">
                <span>How do MASK control panels withstand daily 100-bar caustic washdown?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-red-400 shrink-0" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                We manufacture bespoke enclosures from laser-welded AISI 316L stainless steel with a fine grain finish (Ra &lt; 0.8 &mu;m), 30-degree sloped roofs to prevent pooling, continuous blue antimicrobial FDA-compliant silicone gaskets, and IP69K hygienic cable glands. Internal anti-condensation heating prevents internal moisture buildup.
              </div>
            </details>

            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-red-400 transition-colors">
                <span>How does automated portioning control minimize product giveaway on poultry and meat lines?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-red-400 shrink-0" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                Our PLC architectures integrate multi-head 3D optical laser scanners with high-speed servo cutting blades. The system reconstructs a 3D volumetric profile of each primal or fillet in sub-5 milliseconds, calculating exact cutting positions to hit target package weights with &plusmn;0.5g precision.
              </div>
            </details>

            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-red-400 transition-colors">
                <span>What functional safety systems protect operators around bandsaws, slicers, and skinning machines?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-red-400 shrink-0" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                We deploy Category 4 / SIL 3 / PLe fail-safe safety PLCs interfacing with RFID-coded non-contact interlocks on all access panels, pneumatic fast-braking actuators on blades, light curtains with washdown hygienic enclosures, and emergency stop circuits that completely de-energize mechanical power in under 150 milliseconds.
              </div>
            </details>

            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-red-400 transition-colors">
                <span>Can MASK automation integrate foreign body X-ray and metal detection reject validation?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-red-400 shrink-0" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                Yes. In full compliance with BRCGS Issue 9 and major UK supermarket codes of practice, our systems feature locked reject bins, optical confirmation sensors that verify defective product has physically dropped off the belt, and automated test-puck challenge routines requiring regular supervisor validation.
              </div>
            </details>

            <details className="group p-6 rounded-2xl bg-[#0C121C] border border-white/10 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-base hover:text-red-400 transition-colors">
                <span>How does automated conveyor tracking handle high humidity and cold room temperatures down to -2C?</span>
                <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 text-red-400 shrink-0" />
              </summary>
              <div className="mt-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4 font-light">
                We utilize IP69K stainless steel hygienic servo gearmotors without external fan cowls, internal stator anti-condensation algorithms, and food-grade synthetic polyalphaolefin (PAO) lubricants rated for low temperature operations, preventing mechanical binding and bearing corrosion.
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
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-300 text-xs font-bold uppercase tracking-wider">
            <Factory className="w-3.5 h-3.5" />
            Discuss Your Meat or Poultry Processing Plant
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Consult Directly with Our UK Hygienic Automation Engineers
          </h2>

          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto font-light leading-relaxed">
            From new IP69K washdown conveyor lines to high-speed portioning cells and BRCGS compliant reject validation, our food engineering team is ready to assist.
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
