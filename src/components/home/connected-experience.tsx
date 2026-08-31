"use client";

import { Laptop, Smartphone, Tv, Gamepad2, Tablet, Wifi, CheckCircle2, Network } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";

export function ConnectedExperience() {
  const devices = [
    { icon: Laptop, name: "Laptops & Workstations", sub: "Gigabit remote collaboration & large code commits", color: "text-brand-blue bg-blue-50" },
    { icon: Smartphone, name: "Smartphones & Tablets", sub: "Instant 4K social feeds & seamless cloud backups", color: "text-brand-cyan bg-cyan-50" },
    { icon: Tv, name: "Smart 4K / 8K TVs", sub: "Bufferless HDR streaming without dropping quality", color: "text-brand-orange bg-orange-50" },
    { icon: Gamepad2, name: "Gaming Consoles", sub: "Direct routing for ultra-low latency matchmaking", color: "text-brand-lavenderAccent bg-brand-lavender" },
    { icon: Tablet, name: "Smart Home & Cameras", sub: "Continuous 24/7 security sync & IoT automation", color: "text-emerald-700 bg-emerald-50" },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white via-surface-blue/40 to-white relative overflow-hidden">
      {/* Background Soft Gradients */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden select-none">
        <div className="absolute top-10 right-10 w-[650px] h-[650px] bg-gradient-to-bl from-brand-cyan/20 via-brand-sky/15 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-[550px] h-[550px] bg-gradient-to-tr from-brand-lavender/30 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Clear Text & Device Chips */}
          <div className="lg:col-span-6 space-y-6">
            <Reveal direction="right" delay={0.1}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-brand-blue text-xs font-black uppercase tracking-wider">
                <Network className="w-3.5 h-3.5" />
                <span>Multi-Device Ecosystem</span>
              </div>
            </Reveal>

            <Reveal direction="right" delay={0.2}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-navy font-heading tracking-tight leading-tight">
                One Connection. Everything Connected.
              </h2>
            </Reveal>

            <Reveal direction="right" delay={0.3}>
              <p className="text-base sm:text-lg text-brand-muted leading-relaxed font-body">
                Connect your entire household or office simultaneously. Our intelligent bandwidth allocation guarantees full speed across streaming, competitive gaming, and Zoom calls without mutual slowdowns.
              </p>
            </Reveal>

            {/* Device list with semantic colored chips */}
            <Reveal direction="right" delay={0.4}>
              <div className="space-y-3 pt-2">
                {devices.map((device) => {
                  const Icon = device.icon;
                  return (
                    <div
                      key={device.name}
                      className="p-3.5 rounded-2xl bg-white/95 border border-brand-border/90 flex items-center gap-3.5 hover:border-brand-blue/40 hover:shadow-card transition-all shadow-2xs"
                    >
                      <div className={`w-10 h-10 rounded-xl ${device.color} border border-brand-border/50 flex items-center justify-center shrink-0 shadow-2xs`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-black text-brand-navy font-heading">{device.name}</div>
                        <div className="text-xs text-brand-muted font-medium font-body">{device.sub}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* Right Column: Original Programmatic Network Diagram (No Stock Image) */}
          <div className="lg:col-span-6 relative">
            <Reveal direction="left" delay={0.2}>
              <div className="relative rounded-[32px] p-6 sm:p-8 bg-gradient-to-tr from-white/95 via-surface-ice to-surface-cyan border border-brand-border shadow-2xl shadow-brand-blue/10 backdrop-blur-xl">
                
                <div className="flex items-center justify-between pb-4 border-b border-brand-border/60">
                  <div className="text-xs font-black uppercase tracking-wider text-brand-navy font-heading">
                    Multi-Device Mesh Topology
                  </div>
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-100/90 px-3 py-0.5 rounded-full border border-emerald-200">
                    Dual-Band Wi-Fi 6
                  </span>
                </div>

                {/* SVG Topology Visual */}
                <div className="relative h-[320px] sm:h-[360px] my-4 flex items-center justify-center">
                  <svg className="w-full h-full" viewBox="0 0 440 340" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <linearGradient id="meshConnGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#168BFF" />
                        <stop offset="50%" stopColor="#18DDE2" />
                        <stop offset="100%" stopColor="#8578FF" />
                      </linearGradient>
                    </defs>

                    {/* Concentric Signal Arcs */}
                    <circle cx="220" cy="170" r="140" stroke="#DCECF8" strokeWidth="1.5" strokeDasharray="6 6" />
                    <circle cx="220" cy="170" r="95" stroke="#B9DAF3" strokeWidth="2" strokeDasharray="8 6" className="animate-spin" style={{ animationDuration: "40s" }} />

                    {/* 5 Dynamic Data Stream Connections radiating to devices */}
                    <path d="M 220 170 L 90 70" stroke="url(#meshConnGrad)" strokeWidth="2.5" strokeDasharray="6 4" className="animate-fiber-dash" />
                    <path d="M 220 170 L 350 70" stroke="url(#meshConnGrad)" strokeWidth="2.5" strokeDasharray="6 4" className="animate-fiber-dash" />
                    <path d="M 220 170 L 60 210" stroke="url(#meshConnGrad)" strokeWidth="2.5" strokeDasharray="6 4" className="animate-fiber-dash" />
                    <path d="M 220 170 L 380 210" stroke="url(#meshConnGrad)" strokeWidth="2.5" strokeDasharray="6 4" className="animate-fiber-dash" />
                    <path d="M 220 170 L 220 300" stroke="url(#meshConnGrad)" strokeWidth="2.5" strokeDasharray="6 4" className="animate-fiber-dash" />

                    {/* Central DhakaNet Wi-Fi 6 Router Node */}
                    <circle cx="220" cy="170" r="36" fill="#102A43" />
                    <circle cx="220" cy="170" r="30" fill="url(#meshConnGrad)" />
                    <circle cx="220" cy="170" r="14" fill="#FFFFFF" />
                    <circle cx="220" cy="170" r="6" fill="#168BFF" />

                    {/* Device Node 1: Workstation */}
                    <g transform="translate(90, 70)">
                      <circle cx="0" cy="0" r="24" fill="#FFFFFF" stroke="#DCECF8" strokeWidth="2" />
                      <circle cx="0" cy="0" r="16" fill="#F3FAFF" />
                      <circle cx="0" cy="0" r="6" fill="#168BFF" />
                    </g>

                    {/* Device Node 2: Mobile */}
                    <g transform="translate(350, 70)">
                      <circle cx="0" cy="0" r="24" fill="#FFFFFF" stroke="#DCECF8" strokeWidth="2" />
                      <circle cx="0" cy="0" r="16" fill="#EDFCFE" />
                      <circle cx="0" cy="0" r="6" fill="#18DDE2" />
                    </g>

                    {/* Device Node 3: 4K TV */}
                    <g transform="translate(60, 210)">
                      <circle cx="0" cy="0" r="24" fill="#FFFFFF" stroke="#DCECF8" strokeWidth="2" />
                      <circle cx="0" cy="0" r="16" fill="#FFF4E5" />
                      <circle cx="0" cy="0" r="6" fill="#FFAA4C" />
                    </g>

                    {/* Device Node 4: Console */}
                    <g transform="translate(380, 210)">
                      <circle cx="0" cy="0" r="24" fill="#FFFFFF" stroke="#DCECF8" strokeWidth="2" />
                      <circle cx="0" cy="0" r="16" fill="#EEE9FF" />
                      <circle cx="0" cy="0" r="6" fill="#8578FF" />
                    </g>

                    {/* Device Node 5: IoT */}
                    <g transform="translate(220, 300)">
                      <circle cx="0" cy="0" r="22" fill="#FFFFFF" stroke="#DCECF8" strokeWidth="2" />
                      <circle cx="0" cy="0" r="14" fill="#EAF7FF" />
                      <circle cx="0" cy="0" r="5" fill="#65DFA5" />
                    </g>
                  </svg>
                </div>

                <div className="flex items-center justify-between p-4 rounded-2xl bg-white/90 border border-brand-border text-xs font-bold text-brand-navy">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Zero Congestion Dynamic QoS</span>
                  </div>
                  <span className="text-brand-blue font-black font-heading">Symmetric 1:1</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
