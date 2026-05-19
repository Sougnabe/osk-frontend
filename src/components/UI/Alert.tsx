import { cn } from "@/lib/utils";
import { AlertCircle, CheckCircle, Info, AlertTriangle, XCircle } from "lucide-react";

export type AlertVariant = "info" | "success" | "warning" | "error";

interface AlertProps {
  variant?: AlertVariant;
  title?: React.ReactNode;
  children?: React.ReactNode;
  icon?: React.ReactNode;
  onClose?: () => void;
  className?: string;
}

const STYLES: Record<AlertVariant, string> = {
  info: "bg-blue-50 border-blue-200 text-blue-900",
  success: "bg-green-50 border-green-200 text-green-900",
  warning: "bg-amber-50 border-amber-200 text-amber-900",
  error: "bg-red-50 border-red-200 text-red-900",
};

const ICONS: Record<AlertVariant, React.ReactNode> = {
  info: <Info className="w-5 h-5 shrink-0" />,
  success: <CheckCircle className="w-5 h-5 shrink-0" />,
  warning: <AlertTriangle className="w-5 h-5 shrink-0" />,
  error: <XCircle className="w-5 h-5 shrink-0" />,
};

const CLOSE_COLORS: Record<AlertVariant, string> = {
  info: "text-blue-900 hover:bg-blue-100",
  success: "text-green-900 hover:bg-green-100",
  warning: "text-amber-900 hover:bg-amber-100",
  error: "text-red-900 hover:bg-red-100",
};

export const Alert = ({
  variant = "info",
  title,
  children,
  icon,
  onClose,
  className,
}: AlertProps) => (
  <div
    className={cn(
      "flex gap-3 rounded-lg border px-4 py-3",
      STYLES[variant],
      className
    )}
    role="alert"
  >
    {icon !== null && (
      <div className="mt-0.5">
        {icon || ICONS[variant]}
      </div>
    )}
    <div className="flex-1">
      {title && (
        <h3 className="font-semibold">
          {title}
        </h3>
      )}
      {children && (
        <p className="text-sm mt-1">
          {children}
        </p>
      )}
    </div>
    {onClose && (
      <button
        onClick={onClose}
        className={cn(
          "shrink-0 p-1 rounded transition-colors",
          CLOSE_COLORS[variant]
        )}
        aria-label="Close alert"
      >
        <XCircle className="w-5 h-5" />
      </button>
    )}
  </div>
);
