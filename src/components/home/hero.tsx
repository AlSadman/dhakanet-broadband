"use client";

import { useRef } from "react";
import { ArrowRight, CheckCircle2, Zap, Wifi, Shield, Globe, ArrowUpRight, Cpu } from "lucide-react";
import { ButtonLink } from "@/components/shared/button-link";
import { motion } from "motion/react";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[90vh] lg:min-h-[94vh] flex items-center justify-center overflow-hidden pt-12 pb-24 bg-gradient-to-b from-white via-surface-ice/40 to-surface-cyan/30"
    >
      {/* 1. Generative Ambient Mesh & Atmospheric Glows */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden select-none">
        {/* Soft Multi-tone Optical Halos */}
        <div className="absolute -top-32 -left-20 w-[600px] h-[600px] bg-gradient-to-br from-brand-sky/35 via-brand-blue/20 to-transparent rounded-full blur-3xl animate-drift-slow" />
        <div className="absolute top-1/4 right-0 w-[700px] h-[700px] bg-gradient-to-bl from-brand-cyan/30 via-brand-aqua/25 to-brand-lavender/30 rounded-full blur-3xl animate-drift-reverse" />
        <div className="absolute -bottom-20 left-1/3 w-[600px] h-[500px] bg-gradient-to-tr from-brand-lavender/40 via-surface-blue/60 to-transparent rounded-full blur-3xl" />
        
        {/* High-Tech Grid Matrix Background Layer */}
        <svg className="w-full h-full opacity-25" width="100%" height="100%">
          <defs>
            <pattern id="hero-matrix-grid" x="0" y="0" width="36" height="36" patternUnits="userSpaceOnUse">
              <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#168BFF" strokeWidth="0.75" opacity="0.4" />
              <circle cx="36" cy="36" r="1.5" fill="#18D9E8" opacity="0.6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-matrix-grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Typography & Value Prop */}
          <div className="lg:col-span-6 flex flex-col items-start text-left space-y-6">
            
            {/* Pill Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 border border-brand-cyan/60 text-brand-navy text-xs sm:text-sm font-extrabold shadow-sm backdrop-blur-md">
                <span className="flex h-2.5 w-2.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-cyan opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-cyan"></span>
                </span>
                <span>12 Years of Trusted Connectivity</span>
              </div>
            </motion.div>

            {/* Giant Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-6xl lg:text-[68px] font-black text-brand-navy tracking-tight leading-[1.08] font-heading"
            >
              Fast Internet.{" "}
              <span className="bg-gradient-to-r from-brand-blue via-brand-cyan to-brand-sky bg-clip-text text-transparent">
                Better Connections.
              </span>
            </motion.h1>

            {/* Short Supporting Line */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg sm:text-xl text-brand-muted leading-relaxed max-w-xl font-normal font-body"
            >
              Reliable high-speed broadband for streaming, gaming, work and everyday connectivity.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto"
            >
              <ButtonLink
                href="/packages"
                variant="primary"
                size="lg"
                icon={<ArrowRight className="w-5 h-5" />}
                className="w-full sm:w-auto shadow-xl shadow-brand-blue/25 hover:shadow-2xl font-black bg-gradient-to-r from-brand-blue via-brand-blue to-brand-cyan px-8 py-4 text-base"
              >
                View Packages
              </ButtonLink>
              <ButtonLink
                href="/coverage"
                variant="outline"
                size="lg"
                className="w-full sm:w-auto bg-white/95 hover:bg-white border-brand-border shadow-xs backdrop-blur-md font-bold text-brand-navy px-8 py-4 text-base"
              >
                Check Coverage
              </ButtonLink>
            </motion.div>

            {/* 3 Core Trust Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="pt-4 border-t border-brand-border/80 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm font-bold text-brand-navy w-full sm:w-auto"
            >
              <div className="flex items-center gap-2 bg-white/90 px-3.5 py-2.5 rounded-xl border border-brand-border/90 shadow-2xs backdrop-blur-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Simple Packages</span>
              </div>
              <div className="flex items-center gap-2 bg-white/90 px-3.5 py-2.5 rounded-xl border border-brand-border/90 shadow-2xs backdrop-blur-xs">
                <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0" />
                <span>Reliable Fiber Internet</span>
              </div>
              <div className="flex items-center gap-2 bg-white/90 px-3.5 py-2.5 rounded-xl border border-brand-border/90 shadow-2xs backdrop-blur-xs">
                <CheckCircle2 className="w-4 h-4 text-brand-cyan shrink-0" />
                <span>24/7 Support</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Original Programmatic Optical Core Network Visual */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-lg lg:max-w-none"
            >
              {/* Radial backdrop bloom */}
              <div className="absolute -inset-10 bg-gradient-to-tr from-brand-blue/30 via-brand-cyan/40 to-brand-aqua/30 rounded-full blur-3xl opacity-80 animate-glow" />

              {/* Main Futuristic Glass Card Container */}
              <div className="relative rounded-[32px] p-6 sm:p-8 bg-gradient-to-br from-white/95 via-surface-ice/90 to-surface-cyan/80 border border-white shadow-2xl shadow-brand-blue/15 backdrop-blur-xl overflow-hidden">
                
                {/* Visual Header */}
                <div className="flex items-center justify-between pb-6 border-b border-brand-border/60 relative z-10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-cyan text-white flex items-center justify-center shadow-md shadow-brand-blue/20">
                      <Cpu className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-black text-brand-navy font-heading">DhakaNet Fiber Core</div>
                      <div className="text-xs text-brand-muted font-medium">BDIX Gigabit Peering</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full border border-emerald-200 text-xs font-black">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Active 1:1</span>
                  </div>
                </div>

                {/* Central Programmatic SVG Topology Visualization */}
                <div className="relative h-[280px] sm:h-[320px] my-4 flex items-center justify-center">
                  <svg className="w-full h-full" viewBox="0 0 440 320" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <linearGradient id="orbitGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#168BFF" stopOpacity="0.8" />
                        <stop offset="50%" stopColor="#18D9E8" stopOpacity="1" />
                        <stop offset="100%" stopColor="#8578FF" stopOpacity="0.6" />
                      </linearGradient>
                      <linearGradient id="orbitGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#51C8FF" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#65DFA5" stopOpacity="0.8" />
                      </linearGradient>
                      <filter id="coreGlow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="6" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                      </filter>
                    </defs>

                    {/* Concentric Energy Rings */}
                    <circle cx="220" cy="160" r="130" stroke="#DCECF8" strokeWidth="1.5" strokeDasharray="6 6" />
                    <circle cx="220" cy="160" r="95" stroke="url(#orbitGrad1)" strokeWidth="2" strokeDasharray="12 8" className="animate-spin" style={{ animationDuration: "35s" }} />
                    <circle cx="220" cy="160" r="60" stroke="url(#orbitGrad2)" strokeWidth="2" strokeDasharray="8 6" className="animate-spin" style={{ animationDirection: "reverse", animationDuration: "25s" }} />

                    {/* Optical Fiber Connection Lines radiating outward */}
                    <path d="M 220 160 L 70 80" stroke="url(#orbitGrad1)" strokeWidth="2.5" strokeDasharray="6 4" className="animate-fiber-dash" />
                    <path d="M 220 160 L 370 80" stroke="url(#orbitGrad1)" strokeWidth="2.5" strokeDasharray="6 4" className="animate-fiber-dash" />
                    <path d="M 220 160 L 80 240" stroke="url(#orbitGrad2)" strokeWidth="2" strokeDasharray="8 4" className="animate-fiber-dash" />
                    <path d="M 220 160 L 360 240" stroke="url(#orbitGrad2)" strokeWidth="2" strokeDasharray="8 4" className="animate-fiber-dash" />
                    <path d="M 220 160 L 220 40" stroke="url(#orbitGrad1)" strokeWidth="2" strokeDasharray="4 4" className="animate-fiber-dash" />

                    {/* Central Optical Core Node */}
                    <circle cx="220" cy="160" r="32" fill="#102A43" filter="url(#coreGlow)" />
                    <circle cx="220" cy="160" r="28" fill="url(#orbitGrad1)" />
                    <circle cx="220" cy="160" r="14" fill="#FFFFFF" className="animate-pulse" />
                    <circle cx="220" cy="160" r="6" fill="#168BFF" />

                    {/* Surrounding Peripheral Nodes */}
                    {/* Node 1: Home FTTH */}
                    <g transform="translate(70, 80)">
                      <circle cx="0" cy="0" r="22" fill="#FFFFFF" stroke="#DCECF8" strokeWidth="2" className="shadow-md" />
                      <circle cx="0" cy="0" r="16" fill="#F3FAFF" />
                      <circle cx="0" cy="0" r="6" fill="#168BFF" />
                    </g>

                    {/* Node 2: Gaming Hub */}
                    <g transform="translate(370, 80)">
                      <circle cx="0" cy="0" r="22" fill="#FFFFFF" stroke="#DCECF8" strokeWidth="2" />
                      <circle cx="0" cy="0" r="16" fill="#EEE9FF" />
                      <circle cx="0" cy="0" r="6" fill="#8578FF" />
                    </g>

                    {/* Node 3: Enterprise 100M */}
                    <g transform="translate(80, 240)">
                      <circle cx="0" cy="0" r="22" fill="#FFFFFF" stroke="#DCECF8" strokeWidth="2" />
                      <circle cx="0" cy="0" r="16" fill="#EDFCFE" />
                      <circle cx="0" cy="0" r="6" fill="#18DDE2" />
                    </g>

                    {/* Node 4: 24/7 Monitoring */}
                    <g transform="translate(360, 240)">
                      <circle cx="0" cy="0" r="22" fill="#FFFFFF" stroke="#DCECF8" strokeWidth="2" />
                      <circle cx="0" cy="0" r="16" fill="#EAF7FF" />
                      <circle cx="0" cy="0" r="6" fill="#65DFA5" />
                    </g>

                    {/* Node 5: Top Cloud Peering */}
                    <g transform="translate(220, 40)">
                      <circle cx="0" cy="0" r="18" fill="#FFFFFF" stroke="#DCECF8" strokeWidth="2" />
                      <circle cx="0" cy="0" r="12" fill="#FFD84D" opacity="0.3" />
                      <circle cx="0" cy="0" r="5" fill="#FFD84D" />
                    </g>
                  </svg>

                  {/* Floating Micro-Pill: Direct BDIX */}
                  <div className="absolute top-2 left-2 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-brand-border shadow-md flex items-center gap-2 text-xs font-black text-brand-navy">
                    <Zap className="w-3.5 h-3.5 text-brand-blue fill-current" />
                    <span>0% Packet Loss</span>
                  </div>

                  {/* Floating Micro-Pill: Ultra Low Ping */}
                  <div className="absolute bottom-2 right-2 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-brand-border shadow-md flex items-center gap-2 text-xs font-black text-brand-navy">
                    <Wifi className="w-3.5 h-3.5 text-brand-cyan" />
                    <span>&lt; 5ms Latency</span>
                  </div>
                </div>

                {/* Visual Footer Metrics */}
                <div className="grid grid-cols-3 gap-2 pt-4 border-t border-brand-border/60 text-center">
                  <div className="p-2.5 rounded-xl bg-white/80 border border-brand-border/60">
                    <div className="text-base sm:text-lg font-black text-brand-navy font-heading">100%</div>
                    <div className="text-[10px] sm:text-xs font-bold text-brand-muted uppercase">Fiber Direct</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/80 border border-brand-border/60">
                    <div className="text-base sm:text-lg font-black text-brand-blue font-heading">1:1</div>
                    <div className="text-[10px] sm:text-xs font-bold text-brand-muted uppercase">Symmetric</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/80 border border-brand-border/60">
                    <div className="text-base sm:text-lg font-black text-emerald-600 font-heading">99.8%</div>
                    <div className="text-[10px] sm:text-xs font-bold text-brand-muted uppercase">Uptime</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
