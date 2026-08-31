"use client";

import { useState } from "react";
import Link from "next/link";
import { Tv, Wifi, Gamepad2, Building2, ArrowRight, Zap, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

export function SpeedBand() {
  const [activeTier, setActiveTier] = useState<number>(1); // Default to Family (40 Mbps)

  const tiers = [
    {
      id: "starter",
      mode: "STREAM",
      speed: "20 Mbps",
      price: "৳700",
      icon: Tv,
      use: "HD Streaming & Browsing",
      accent: "from-brand-sky to-brand-blue",
      tag: "Ideal for 1-2 devices",
    },
    {
      id: "family",
      mode: "FAMILY",
      speed: "40 Mbps",
      price: "৳1,000",
      icon: Wifi,
      use: "Multiple 4K Screens & Zoom",
      accent: "from-amber-400 to-amber-500",
      tag: "Most Popular Choice",
    },
    {
      id: "turbo",
      mode: "GAME",
      speed: "60 Mbps",
      price: "৳1,300",
      icon: Gamepad2,
      use: "Esports & Ultra-Low Ping",
      accent: "from-brand-cyan to-brand-blue",
      tag: "Zero-Jitter Gaming",
    },
    {
      id: "ultra",
      mode: "ENTERPRISE",
      speed: "100 Mbps+",
      price: "৳1,800",
      icon: Building2,
      use: "Dedicated Business Core",
      accent: "from-emerald-400 to-emerald-600",
      tag: "Maximum Optical Bandwidth",
    },
  ];

  return (
    <section className="py-12 bg-gradient-to-r from-surface-ice via-brand-lightcyan/70 to-surface-ice border-y border-brand-border/80 relative overflow-hidden">
      {/* Interactive Light Data Tracks */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Rail Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-brand-blue mb-1.5">
              <Zap className="w-3.5 h-3.5 fill-current text-brand-cyan" />
              <span>Dynamic Bandwidth Rail</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-brand-navy font-heading tracking-tight">
              Choose Your Speed & Bandwidth
            </h2>
          </div>
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 text-sm font-extrabold text-brand-blue hover:text-blue-700 transition-colors"
          >
            <span>Compare All Plan Details</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 4 Interactive Bandwidth Rails */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {tiers.map((tier, idx) => {
            const Icon = tier.icon;
            const isSelected = activeTier === idx;

            return (
              <motion.div
                key={tier.id}
                onClick={() => setActiveTier(idx)}
                whileHover={{ y: -4 }}
                className={cn(
                  "p-6 rounded-[24px] transition-all duration-200 cursor-pointer flex flex-col justify-between border relative overflow-hidden select-none",
                  isSelected
                    ? "bg-white border-brand-blue shadow-xl shadow-brand-blue/15 ring-2 ring-brand-blue/30"
                    : "bg-white/80 border-brand-border/90 hover:bg-white hover:border-brand-blue/40 shadow-xs"
                )}
              >
                {/* Top Glowing Color Accent Bar */}
                <div
                  className={cn(
                    "absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r transition-opacity",
                    tier.accent,
                    isSelected ? "opacity-100" : "opacity-40"
                  )}
                />

                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-black uppercase tracking-widest text-brand-muted">
                      {tier.mode}
                    </span>
                    <span className={cn(
                      "w-8 h-8 rounded-xl flex items-center justify-center transition-colors",
                      isSelected ? "bg-brand-blue text-white" : "bg-surface-blue text-brand-blue"
                    )}>
                      <Icon className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="text-3xl sm:text-4xl font-black text-brand-navy font-heading tracking-tight">
                    {tier.speed}
                  </div>

                  <div className="text-lg font-black text-brand-blue mt-1 font-heading">
                    {tier.price}<span className="text-xs font-bold text-brand-muted font-body">/month</span>
                  </div>

                  <p className="text-xs text-brand-muted mt-2 font-medium leading-relaxed font-body">
                    {tier.use}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-brand-border/60 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-brand-navy">
                    {tier.tag}
                  </span>
                  <Link
                    href={`/get-connection?package=${tier.id}`}
                    className={cn(
                      "px-3 py-1 rounded-lg text-xs font-black transition-all flex items-center gap-1",
                      isSelected
                        ? "bg-brand-blue text-white shadow-xs"
                        : "bg-surface-blue text-brand-blue hover:bg-blue-100"
                    )}
                  >
                    <span>Select</span>
                    <Check className="w-3 h-3" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
