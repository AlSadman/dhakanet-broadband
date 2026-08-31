import { PACKAGES } from "@/data/packages";
import { Check, Zap, ArrowRight, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/shared/button-link";

export function PackageComparison() {
  const comparisonRows = [
    { label: "Download Speed", key: "downloadSpeed", isMain: true },
    { label: "Upload Speed", key: "uploadSpeed", isMain: true },
    { label: "BDIX & Local Caching", key: "bdixSpeed" },
    { label: "YouTube & Facebook Cache", key: "youtubeCaching" },
    { label: "Real IP Allocation", key: "realIp" },
    { label: "Support Response SLA", key: "supportSla" },
    { label: "Recommended Devices", key: "idealFor" },
  ];

  return (
    <section className="py-20 bg-surface-blue/30 border-t border-brand-border/60" id="comparison">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-blue bg-blue-50 border border-blue-200 px-3.5 py-1 rounded-full">
            Detailed Comparison
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mt-3 tracking-tight">
            Compare All Package Specifications
          </h2>
          <p className="mt-2 text-sm sm:text-base text-brand-muted">
            Direct side-by-side technical breakdown of all DhakaNet broadband bandwidth tiers.
          </p>
        </div>

        {/* Comparison Table for Desktop & Tablet */}
        <div className="bg-white rounded-3xl border border-brand-border shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-brand-border bg-surface-blue/50">
                  <th className="p-5 text-sm font-black text-brand-navy uppercase tracking-wider w-1/4">
                    Features & Specs
                  </th>
                  {PACKAGES.map((pkg) => (
                    <th key={pkg.id} className="p-5 text-center w-1/4">
                      <div className="text-sm font-black text-brand-navy">{pkg.name}</div>
                      <div className="text-xl font-extrabold text-brand-blue mt-0.5">{pkg.speed}</div>
                      <div className="text-xs font-bold text-brand-muted">৳{pkg.price}/mo</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border/60 text-sm">
                {comparisonRows.map((row) => (
                  <tr key={row.key} className="hover:bg-surface-blue/20 transition-colors">
                    <td className="p-4 sm:p-5 font-bold text-brand-navy bg-slate-50/40">
                      {row.label}
                    </td>
                    {PACKAGES.map((pkg) => (
                      <td key={pkg.id} className="p-4 sm:p-5 text-center text-brand-navy/90 font-medium">
                        {pkg.specs[row.key as keyof typeof pkg.specs]}
                      </td>
                    ))}
                  </tr>
                ))}
                {/* CTA Row */}
                <tr className="bg-surface-blue/40">
                  <td className="p-5 font-bold text-brand-navy">Choose Your Plan</td>
                  {PACKAGES.map((pkg) => (
                    <td key={pkg.id} className="p-5 text-center">
                      <ButtonLink
                        href={`/get-connection?package=${pkg.id}`}
                        variant={pkg.isPopular ? "primary" : "outline"}
                        size="sm"
                        className="w-full justify-center"
                      >
                        Select
                      </ButtonLink>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
