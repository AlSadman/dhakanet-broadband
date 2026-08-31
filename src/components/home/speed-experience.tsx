"use client";

import { useState } from "react";
import { Zap, Tv, Gamepad2, Laptop, Video, ArrowRight, ShieldCheck, Activity, Cpu } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { ButtonLink } from "@/components/shared/button-link";
import { cn } from "@/lib/utils";

export function SpeedExperience() {
  const [activeBranch, setActiveBranch] = useState<number>(0);

  const branches = [
    {
      title: "4K & 8K Ultra-HD Streaming",
      desc: "Instant buffer-free streaming on Netflix, YouTube 4K, and local live TV with BDIX high-speed direct caching.",
      speed: "100% Full Throughput",
      metric: "Zero Buffering",
      icon: Tv,
      color: "text-brand-blue bg-blue-50 border-blue-200",
    },
    {
      title: "Competitive Esports & Low Ping",
      desc: "Sub-5ms response times directly routed to Singapore and regional gaming hubs for CS:GO, Valorant, and Dota 2.",
      speed: "< 5ms Ping",
      metric: "0% Jitter",
      icon: Gamepad2,
      color: "text-brand-lavenderAccent bg-brand-lavender border-indigo-200",
    },
    {
      title: "Workstation & Cloud Sync",
      desc: "Symmetric gigabit uploads for large Git repos, Figma collaboration, Adobe CC cloud syncing, and Google Drive.",
      speed: "1:1 Symmetric",
      metric: "Uncapped Uploads",
      icon: Laptop,
      color: "text-brand-cyan bg-brand-lightcyan border-cyan-200",
    },
    {
      title: "HD Conferencing & Zoom",
      desc: "Rock-solid connection consistency for seamless remote team meetings and uninterrupted video broadcasts.",
      speed: "High Priority QoS",
      metric: "Zero Dropouts",
      icon: Video,
      color: "text-emerald-700 bg-emerald-50 border-emerald-200",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white via-surface-ice/50 to-white border-y border-brand-border/80 relative overflow-hidden">
      {/* Background Optical Ambient Canvas */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden select-none">
        <div className="absolute top-1/3 -left-20 w-[600px] h-[600px] bg-gradient-to-br from-brand-aqua/20 via-brand-cyan/15 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-10 -right-20 w-[600px] h-[600px] bg-gradient-to-tl from-brand-blue/20 via-brand-lavender/30 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Interactive Programmatic SVG Fiber Hub */}
          <div className="lg:col-span-6">
            <Reveal direction="right" delay={0.1}>
              <div className="relative rounded-[32px] p-6 sm:p-8 bg-gradient-to-br from-white/95 via-surface-blue to-surface-cyan border border-brand-border shadow-2xl shadow-brand-blue/10 backdrop-blur-xl">
                
                {/* Visual Hub Header */}
                <div className="flex items-center justify-between pb-4 border-b border-brand-border/60">
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-brand-navy">
                    <Activity className="w-4 h-4 text-brand-blue animate-pulse" />
                    <span>Real-Time Optical Fiber Routing</span>
                  </div>
                  <span className="text-[11px] font-extrabold text-brand-blue bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                    Symmetric Backbone
                  </span>
                </div>

                {/* Central Programmatic SVG Topology Visual */}
                <div className="relative h-[300px] sm:h-[340px] my-4 flex items-center justify-center">
                  <svg className="w-full h-full" viewBox="0 0 460 320" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <linearGradient id="hubPathGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#168BFF" />
                        <stop offset="50%" stopColor="#18D9E8" />
                        <stop offset="100%" stopColor="#65DFA5" />
                      </linearGradient>
                    </defs>

                    {/* Background Grid Lines */}
                    <line x1="40" y1="160" x2="420" y2="160" stroke="#DCECF8" strokeWidth="1" strokeDasharray="4 4" />
                    <line x1="230" y1="30" x2="230" y2="290" stroke="#DCECF8" strokeWidth="1" strokeDasharray="4 4" />

                    {/* Animated Optical Paths from Central Core to 4 Targets */}
                    {/* Path 1: Top Left */}
                    <path
                      d="M 230 160 C 180 160, 140 80, 80 80"
                      stroke={activeBranch === 0 ? "#168BFF" : "#B9DAF3"}
                      strokeWidth={activeBranch === 0 ? "3.5" : "2"}
                      strokeDasharray="6 4"
                      className="animate-fiber-dash"
                    />
                    {/* Path 2: Top Right */}
                    <path
                      d="M 230 160 C 280 160, 320 80, 380 80"
                      stroke={activeBranch === 1 ? "#8578FF" : "#B9DAF3"}
                      strokeWidth={activeBranch === 1 ? "3.5" : "2"}
                      strokeDasharray="6 4"
                      className="animate-fiber-dash"
                    />
                    {/* Path 3: Bottom Left */}
                    <path
                      d="M 230 160 C 180 160, 140 240, 80 240"
                      stroke={activeBranch === 2 ? "#18DDE2" : "#B9DAF3"}
                      strokeWidth={activeBranch === 2 ? "3.5" : "2"}
                      strokeDasharray="6 4"
                      className="animate-fiber-dash"
                    />
                    {/* Path 4: Bottom Right */}
                    <path
                      d="M 230 160 C 280 160, 320 240, 380 240"
                      stroke={activeBranch === 3 ? "#65DFA5" : "#B9DAF3"}
                      strokeWidth={activeBranch === 3 ? "3.5" : "2"}
                      strokeDasharray="6 4"
                      className="animate-fiber-dash"
                    />

                    {/* Central Core Pulse */}
                    <circle cx="230" cy="160" r="38" fill="#102A43" opacity="0.1" className="animate-ping" />
                    <circle cx="230" cy="160" r="28" fill="#102A43" />
                    <circle cx="230" cy="160" r="24" fill="url(#hubPathGrad)" />
                    <circle cx="230" cy="160" r="10" fill="#FFFFFF" className="animate-pulse" />

                    {/* 4 End Nodes */}
                    <g transform="translate(80, 80)" onClick={() => setActiveBranch(0)} className="cursor-pointer">
                      <circle cx="0" cy="0" r="22" fill="#FFFFFF" stroke={activeBranch === 0 ? "#168BFF" : "#DCECF8"} strokeWidth="2.5" />
                      <circle cx="0" cy="0" r="14" fill="#F3FAFF" />
                      <circle cx="0" cy="0" r="6" fill="#168BFF" />
                    </g>

                    <g transform="translate(380, 80)" onClick={() => setActiveBranch(1)} className="cursor-pointer">
                      <circle cx="0" cy="0" r="22" fill="#FFFFFF" stroke={activeBranch === 1 ? "#8578FF" : "#DCECF8"} strokeWidth="2.5" />
                      <circle cx="0" cy="0" r="14" fill="#EEE9FF" />
                      <circle cx="0" cy="0" r="6" fill="#8578FF" />
                    </g>

                    <g transform="translate(80, 240)" onClick={() => setActiveBranch(2)} className="cursor-pointer">
                      <circle cx="0" cy="0" r="22" fill="#FFFFFF" stroke={activeBranch === 2 ? "#18DDE2" : "#DCECF8"} strokeWidth="2.5" />
                      <circle cx="0" cy="0" r="14" fill="#EDFCFE" />
                      <circle cx="0" cy="0" r="6" fill="#18DDE2" />
                    </g>

                    <g transform="translate(380, 240)" onClick={() => setActiveBranch(3)} className="cursor-pointer">
                      <circle cx="0" cy="0" r="22" fill="#FFFFFF" stroke={activeBranch === 3 ? "#65DFA5" : "#DCECF8"} strokeWidth="2.5" />
                      <circle cx="0" cy="0" r="14" fill="#EAF7FF" />
                      <circle cx="0" cy="0" r="6" fill="#65DFA5" />
                    </g>
                  </svg>
                </div>

                {/* Dynamic Active Feature Pill */}
                <div className="p-4 rounded-2xl bg-white/90 border border-brand-border flex items-center justify-between shadow-xs">
                  <div>
                    <div className="text-xs font-bold text-brand-muted font-body">Selected Mode</div>
                    <div className="text-sm font-black text-brand-navy font-heading">{branches[activeBranch].title}</div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                      {branches[activeBranch].metric}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Narrative & Interactive Tabs */}
          <div className="lg:col-span-6 space-y-6">
            <Reveal direction="left" delay={0.1}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-brand-cyan/60 text-cyan-900 text-xs font-black uppercase tracking-wider shadow-2xs">
                <Cpu className="w-3.5 h-3.5 fill-current text-brand-cyan" />
                <span>Next-Gen Fiber Backbone</span>
              </div>
            </Reveal>

            <Reveal direction="left" delay={0.2}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-navy font-heading tracking-tight leading-tight">
                Speed Engineered for Every Workflow
              </h2>
            </Reveal>

            <Reveal direction="left" delay={0.3}>
              <p className="text-base sm:text-lg text-brand-muted leading-relaxed font-body">
                Our dual-homed optical fiber rings and direct peering with BDIX, Google, and major CDN hubs deliver constant full-throttle bandwidth with zero artificial throttling.
              </p>
            </Reveal>

            {/* 4 Interactive Feature Branch Selectors */}
            <Reveal direction="left" delay={0.4} className="w-full">
              <div className="space-y-3 pt-2">
                {branches.map((branch, idx) => {
                  const Icon = branch.icon;
                  const isSelected = activeBranch === idx;

                  return (
                    <div
                      key={branch.title}
                      onClick={() => setActiveBranch(idx)}
                      className={cn(
                        "p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-start gap-4 select-none",
                        isSelected
                          ? "bg-white border-brand-blue shadow-md shadow-brand-blue/10 ring-1 ring-brand-blue/30"
                          : "bg-white/70 border-brand-border/80 hover:bg-white hover:border-brand-blue/40"
                      )}
                    >
                      <div className={cn("w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 shadow-2xs mt-0.5", branch.color)}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-sm sm:text-base font-black text-brand-navy font-heading">{branch.title}</h4>
                          <span className="text-xs font-bold text-brand-blue shrink-0">{branch.speed}</span>
                        </div>
                        <p className="text-xs text-brand-muted font-medium mt-1 leading-relaxed font-body">{branch.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>

            <Reveal direction="left" delay={0.5} className="pt-2">
              <ButtonLink
                href="/get-connection"
                variant="primary"
                size="md"
                icon={<ArrowRight className="w-4 h-4" />}
                className="font-bold shadow-md shadow-brand-blue/25"
              >
                Experience Next-Gen Speed
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
