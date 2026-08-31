import { Check, Zap, Sparkles } from "lucide-react";
import { PackageItem } from "@/types";
import { ButtonLink } from "@/components/shared/button-link";
import { cn } from "@/lib/utils";

interface PackageCardProps {
  pkg: PackageItem;
  featured?: boolean;
}

export function PackageCard({ pkg, featured = false }: PackageCardProps) {
  // Clear tier accents:
  // Starter: Cyan
  // Family: Blue + Yellow Popular badge
  // Turbo: Sky Blue + Lavender
  // Ultra: Blue + Cyan
  const accentStyles = {
    cyan: {
      border: "border-cyan-200/90 hover:border-brand-cyan",
      topBar: "bg-brand-cyan",
      badge: "bg-brand-lightcyan text-cyan-900 border-cyan-200",
      speedBadge: "bg-brand-cyan/15 text-cyan-900 border-brand-cyan/30",
      buttonVariant: "outline" as const,
      glow: "hover:shadow-cyan-100",
    },
    yellow: {
      // Family plan (Popular)
      border: "border-amber-300 ring-2 ring-amber-400/60 hover:border-amber-500",
      topBar: "bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400",
      badge: "bg-amber-100 text-amber-950 font-bold border-amber-200",
      speedBadge: "bg-amber-500/15 text-amber-950 font-bold border-amber-300/60",
      buttonVariant: "primary" as const,
      glow: "hover:shadow-amber-100",
    },
    blue: {
      // Turbo / Sky blue + lavender
      border: "border-blue-200/90 hover:border-brand-blue",
      topBar: "bg-gradient-to-r from-brand-sky via-brand-blue to-brand-lavenderAccent",
      badge: "bg-blue-50 text-brand-blue border-blue-200",
      speedBadge: "bg-brand-blue/10 text-brand-blue border-brand-blue/20",
      buttonVariant: "outline" as const,
      glow: "hover:shadow-blue-100",
    },
    green: {
      // Ultra / Blue + Cyan
      border: "border-emerald-200/90 hover:border-emerald-500",
      topBar: "bg-gradient-to-r from-brand-blue to-brand-cyan",
      badge: "bg-emerald-50 text-emerald-950 border-emerald-200",
      speedBadge: "bg-emerald-500/15 text-emerald-950 border-emerald-300/40",
      buttonVariant: "outline" as const,
      glow: "hover:shadow-emerald-100",
    },
  };

  const currentAccent = accentStyles[pkg.accentColor];

  return (
    <div
      className={cn(
        "relative rounded-3xl p-6 sm:p-7 bg-white/95 backdrop-blur-md transition-all duration-300 flex flex-col justify-between h-full border shadow-card hover:shadow-card-hover hover:-translate-y-2 group overflow-hidden",
        currentAccent.border,
        pkg.isPopular ? "bg-gradient-to-b from-amber-50/40 via-white to-white" : "bg-white/95"
      )}
    >
      {/* Top Accent Color Bar */}
      <div className={cn("absolute top-0 inset-x-0 h-1.5", currentAccent.topBar)} />

      {/* Most Popular Badge */}
      {pkg.isPopular && (
        <div className="absolute top-3.5 right-5 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 text-amber-950 text-[11px] font-black px-3 py-0.5 rounded-full shadow-xs flex items-center gap-1 uppercase tracking-wider">
          <Sparkles className="w-3 h-3 fill-current" />
          <span>Popular</span>
        </div>
      )}

      <div>
        {/* Top Header */}
        <div className="flex items-center justify-between gap-2 mb-4 mt-2">
          <span className="text-xs font-black tracking-widest text-brand-muted uppercase">
            {pkg.name}
          </span>
          <span
            className={cn(
              "px-3 py-1 rounded-full text-xs font-extrabold flex items-center gap-1 border",
              currentAccent.speedBadge
            )}
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
            {pkg.speed}
          </span>
        </div>

        {/* Speed & Price */}
        <div className="mb-4">
          <div className="text-3xl sm:text-4xl font-black text-brand-navy tracking-tight">
            {pkg.speed}
          </div>
          <div className="mt-2 flex items-baseline gap-1 text-brand-navy">
            <span className="text-2xl sm:text-3xl font-black">{pkg.currency}{pkg.price}</span>
            <span className="text-xs font-bold text-brand-muted">/{pkg.period}</span>
          </div>
          <p className="text-xs text-brand-muted mt-2 leading-relaxed font-medium">{pkg.tagline}</p>
        </div>

        <div className="w-full h-px bg-brand-border my-5" />

        {/* Key Features List */}
        <ul className="space-y-3 mb-6">
          {pkg.features.map((feature, i) => (
            <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-brand-navy">
              <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-3 h-3 stroke-[3]" />
              </div>
              <span className="leading-tight font-medium">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Action Button */}
      <div className="pt-2">
        <ButtonLink
          href={`/get-connection?package=${pkg.id}`}
          variant={pkg.isPopular ? "primary" : "outline"}
          size="md"
          className={cn(
            "w-full justify-center text-center font-extrabold",
            pkg.isPopular
              ? "bg-brand-blue text-white hover:bg-blue-600 shadow-md shadow-brand-blue/25"
              : "bg-white hover:bg-surface-blue text-brand-navy border-brand-border/90"
          )}
        >
          Choose Plan
        </ButtonLink>
      </div>
    </div>
  );
}
