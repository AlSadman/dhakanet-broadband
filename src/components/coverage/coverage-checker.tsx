"use client";

import { useState } from "react";
import { MapPin, CheckCircle2, AlertCircle, Search, ArrowRight, Compass, ShieldCheck } from "lucide-react";
import { CITIES, COVERAGE_AREAS } from "@/data/coverage";
import { ButtonLink } from "@/components/shared/button-link";
import { Reveal } from "@/components/shared/reveal";

export function CoverageChecker() {
  const [selectedCity, setSelectedCity] = useState<string>("Dhaka");
  const [selectedAreaId, setSelectedAreaId] = useState<string>("");
  const [checkResult, setCheckResult] = useState<{
    checked: boolean;
    available: boolean;
    areaName?: string;
    hub?: string;
    subAreas?: string[];
  } | null>(null);

  const availableAreasInCity = COVERAGE_AREAS.filter((a) => a.city === selectedCity);

  const handleCheckCoverage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAreaId) return;

    const area = COVERAGE_AREAS.find((a) => a.id === selectedAreaId);
    if (area && area.status === "available") {
      setCheckResult({
        checked: true,
        available: true,
        areaName: area.name,
        hub: area.hub,
        subAreas: area.subAreas,
      });
    } else {
      setCheckResult({
        checked: true,
        available: false,
        areaName: area?.name || "Selected Area",
      });
    }
  };

  return (
    <section className="py-24 bg-gradient-to-b from-surface-ice/40 via-surface-blue/30 to-white border-y border-brand-border/80 relative overflow-hidden" id="coverage">
      {/* High-Tech Network Grid Background Layer (No stock image) */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden select-none">
        <svg className="w-full h-full opacity-30" width="100%" height="100%">
          <defs>
            <pattern id="coverage-grid-mesh" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#51C8FF" strokeWidth="0.8" opacity="0.3" />
              <circle cx="40" cy="40" r="1.5" fill="#168BFF" opacity="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#coverage-grid-mesh)" />
        </svg>

        {/* Ambient colored lighting blooms */}
        <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-gradient-to-br from-brand-aqua/20 via-brand-cyan/15 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-10 -right-20 w-[600px] h-[600px] bg-gradient-to-tl from-brand-blue/20 via-brand-sky/20 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-brand-cyan/60 text-cyan-950 text-xs font-black uppercase tracking-wider mb-4 shadow-2xs backdrop-blur-md">
            <Compass className="w-4 h-4 text-brand-cyan" />
            <span>Real-Time Coverage Search</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-navy font-heading tracking-tight">
            Check Your Area
          </h2>
          <p className="mt-3 text-base sm:text-lg text-brand-muted font-normal font-body">
            Verify live optical broadband coverage across our gigabit fiber network in Dhaka and Chattogram.
          </p>
        </div>

        {/* Interactive Checker Form Card */}
        <Reveal direction="up" delay={0.2}>
          <div className="bg-white/95 backdrop-blur-xl rounded-[32px] p-6 sm:p-10 border border-brand-border shadow-2xl shadow-brand-blue/10 max-w-3xl mx-auto">
            <form onSubmit={handleCheckCoverage} className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              {/* City Selection: 56px height */}
              <div className="sm:col-span-4">
                <label htmlFor="city-select" className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-2">
                  City
                </label>
                <select
                  id="city-select"
                  value={selectedCity}
                  onChange={(e) => {
                    setSelectedCity(e.target.value);
                    setSelectedAreaId("");
                    setCheckResult(null);
                  }}
                  className="w-full h-14 px-4 rounded-xl border border-brand-border bg-surface-blue/50 text-brand-navy font-bold text-base focus:bg-white focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/15 transition-all outline-none cursor-pointer"
                >
                  {CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              {/* Area Selection: 56px height */}
              <div className="sm:col-span-5">
                <label htmlFor="area-select" className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-2">
                  Area / Thana
                </label>
                <select
                  id="area-select"
                  value={selectedAreaId}
                  onChange={(e) => {
                    setSelectedAreaId(e.target.value);
                    setCheckResult(null);
                  }}
                  className="w-full h-14 px-4 rounded-xl border border-brand-border bg-surface-blue/50 text-brand-navy font-bold text-base focus:bg-white focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/15 transition-all outline-none cursor-pointer"
                >
                  <option value="">-- Choose an area --</option>
                  {availableAreasInCity.map((area) => (
                    <option key={area.id} value={area.id}>
                      {area.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Check Button */}
              <div className="sm:col-span-3 flex items-end">
                <button
                  type="submit"
                  disabled={!selectedAreaId}
                  className="w-full h-14 px-4 rounded-xl bg-brand-blue hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-extrabold text-base shadow-md shadow-brand-blue/25 hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer font-heading"
                >
                  <Search className="w-5 h-5" />
                  <span>Check</span>
                </button>
              </div>
            </form>

            {/* Dynamic Results Display */}
            {checkResult && (
              <div className="mt-8 pt-6 border-t border-brand-border animate-in fade-in slide-in-from-top-3 duration-300">
                {checkResult.available ? (
                  <div className="p-6 rounded-2xl bg-emerald-50/95 border border-emerald-300 text-emerald-950 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-lg font-black text-emerald-950 font-heading">
                            Service Available
                          </h4>
                          <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-200 text-emerald-950 px-2.5 py-0.5 rounded-full">
                            Active Core
                          </span>
                        </div>
                        <p className="text-sm text-emerald-900 mt-1 leading-relaxed font-medium font-body">
                          We provide direct FTTH optical broadband in <strong>{checkResult.areaName}</strong>.
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 w-full sm:w-auto">
                      <ButtonLink
                        href={`/get-connection?area=${checkResult.areaName}&city=${selectedCity}`}
                        variant="primary"
                        size="md"
                        icon={<ArrowRight className="w-4 h-4" />}
                        className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-md shadow-emerald-600/20 font-heading"
                      >
                        Request Connection
                      </ButtonLink>
                    </div>
                  </div>
                ) : (
                  <div className="p-6 rounded-2xl bg-amber-50/95 border border-amber-300 text-amber-950 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                        <AlertCircle className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-lg font-black text-amber-950 font-heading">
                          Not Available Yet
                        </h4>
                        <p className="text-sm text-amber-900 mt-1 font-medium font-body">
                          Contact us for upcoming network expansion updates in {checkResult.areaName}.
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 w-full sm:w-auto">
                      <ButtonLink
                        href="/contact"
                        variant="outline"
                        size="md"
                        className="w-full sm:w-auto font-bold bg-white text-brand-navy"
                      >
                        Contact Support
                      </ButtonLink>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
