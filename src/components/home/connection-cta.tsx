"use client";

import { ArrowRight, Wifi, ShieldCheck, Zap } from "lucide-react";
import { ButtonLink } from "@/components/shared/button-link";
import { Reveal } from "@/components/shared/reveal";

export function ConnectionCta() {
  return (
    <section className="py-24 bg-gradient-to-b from-white via-surface-blue/50 to-brand-lightcyan/40 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal direction="up" delay={0.1}>
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-brand-navy via-[#123659] to-[#0c4068] p-8 sm:p-12 lg:p-16 text-white shadow-2xl border border-brand-cyan/40">
            {/* Glowing cyan top accent strip */}
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-brand-blue via-brand-cyan to-brand-sky" />

            {/* Content Foreground */}
            <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-cyan/20 border border-brand-cyan/40 text-brand-cyan text-xs sm:text-sm font-black shadow-xs backdrop-blur-xs">
                <Zap className="w-3.5 h-3.5 fill-current" />
                <span>Fast 24–48 Hour Optical Fiber Installation</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                Ready for Faster Internet?
              </h2>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal max-w-2xl mx-auto">
                Choose your ideal plan and request your connection in a few simple steps. Our team will verify your area and handle installation seamlessly.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <ButtonLink
                  href="/get-connection"
                  variant="primary"
                  size="lg"
                  icon={<ArrowRight className="w-5 h-5" />}
                  className="bg-brand-cyan hover:bg-cyan-300 text-brand-navy font-black shadow-lg shadow-brand-cyan/30 px-8 py-3.5 text-base"
                >
                  Get Connection
                </ButtonLink>
                <ButtonLink
                  href="/coverage"
                  variant="outline"
                  size="lg"
                  className="bg-white/10 hover:bg-white/20 text-white border-white/35 backdrop-blur-md font-bold px-8 py-3.5 text-base"
                >
                  Check Coverage
                </ButtonLink>
              </div>

              <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-300 font-medium">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>No Lock-In Contract</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Wifi className="w-4 h-4 text-brand-sky" />
                  <span>Free Dual-Band Wi-Fi 6 Router on Annual Plans</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
