import Link from "next/link";
import { Wifi, ArrowLeft, Home } from "lucide-react";
import { ButtonLink } from "@/components/shared/button-link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-20 px-4">
      <div className="max-w-md w-full text-center space-y-6 bg-white p-8 sm:p-12 rounded-3xl border border-brand-border shadow-card">
        <div className="w-16 h-16 rounded-2xl bg-surface-blue text-brand-blue flex items-center justify-center mx-auto">
          <Wifi className="w-8 h-8 opacity-70" />
        </div>

        <span className="text-5xl sm:text-6xl font-black text-brand-blue block">404</span>

        <h1 className="text-2xl font-black text-brand-navy">Page Not Found</h1>

        <p className="text-sm text-brand-muted leading-relaxed">
          The broadband page or service node you are looking for does not exist or has been relocated.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <ButtonLink href="/" variant="primary" size="md" icon={<Home className="w-4 h-4" />}>
            Back to Home
          </ButtonLink>
          <ButtonLink href="/packages" variant="outline" size="md">
            View Packages
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
