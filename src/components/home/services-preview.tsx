"use client";

import { Home, Gamepad2, Building2, Check, ArrowRight, ShieldCheck, Zap, Globe } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { ButtonLink } from "@/components/shared/button-link";
import { cn } from "@/lib/utils";

export function ServicesPreview() {
  const iconMap = {
    Home: Home,
    Gamepad2: Gamepad2,
    Building2: Building2,
  };

  const accentStyles = {
    blue: {
      border: "border-sky-200/90 hover:border-brand-blue",
      iconBg: "bg-sky-50 text-brand-blue",
      badge: "bg-sky-50 text-brand-blue border-sky-200",
      pill: "bg-brand-blue text-white",
    },
    cyan: {
      border: "border-cyan-200/90 hover:border-brand-cyan",
      iconBg: "bg-brand-lightcyan text-cyan-900",
      badge: "bg-brand-lightcyan text-cyan-900 border-cyan-200",
      pill: "bg-brand-cyan text-brand-navy",
    },
    yellow: {
      border: "border-indigo-200/90 hover:border-brand-lavenderAccent",
      iconBg: "bg-brand-lavender text-brand-lavenderAccent",
      badge: "bg-brand-lavender text-indigo-900 border-indigo-200",
      pill: "bg-brand-lavenderAccent text-white",
    },
    green: {
      border: "border-emerald-200/90 hover:border-emerald-500",
      iconBg: "bg-emerald-50 text-emerald-700",
      badge: "bg-emerald-50 text-emerald-900 border-emerald-200",
      pill: "bg-emerald-600 text-white",
    },
  };

  return (
    <section className="py-24 bg-gradient-to-b from-white via-surface-ice/40 to-white relative overflow-hidden" id="services">
      {/* Three Large Subtle Colored Glows */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden select-none">
        <div className="absolute top-1/4 left-10 w-[500px] h-[500px] bg-gradient-to-br from-brand-sky/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[550px] h-[550px] bg-gradient-to-b from-brand-lavender/30 via-brand-blue/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-gradient-to-tl from-brand-cyan/20 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Tailored Broadband Solutions"
          badgeColor="cyan"
          title="Internet Designed for Your Lifestyle"
          subtitle="Engineered optical fiber solutions customized specifically for residential homes, competitive esports gamers, and growing enterprises."
        />

        {/* 3 Large Specialized Service Experiences */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.iconName as keyof typeof iconMap] || Home;
            const currentAccent = accentStyles[service.accentColor];

            return (
              <Reveal key={service.id} delay={0.1 * index} direction="up" className="h-full">
                <div
                  className={cn(
                    "p-7 sm:p-8 rounded-[32px] bg-white/95 backdrop-blur-xl border shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between h-full group hover:-translate-y-2 select-none",
                    currentAccent.border
                  )}
                >
                  <div>
                    {/* Icon & Badge */}
                    <div className="flex items-center justify-between mb-6">
                      <div
                        className={cn(
                          "w-14 h-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-xs",
                          currentAccent.iconBg
                        )}
                      >
                        <Icon className="w-7 h-7" />
                      </div>
                      <span
                        className={cn(
                          "text-xs font-black px-3.5 py-1 rounded-full border font-heading",
                          currentAccent.badge
                        )}
                      >
                        {service.badge}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h3 className="text-2xl font-black text-brand-navy mb-3 group-hover:text-brand-blue transition-colors font-heading">
                      {service.title}
                    </h3>
                    <p className="text-sm text-brand-muted leading-relaxed mb-6 font-normal font-body">
                      {service.shortDesc}
                    </p>

                    {/* Features List */}
                    <div className="space-y-3 pt-4 border-t border-brand-border/80 mb-6">
                      {service.features.slice(0, 4).map((feat, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-brand-navy font-body">
                          <Check className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                          <span className="font-medium">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <ButtonLink
                      href={`/services#${service.id}`}
                      variant="secondary"
                      size="sm"
                      className="w-full justify-center font-bold bg-surface-blue hover:bg-surface-blue/80 border border-brand-border cursor-pointer font-heading"
                      icon={<ArrowRight className="w-4 h-4" />}
                    >
                      Explore {service.title}
                    </ButtonLink>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Supporting Advanced Network Visual Panel (Programmatic Topology without Stock Image) */}
        <Reveal direction="up" delay={0.4} className="mt-14">
          <div className="relative rounded-[32px] p-6 sm:p-8 bg-gradient-to-r from-white via-surface-blue to-brand-lightcyan/70 border border-brand-border shadow-soft flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden backdrop-blur-xl">
            <div className="flex items-center gap-4 text-left">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-brand-blue to-brand-cyan text-white flex items-center justify-center shrink-0 shadow-md shadow-brand-blue/20">
                <Globe className="w-7 h-7 stroke-[2.2]" />
              </div>
              <div>
                <span className="text-xs font-black text-brand-blue uppercase tracking-wider font-heading">
                  Enterprise-Grade Core Architecture
                </span>
                <h4 className="text-lg sm:text-xl font-black text-brand-navy mt-0.5 font-heading">
                  Redundant Optical Rings Across All Major Dhaka & Chattogram Hubs
                </h4>
                <p className="text-xs sm:text-sm text-brand-muted mt-1 leading-relaxed font-normal font-body">
                  Dual-homed upstream routing and live latency telemetry ensure zero packet dropouts for mission-critical tasks.
                </p>
              </div>
            </div>

            <div className="shrink-0">
              <ButtonLink href="/services" variant="primary" size="md" className="font-bold shadow-md shadow-brand-blue/20 cursor-pointer font-heading">
                All Services
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
