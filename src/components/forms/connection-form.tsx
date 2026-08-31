"use client";

import { useSearchParams } from "next/navigation";
import { useState, useEffect, Suspense } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { connectionSchema, ConnectionFormValues } from "@/lib/validation";
import { PACKAGES } from "@/data/packages";
import { CITIES, COVERAGE_AREAS } from "@/data/coverage";
import { submitConnectionRequest } from "@/lib/supabase";
import { CheckCircle2, Loader2, Send, MapPin, Zap, ShieldCheck } from "lucide-react";
import { StatusMessage } from "@/components/shared/status-message";
import { cn } from "@/lib/utils";

function ConnectionFormInner() {
  const searchParams = useSearchParams();
  const initialPackage = searchParams.get("package") || "family";
  const initialArea = searchParams.get("area") || "";
  const initialCity = searchParams.get("city") || "Dhaka";

  const [selectedCity, setSelectedCity] = useState<string>(initialCity);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<ConnectionFormValues>({
    resolver: zodResolver(connectionSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      city: initialCity,
      area: initialArea,
      packageId: initialPackage,
      fullAddress: "",
      note: "",
    },
  });

  const selectedPackageId = watch("packageId");

  useEffect(() => {
    if (initialPackage) setValue("packageId", initialPackage);
    if (initialCity) {
      setSelectedCity(initialCity);
      setValue("city", initialCity);
    }
    if (initialArea) setValue("area", initialArea);
  }, [initialPackage, initialCity, initialArea, setValue]);

  const availableAreas = COVERAGE_AREAS.filter((a) => a.city === selectedCity);

  const onSubmit = async (values: ConnectionFormValues) => {
    setIsSubmitting(true);
    setSubmitError(null);

    const res = await submitConnectionRequest(values);
    setIsSubmitting(false);

    if (res.success) {
      setSubmitSuccess(true);
      reset();
    } else {
      setSubmitError(res.error || "Failed to submit your connection request. Please try again.");
    }
  };

  return (
    <div className="bg-white/95 backdrop-blur-md rounded-[26px] p-6 sm:p-10 border border-brand-border shadow-2xl shadow-brand-blue/10">
      {submitSuccess ? (
        <div className="text-center py-10 space-y-4 animate-in fade-in zoom-in-95 duration-300">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-brand-navy font-heading">
            Connection Request Received!
          </h3>
          <p className="text-sm sm:text-base text-brand-muted max-w-md mx-auto leading-relaxed font-body">
            Thank you for choosing DhakaNet Broadband. Our local installation team will contact you shortly to confirm your setup.
          </p>
          <div className="pt-4 flex justify-center">
            <button
              type="button"
              onClick={() => setSubmitSuccess(false)}
              className="px-8 py-3 bg-brand-blue text-white rounded-xl font-bold text-sm hover:bg-blue-600 shadow-md shadow-brand-blue/25 transition-all cursor-pointer"
            >
              Submit Another Request
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {submitError && (
            <StatusMessage
              type="error"
              title="Submission Error"
              message={submitError}
            />
          )}

          {/* Quick Package Selector Pills */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-2.5">
              Select Your Speed Package <span className="text-rose-500">*</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {PACKAGES.map((pkg) => {
                const isSelected = selectedPackageId === pkg.id;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setValue("packageId", pkg.id)}
                    className={cn(
                      "p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between",
                      isSelected
                        ? "bg-brand-blue text-white border-brand-blue shadow-md shadow-brand-blue/20"
                        : "bg-surface-blue/40 text-brand-navy border-brand-border hover:bg-white hover:border-brand-blue/50"
                    )}
                  >
                    <div className="text-[11px] font-black uppercase tracking-wider opacity-85">
                      {pkg.name}
                    </div>
                    <div className="text-base font-black mt-1">{pkg.speed}</div>
                    <div className={cn("text-xs font-bold mt-1", isSelected ? "text-cyan-100" : "text-brand-muted")}>
                      ৳{pkg.price}/mo
                    </div>
                  </button>
                );
              })}
            </div>
            {errors.packageId && (
              <p className="text-xs text-rose-500 font-semibold mt-1">{errors.packageId.message}</p>
            )}
          </div>

          {/* Contact Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Full Name */}
            <div>
              <label htmlFor="conn-fullName" className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-2">
                Full Name <span className="text-rose-500">*</span>
              </label>
              <input
                id="conn-fullName"
                type="text"
                placeholder="Your name"
                {...register("fullName")}
                className="w-full h-14 px-4 rounded-xl border border-brand-border bg-surface-blue/40 text-brand-navy text-base font-medium focus:bg-white focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/15 transition-all outline-none"
              />
              {errors.fullName && (
                <p className="text-xs text-rose-500 font-semibold mt-1">{errors.fullName.message}</p>
              )}
            </div>

            {/* Mobile Phone */}
            <div>
              <label htmlFor="conn-phone" className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-2">
                Mobile Number <span className="text-rose-500">*</span>
              </label>
              <input
                id="conn-phone"
                type="tel"
                placeholder="01XXXXXXXXX"
                {...register("phone")}
                className="w-full h-14 px-4 rounded-xl border border-brand-border bg-surface-blue/40 text-brand-navy text-base font-medium focus:bg-white focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/15 transition-all outline-none"
              />
              {errors.phone && (
                <p className="text-xs text-rose-500 font-semibold mt-1">{errors.phone.message}</p>
              )}
            </div>
          </div>

          {/* Email Address */}
          <div>
            <label htmlFor="conn-email" className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-2">
              Email Address <span className="text-rose-500">*</span>
            </label>
            <input
              id="conn-email"
              type="email"
              placeholder="you@example.com"
              {...register("email")}
              className="w-full h-14 px-4 rounded-xl border border-brand-border bg-surface-blue/40 text-brand-navy text-base font-medium focus:bg-white focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/15 transition-all outline-none"
            />
            {errors.email && (
              <p className="text-xs text-rose-500 font-semibold mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* DEDICATED SUBSECTION: INSTALLATION LOCATION */}
          <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-brand-ice/90 via-surface-blue to-brand-lightcyan/70 border border-brand-cyan/40 space-y-4">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-brand-blue">
              <MapPin className="w-4 h-4 text-brand-cyan fill-current" />
              <span>Installation Location</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* City Selection */}
              <div>
                <label htmlFor="conn-city" className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                  City <span className="text-rose-500">*</span>
                </label>
                <select
                  id="conn-city"
                  {...register("city")}
                  onChange={(e) => {
                    setSelectedCity(e.target.value);
                    setValue("city", e.target.value);
                  }}
                  className="w-full h-14 px-4 rounded-xl border border-brand-border bg-white text-brand-navy text-base font-bold focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/15 transition-all outline-none shadow-xs cursor-pointer"
                >
                  {CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
                {errors.city && (
                  <p className="text-xs text-rose-500 font-semibold mt-1">{errors.city.message}</p>
                )}
              </div>

              {/* Area Selection */}
              <div>
                <label htmlFor="conn-area" className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                  Area / Thana <span className="text-rose-500">*</span>
                </label>
                <select
                  id="conn-area"
                  {...register("area")}
                  className="w-full h-14 px-4 rounded-xl border border-brand-border bg-white text-brand-navy text-base font-bold focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/15 transition-all outline-none shadow-xs cursor-pointer"
                >
                  <option value="">-- Select Area --</option>
                  {availableAreas.map((area) => (
                    <option key={area.id} value={area.name}>
                      {area.name}
                    </option>
                  ))}
                </select>
                {errors.area && (
                  <p className="text-xs text-rose-500 font-semibold mt-1">{errors.area.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Full Address */}
          <div>
            <label htmlFor="conn-address" className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-2">
              Full Installation Address <span className="text-rose-500">*</span>
            </label>
            <textarea
              id="conn-address"
              rows={3}
              placeholder="House, road, area"
              {...register("fullAddress")}
              className="w-full min-h-[110px] p-4 rounded-xl border border-brand-border bg-surface-blue/40 text-brand-navy text-base font-medium focus:bg-white focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/15 transition-all outline-none resize-none"
            />
            {errors.fullAddress && (
              <p className="text-xs text-rose-500 font-semibold mt-1">{errors.fullAddress.message}</p>
            )}
          </div>

          {/* Additional Notes */}
          <div>
            <label htmlFor="conn-note" className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-2">
              Special Instructions (Optional)
            </label>
            <input
              id="conn-note"
              type="text"
              placeholder="Preferred time or router note"
              {...register("note")}
              className="w-full h-14 px-4 rounded-xl border border-brand-border bg-surface-blue/40 text-brand-navy text-base font-medium focus:bg-white focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/15 transition-all outline-none"
            />
          </div>

          {/* Large Submit Button without distracting micro-copy */}
          <div className="pt-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-14 py-3.5 px-6 rounded-xl bg-gradient-to-r from-brand-blue via-brand-blue to-brand-cyan hover:opacity-95 disabled:opacity-60 text-white font-black text-base sm:text-lg shadow-lg shadow-brand-blue/30 hover:shadow-xl transition-all flex items-center justify-center gap-2.5 cursor-pointer font-heading"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Processing Request...</span>
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>Submit Connection Request</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export function ConnectionForm() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-brand-muted font-body">Loading form...</div>}>
      <ConnectionFormInner />
    </Suspense>
  );
}
