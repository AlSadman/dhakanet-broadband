"use client";

import { ShieldCheck, Layers, Zap, Users } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { NetworkBackground } from "@/components/shared/network-background";

export function WhyUs() {
  const reasons = [
    {
      title: "Reliable Connectivity",
      desc: "Redundant dual-path optical rings ensure consistent 99.8% network availability with zero peak-hour slowdowns.",
      icon: ShieldCheck,
      accent: "blue",
      bgColor: "bg-blue-50 text-brand-blue",
      borderColor: "border-blue-100/90 hover:border-brand-blue/60",
      tag: "99.8% Uptime",
    },
    {
      title: "Simple Packages",
      desc: "Transparent monthly billing with no hidden fees, no artificial fair-usage throttling, and no surprise lock-in penalties.",
      icon: Layers,
      accent: "cyan",
      bgColor: "bg-cyan-50 text-cyan-800",
      borderColor: "border-cyan-100/90 hover:border-brand-cyan/60",
      tag: "Zero Fair Usage Limits",
    },
    {
      title: "Fast Setup",
      desc: "Express home installation and router provisioning within 24 to 48 hours of service request confirmation.",
      icon: Zap,
      accent: "orange",
      bgColor: "bg-orange-50 text-brand-orange",
      borderColor: "border-orange-100/90 hover:border-brand-orange/60",
      tag: "24-Hour Setup",
    },
    {
      title: "24/7 Support",
      desc: "Local, dedicated customer support engineers reachable around the clock by phone, email, and on-site dispatch.",
      icon: Users,
      accent: "green",
      bgColor: "bg-emerald-50 text-emerald-800",
      borderColor: "border-emerald-100/90 hover:border-emerald-500/60",
      tag: "Always Available",
    },
  ];

  return (
    <section className="py-22 bg-gradient-to-b from-brand-ice/40 via-surface-blue/30 to-brand-ice/50 border-t border-brand-border/70 relative overflow-hidden">
      {/* Soft multi-tone blue/cyan/yellow atmosphere */}
      <NetworkBackground variant="whyUs" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Why DhakaNet"
          badgeColor="yellow"
          title="Designed for True Broadband Reliability"
          subtitle="Everything we do is built around transparent service, rock-solid uptime, and genuine customer care."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={0.1 * index} direction="up" className="h-full">
                <div
                  className={`p-7 rounded-3xl bg-white/95 backdrop-blur-md border ${item.borderColor} shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between h-full group`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div
                        className={`w-14 h-14 rounded-2xl ${item.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform shadow-xs`}
                      >
                        <Icon className="w-7 h-7" />
                      </div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-brand-navy">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="text-xl font-black text-brand-navy mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-brand-muted leading-relaxed font-normal">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
