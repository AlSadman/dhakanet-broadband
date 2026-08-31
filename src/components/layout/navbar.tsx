"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Wifi, Menu, X, ArrowRight, Phone, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/shared/button-link";
import { NAV_LINKS } from "@/data/navigation";
import { motion } from "motion/react";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-xl shadow-lg shadow-brand-blue/5 border-b border-brand-border/90"
          : "bg-white/90 backdrop-blur-lg border-b border-brand-border/60"
      )}
    >
      {/* Subtle top edge gradient reflection */}
      <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-brand-cyan/60 to-transparent opacity-80" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 sm:h-[88px]">
          
          {/* 1. Enhanced DhakaNet Brand Lockup */}
          <Link href="/" className="flex items-center gap-3.5 sm:gap-4 group select-none py-1">
            {/* Logo Icon Container: 48-52px with rich gradient, border ring & ambient cyan bloom */}
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-brand-blue via-brand-cyan to-brand-sky rounded-2xl blur-xs opacity-50 group-hover:opacity-100 transition duration-300" />
              <div className="relative w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-2xl bg-gradient-to-tr from-[#0b4d99] via-brand-blue to-brand-cyan flex items-center justify-center text-white shadow-lg shadow-brand-blue/30 group-hover:scale-105 transition-transform duration-200 border border-white/30">
                <Wifi className="w-7 h-7 stroke-[2.4] group-hover:animate-pulse" />
              </div>
            </div>

            {/* Wordmark & Subtitle */}
            <div className="flex flex-col">
              <div className="text-[26px] sm:text-[30px] font-black text-brand-navy tracking-tight leading-none font-heading group-hover:text-brand-blue transition-colors flex items-center">
                <span>Dhaka</span>
                <span className="bg-gradient-to-r from-brand-blue via-[#26a5ff] to-brand-cyan bg-clip-text text-transparent ml-0.5">
                  Net
                </span>
              </div>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="text-[10px] sm:text-[11px] uppercase font-black tracking-[0.28em] text-brand-muted font-heading">
                  Broadband
                </span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />
              </div>
            </div>
          </Link>

          {/* 2. Main Desktop Navigation Menu with Smooth Pill Hover/Active States */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-1.5 p-1.5 rounded-2xl bg-surface-blue/60 border border-brand-border/60 backdrop-blur-md">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-4 py-2 rounded-xl text-sm font-black transition-all duration-200 select-none font-heading",
                    isActive
                      ? "text-brand-blue bg-white shadow-sm border border-brand-border/80"
                      : "text-brand-navy/75 hover:text-brand-navy hover:bg-white/60"
                  )}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-3 right-3 h-[2.5px] bg-gradient-to-r from-brand-blue to-brand-cyan rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* 3. Right Action Area: Phone Button & High-Impact CTA */}
          <div className="hidden md:flex items-center gap-3.5">
            {/* Phone Button */}
            <a
              href="tel:+8809612001122"
              className="inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-black text-brand-navy hover:text-brand-blue transition-all rounded-xl border border-brand-border/80 hover:border-brand-blue/40 bg-white/90 hover:bg-white shadow-2xs hover:shadow-xs group font-heading"
            >
              <div className="w-6 h-6 rounded-lg bg-surface-blue flex items-center justify-center text-brand-blue group-hover:scale-110 transition-transform">
                <Phone className="w-3.5 h-3.5 fill-current" />
              </div>
              <span className="tracking-wide">09612-001122</span>
            </a>

            {/* Get Connection CTA Button */}
            <ButtonLink
              href="/get-connection"
              variant="primary"
              size="md"
              className="shadow-lg shadow-brand-blue/25 hover:shadow-xl hover:shadow-brand-blue/35 px-6 py-3 font-black text-sm bg-gradient-to-r from-brand-blue via-[#1894ff] to-brand-cyan text-white hover:scale-105 transition-all font-heading"
              icon={<ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
            >
              Get Connection
            </ButtonLink>
          </div>

          {/* Mobile hamburger button */}
          <div className="flex lg:hidden items-center gap-2.5">
            <ButtonLink 
              href="/get-connection" 
              variant="primary" 
              size="sm"
              className="font-black text-xs px-3.5 py-2 shadow-sm font-heading"
            >
              Connect
            </ButtonLink>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="p-2.5 rounded-xl text-brand-navy hover:bg-surface-blue hover:text-brand-blue transition-colors focus:outline-none focus:ring-2 focus:ring-brand-blue border border-brand-border/80 bg-white"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation drawer overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/98 backdrop-blur-2xl border-b border-brand-border shadow-2xl animate-in slide-in-from-top-3 duration-200">
          <div className="px-4 pt-3 pb-6 space-y-2 max-w-lg mx-auto">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center justify-between px-4 py-3.5 rounded-2xl text-base font-black transition-all font-heading",
                    isActive
                      ? "text-brand-blue bg-surface-blue border border-brand-blue/30 shadow-xs"
                      : "text-brand-navy hover:bg-surface-blue/60 hover:text-brand-blue"
                  )}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="w-2 h-2 rounded-full bg-brand-blue" />}
                </Link>
              );
            })}

            <div className="pt-4 mt-2 border-t border-brand-border/80 flex flex-col gap-3">
              <a
                href="tel:+8809612001122"
                className="flex items-center justify-center gap-2.5 py-3.5 text-sm font-black text-brand-navy bg-surface-blue rounded-2xl border border-brand-border font-heading"
              >
                <Phone className="w-4 h-4 text-brand-blue" />
                <span>Call Hotline: 09612-001122</span>
              </a>

              <ButtonLink
                href="/get-connection"
                variant="primary"
                size="lg"
                className="w-full justify-center font-black font-heading shadow-md shadow-brand-blue/25"
                icon={<ArrowRight className="w-4 h-4" />}
              >
                Get New Connection
              </ButtonLink>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
