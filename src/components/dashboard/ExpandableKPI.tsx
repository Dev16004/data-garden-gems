import { useState } from "react";
import { TrendingUp, TrendingDown, ChevronDown, X } from "lucide-react";
import type { ReactNode } from "react";

export interface KPIDetailRow {
  label: string;
  value: string;
  subtext?: string;
  bar?: number; // 0-100 for a progress bar
}

export interface ExpandableKPIProps {
  icon: ReactNode;
  value: string;
  label: string;
  change?: number;
  details: KPIDetailRow[];
  detailTitle?: string;
  index?: number;
}

export default function ExpandableKPI({
  icon,
  value,
  label,
  change,
  details,
  detailTitle,
  index = 0,
}: ExpandableKPIProps) {
  const [open, setOpen] = useState(false);
  const isPositive = change !== undefined && change > 0;

  return (
    <div className="relative">
      {/* Card */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left bg-card rounded-xl border border-border p-5 hover:shadow-md hover:border-primary/30 transition-all group cursor-pointer"
        style={{ animationDelay: `${index * 80}ms` }}
      >
        <div className="flex items-start justify-between mb-3">
          <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
            {icon}
          </div>
          <div className="flex items-center gap-2">
            {change !== undefined && (
              <div className={`flex items-center gap-1 text-xs font-medium ${isPositive ? "text-success" : "text-destructive"}`}>
                {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {Math.abs(change)}%
              </div>
            )}
            <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
          </div>
        </div>
        <p className="text-2xl font-bold font-display text-foreground">{value}</p>
        <p className="text-sm text-muted-foreground mt-0.5">{label}</p>
      </button>

      {/* Expanded detail panel */}
      {open && (
        <div className="absolute z-20 top-full left-0 right-0 mt-2 bg-card rounded-xl border border-border shadow-lg overflow-hidden animate-fade-in">
          <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/50">
            <h4 className="text-sm font-semibold text-foreground font-display">
              {detailTitle || `${label} — Details`}
            </h4>
            <button onClick={() => setOpen(false)} className="p-1 rounded-md hover:bg-muted transition-colors">
              <X className="w-3.5 h-3.5 text-muted-foreground" />
            </button>
          </div>
          <div className="max-h-64 overflow-y-auto">
            {details.map((row, i) => (
              <div
                key={i}
                className="px-4 py-2.5 border-b border-border last:border-b-0 hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-foreground truncate">{row.label}</p>
                    {row.subtext && (
                      <p className="text-xs text-muted-foreground mt-0.5">{row.subtext}</p>
                    )}
                  </div>
                  <span className="text-sm font-semibold text-foreground ml-3 whitespace-nowrap">{row.value}</span>
                </div>
                {row.bar !== undefined && (
                  <div className="w-full bg-muted rounded-full h-1.5 mt-2">
                    <div
                      className="bg-primary h-1.5 rounded-full transition-all"
                      style={{ width: `${row.bar}%` }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
