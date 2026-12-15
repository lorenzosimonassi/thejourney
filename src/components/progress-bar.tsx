import { cn } from "@/lib/utils";

export function ProgressBar({
  value,
  label,
  className,
  tone = "default",
}: {
  value: number; // 0..1
  label: string;
  className?: string;
  tone?: "default" | "onBlack";
}) {
  const pct = Math.round(Math.max(0, Math.min(1, value)) * 100);
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      className={cn("h-4 w-full overflow-hidden rounded-full", tone === "onBlack" ? "bg-white/20" : "bg-hairline", className)}
    >
      <div
        className="h-full rounded-full bg-owl transition-[width] duration-500"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
