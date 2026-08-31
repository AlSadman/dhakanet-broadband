import Link from "next/link";
import { Wifi, Phone, Mail, MapPin, ShieldCheck } from "lucide-react";
import { NAV_LINKS } from "@/data/navigation";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-brand-ice/70 via-surface-blue to-brand-lightcyan/50 border-t border-brand-border text-brand-navy pt-16 pb-12 relative overflow-hidden">
      {/* Subtle ambient light glows */}
      <div className="absolute -top-20 left-1/4 w-96 h-96 bg-brand-cyan/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 right-1/4 w-96 h-96 bg-brand-sky/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-brand-border/80">
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3 group inline-flex">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-brand-blue via-brand-sky to-brand-cyan flex items-center justify-center text-white shadow-md shadow-brand-blue/20">
                <Wifi className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black text-brand-navy tracking-tight">
                  Dhaka<span className="text-brand-blue">Net</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-brand-muted -mt-1">
                  Broadband
                </span>
              </div>
            </Link>

            <p className="text-sm text-brand-muted leading-relaxed max-w-sm">
              DhakaNet Broadband is a leading optical broadband provider offering ultra-fast, symmetric, bufferless connectivity across residential and corporate hubs in Dhaka and Chattogram.
            </p>

            <div className="flex items-center gap-2 text-xs font-semibold text-brand-navy/90 pt-1">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>12 Years of Trusted Connectivity in Bangladesh</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-navy">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-brand-muted hover:text-brand-blue transition-colors inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/get-connection"
                  className="text-brand-blue font-bold hover:underline inline-block"
                >
                  Get Connection
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Services */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-navy">
              Our Services
            </h3>
            <ul className="space-y-2 text-sm text-brand-muted">
              <li>
                <Link href="/services#home-internet" className="hover:text-brand-blue transition-colors">
                  Home Fiber Internet
                </Link>
              </li>
              <li>
                <Link href="/services#gaming-internet" className="hover:text-brand-blue transition-colors">
                  Low-Latency Gaming Lines
                </Link>
              </li>
              <li>
                <Link href="/services#business-internet" className="hover:text-brand-blue transition-colors">
                  Corporate Dedicated Bandwidth
                </Link>
              </li>
              <li>
                <Link href="/coverage" className="hover:text-brand-blue transition-colors">
                  BDIX Gigabit Caching
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact info */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-navy">
              24/7 Helpline
            </h3>
            <ul className="space-y-2.5 text-sm text-brand-muted">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                <a href="tel:+8809612001122" className="hover:text-brand-blue font-bold text-brand-navy">
                  09612-001122
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                <a href="mailto:support@dhakanet.demo" className="hover:text-brand-blue font-medium">
                  support@dhakanet.demo
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                <span>House 42, Road 11, Banani, Dhaka-1213</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-brand-muted">
          <p className="text-center md:text-left">
            © {currentYear} DhakaNet Broadband. All rights reserved. Fast Internet. Better Connections.
          </p>

          {/* Explicit Portfolio Disclaimer */}
          <div className="p-2.5 bg-white/80 border border-brand-border rounded-lg text-[11px] text-center md:text-right max-w-xl">
            <strong className="text-brand-navy">Portfolio Demonstration Project:</strong> DhakaNet Broadband is a fictional company created for web engineering demonstration. Pricing, service areas, company history, and testimonials are demonstration content.
          </div>
        </div>
      </div>
    </footer>
  );
}
