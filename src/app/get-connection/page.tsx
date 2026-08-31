import type { Metadata } from "next";
import { ConnectionForm } from "@/components/forms/connection-form";
import { Reveal } from "@/components/shared/reveal";
import { NetworkBackground } from "@/components/shared/network-background";
import { Zap, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Get Connection | DhakaNet Broadband",
  description:
    "Request a new high-speed fiber broadband connection in Dhaka or Chattogram. 24-48 hour installation with 24/7 support.",
};

export default function GetConnectionPage() {
  return (
    <div className="pt-6 pb-24 relative overflow-hidden min-h-screen bg-gradient-to-b from-brand-ice/90 via-surface-blue/50 to-white">
      {/* Light Fluid-Tech Page Background Canvas */}
      <NetworkBackground variant="getConnection" />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Clear Page Heading */}
        <div className="text-center max-w-2xl mx-auto py-8 sm:py-12">
          <Reveal direction="down" delay={0.1}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 border border-brand-cyan/60 text-brand-navy text-xs font-black uppercase tracking-wider mb-3.5 shadow-2xs backdrop-blur-xs">
              <Zap className="w-3.5 h-3.5 text-brand-cyan fill-current" />
              <span>Fast Activation</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-brand-navy tracking-tight">
              Get Connected
            </h1>
            <p className="mt-2 text-base sm:text-lg text-brand-muted font-normal">
              Choose your plan and tell us where to install it.
            </p>
          </Reveal>
        </div>

        {/* Form and Right Assistance Panel: 64% / 36% Desktop Grid with generous gap */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Main Connection Form (approx 65% width) */}
          <div className="lg:col-span-8">
            <Reveal direction="up" delay={0.1}>
              <ConnectionForm />
            </Reveal>
          </div>

          {/* Right: Step Assistance Panel (approx 35% width) */}
          <div className="lg:col-span-4 space-y-6">
            <Reveal direction="left" delay={0.2}>
              <div className="p-7 sm:p-8 rounded-[26px] bg-gradient-to-br from-white/95 via-brand-ice to-brand-lightcyan/80 border border-white shadow-xl space-y-6 backdrop-blur-md relative overflow-hidden">
                {/* Header */}
                <div>
                  <h3 className="text-2xl font-black text-brand-navy">
                    What Happens Next?
                  </h3>
                  <p className="text-sm text-brand-muted mt-1 font-medium">
                    Your connection in 3 simple steps.
                  </p>
                </div>

                {/* 3 Step List with Non-Overlapping Grid Layout (44px minmax(0, 1fr)) */}
                <div className="space-y-4 text-sm">
                  {/* STEP 1: Blue */}
                  <div className="grid grid-cols-[44px_minmax(0,1fr)] items-start gap-4 p-4 bg-white/95 rounded-2xl border border-blue-100 shadow-xs">
                    <div className="w-[44px] h-[44px] min-w-[44px] rounded-full bg-brand-blue text-white flex items-center justify-center font-extrabold text-base shrink-0 shadow-xs">
                      1
                    </div>
                    <div className="pt-0.5">
                      <h4 className="font-black text-brand-navy text-base leading-snug">
                        Confirm Your Request
                      </h4>
                      <p className="text-brand-muted text-xs mt-1 leading-relaxed">
                        We verify your area and contact details.
                      </p>
                    </div>
                  </div>

                  {/* STEP 2: Cyan */}
                  <div className="grid grid-cols-[44px_minmax(0,1fr)] items-start gap-4 p-4 bg-white/95 rounded-2xl border border-cyan-100 shadow-xs">
                    <div className="w-[44px] h-[44px] min-w-[44px] rounded-full bg-brand-cyan text-brand-navy flex items-center justify-center font-extrabold text-base shrink-0 shadow-xs">
                      2
                    </div>
                    <div className="pt-0.5">
                      <h4 className="font-black text-brand-navy text-base leading-snug">
                        Install Your Fiber Line
                      </h4>
                      <p className="text-brand-muted text-xs mt-1 leading-relaxed">
                        Our team completes your connection setup.
                      </p>
                    </div>
                  </div>

                  {/* STEP 3: Green */}
                  <div className="grid grid-cols-[44px_minmax(0,1fr)] items-start gap-4 p-4 bg-white/95 rounded-2xl border border-emerald-100 shadow-xs">
                    <div className="w-[44px] h-[44px] min-w-[44px] rounded-full bg-emerald-500 text-white flex items-center justify-center font-extrabold text-base shrink-0 shadow-xs">
                      3
                    </div>
                    <div className="pt-0.5">
                      <h4 className="font-black text-brand-navy text-base leading-snug">
                        Test & Go Online
                      </h4>
                      <p className="text-brand-muted text-xs mt-1 leading-relaxed">
                        We test the connection and activate your service.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Maximum two simple supporting assurance items */}
                <div className="pt-4 border-t border-brand-border/60 flex items-center justify-around text-xs font-bold text-brand-navy">
                  <div className="flex items-center gap-1.5 bg-white/80 px-3 py-1.5 rounded-lg border border-brand-border/60">
                    <Zap className="w-4 h-4 text-brand-blue" />
                    <span>Fast Setup</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-white/80 px-3 py-1.5 rounded-lg border border-brand-border/60">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>24/7 Support</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
