interface BadgeProps {
  label: string;
  variant?: "default" | "success" | "warning" | "danger" | "info" | "neutral";
  size?: "sm" | "md";
}

const variantClasses = {
  default: "bg-blue-100 text-blue-800 border-blue-200",
  success: "bg-emerald-100 text-emerald-800 border-emerald-200",
  warning: "bg-amber-100 text-amber-800 border-amber-200",
  danger: "bg-red-100 text-red-800 border-red-200",
  info: "bg-sky-100 text-sky-800 border-sky-200",
  neutral: "bg-gray-100 text-gray-700 border-gray-200",
};

const priorityMap: Record<string, BadgeProps["variant"]> = {
  P0: "danger",
  P1: "warning",
  P2: "info",
  Critical: "danger",
  High: "warning",
  Medium: "info",
  Low: "neutral",
  "Very High": "danger",
  "Planning": "neutral",
  "Planned": "info",
  "Future": "success",
  Autonomous: "success",
  Mandatory: "danger",
  "Full compliance": "success",
};

export function PriBadge({ label }: { label: string }) {
  const variant = priorityMap[label] ?? "default";
  return <StatusBadge label={label} variant={variant} />;
}

export function StatusBadge({ label, variant = "default", size = "sm" }: BadgeProps) {
  const sizeClass = size === "sm" ? "text-xs px-2 py-0.5" : "text-sm px-2.5 py-1";
  return (
    <span
      className={`inline-flex items-center font-medium rounded-full border ${sizeClass} ${variantClasses[variant]}`}
    >
      {label}
    </span>
  );
}
