"use client";

import { Phone, Mail, MapPin, Headphones, ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/shared/button-link";
import { Reveal } from "@/components/shared/reveal";

export function ContactPreview() {
  const contactPoints = [
    {
      title: "24/7 Hotline",
      val: "09612-001122",
      sub: "Immediate NOC Assistance",
      href: "tel:+8809612001122",
      icon: Phone,
      color: "bg-blue-50 text-brand-blue",
    },
    {
      title: "Email Support",
      val: "support@dhakanet.demo",
      sub: "General & Billing Queries",
      href: "mailto:support@dhakanet.demo",
      icon: Mail,
      color: "bg-cyan-50 text-brand-cyan",
    },
    {
      title: "Main Office",
      val: "Banani, Dhaka-1213",
      sub: "House 42, Road 11",
      href: "/contact",
      icon: MapPin,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Enterprise Desk",
      val: "corporate@dhakanet.demo",
      sub: "Dedicated Corporate SLA",
      href: "/contact",
      icon: Headphones,
      color: "bg-emerald-50 text-emerald-600",
    },
  ];

  return (
    <section className="py-20 bg-white" id="contact-preview">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-surface-blue border border-brand-border shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-black uppercase tracking-wider text-brand-blue">
                Here When You Need Us
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-navy tracking-tight">
                Need Help? Talk to Us.
              </h2>
              <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
                Whether you need technical troubleshooting, package upgrades, or a customized corporate broadband quotation, our team is always within reach.
              </p>
              <div className="pt-2">
                <ButtonLink
                  href="/contact"
                  variant="primary"
                  size="md"
                  icon={<ArrowRight className="w-4 h-4" />}
                >
                  Send a Message
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactPoints.map((cp, idx) => {
                const Icon = cp.icon;
                return (
                  <Reveal key={cp.title} delay={0.1 * idx} direction="up">
                    <a
                      href={cp.href}
                      className="p-4 sm:p-5 rounded-2xl bg-white border border-brand-border hover:border-brand-blue/40 shadow-xs hover:shadow-card transition-all duration-200 flex items-start gap-4 group"
                    >
                      <div
                        className={`w-11 h-11 rounded-xl ${cp.color} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-brand-muted uppercase tracking-wider">
                          {cp.title}
                        </div>
                        <div className="text-sm font-bold text-brand-navy group-hover:text-brand-blue transition-colors mt-0.5">
                          {cp.val}
                        </div>
                        <div className="text-[11px] text-brand-muted">{cp.sub}</div>
                      </div>
                    </a>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
