import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface KPICardProps {
  icon: React.ElementType;
  label: string;
  value: string | number;
  trend?: string;
  trendDirection?: "up" | "down" | "neutral";
  accentColor?: string;
  onClick?: () => void;
}

export function KPICard({ icon: Icon, label, value, trend, trendDirection = "neutral", accentColor = "#4f46e5", onClick }: KPICardProps) {
  return (
    <div
      className={cn(
        "bg-card border border-border rounded-xl p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg",
        onClick && "cursor-pointer"
      )}
      onClick={onClick}
      style={{ boxShadow: "var(--shadow-sm)" }}
      data-testid="kpi-card"
    >
      <div className="flex items-start justify-between">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: `${accentColor}15` }}
        >
          <Icon size={22} style={{ color: accentColor }} />
        </div>
        {trend && (
          <div
            className={cn(
              "flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full",
              trendDirection === "up" && "bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400",
              trendDirection === "down" && "bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400",
              trendDirection === "neutral" && "bg-muted text-muted-foreground"
            )}
          >
            {trendDirection === "up" && <TrendingUp size={12} />}
            {trendDirection === "down" && <TrendingDown size={12} />}
            {trend}
          </div>
        )}
      </div>
      <div className="mt-4">
        <div className="text-2xl font-bold text-foreground" style={{ fontFamily: "Outfit, sans-serif" }}>
          {value}
        </div>
        <div className="text-sm text-muted-foreground mt-1 font-medium">{label}</div>
      </div>
    </div>
  );
}
