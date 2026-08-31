import { CheckCircle2, AlertCircle, Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatusMessageProps {
  type: "success" | "error" | "info";
  title: string;
  message: string;
  className?: string;
}

export function StatusMessage({ type, title, message, className = "" }: StatusMessageProps) {
  const styles = {
    success: "bg-emerald-50 border-emerald-200 text-emerald-900",
    error: "bg-rose-50 border-rose-200 text-rose-900",
    info: "bg-blue-50 border-blue-200 text-blue-900",
  };

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />,
    error: <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />,
    info: <Info className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />,
  };

  return (
    <div className={cn("p-4 rounded-xl border flex gap-3 shadow-sm", styles[type], className)}>
      {icons[type]}
      <div className="text-sm">
        <h4 className="font-semibold">{title}</h4>
        <p className="mt-0.5 opacity-90 leading-relaxed">{message}</p>
      </div>
    </div>
  );
}
