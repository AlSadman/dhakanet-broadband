"use client";

import { PACKAGES } from "@/data/packages";
import { PackageCard } from "@/components/packages/package-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { ButtonLink } from "@/components/shared/button-link";
import { ArrowRight } from "lucide-react";
import { NetworkBackground } from "@/components/shared/network-background";

export function FeaturedPackages() {
  return (
    <section className="py-22 bg-gradient-to-b from-white via-brand-ice/30 to-white relative overflow-hidden" id="packages">
      {/* Lavender / Blue Fluid Background System */}
      <NetworkBackground variant="packages" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Transparent Pricing"
          badgeColor="blue"
          title="Internet Packages Built for Everyone"
          subtitle="Choose the optimal symmetric fiber broadband speed for your home, streaming setup, or business."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-6 items-stretch">
          {PACKAGES.map((pkg, index) => (
            <Reveal key={pkg.id} delay={0.1 * index} direction="up" className="h-full">
              <PackageCard pkg={pkg} />
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <ButtonLink
            href="/packages"
            variant="secondary"
            size="md"
            icon={<ArrowRight className="w-4 h-4" />}
            className="font-bold bg-white/90 hover:bg-white border border-brand-border shadow-xs"
          >
            Compare All Package Specifications
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
