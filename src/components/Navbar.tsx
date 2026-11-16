"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { 
  ChevronDown, 
  Menu, 
  X, 
  Cpu, 
  Factory, 
  PhoneCall,
  ArrowRight,
  Activity,
  ChevronRight
} from "lucide-react";
import { servicesList, plcBrands, industriesList } from "@/data/navigation";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobilePlcOpen, setMobilePlcOpen] = useState(false);
  const [mobileIndustriesOpen, setMobileIndustriesOpen] = useState(false);

  const [servicesOpen, setServicesOpen] = useState(false);
  const [plcOpen, setPlcOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
    setMobilePlcOpen(false);
    setMobileIndustriesOpen(false);
  };

  const isServicesActive = 
    pathname.startsWith("/services") || 
    pathname === "/automation/" || 
    pathname === "/electrical-control-panel-design/" || 
    pathname === "/design-build-services/" || 
    pathname === "/systems-integration/" || 
    pathname === "/installation-commissioning/" || 
    pathname === "/remote-monitoring/" || 
    pathname === "/service-and-breakdown/";

  const isPlcActive = 
    pathname === "/plc-programming/" || 
    pathname.includes("-plc");

  return (
    <div className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 px-3 sm:px-6 lg:px-8 ${
      scrolled 
        ? "bg-[#070D16]/90 backdrop-blur-md pt-2.5 pb-2 shadow-2xl shadow-black/50" 
        : "bg-[#070D16]/40 backdrop-blur-sm pt-3 sm:pt-4 pb-2"
    }`}>
      {/* Floating Island Capsule Container */}
      <header className={`max-w-7xl mx-auto h-[74px] sm:h-[82px] px-5 sm:px-8 rounded-[24px] border border-white/10 bg-[#0F141C]/95 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] flex items-center justify-between transition-all duration-300 hover:border-white/15 ${
        scrolled ? "border-white/20 shadow-[0_25px_60px_rgba(0,0,0,0.8)]" : ""
      }`}>
        
        {/* Brand Logo - Enlarged, High-Res Transparent */}
        <Link href="/" className="flex items-center gap-2 group shrink-0">
          <div className="relative w-56 sm:w-64 h-12 sm:h-14">
            <Image 
              src="/images/logo-original.png" 
              alt="MASK Control Systems - Bespoke Industrial Automation & Control Systems UK" 
              fill 
              sizes="(max-width: 640px) 224px, 256px"
              className="object-contain object-left"
              priority 
            />
          </div>
        </Link>

        {/* Center Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1.5 xl:gap-2">
          {/* 1. Home */}
          <Link 
            href="/" 
            className={`relative px-3.5 py-2 text-[14px] font-medium transition-all duration-200 rounded-xl hover:text-white hover:bg-white/5 ${
              pathname === "/" 
                ? "text-white font-semibold after:absolute after:bottom-1 after:left-3.5 after:right-3.5 after:h-[2px] after:bg-[#6DA7BF] after:rounded-full after:shadow-[0_0_8px_#6DA7BF]" 
                : "text-slate-300"
            }`}
          >
            Home
          </Link>

          {/* 2. Services Dropdown (Single Sleek Column) */}
          <div 
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <Link 
              href="/services/" 
              className={`flex items-center gap-1.5 px-3.5 py-2 text-[14px] font-medium transition-all duration-200 rounded-xl hover:text-white hover:bg-white/5 ${
                isServicesActive 
                  ? "text-white font-semibold" 
                  : "text-slate-300"
              }`}
            >
              Services
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesOpen ? "rotate-180 text-[#6DA7BF]" : "text-slate-400"}`} />
            </Link>

            {/* Services Floating Dropdown */}
            {servicesOpen && (
              <div className="absolute top-full -left-6 pt-3 w-[330px] animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="bg-[#0B1017] rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.8)] border border-white/10 p-3 space-y-1 backdrop-blur-3xl">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 py-1.5 flex items-center gap-2 border-b border-white/10 mb-1">
                    <Cpu className="w-3.5 h-3.5 text-[#6DA7BF]" />
                    Our Engineering Services
                  </p>
                  {servicesList.map((s) => (
                    <Link 
                      key={s.href} 
                      href={s.href}
                      className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-white/5 transition-colors group/item"
                    >
                      <div className="text-xs font-semibold text-slate-200 group-hover/item:text-[#6DA7BF] transition-colors">
                        {s.title}
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-500 opacity-0 group-hover/item:opacity-100 group-hover/item:text-[#6DA7BF] group-hover/item:translate-x-0.5 transition-all shrink-0" />
                    </Link>
                  ))}
                  <div className="pt-2 mt-1 border-t border-white/10 px-3">
                    <Link 
                      href="/services/" 
                      className="text-[11px] font-semibold text-[#6DA7BF] hover:underline flex items-center justify-between"
                    >
                      <span>Explore All Services</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 3. PLC Platforms Dropdown (Single Sleek Column) */}
          <div 
            className="relative"
            onMouseEnter={() => setPlcOpen(true)}
            onMouseLeave={() => setPlcOpen(false)}
          >
            <Link 
              href="/plc-programming/" 
              className={`flex items-center gap-1.5 px-3.5 py-2 text-[14px] font-medium transition-all duration-200 rounded-xl hover:text-white hover:bg-white/5 ${
                isPlcActive 
                  ? "text-white font-semibold" 
                  : "text-slate-300"
              }`}
            >
              PLC Platforms
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${plcOpen ? "rotate-180 text-[#6DA7BF]" : "text-slate-400"}`} />
            </Link>

            {/* PLC Platforms Floating Dropdown */}
            {plcOpen && (
              <div className="absolute top-full -left-8 pt-3 w-[300px] animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="bg-[#0B1017] rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.8)] border border-white/10 p-3 space-y-1 backdrop-blur-3xl">
                  {/* Header */}
                  <div className="flex items-center justify-between px-3 py-1.5 border-b border-white/10 mb-1">
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                      <Activity className="w-3.5 h-3.5 text-[#6DA7BF]" />
                      Supported PLCs
                    </p>
                    <Link 
                      href="/plc-programming/" 
                      className="text-[10px] font-bold text-[#6DA7BF] hover:underline"
                    >
                      Hub &rarr;
                    </Link>
                  </div>

                  {/* 9 PLC Brands List */}
                  {plcBrands.map((b) => {
                    const brandName = b.title
                      .replace(" PLC Systems", "")
                      .replace(" PLC Integration", "")
                      .replace(" PLC", "");
                    const displayName = 
                      brandName === "Delta" 
                        ? "Delta Automation" 
                        : (brandName === "Mitsubishi" ? "Mitsubishi Electric" : brandName);
                    
                    return (
                      <Link 
                        key={b.href}
                        href={b.href}
                        className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-white/5 transition-colors group/plc"
                      >
                        <div className="text-xs font-semibold text-slate-200 group-hover/plc:text-[#6DA7BF] transition-colors">
                          {displayName}
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-500 opacity-0 group-hover/plc:opacity-100 group-hover/plc:text-[#6DA7BF] group-hover/plc:translate-x-0.5 transition-all shrink-0" />
                      </Link>
                    );
                  })}

                  {/* Bottom Link */}
                  <div className="pt-2 mt-1 border-t border-white/10 px-3">
                    <Link 
                      href="/plc-programming/" 
                      className="text-[11px] font-semibold text-[#6DA7BF] hover:underline flex items-center justify-between"
                    >
                      <span>Explore PLC Hub</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 4. Industries Dropdown (Single Sleek Column) */}
          <div 
            className="relative"
            onMouseEnter={() => setIndustriesOpen(true)}
            onMouseLeave={() => setIndustriesOpen(false)}
          >
            <Link 
              href="/industries/" 
              className={`flex items-center gap-1.5 px-3.5 py-2 text-[14px] font-medium transition-all duration-200 rounded-xl hover:text-white hover:bg-white/5 ${
                pathname.startsWith("/industries") 
                  ? "text-white font-semibold" 
                  : "text-slate-300"
              }`}
            >
              Industries
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${industriesOpen ? "rotate-180 text-[#6DA7BF]" : "text-slate-400"}`} />
            </Link>

            {/* Industries Floating Dropdown */}
            {industriesOpen && (
              <div className="absolute top-full -left-12 pt-3 w-[330px] animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="bg-[#0B1017] rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.8)] border border-white/10 p-3 space-y-1 backdrop-blur-3xl">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 py-1.5 flex items-center gap-2 border-b border-white/10 mb-1">
                    <Factory className="w-3.5 h-3.5 text-[#6DA7BF]" />
                    Sectors We Serve
                  </p>
                  {industriesList.map((ind) => (
                    <Link 
                      key={ind.href}
                      href={ind.href}
                      className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-white/5 transition-colors group/ind"
                    >
                      <div className="text-xs font-semibold text-slate-200 group-hover/ind:text-[#6DA7BF] transition-colors">
                        {ind.title}
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-500 opacity-0 group-hover/ind:opacity-100 group-hover/ind:text-[#6DA7BF] group-hover/ind:translate-x-0.5 transition-all shrink-0" />
                    </Link>
                  ))}
                  <div className="pt-2 mt-1 border-t border-white/10 px-3">
                    <Link 
                      href="/industries/" 
                      className="text-[11px] font-semibold text-[#6DA7BF] hover:underline flex items-center justify-between"
                    >
                      <span>All Industries</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 5. Projects */}
          <Link 
            href="/projects/" 
            className={`px-3.5 py-2 text-[14px] font-medium transition-all duration-200 rounded-xl hover:text-white hover:bg-white/5 ${
              pathname === "/projects/" 
                ? "text-white font-semibold" 
                : "text-slate-300"
            }`}
          >
            Projects
          </Link>

          {/* 6. Blog */}
          <Link 
            href="/blog/" 
            className={`px-3.5 py-2 text-[14px] font-medium transition-all duration-200 rounded-xl hover:text-white hover:bg-white/5 ${
              pathname.startsWith("/blog") 
                ? "text-white font-semibold" 
                : "text-slate-300"
            }`}
          >
            Blog
          </Link>

          {/* 7. About us */}
          <Link 
            href="/about/" 
            className={`px-3.5 py-2 text-[14px] font-medium transition-all duration-200 rounded-xl hover:text-white hover:bg-white/5 ${
              pathname === "/about/" 
                ? "text-white font-semibold" 
                : "text-slate-300"
            }`}
          >
            About us
          </Link>
        </nav>

        {/* Right CTA Button (Pill button with glow) */}
        <div className="hidden sm:flex items-center gap-3">
          <Link 
            href="/contact/" 
            className="inline-flex items-center gap-2.5 h-[46px] px-6 rounded-full bg-[#6DA7BF] text-[#070D16] font-bold text-[13px] tracking-wide hover:brightness-110 hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 shadow-[0_0_25px_rgba(109,167,191,0.35)] group"
          >
            <PhoneCall className="w-4 h-4 transition-transform group-hover:rotate-12" />
            <span>Get a quote</span>
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          type="button" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Toggle navigation"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Mobile Drawer (Styled to match the floating aesthetic) */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 max-w-7xl mx-auto rounded-2xl bg-[#0B1017]/98 border border-white/10 p-5 space-y-3 backdrop-blur-2xl shadow-2xl animate-in fade-in duration-200 max-h-[calc(100vh-110px)] overflow-y-auto">
          {/* Home Link */}
          <Link 
            href="/" 
            onClick={closeMobileMenu}
            className="block py-2.5 text-sm font-semibold text-white border-b border-white/10"
          >
            Home
          </Link>

          {/* Mobile Services Accordion */}
          <div className="border-b border-white/10 pb-2">
            <button
              type="button"
              onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              className="w-full flex items-center justify-between py-2 text-sm font-semibold text-white hover:text-[#6DA7BF] transition-colors"
            >
              <span className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#6DA7BF]" />
                Services
              </span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 text-slate-400 ${mobileServicesOpen ? "rotate-180 text-[#6DA7BF]" : ""}`} />
            </button>
            {mobileServicesOpen && (
              <div className="pl-3 py-2 space-y-1 border-l border-[#6DA7BF]/40 ml-2 mt-1 animate-in fade-in duration-200">
                {servicesList.map((s) => (
                  <Link 
                    key={s.href}
                    href={s.href}
                    onClick={closeMobileMenu}
                    className="block text-xs text-slate-300 hover:text-[#6DA7BF] py-1.5 transition-colors"
                  >
                    {s.title}
                  </Link>
                ))}
                <div className="pt-1.5">
                  <Link 
                    href="/services/" 
                    onClick={closeMobileMenu}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6DA7BF] hover:underline"
                  >
                    <span>All Services Overview</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Mobile PLC Platforms Accordion */}
          <div className="border-b border-white/10 pb-2">
            <button
              type="button"
              onClick={() => setMobilePlcOpen(!mobilePlcOpen)}
              className="w-full flex items-center justify-between py-2 text-sm font-semibold text-white hover:text-[#6DA7BF] transition-colors"
            >
              <span className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#6DA7BF]" />
                PLC Platforms
              </span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 text-slate-400 ${mobilePlcOpen ? "rotate-180 text-[#6DA7BF]" : ""}`} />
            </button>
            {mobilePlcOpen && (
              <div className="pl-3 py-2 border-l border-[#6DA7BF]/40 ml-2 mt-1 animate-in fade-in duration-200">
                <div className="grid grid-cols-2 gap-1.5">
                  {plcBrands.map((b) => {
                    const brandName = b.title
                      .replace(" PLC Systems", "")
                      .replace(" PLC Integration", "")
                      .replace(" PLC", "");
                    const displayName = 
                      brandName === "Delta" 
                        ? "Delta Automation" 
                        : (brandName === "Mitsubishi" ? "Mitsubishi Electric" : brandName);
                    return (
                      <Link
                        key={b.href}
                        href={b.href}
                        onClick={closeMobileMenu}
                        className="text-xs text-slate-300 hover:text-[#6DA7BF] py-1.5 truncate"
                      >
                        &bull; {displayName}
                      </Link>
                    );
                  })}
                </div>
                <div className="pt-2">
                  <Link 
                    href="/plc-programming/" 
                    onClick={closeMobileMenu}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6DA7BF] hover:underline"
                  >
                    <span>PLC Architecture Hub</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Industries Accordion */}
          <div className="border-b border-white/10 pb-2">
            <button
              type="button"
              onClick={() => setMobileIndustriesOpen(!mobileIndustriesOpen)}
              className="w-full flex items-center justify-between py-2 text-sm font-semibold text-white hover:text-[#6DA7BF] transition-colors"
            >
              <span className="flex items-center gap-2">
                <Factory className="w-4 h-4 text-[#6DA7BF]" />
                Industries
              </span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 text-slate-400 ${mobileIndustriesOpen ? "rotate-180 text-[#6DA7BF]" : ""}`} />
            </button>
            {mobileIndustriesOpen && (
              <div className="pl-3 py-2 space-y-1 border-l border-[#6DA7BF]/40 ml-2 mt-1 animate-in fade-in duration-200">
                {industriesList.map((ind) => (
                  <Link 
                    key={ind.href}
                    href={ind.href}
                    onClick={closeMobileMenu}
                    className="block text-xs text-slate-300 hover:text-[#6DA7BF] py-1.5 transition-colors"
                  >
                    {ind.title}
                  </Link>
                ))}
                <div className="pt-1.5">
                  <Link 
                    href="/industries/" 
                    onClick={closeMobileMenu}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6DA7BF] hover:underline"
                  >
                    <span>All Industries</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Projects Link */}
          <Link 
            href="/projects/" 
            onClick={closeMobileMenu}
            className="block py-2.5 text-sm font-semibold text-white border-b border-white/10"
          >
            Projects
          </Link>

          {/* Blog Link */}
          <Link 
            href="/blog/" 
            onClick={closeMobileMenu}
            className="block py-2.5 text-sm font-semibold text-white border-b border-white/10"
          >
            Blog
          </Link>

          {/* About us Link */}
          <Link 
            href="/about/" 
            onClick={closeMobileMenu}
            className="block py-2.5 text-sm font-semibold text-white border-b border-white/10"
          >
            About us
          </Link>

          {/* Mobile CTA */}
          <div className="pt-2">
            <Link 
              href="/contact/" 
              onClick={closeMobileMenu}
              className="w-full h-12 rounded-full bg-[#6DA7BF] text-[#070D16] font-bold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-lg shadow-[#6DA7BF]/20"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Get a quote</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
