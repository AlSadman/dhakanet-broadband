import { Hero } from "@/components/home/hero";
import { SpeedBand } from "@/components/home/speed-band";
import { TrustStats } from "@/components/home/trust-stats";
import { FeaturedPackages } from "@/components/home/featured-packages";
import { SpeedExperience } from "@/components/home/speed-experience";
import { ServicesPreview } from "@/components/home/services-preview";
import { CoverageChecker } from "@/components/coverage/coverage-checker";
import { ConnectedExperience } from "@/components/home/connected-experience";
import { WhyUs } from "@/components/home/why-us";
import { TrustStory } from "@/components/home/trust-story";
import { ConnectionCta } from "@/components/home/connection-cta";
import { Testimonials } from "@/components/home/testimonials";
import { FAQ } from "@/components/home/faq";
import { ContactPreview } from "@/components/home/contact-preview";

export default function HomePage() {
  return (
    <>
      {/* 3. Premium Hero with Layered Optical Fiber Wave Background */}
      <Hero />

      {/* Live Optical Bandwidth Speed Band */}
      <SpeedBand />

      {/* 4. Trust Statistics on Pale Blue Surface */}
      <TrustStats />

      {/* 5. Featured Packages with Dot Grid Background */}
      <FeaturedPackages />

      {/* 6. High-Speed Internet Experience with Optical Strands (1.jpg) */}
      <SpeedExperience />

      {/* 7. Main Services with Soft Ambient Depth Shapes (2.jpg) */}
      <ServicesPreview />

      {/* 8. Coverage Checker with Masked Network Ambient (5.jpg) */}
      <CoverageChecker />

      {/* 9. Connected Network Experience with Device Wave Paths (4.jpg) */}
      <ConnectedExperience />

      {/* 10. Why Choose Us on Light Blue Surface */}
      <WhyUs />

      {/* 11. 12 Years Trust Section (6.jpg) */}
      <TrustStory />

      {/* 12. Connection CTA with Radiant Cyan Glow (7.jpg) */}
      <ConnectionCta />

      {/* 13. Testimonials */}
      <Testimonials />

      {/* 14. FAQ */}
      <FAQ />

      {/* 15. Contact Preview */}
      <ContactPreview />
    </>
  );
}
