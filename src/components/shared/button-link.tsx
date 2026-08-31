import Link from "next/link";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "white";
  size?: "sm" | "md" | "lg";
  className?: string;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  id?: string;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  icon,
  iconPosition = "right",
  id,
}: ButtonLinkProps) {
  const variantStyles = {
    primary:
      "bg-brand-blue text-white hover:bg-blue-600 shadow-md shadow-brand-blue/20 hover:shadow-lg hover:shadow-brand-blue/30 border border-transparent hover:-translate-y-0.5",
    secondary:
      "bg-surface-blue text-brand-blue hover:bg-blue-100/70 border border-brand-border hover:border-brand-blue/40",
    outline:
      "bg-white text-brand-navy hover:text-brand-blue border border-brand-border hover:border-brand-blue shadow-sm hover:shadow",
    white:
      "bg-white text-brand-blue hover:bg-slate-50 shadow-md shadow-slate-900/10 border border-white hover:-translate-y-0.5",
  };

  const sizeStyles = {
    sm: "text-xs font-semibold px-3.5 py-1.5 rounded-lg gap-1.5",
    md: "text-sm font-semibold px-5 py-2.5 rounded-xl gap-2",
    lg: "text-base font-semibold px-6 py-3.5 rounded-xl gap-2.5",
  };

  return (
    <Link
      href={href}
      id={id}
      className={cn(
        "inline-flex items-center justify-center transition-all duration-200 focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 active:translate-y-0 select-none",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {icon && iconPosition === "left" && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === "right" && <span className="shrink-0">{icon}</span>}
    </Link>
  );
}
