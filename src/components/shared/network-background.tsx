"use client";

import { cn } from "@/lib/utils";

interface NetworkBackgroundProps {
  variant?:
    | "hero"
    | "fiber"
    | "connected"
    | "dots"
    | "packages"
    | "services"
    | "coverage"
    | "whyUs"
    | "trustStory"
    | "cta"
    | "getConnection"
    | "minimal";
  className?: string;
}

export function NetworkBackground({
  variant = "hero",
  className = "",
}: NetworkBackgroundProps) {
  if (variant === "dots") {
    return (
      <div
        className={cn(
          "absolute inset-0 pointer-events-none -z-10 overflow-hidden select-none",
          className
        )}
      >
        <div className="absolute top-1/4 -left-20 w-[450px] h-[450px] bg-brand-sky/15 rounded-full blur-3xl animate-drift-slow" />
        <div className="absolute bottom-10 -right-20 w-[450px] h-[450px] bg-brand-lavender/40 rounded-full blur-3xl animate-drift-reverse" />
        <svg className="w-full h-full opacity-35" width="100%" height="100%">
          <defs>
            <pattern
              id="dot-grid-pattern"
              x="0"
              y="0"
              width="28"
              height="28"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1.4" fill="#168BFF" opacity="0.35" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dot-grid-pattern)" />
        </svg>
      </div>
    );
  }

  if (variant === "packages") {
    return (
      <div
        className={cn(
          "absolute inset-0 pointer-events-none -z-10 overflow-hidden select-none",
          className
        )}
      >
        {/* Lavender and blue fluid background ribbons */}
        <div className="absolute -top-10 left-0 w-[550px] h-[550px] bg-gradient-to-br from-brand-lavender/60 via-surface-blue to-transparent rounded-full blur-3xl animate-drift-slow" />
        <div className="absolute -bottom-10 right-0 w-[600px] h-[600px] bg-gradient-to-tl from-brand-cyan/20 via-brand-sky/20 to-transparent rounded-full blur-3xl animate-drift-reverse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] bg-white/80 rounded-full blur-2xl" />

        {/* Optical fiber subtle line running behind cards */}
        <svg
          className="absolute inset-0 w-full h-full opacity-40"
          viewBox="0 0 1440 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M-50 300 C 350 200, 700 400, 1100 220 C 1300 150, 1400 280, 1500 250"
            stroke="url(#pkgFiberGrad)"
            strokeWidth="2.5"
            strokeDasharray="12 10"
            className="animate-fiber-dash-slow"
          />
          <defs>
            <linearGradient id="pkgFiberGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#168BFF" stopOpacity="0.1" />
              <stop offset="40%" stopColor="#18D9E8" stopOpacity="0.8" />
              <stop offset="80%" stopColor="#8778FF" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#4FC5FF" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  }

  if (variant === "fiber") {
    // High-Speed Section Variant
    return (
      <div
        className={cn(
          "absolute inset-0 pointer-events-none -z-10 overflow-hidden select-none",
          className
        )}
      >
        {/* Multi-layered Aqua and Blue Fluid Acrylic Environment */}
        <div className="absolute top-0 left-10 w-[600px] h-[600px] bg-gradient-to-br from-brand-aqua/25 via-brand-cyan/20 to-transparent rounded-full blur-3xl animate-drift-slow" />
        <div className="absolute bottom-0 right-10 w-[650px] h-[650px] bg-gradient-to-tl from-brand-blue/20 via-brand-lavender/35 to-transparent rounded-full blur-3xl animate-drift-reverse" />
        <div className="absolute top-1/2 left-1/3 w-[450px] h-[450px] bg-surface-ice/80 rounded-full blur-2xl" />

        <svg
          className="w-full h-full opacity-75"
          viewBox="0 0 1440 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="fiberGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#168BFF" stopOpacity="0.15" />
              <stop offset="35%" stopColor="#18D9E8" stopOpacity="0.95" />
              <stop offset="70%" stopColor="#4FC5FF" stopOpacity="0.9" />
              <stop offset="90%" stopColor="#8778FF" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#168BFF" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="fiberGrad2" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4FC5FF" stopOpacity="0.1" />
              <stop offset="40%" stopColor="#168BFF" stopOpacity="0.85" />
              <stop offset="75%" stopColor="#6FEAF1" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#56D89A" stopOpacity="0.1" />
            </linearGradient>
          </defs>

          {/* Flowing Curved Optical Fiber Wave 1 */}
          <path
            d="M-50 150 C 300 50, 600 350, 950 180 C 1200 60, 1380 250, 1500 200"
            stroke="url(#fiberGrad1)"
            strokeWidth="3.5"
            strokeDasharray="12 10"
            className="animate-fiber-dash"
          />

          {/* Flowing Curved Optical Fiber Wave 2 */}
          <path
            d="M-50 420 C 250 490, 650 210, 1000 390 C 1250 490, 1380 310, 1500 340"
            stroke="url(#fiberGrad2)"
            strokeWidth="2.5"
            strokeDasharray="14 10"
            className="animate-fiber-dash"
            style={{ animationDirection: "reverse", animationDuration: "24s" }}
          />

          {/* Data Particle Nodes */}
          <circle cx="350" cy="110" r="6" fill="#18D9E8" className="animate-ping opacity-80" />
          <circle cx="350" cy="110" r="3.5" fill="#168BFF" />

          <circle cx="950" cy="180" r="6" fill="#FFD84D" className="animate-pulse opacity-95" />
          <circle cx="950" cy="180" r="3" fill="#FFFFFF" />

          <circle cx="650" cy="210" r="5" fill="#56D89A" className="animate-ping opacity-70" />
          <circle cx="650" cy="210" r="3" fill="#18D9E8" />
        </svg>
      </div>
    );
  }

  if (variant === "services") {
    return (
      <div
        className={cn(
          "absolute inset-0 pointer-events-none -z-10 overflow-hidden select-none",
          className
        )}
      >
        {/* Three Large Subtle Colored Glows */}
        <div className="absolute top-1/4 left-10 w-[500px] h-[500px] bg-gradient-to-br from-brand-sky/25 to-transparent rounded-full blur-3xl animate-drift-slow" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[550px] h-[550px] bg-gradient-to-b from-brand-lavender/40 via-brand-blue/15 to-transparent rounded-full blur-3xl animate-pulse-subtle" />
        <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-gradient-to-tl from-brand-cyan/25 via-emerald-100/30 to-transparent rounded-full blur-3xl animate-drift-reverse" />
      </div>
    );
  }

  if (variant === "coverage") {
    return (
      <div
        className={cn(
          "absolute inset-0 pointer-events-none -z-10 overflow-hidden select-none",
          className
        )}
      >
        {/* Light Aqua + Blurred Network Paths */}
        <div className="absolute top-0 left-1/4 w-[650px] h-[500px] bg-gradient-to-br from-brand-aqua/20 via-brand-lightcyan/60 to-transparent rounded-full blur-3xl animate-drift-slow" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[450px] bg-gradient-to-tl from-brand-sky/20 via-surface-blue to-transparent rounded-full blur-3xl animate-drift-reverse" />
        
        {/* Network connection arcs */}
        <svg
          className="absolute inset-0 w-full h-full opacity-35"
          viewBox="0 0 1200 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 100 250 Q 400 50 700 250 T 1100 250"
            stroke="#18D9E8"
            strokeWidth="2"
            strokeDasharray="8 8"
            className="animate-fiber-dash-slow"
          />
          <path
            d="M 200 350 Q 600 150 1000 350"
            stroke="#4FC5FF"
            strokeWidth="2"
            strokeDasharray="10 10"
            className="animate-fiber-dash"
            style={{ animationDirection: "reverse" }}
          />
        </svg>
      </div>
    );
  }

  if (variant === "connected") {
    return (
      <div
        className={cn(
          "absolute inset-0 pointer-events-none -z-10 overflow-hidden select-none",
          className
        )}
      >
        <div className="absolute top-10 right-10 w-[650px] h-[650px] bg-gradient-to-bl from-brand-cyan/25 via-brand-sky/20 to-transparent rounded-full blur-3xl animate-drift-slow" />
        <div className="absolute bottom-10 left-10 w-[550px] h-[550px] bg-gradient-to-tr from-brand-lavender/40 to-transparent rounded-full blur-3xl animate-drift-reverse" />
        
        <svg
          className="w-full h-full opacity-70"
          viewBox="0 0 1200 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="connGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#168BFF" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#18D9E8" stopOpacity="0.95" />
              <stop offset="85%" stopColor="#4FC5FF" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#8778FF" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <path
            d="M 100 150 Q 350 250 600 300 T 1100 450"
            stroke="url(#connGrad)"
            strokeWidth="3"
            strokeDasharray="8 8"
            className="animate-fiber-dash"
          />
          <path
            d="M 100 450 Q 400 350 600 300 T 1100 150"
            stroke="url(#connGrad)"
            strokeWidth="2.5"
            strokeDasharray="10 10"
            className="animate-fiber-dash"
            style={{ animationDirection: "reverse" }}
          />
          <circle cx="600" cy="300" r="8" fill="#18D9E8" className="animate-ping opacity-75" />
          <circle cx="600" cy="300" r="5" fill="#168BFF" />
          <circle cx="350" cy="250" r="5" fill="#FFD84D" className="animate-pulse" />
          <circle cx="850" cy="350" r="5" fill="#56D89A" className="animate-pulse" />
        </svg>
      </div>
    );
  }

  if (variant === "whyUs") {
    return (
      <div
        className={cn(
          "absolute inset-0 pointer-events-none -z-10 overflow-hidden select-none",
          className
        )}
      >
        <div className="absolute top-0 left-1/4 w-[600px] h-[500px] bg-gradient-to-br from-brand-sky/20 via-brand-cyan/15 to-transparent rounded-full blur-3xl animate-drift-slow" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[500px] bg-gradient-to-tl from-amber-100/35 via-brand-lavender/30 to-transparent rounded-full blur-3xl animate-drift-reverse" />
      </div>
    );
  }

  if (variant === "trustStory") {
    return (
      <div
        className={cn(
          "absolute inset-0 pointer-events-none -z-10 overflow-hidden select-none",
          className
        )}
      >
        <div className="absolute -top-10 left-10 w-[550px] h-[550px] bg-gradient-to-br from-brand-lavender/50 via-brand-sky/25 to-transparent rounded-full blur-3xl animate-drift-slow" />
        <div className="absolute -bottom-10 right-10 w-[600px] h-[600px] bg-gradient-to-tl from-brand-cyan/25 via-brand-ice/80 to-transparent rounded-full blur-3xl animate-drift-reverse" />
      </div>
    );
  }

  if (variant === "cta") {
    return (
      <div
        className={cn(
          "absolute inset-0 pointer-events-none -z-10 overflow-hidden select-none",
          className
        )}
      >
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-brand-blue/30 via-brand-cyan/25 to-brand-lavenderAccent/20 blur-2xl opacity-70" />
      </div>
    );
  }

  if (variant === "getConnection") {
    return (
      <div
        className={cn(
          "absolute inset-0 pointer-events-none -z-10 overflow-hidden select-none",
          className
        )}
      >
        {/* Ice blue base with layered fluid shapes */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-brand-ice/70 via-brand-lightcyan/40 to-white" />

        {/* TOP LEFT: Large sky-blue acrylic wave */}
        <div className="absolute -top-20 -left-20 w-[700px] h-[700px] bg-gradient-to-br from-brand-sky/35 via-brand-blue/20 to-transparent rounded-full blur-3xl animate-drift-slow" />

        {/* CENTER / BEHIND FORM: Soft cyan glow */}
        <div className="absolute top-1/4 left-1/3 w-[650px] h-[650px] bg-gradient-to-tr from-brand-cyan/25 via-brand-aqua/20 to-transparent rounded-full blur-3xl animate-pulse-subtle" />

        {/* RIGHT / BEHIND ASSISTANCE PANEL: Lavender glass ribbon */}
        <div className="absolute top-20 right-0 w-[600px] h-[700px] bg-gradient-to-bl from-brand-lavender/60 via-brand-lavenderAccent/15 to-transparent rounded-full blur-3xl animate-drift-reverse" />

        {/* BOTTOM: Ice-blue reflective gradient floor */}
        <div className="absolute bottom-0 inset-x-0 h-[350px] bg-gradient-to-t from-brand-ice/60 to-transparent blur-xl" />

        {/* Fine background dot texture (2-5% opacity) */}
        <svg className="absolute inset-0 w-full h-full opacity-30" width="100%" height="100%">
          <defs>
            <pattern
              id="get-conn-dots"
              x="0"
              y="0"
              width="32"
              height="32"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1.3" fill="#168BFF" opacity="0.4" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#get-conn-dots)" />
        </svg>

        {/* Flowing fiber paths in the far background */}
        <svg
          className="absolute inset-0 w-full h-full opacity-50"
          viewBox="0 0 1440 900"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M -100 350 C 250 250, 600 500, 950 320 C 1200 200, 1400 400, 1600 350"
            stroke="url(#gcFiber1)"
            strokeWidth="2.5"
            strokeDasharray="12 10"
            className="animate-fiber-dash-slow"
          />
          <path
            d="M -50 650 C 350 550, 750 750, 1150 580 C 1350 500, 1500 620, 1600 600"
            stroke="url(#gcFiber2)"
            strokeWidth="2"
            strokeDasharray="14 12"
            className="animate-fiber-dash"
            style={{ animationDirection: "reverse" }}
          />
          <defs>
            <linearGradient id="gcFiber1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#168BFF" stopOpacity="0.1" />
              <stop offset="40%" stopColor="#18D9E8" stopOpacity="0.8" />
              <stop offset="80%" stopColor="#4FC5FF" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#8778FF" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="gcFiber2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4FC5FF" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#56D89A" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#168BFF" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  }

  // ==========================================
  // DEFAULT: HERO VARIANT
  // World-Class Fluid Acrylic Tech Scene
  // ==========================================
  return (
    <div
      className={cn(
        "absolute inset-0 pointer-events-none -z-10 overflow-hidden select-none",
        className
      )}
    >
      {/* 1. Base Multi-Stop Fluid Canvas */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-brand-ice/40 to-brand-lightcyan/30" />

      {/* 2. TOP LEFT: Soft silver-white + sky-blue fluid ribbon */}
      <div className="absolute -top-24 -left-20 w-[650px] h-[650px] bg-gradient-to-br from-white/90 via-brand-sky/25 to-brand-ice/30 rounded-full blur-3xl animate-drift-slow" />

      {/* 3. TOP CENTER: Transparent cyan acrylic wave */}
      <div className="absolute -top-10 left-1/3 w-[700px] h-[450px] bg-gradient-to-b from-brand-cyan/25 via-brand-aqua/20 to-transparent rounded-full blur-3xl animate-pulse-subtle" />

      {/* 4. TOP RIGHT: Stronger cyan/aqua glass shape flowing behind router */}
      <div className="absolute -top-16 -right-16 w-[750px] h-[750px] bg-gradient-to-bl from-brand-cyan/35 via-brand-aqua/25 to-brand-sky/20 rounded-full blur-3xl animate-drift-reverse" />

      {/* 5. LEFT CENTER: Calm white/ice-blue reading zone behind headline */}
      <div className="absolute top-1/4 left-10 w-[550px] h-[500px] bg-white/90 rounded-full blur-2xl" />

      {/* 6. BOTTOM LEFT: Soft lavender-blue reflective shape */}
      <div className="absolute -bottom-20 -left-10 w-[550px] h-[550px] bg-gradient-to-tr from-brand-lavender/55 via-brand-lavenderAccent/20 to-transparent rounded-full blur-3xl animate-drift-slow" />

      {/* 7. BOTTOM CENTER: White-to-ice-blue reflective floor-like gradient */}
      <div className="absolute bottom-0 inset-x-0 h-[220px] bg-gradient-to-t from-brand-ice/70 via-white/50 to-transparent blur-xl" />

      {/* 8. BOTTOM RIGHT: Cyan/blue luminous area connected visually to router */}
      <div className="absolute -bottom-10 right-10 w-[650px] h-[650px] bg-gradient-to-tl from-brand-blue/30 via-brand-cyan/25 to-transparent rounded-full blur-3xl animate-pulse-subtle" />

      {/* 9. Fine dot/network texture (2-5% opacity) */}
      <svg className="absolute inset-0 w-full h-full opacity-35" width="100%" height="100%">
        <defs>
          <pattern
            id="hero-dot-grid"
            x="0"
            y="0"
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.3" fill="#168BFF" opacity="0.45" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-dot-grid)" />
      </svg>

      {/* 10. Horizontal Continuous Optical Fiber Wave Traveling behind Text and Router */}
      <svg
        className="absolute inset-0 w-full h-full opacity-85"
        viewBox="0 0 1440 700"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="heroFiberLine1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#168BFF" stopOpacity="0.1" />
            <stop offset="25%" stopColor="#168BFF" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#18D9E8" stopOpacity="1" />
            <stop offset="75%" stopColor="#4FC5FF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#168BFF" stopOpacity="0.1" />
          </linearGradient>

          <linearGradient id="heroFiberLine2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#18D9E8" stopOpacity="0.1" />
            <stop offset="35%" stopColor="#4FC5FF" stopOpacity="0.85" />
            <stop offset="65%" stopColor="#168BFF" stopOpacity="0.95" />
            <stop offset="90%" stopColor="#8778FF" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#18D9E8" stopOpacity="0.1" />
          </linearGradient>

          <linearGradient id="heroFiberLine3" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6FEAF1" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#56D89A" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#4FC5FF" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Primary Horizontal Stream: Left through Center to Router */}
        <path
          d="M -100 420 C 200 420, 320 280, 580 290 C 840 300, 1020 460, 1300 370 C 1420 330, 1500 350, 1600 360"
          stroke="url(#heroFiberLine1)"
          strokeWidth="3.5"
          strokeDasharray="12 10"
          className="animate-fiber-dash"
        />

        {/* Secondary Supporting Wave */}
        <path
          d="M -100 300 C 180 220, 420 380, 720 330 C 980 290, 1180 200, 1550 250"
          stroke="url(#heroFiberLine2)"
          strokeWidth="2.5"
          strokeDasharray="16 12"
          className="animate-fiber-dash"
          style={{ animationDirection: "reverse", animationDuration: "22s" }}
        />

        {/* Tertiary Lower Wave */}
        <path
          d="M -50 560 C 350 520, 680 620, 1050 510 C 1300 430, 1420 490, 1550 470"
          stroke="url(#heroFiberLine3)"
          strokeWidth="2"
          strokeDasharray="8 8"
          className="animate-fiber-dash"
          style={{ animationDuration: "28s" }}
        />

        {/* Traveling Nodes & Accents */}
        <circle cx="580" cy="290" r="7" fill="#18D9E8" className="animate-ping opacity-85" />
        <circle cx="580" cy="290" r="4" fill="#168BFF" />

        <circle cx="1020" cy="460" r="6" fill="#FFD84D" className="animate-pulse opacity-95" />
        <circle cx="1020" cy="460" r="3.5" fill="#FFFFFF" />

        <circle cx="320" cy="280" r="5" fill="#4FC5FF" className="animate-ping opacity-75" />
        <circle cx="320" cy="280" r="3" fill="#18D9E8" />

        <circle cx="1300" cy="370" r="5" fill="#56D89A" className="animate-pulse opacity-85" />
      </svg>
    </div>
  );
}
