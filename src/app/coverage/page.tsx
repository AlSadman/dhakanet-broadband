import type { Metadata } from "next";
import { COVERAGE_AREAS } from "@/data/coverage";
import { CoverageChecker } from "@/components/coverage/coverage-checker";
import { ConnectionCta } from "@/components/home/connection-cta";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { MapPin, CheckCircle2, Phone } from "lucide-react";
import { ButtonLink } from "@/components/shared/button-link";
import { NetworkBackground } from "@/components/shared/network-background";

export const metadata: Metadata = {
  title: "Coverage Areas | DhakaNet Broadband",
  description:
    "Check DhakaNet fiber optic broadband coverage in Dhaka (Mirpur, Uttara, Dhanmondi, Mohammadpur, Bashundhara, Gulshan, Banani) and Chattogram (Agrabad, GEC, Halishahar, Khulshi).",
};

export default function CoveragePage() {
  const dhakaAreas = COVERAGE_AREAS.filter((a) => a.city === "Dhaka");
  const ctgAreas = COVERAGE_AREAS.filter((a) => a.city === "Chattogram");

  return (
    <div className="pt-6 pb-20 relative overflow-hidden">
      {/* Page Hero */}
      <section className="py-14 sm:py-18 bg-gradient-to-b from-brand-lightcyan/50 via-surface-ice to-white relative overflow-hidden">
        <NetworkBackground variant="coverage" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <SectionHeading
            badge="Coverage Map & Hubs"
            badgeColor="cyan"
            title="Optical Broadband Coverage Across Major Cities"
            subtitle="Explore our active optical distribution points and check service readiness in your building or neighborhood."
          />
        </div>
      </section>

      {/* Coverage Checker Interactive Section */}
      <CoverageChecker />

      {/* Available Area Directory Cards */}
      <section className="py-20 bg-gradient-to-b from-white via-surface-blue/30 to-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-blue bg-blue-50 border border-blue-200 px-3.5 py-1 rounded-full">
              Active Network Hubs
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mt-3 tracking-tight">
              Ready Zones in Dhaka & Chattogram
            </h2>
            <p className="mt-2 text-sm sm:text-base text-brand-muted">
              Direct connection dispatched from our local Point of Presence (POP) distribution stations.
            </p>
          </div>

          {/* Dhaka Hubs */}
          <div className="mb-14">
            <div className="flex items-center gap-3 mb-6 pb-2 border-b border-brand-border">
              <MapPin className="w-5 h-5 text-brand-blue" />
              <h3 className="text-xl font-extrabold text-brand-navy">Dhaka Metropolitan Area</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {dhakaAreas.map((area, idx) => (
                <Reveal key={area.id} delay={0.05 * idx} direction="up">
                  <div className="p-6 rounded-2xl bg-white/95 backdrop-blur-xs border border-brand-border hover:border-brand-blue/50 shadow-xs hover:shadow-card transition-all duration-200">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-lg font-bold text-brand-navy">{area.name}</h4>
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-100/80 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Active</span>
                      </span>
                    </div>

                    <p className="text-xs text-brand-muted mb-4 font-medium">
                      Hub: <strong>{area.hub}</strong>
                    </p>

                    <div className="text-xs text-brand-navy/80 space-y-1 mb-5">
                      <div className="font-semibold text-brand-navy">Coverage details:</div>
                      <p className="text-brand-muted leading-relaxed">
                        {area.subAreas.join(", ")}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-brand-border/70 flex items-center justify-between">
                      <a
                        href={`tel:${area.contactNumber.replace(/\s+/g, "")}`}
                        className="text-xs font-bold text-brand-blue hover:underline inline-flex items-center gap-1"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>{area.contactNumber}</span>
                      </a>
                      <ButtonLink
                        href={`/get-connection?area=${area.name}&city=Dhaka`}
                        variant="primary"
                        size="sm"
                        className="font-bold shadow-xs"
                      >
                        Connect
                      </ButtonLink>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Chattogram Hubs */}
          <div>
            <div className="flex items-center gap-3 mb-6 pb-2 border-b border-brand-border">
              <MapPin className="w-5 h-5 text-brand-cyan" />
              <h3 className="text-xl font-extrabold text-brand-navy">Chattogram Metropolitan Area</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ctgAreas.map((area, idx) => (
                <Reveal key={area.id} delay={0.05 * idx} direction="up">
                  <div className="p-6 rounded-2xl bg-white/95 backdrop-blur-xs border border-brand-border hover:border-brand-cyan/50 shadow-xs hover:shadow-card transition-all duration-200">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-lg font-bold text-brand-navy">{area.name}</h4>
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-100/80 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Active</span>
                      </span>
                    </div>

                    <p className="text-xs text-brand-muted mb-4 font-medium">
                      Hub: <strong>{area.hub}</strong>
                    </p>

                    <div className="text-xs text-brand-navy/80 space-y-1 mb-5">
                      <div className="font-semibold text-brand-navy">Coverage details:</div>
                      <p className="text-brand-muted leading-relaxed">
                        {area.subAreas.join(", ")}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-brand-border/70 flex items-center justify-between">
                      <a
                        href={`tel:${area.contactNumber.replace(/\s+/g, "")}`}
                        className="text-xs font-bold text-brand-blue hover:underline inline-flex items-center gap-1"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>{area.contactNumber}</span>
                      </a>
                      <ButtonLink
                        href={`/get-connection?area=${area.name}&city=Chattogram`}
                        variant="primary"
                        size="sm"
                        className="font-bold shadow-xs"
                      >
                        Connect
                      </ButtonLink>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Connection CTA */}
      <ConnectionCta />
    </div>
  );
}
