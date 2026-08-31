import type { Metadata } from "next";
import { SERVICES } from "@/data/services";
import { WhyUs } from "@/components/home/why-us";
import { ConnectionCta } from "@/components/home/connection-cta";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { ButtonLink } from "@/components/shared/button-link";
import { Check, Home, Gamepad2, Building2, ArrowRight, ShieldCheck, Zap, Globe, Cpu } from "lucide-react";
import { NetworkBackground } from "@/components/shared/network-background";

export const metadata: Metadata = {
  title: "Broadband Services | DhakaNet Broadband",
  description:
    "Explore dedicated Home Internet, Low-Latency Gaming Lines, and Corporate Business Bandwidth with 99.95% uptime SLA by DhakaNet Broadband.",
};

export default function ServicesPage() {
  const iconMap = {
    Home: Home,
    Gamepad2: Gamepad2,
    Building2: Building2,
  };

  return (
    <div className="pt-6 pb-20 relative overflow-hidden">
      {/* Hero */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-brand-ice/60 via-surface-blue/40 to-white relative overflow-hidden">
        <NetworkBackground variant="services" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <SectionHeading
            badge="Dedicated Optical Fiber Solutions"
            badgeColor="cyan"
            title="Engineered Connectivity for Modern Life"
            subtitle="Explore our specialized residential, competitive gaming, and corporate enterprise fiber solutions with guaranteed SLA and 24/7 technical monitoring."
          />
        </div>
      </section>

      {/* Alternating Detailed Service Sections (Original Programmatic Artworks without stock images) */}
      <section className="py-12 bg-white space-y-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {SERVICES.map((service, idx) => {
            const Icon = iconMap[service.iconName as keyof typeof iconMap] || Home;
            const isReversed = idx % 2 !== 0;

            return (
              <div
                key={service.id}
                id={service.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              >
                {/* Visual Panel: Programmatic High-Tech Card (No stock photos) */}
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <Reveal direction={isReversed ? "left" : "right"} delay={0.2}>
                    <div className="relative rounded-[32px] p-6 sm:p-8 bg-gradient-to-br from-white via-surface-ice to-surface-cyan border border-brand-border shadow-2xl shadow-brand-blue/10 backdrop-blur-xl">
                      
                      {/* Card Header */}
                      <div className="flex items-center justify-between pb-4 border-b border-brand-border/60">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-blue to-brand-cyan text-white flex items-center justify-center shadow-md shadow-brand-blue/20">
                            <Icon className="w-6 h-6" />
                          </div>
                          <div>
                            <h3 className="text-lg font-black text-brand-navy font-heading">{service.title}</h3>
                            <span className="text-xs text-brand-muted font-body font-medium">{service.badge}</span>
                          </div>
                        </div>
                        <span className="text-xs font-black text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-200">
                          {service.sla}
                        </span>
                      </div>

                      {/* Programmatic SVG Graphic */}
                      <div className="relative h-[220px] sm:h-[260px] my-6 flex items-center justify-center">
                        <svg className="w-full h-full" viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <defs>
                            <linearGradient id={`srvGrad-${service.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#168BFF" />
                              <stop offset="50%" stopColor="#18DDE2" />
                              <stop offset="100%" stopColor="#8578FF" />
                            </linearGradient>
                          </defs>

                          {/* Optical Signal Waves */}
                          <circle cx="200" cy="120" r="90" stroke="#DCECF8" strokeWidth="1.5" strokeDasharray="6 6" />
                          <circle cx="200" cy="120" r="60" stroke="#B9DAF3" strokeWidth="2" strokeDasharray="8 4" className="animate-spin" style={{ animationDuration: "30s" }} />

                          {/* Horizontal Flow Line */}
                          <path d="M 40 120 L 360 120" stroke={`url(#srvGrad-${service.id})`} strokeWidth="3" strokeDasharray="8 6" className="animate-fiber-dash" />

                          {/* Center Node */}
                          <circle cx="200" cy="120" r="28" fill="#102A43" />
                          <circle cx="200" cy="120" r="22" fill={`url(#srvGrad-${service.id})`} />
                          <circle cx="200" cy="120" r="8" fill="#FFFFFF" className="animate-pulse" />

                          {/* Left / Right Accent Nodes */}
                          <circle cx="60" cy="120" r="16" fill="#FFFFFF" stroke="#DCECF8" strokeWidth="2" />
                          <circle cx="60" cy="120" r="6" fill="#168BFF" />

                          <circle cx="340" cy="120" r="16" fill="#FFFFFF" stroke="#DCECF8" strokeWidth="2" />
                          <circle cx="340" cy="120" r="6" fill="#18DDE2" />
                        </svg>
                      </div>

                      {/* Footer Badge */}
                      <div className="flex items-center justify-between p-4 rounded-2xl bg-white/90 border border-brand-border text-xs font-bold text-brand-navy">
                        <div className="flex items-center gap-2">
                          <ShieldCheck className="w-4 h-4 text-emerald-600" />
                          <span>Guaranteed Throughput SLA</span>
                        </div>
                        <span className="text-brand-blue font-black font-heading">100% Dedicated</span>
                      </div>
                    </div>
                  </Reveal>
                </div>

                {/* Content Details */}
                <div
                  className={`lg:col-span-6 flex flex-col items-start space-y-6 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <Reveal direction={isReversed ? "right" : "left"} delay={0.1}>
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-brand-blue text-xs font-black uppercase tracking-wider">
                      <Icon className="w-3.5 h-3.5" />
                      <span>{service.badge}</span>
                    </div>
                  </Reveal>

                  <Reveal direction={isReversed ? "right" : "left"} delay={0.2}>
                    <h2 className="text-3xl sm:text-4xl font-black text-brand-navy font-heading tracking-tight leading-tight">
                      {service.title}
                    </h2>
                  </Reveal>

                  <Reveal direction={isReversed ? "right" : "left"} delay={0.3}>
                    <p className="text-base sm:text-lg text-brand-muted leading-relaxed font-body">
                      {service.fullDesc}
                    </p>
                  </Reveal>

                  {/* Bullet points */}
                  <Reveal direction={isReversed ? "right" : "left"} delay={0.4} className="w-full">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      {service.features.map((feat, i) => (
                        <div
                          key={i}
                          className="p-3.5 rounded-2xl bg-surface-blue/50 border border-brand-border flex items-start gap-2.5"
                        >
                          <Check className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                          <span className="text-xs sm:text-sm font-bold text-brand-navy font-body">
                            {feat}
                          </span>
                        </div>
                      ))}
                    </div>
                  </Reveal>

                  <Reveal direction={isReversed ? "right" : "left"} delay={0.5} className="pt-2">
                    <ButtonLink
                      href={`/get-connection?service=${service.id}`}
                      variant="primary"
                      size="md"
                      icon={<ArrowRight className="w-4 h-4" />}
                      className="font-black shadow-md shadow-brand-blue/25 font-heading cursor-pointer"
                    >
                      Connect with {service.title}
                    </ButtonLink>
                  </Reveal>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why Choose Us */}
      <WhyUs />

      {/* Connection CTA */}
      <ConnectionCta />
    </div>
  );
}
