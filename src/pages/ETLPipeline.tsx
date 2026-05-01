import DashboardLayout from "@/components/layout/DashboardLayout";
import { etlPipeline, dataQualityMetrics } from "@/data/mockData";
import { CheckCircle, Loader2, Clock, Database, FileSpreadsheet, ArrowRight } from "lucide-react";

const statusConfig = {
  completed: { icon: CheckCircle, color: "text-success", bg: "bg-success/10", label: "Completed" },
  running: { icon: Loader2, color: "text-warning", bg: "bg-warning/10", label: "Running" },
  pending: { icon: Clock, color: "text-muted-foreground", bg: "bg-muted", label: "Pending" },
};

export default function ETLPipeline() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Pipeline overview */}
        <div className="bg-card rounded-xl border border-border p-5">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
              <Database className="w-5 h-5 text-accent-foreground" />
            </div>
            <div>
              <h3 className="font-display font-bold text-foreground">ETL Pipeline Status</h3>
              <p className="text-xs text-muted-foreground">Excel → Clean → Transform → Database → Dashboard</p>
            </div>
          </div>

          <div className="space-y-3">
            {etlPipeline.map((step, i) => {
              const config = statusConfig[step.status];
              const Icon = config.icon;
              return (
                <div key={step.step} className="flex items-center gap-4">
                  <div className={`w-8 h-8 rounded-full ${config.bg} flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-4 h-4 ${config.color} ${step.status === "running" ? "animate-spin" : ""}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-semibold text-foreground">{step.step}. {step.name}</h4>
                      <span className={`text-xs font-medium ${config.color}`}>{config.label}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">{step.description}</p>
                    <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                      <span>{step.records > 0 ? `${step.records.toLocaleString()} records` : "—"}</span>
                      <span>{step.duration}</span>
                    </div>
                  </div>
                  {i < etlPipeline.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-muted-foreground/30 flex-shrink-0 hidden md:block" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Data Quality */}
          <div className="bg-card rounded-xl border border-border p-5">
            <h3 className="font-display font-bold text-foreground mb-4">Data Quality Scores</h3>
            <div className="space-y-4">
              {dataQualityMetrics.map((m) => (
                <div key={m.metric}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-foreground">{m.metric}</span>
                    <span className={`text-sm font-bold ${m.score >= m.target ? "text-success" : "text-warning"}`}>
                      {m.score}%
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${m.score >= m.target ? "bg-success" : "bg-warning"}`}
                      style={{ width: `${m.score}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">Target: {m.target}%</p>
                </div>
              ))}
            </div>
          </div>

          {/* Data Sources */}
          <div className="bg-card rounded-xl border border-border p-5">
            <h3 className="font-display font-bold text-foreground mb-4">Data Sources</h3>
            <div className="space-y-3">
              {[
                { name: "Agriculture Survey Sheets", type: "Excel", records: "12,450", updated: "Apr 5, 2026" },
                { name: "Water Structure Registry", type: "Excel", records: "8,320", updated: "Apr 6, 2026" },
                { name: "Training Attendance", type: "Paper → Digitized", records: "15,680", updated: "Apr 3, 2026" },
                { name: "Financial Ledgers", type: "Excel", records: "6,240", updated: "Apr 7, 2026" },
                { name: "Beneficiary Database", type: "Excel", records: "5,830", updated: "Apr 4, 2026" },
              ].map((src) => (
                <div key={src.name} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <FileSpreadsheet className="w-4 h-4 text-primary flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{src.name}</p>
                    <p className="text-xs text-muted-foreground">{src.type} · {src.records} records · Updated {src.updated}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Schema documentation */}
        <div className="bg-card rounded-xl border border-border p-5">
          <h3 className="font-display font-bold text-foreground mb-4">Data Schema Documentation</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { table: "beneficiaries", fields: ["id", "name", "village", "gender", "age", "program_ids"], count: "12,847" },
              { table: "crops", fields: ["id", "crop_name", "season", "area_ha", "yield_tha", "farmer_id"], count: "8,420" },
              { table: "water_structures", fields: ["id", "village", "type", "capacity_kl", "year_built", "status"], count: "342" },
              { table: "training_sessions", fields: ["id", "program", "date", "participants", "completion_rate"], count: "286" },
              { table: "finances", fields: ["id", "category", "type", "amount", "date", "source"], count: "6,240" },
              { table: "villages", fields: ["id", "name", "district", "population", "lat", "lng"], count: "186" },
            ].map((t) => (
              <div key={t.table} className="p-3 rounded-lg border border-border">
                <div className="flex items-center justify-between mb-2">
                  <code className="text-sm font-semibold text-primary">{t.table}</code>
                  <span className="text-xs text-muted-foreground">{t.count} rows</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {t.fields.map((f) => (
                    <span key={f} className="px-1.5 py-0.5 text-xs rounded bg-muted text-muted-foreground font-mono">{f}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
