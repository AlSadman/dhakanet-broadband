import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  badge?: string;
  badgeColor?: "blue" | "cyan" | "yellow" | "green";
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  className?: string;
  badgeIcon?: ReactNode;
}

export function SectionHeading({
  badge,
  badgeColor = "blue",
  title,
  subtitle,
  align = "center",
  className = "",
  badgeIcon,
}: SectionHeadingProps) {
  const badgeColorMap = {
    blue: "bg-blue-50/90 text-brand-blue border-blue-200/90",
    cyan: "bg-brand-lightcyan/90 text-cyan-900 border-cyan-200/90",
    yellow: "bg-amber-50/90 text-amber-900 border-amber-200/90",
    green: "bg-emerald-50/90 text-emerald-900 border-emerald-200/90",
  };

  const alignMap = {
    left: "text-left items-start",
    center: "text-center items-center mx-auto",
    right: "text-right items-end ml-auto",
  };

  return (
    <div className={cn("flex flex-col max-w-3xl mb-12 lg:mb-16", alignMap[align], className)}>
      {badge && (
        <div
          className={cn(
            "inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider border mb-4 shadow-2xs backdrop-blur-md",
            badgeColorMap[badgeColor]
          )}
        >
          {badgeIcon}
          <span>{badge}</span>
        </div>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-brand-navy tracking-tight leading-[1.18] font-heading">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-brand-muted leading-relaxed font-normal max-w-2xl font-body">
          {subtitle}
        </p>
      )}
    </div>
  );
}
