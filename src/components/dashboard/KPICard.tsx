import { Users, MapPin, Droplets, GraduationCap, TrendingUp, TrendingDown } from "lucide-react";
import type { KPI } from "@/data/mockData";

const iconMap: Record<string, React.ElementType> = {
  users: Users,
  map: MapPin,
  droplets: Droplets,
  "graduation-cap": GraduationCap,
};

export default function KPICard({ kpi, index }: { kpi: KPI; index: number }) {
  const Icon = iconMap[kpi.icon] || Users;
  const isPositive = kpi.change > 0;

  return (
    <div
      className="bg-card rounded-xl border border-border p-5 hover:shadow-md transition-shadow"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
          <Icon className="w-5 h-5 text-accent-foreground" />
        </div>
        <div className={`flex items-center gap-1 text-xs font-medium ${isPositive ? "text-success" : "text-destructive"}`}>
          {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {Math.abs(kpi.change)}%
        </div>
      </div>
      <p className="text-2xl font-bold font-display text-foreground">{kpi.value}</p>
      <p className="text-sm text-muted-foreground mt-0.5">{kpi.label}</p>
    </div>
  );
}
