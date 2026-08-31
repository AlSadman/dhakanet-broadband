import type { Metadata } from "next";
import { PACKAGES } from "@/data/packages";
import { PackageCard } from "@/components/packages/package-card";
import { PackageComparison } from "@/components/packages/package-comparison";
import { SpeedExperience } from "@/components/home/speed-experience";
import { ConnectionCta } from "@/components/home/connection-cta";
import { FAQ } from "@/components/home/faq";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { NetworkBackground } from "@/components/shared/network-background";

export const metadata: Metadata = {
  title: "Internet Packages & Pricing | DhakaNet Broadband",
  description:
    "Explore DhakaNet broadband pricing: Starter (20 Mbps), Family (40 Mbps), Turbo (60 Mbps), and Ultra (100 Mbps). Symmetric fiber speeds with bufferless BDIX.",
};

export default function PackagesPage() {
  return (
    <div className="pt-6 pb-20 relative overflow-hidden">
      {/* Page Hero */}
      <section className="py-14 sm:py-18 bg-gradient-to-b from-brand-ice/60 via-surface-blue/40 to-white relative overflow-hidden">
        <NetworkBackground variant="packages" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <SectionHeading
            badge="Broadband Plans"
            badgeColor="blue"
            title="High-Speed Internet Packages for Every Need"
            subtitle="Straightforward monthly pricing. No hidden fees. Zero fair usage limits. Pure symmetric optical fiber speed."
          />
        </div>
      </section>

      {/* Package Cards Grid */}
      <section className="py-10 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {PACKAGES.map((pkg, index) => (
              <Reveal key={pkg.id} delay={0.1 * index} direction="up" className="h-full">
                <PackageCard pkg={pkg} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Comparison Table */}
      <PackageComparison />

      {/* Speed Experience Section */}
      <SpeedExperience />

      {/* Connection CTA */}
      <ConnectionCta />

      {/* FAQ Preview */}
      <FAQ limit={4} />
    </div>
  );
}
