import { ShieldCheck, Zap, Phone, Clock, Sparkles } from "lucide-react";
import Link from "next/link";

export function TrustBar() {
  return (
    <aside
      aria-label="Quick Support and Trust Information"
      className="bg-gradient-to-r from-[#0d2238] via-[#102a43] to-[#0c253f] text-white py-2.5 px-4 sm:px-6 relative z-50 border-b border-white/10 shadow-inner"
    >
      {/* Dynamic ambient accent glow line */}
      <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-brand-cyan to-transparent opacity-80" />

      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
        
        {/* Left indicators: Trust badges with colorful micro-pills */}
        <div className="flex items-center gap-3 sm:gap-6">
          <div className="inline-flex items-center gap-2 font-extrabold text-white tracking-wide">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-cyan opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-cyan"></span>
            </span>
            <ShieldCheck className="w-4 h-4 text-brand-cyan shrink-0" />
            <span className="text-xs sm:text-[13px] font-heading font-black">12 Years of Trusted Connectivity</span>
          </div>

          <div className="hidden sm:inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/15 backdrop-blur-md px-3 py-1 rounded-full border border-white/15 text-brand-lightcyan text-xs font-bold transition-colors">
            <Clock className="w-3.5 h-3.5 text-brand-cyan" />
            <span>24/7 Live Support</span>
          </div>
        </div>

        {/* Right quick hotline & setup with colored button pills */}
        <div className="flex items-center gap-3 sm:gap-4 font-semibold">
          {/* Hotline Pill Button */}
          <a
            href="tel:+8809612001122"
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue/20 hover:bg-brand-blue/30 border border-brand-blue/50 text-white font-extrabold transition-all text-xs hover:scale-105 group shadow-xs"
          >
            <div className="w-5 h-5 rounded-full bg-brand-blue text-white flex items-center justify-center group-hover:bg-brand-cyan group-hover:text-brand-navy transition-colors">
              <Phone className="w-3 h-3 fill-current" />
            </div>
            <span className="tracking-wide">Hotline: <strong className="text-brand-cyan font-black">09612-001122</strong></span>
          </a>

          {/* 24-Hour Setup Badge */}
          <Link
            href="/get-connection"
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-emerald-300 font-extrabold text-xs transition-all hover:scale-105"
          >
            <Zap className="w-3.5 h-3.5 fill-current text-amber-400" />
            <span>24-Hour Setup Guarantee</span>
          </Link>
        </div>
      </div>
    </aside>
  );
}
