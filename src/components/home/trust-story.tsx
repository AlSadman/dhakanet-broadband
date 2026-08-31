"use client";

import { ShieldCheck, CheckCircle2, ArrowRight, Award, Zap, Users, Globe } from "lucide-react";
import { ButtonLink } from "@/components/shared/button-link";
import { Reveal } from "@/components/shared/reveal";

export function TrustStory() {
  const milestones = [
    { year: "2014", title: "Network Foundation", desc: "First fiber infrastructure laid in Dhaka metro area." },
    { year: "2018", title: "BDIX & Caching Hubs", desc: "Multi-gigabit local peering nodes for instant streaming." },
    { year: "2022", title: "Dual-Path Optical Rings", desc: "Redundant upstream connectivity with 99.8% guaranteed uptime." },
    { year: "2026", title: "Next-Gen Gigabit FTTH", desc: "Expanded optical coverage and 24/7 dedicated customer engineering." },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-brand-lavender/30 via-surface-blue/20 to-white relative overflow-hidden">
      {/* Ambient background aura */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden select-none">
        <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-gradient-to-br from-brand-lavender/40 via-brand-sky/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 -right-20 w-[600px] h-[600px] bg-gradient-to-tl from-brand-cyan/20 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Programmatic "12" Monument & Kinetic Nodes */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <Reveal direction="right" delay={0.2} className="w-full max-w-md">
              <div className="relative">
                
                {/* Giant 12 Typography Sculpture */}
                <div className="relative rounded-[36px] p-8 bg-gradient-to-br from-white/95 via-surface-ice to-brand-lavender/50 border border-brand-border shadow-2xl shadow-brand-blue/15 backdrop-blur-xl overflow-hidden flex flex-col items-center text-center">
                  
                  {/* Decorative background optical arc */}
                  <div className="absolute -top-10 -right-10 w-44 h-44 bg-brand-cyan/20 rounded-full blur-xl" />
                  <div className="absolute -bottom-10 -left-10 w-44 h-44 bg-brand-lavenderAccent/20 rounded-full blur-xl" />

                  <div className="relative z-10">
                    <div className="text-[96px] sm:text-[120px] font-black leading-none bg-gradient-to-r from-brand-blue via-brand-cyan to-brand-lavenderAccent bg-clip-text text-transparent font-heading tracking-tighter select-none">
                      12
                    </div>
                    <div className="text-xl sm:text-2xl font-black text-brand-navy font-heading -mt-2">
                      Years of Service
                    </div>
                    <p className="text-xs sm:text-sm text-brand-muted mt-2 max-w-xs font-body font-medium">
                      Continuous, unthrottled optical broadband delivering reliable speed across Bangladesh.
                    </p>

                    <div className="mt-6 pt-6 border-t border-brand-border/60 flex items-center justify-center gap-6">
                      <div className="text-center">
                        <div className="text-xl font-black text-brand-blue font-heading">99.8%</div>
                        <div className="text-[10px] font-extrabold uppercase text-brand-muted font-heading">Avg Uptime</div>
                      </div>
                      <div className="h-8 w-px bg-brand-border" />
                      <div className="text-center">
                        <div className="text-xl font-black text-emerald-600 font-heading">24/7</div>
                        <div className="text-[10px] font-extrabold uppercase text-brand-muted font-heading">Live Support</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating trust badge */}
                <div className="absolute -bottom-4 right-4 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl border border-brand-border shadow-card flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-black text-brand-navy font-heading">Since 2014</div>
                    <div className="text-[11px] text-brand-muted font-medium font-body">Proven Reliability</div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Timeline Narrative & Values */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            <Reveal direction="left" delay={0.1}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-brand-blue text-xs font-black uppercase tracking-wider">
                <Award className="w-3.5 h-3.5" />
                <span>Our Heritage & Experience</span>
              </div>
            </Reveal>

            <Reveal direction="left" delay={0.2}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-navy font-heading tracking-tight leading-tight">
                12 Years of Connecting People
              </h2>
            </Reveal>

            <Reveal direction="left" delay={0.3}>
              <p className="text-base sm:text-lg text-brand-muted leading-relaxed font-body">
                Built around simple packages, transparent monthly billing, and responsive human support, DhakaNet Broadband has grown into one of Bangladesh&apos;s most dependable optical broadband providers.
              </p>
            </Reveal>

            {/* 4 Interactive Timeline Nodes */}
            <Reveal direction="left" delay={0.4} className="w-full">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {milestones.map((m) => (
                  <div
                    key={m.year}
                    className="p-4 rounded-2xl bg-white/90 border border-brand-border/80 shadow-2xs hover:border-brand-blue/40 transition-all"
                  >
                    <div className="text-xs font-black text-brand-blue font-heading">{m.year}</div>
                    <h4 className="text-sm font-black text-brand-navy mt-1 font-heading">{m.title}</h4>
                    <p className="text-xs text-brand-muted mt-1 leading-relaxed font-body">{m.desc}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal direction="left" delay={0.5} className="pt-2">
              <ButtonLink
                href="/get-connection"
                variant="primary"
                size="md"
                icon={<ArrowRight className="w-4 h-4" />}
                className="font-bold shadow-md shadow-brand-blue/25 font-heading cursor-pointer"
              >
                Join DhakaNet Broadband
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
