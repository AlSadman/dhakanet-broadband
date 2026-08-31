"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, ContactFormValues } from "@/lib/validation";
import { submitContactMessage } from "@/lib/supabase";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { StatusMessage } from "@/components/shared/status-message";

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setIsSubmitting(true);
    setSubmitError(null);

    const res = await submitContactMessage(values);
    setIsSubmitting(false);

    if (res.success) {
      setSubmitSuccess(true);
      reset();
    } else {
      setSubmitError(res.error || "Failed to send your message. Please try again.");
    }
  };

  return (
    <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-10 border border-brand-border shadow-card">
      {submitSuccess ? (
        <div className="text-center py-8 space-y-4 animate-in fade-in zoom-in-95 duration-300">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-black text-brand-navy">Message Sent Successfully!</h3>
          <p className="text-sm text-brand-muted max-w-md mx-auto leading-relaxed">
            Thank you for reaching out to DhakaNet Broadband. Our customer team will reply promptly.
          </p>
          <div className="pt-4 flex justify-center">
            <button
              type="button"
              onClick={() => setSubmitSuccess(false)}
              className="px-6 py-2.5 bg-brand-blue text-white rounded-xl font-bold text-sm hover:bg-blue-600 transition-colors shadow-md shadow-brand-blue/20"
            >
              Send Another Message
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {submitError && (
            <StatusMessage
              type="error"
              title="Message Error"
              message={submitError}
            />
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Name */}
            <div>
              <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Your Name <span className="text-rose-500">*</span>
              </label>
              <input
                id="contact-name"
                type="text"
                placeholder="Your full name"
                {...register("name")}
                className="w-full h-13 px-4 rounded-xl border border-brand-border bg-surface-blue/30 text-brand-navy text-sm font-medium focus:bg-white focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all outline-none"
              />
              {errors.name && (
                <p className="text-xs text-rose-500 font-semibold mt-1">{errors.name.message}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="contact-phone" className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Phone Number <span className="text-rose-500">*</span>
              </label>
              <input
                id="contact-phone"
                type="tel"
                placeholder="01XXXXXXXXX"
                {...register("phone")}
                className="w-full h-13 px-4 rounded-xl border border-brand-border bg-surface-blue/30 text-brand-navy text-sm font-medium focus:bg-white focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all outline-none"
              />
              {errors.phone && (
                <p className="text-xs text-rose-500 font-semibold mt-1">{errors.phone.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Email */}
            <div>
              <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Email Address <span className="text-rose-500">*</span>
              </label>
              <input
                id="contact-email"
                type="email"
                placeholder="you@example.com"
                {...register("email")}
                className="w-full h-13 px-4 rounded-xl border border-brand-border bg-surface-blue/30 text-brand-navy text-sm font-medium focus:bg-white focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all outline-none"
              />
              {errors.email && (
                <p className="text-xs text-rose-500 font-semibold mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* Subject */}
            <div>
              <label htmlFor="contact-subject" className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Subject <span className="text-rose-500">*</span>
              </label>
              <input
                id="contact-subject"
                type="text"
                placeholder="Connection inquiry or corporate quote"
                {...register("subject")}
                className="w-full h-13 px-4 rounded-xl border border-brand-border bg-surface-blue/30 text-brand-navy text-sm font-medium focus:bg-white focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all outline-none"
              />
              {errors.subject && (
                <p className="text-xs text-rose-500 font-semibold mt-1">{errors.subject.message}</p>
              )}
            </div>
          </div>

          {/* Message */}
          <div>
            <label htmlFor="contact-msg" className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
              Message <span className="text-rose-500">*</span>
            </label>
            <textarea
              id="contact-msg"
              rows={4}
              placeholder="How can we assist you today?"
              {...register("message")}
              className="w-full min-h-[110px] p-4 rounded-xl border border-brand-border bg-surface-blue/30 text-brand-navy text-sm font-medium focus:bg-white focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all outline-none resize-none"
            />
            {errors.message && (
              <p className="text-xs text-rose-500 font-semibold mt-1">{errors.message.message}</p>
            )}
          </div>

          {/* Submit */}
          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-13 py-3 px-6 rounded-xl bg-gradient-to-r from-brand-blue via-brand-blue to-brand-cyan hover:opacity-95 disabled:opacity-60 text-white font-bold text-sm shadow-md shadow-brand-blue/20 hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending Message...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
