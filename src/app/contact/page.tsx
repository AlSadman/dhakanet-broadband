import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/contact-form";
import { FAQ } from "@/components/home/faq";
import { SectionHeading } from "@/components/shared/section-heading";
import { Phone, Mail, MapPin, Clock, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { NetworkBackground } from "@/components/shared/network-background";

export const metadata: Metadata = {
  title: "Contact & Support | DhakaNet Broadband",
  description:
    "Get in touch with DhakaNet Broadband 24/7 support. Call 09612-001122 or visit our Banani Dhaka office for technical assistance, new connections, and billing.",
};

export default function ContactPage() {
  const contactDetails = [
    {
      title: "24/7 Hotline",
      val: "09612-001122",
      sub: "Immediate assistance",
      icon: Phone,
      color: "bg-blue-50 text-brand-blue",
    },
    {
      title: "Email Support",
      val: "support@dhakanet.demo",
      sub: "General & Billing Inquiries",
      icon: Mail,
      color: "bg-cyan-50 text-brand-cyan",
    },
    {
      title: "Main Office",
      val: "House 42, Road 11, Banani",
      sub: "Dhaka-1213, Bangladesh",
      icon: MapPin,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Working Hours",
      val: "24 Hours / 7 Days",
      sub: "Support Active 365 Days",
      icon: Clock,
      color: "bg-emerald-50 text-emerald-600",
    },
  ];

  return (
    <div className="pt-6 pb-20 relative overflow-hidden">
      {/* Hero */}
      <section className="py-14 sm:py-18 bg-gradient-to-b from-brand-ice/60 via-surface-blue/40 to-white relative overflow-hidden">
        <NetworkBackground variant="dots" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <SectionHeading
            badge="Customer Care"
            badgeColor="blue"
            title="We Are Here Whenever You Need Us"
            subtitle="Connect with our friendly 24/7 technical support team or visit our metro service centers."
          />
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-10 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Contact Cards */}
            <div className="lg:col-span-5 space-y-6">
              <Reveal direction="right" delay={0.1}>
                <div className="p-7 sm:p-8 rounded-3xl bg-gradient-to-br from-brand-ice via-surface-blue to-white border border-brand-border shadow-card space-y-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                      Direct Channels
                    </span>
                    <h3 className="text-2xl font-black text-brand-navy mt-1">
                      Immediate Support Access
                    </h3>
                    <p className="text-xs sm:text-sm text-brand-muted mt-1 leading-relaxed">
                      Our customer team actively assists subscribers with queries and new line requests.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {contactDetails.map((cd) => {
                      const Icon = cd.icon;
                      return (
                        <div
                          key={cd.title}
                          className="p-4 rounded-2xl bg-white border border-brand-border flex items-start gap-4 shadow-xs"
                        >
                          <div
                            className={`w-11 h-11 rounded-xl ${cd.color} flex items-center justify-center shrink-0 mt-0.5`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-brand-muted uppercase tracking-wider">
                              {cd.title}
                            </div>
                            <div className="text-sm font-bold text-brand-navy mt-0.5">{cd.val}</div>
                            <div className="text-xs text-brand-muted">{cd.sub}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-xs text-emerald-950 font-semibold">
                    <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>Average phone answer time: under 30 seconds</span>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7">
              <Reveal direction="left" delay={0.2}>
                <div className="space-y-4">
                  <div className="mb-2">
                    <h3 className="text-2xl font-black text-brand-navy">Send Us a Direct Message</h3>
                    <p className="text-sm text-brand-muted mt-1">
                      Fill in your query and our team will get back to you promptly.
                    </p>
                  </div>
                  <ContactForm />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQ limit={4} />
    </div>
  );
}
