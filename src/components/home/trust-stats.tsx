"use client";

import { Award, Zap, MapPin, Headphones } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";

export function TrustStats() {
  const stats = [
    {
      value: "12+",
      label: "Years of Service",
      subtext: "Trusted across Bangladesh",
      icon: Award,
      accent: "blue",
      bgColor: "bg-blue-50/90",
      iconColor: "text-brand-blue",
      borderColor: "border-blue-100/90",
      glowColor: "group-hover:border-brand-blue/50",
    },
    {
      value: "100 Mbps+",
      label: "Internet Plans",
      subtext: "Symmetric fiber speeds",
      icon: Zap,
      accent: "cyan",
      bgColor: "bg-cyan-50/90",
      iconColor: "text-brand-cyan",
      borderColor: "border-cyan-100/90",
      glowColor: "group-hover:border-brand-cyan/50",
    },
    {
      value: "12+ Hubs",
      label: "Coverage Areas",
      subtext: "Dhaka & Chattogram metro",
      icon: MapPin,
      accent: "orange",
      bgColor: "bg-orange-50/90",
      iconColor: "text-brand-orange",
      borderColor: "border-orange-100/90",
      glowColor: "group-hover:border-brand-orange/50",
    },
    {
      value: "24/7",
      label: "Customer Support",
      subtext: "Dedicated team always ready",
      icon: Headphones,
      accent: "green",
      bgColor: "bg-emerald-50/90",
      iconColor: "text-brand-green",
      borderColor: "border-emerald-100/90",
      glowColor: "group-hover:border-emerald-400/50",
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-brand-ice/60 via-surface-blue/50 to-white border-b border-brand-border/80 relative overflow-hidden">
      {/* Soft sky-blue & cyan gradient light atmosphere */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[300px] bg-brand-sky/15 rounded-full blur-3xl pointer-events-none animate-drift-slow" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[300px] bg-brand-cyan/15 rounded-full blur-3xl pointer-events-none animate-drift-reverse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Reveal key={stat.label} delay={0.1 * index} direction="up">
                <div
                  className={`p-6 sm:p-7 rounded-3xl bg-white/90 backdrop-blur-md border ${stat.borderColor} ${stat.glowColor} shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1.5 group flex flex-col justify-between h-full`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-2xl ${stat.bgColor} ${stat.iconColor} flex items-center justify-center group-hover:scale-110 transition-transform shadow-xs`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  <div>
                    <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-brand-navy tracking-tight">
                      {stat.value}
                    </div>
                    <div className="text-sm font-black text-brand-navy mt-1">{stat.label}</div>
                    <div className="text-xs text-brand-muted font-medium mt-0.5">{stat.subtext}</div>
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
