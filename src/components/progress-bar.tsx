import { cn } from "@/lib/utils";

export function ProgressBar({
  value,
  label,
  className,
  tone = "primary",
}: {
  value: number; // 0..1
  label: string;
  className?: string;
  tone?: "primary" | "onNavy";
}) {
  const pct = Math.round(Math.max(0, Math.min(1, value)) * 100);
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      className={cn("h-2 w-full overflow-hidden rounded-full", tone === "onNavy" ? "bg-white/15" : "bg-surface", className)}
    >
      <div
        className={cn("h-full rounded-full transition-[width] duration-500", tone === "onNavy" ? "bg-blue-bright" : "bg-primary")}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
