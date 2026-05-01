import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis,
} from "recharts";
import { BookOpen, Users, CheckCircle, LayoutGrid } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import ExpandableKPI from "@/components/dashboard/ExpandableKPI";
import { trainingData, trainingByCategory } from "@/data/mockData";
import {
  trainingProgramList, trainingParticipantDetails,
  trainingCompletionDetails, trainingCategoryDetails,
} from "@/data/kpiDetails";

const tooltipStyle = {
  backgroundColor: "hsl(40, 30%, 98%)",
  border: "1px solid hsl(40, 15%, 88%)",
  borderRadius: "8px",
  fontSize: "12px",
};

export default function Training() {
  const totalParticipants = trainingData.reduce((s, t) => s + t.participants, 0);
  const avgCompletion = (trainingData.reduce((s, t) => s + t.completionRate, 0) / trainingData.length).toFixed(1);

  const trainingKPIs = [
    { icon: <BookOpen className="w-5 h-5 text-accent-foreground" />, value: trainingData.length.toString(), label: "Total Programs", details: trainingProgramList, detailTitle: "All Programs" },
    { icon: <Users className="w-5 h-5 text-accent-foreground" />, value: totalParticipants.toLocaleString(), label: "Participants", details: trainingParticipantDetails, detailTitle: "Participants by Category" },
    { icon: <CheckCircle className="w-5 h-5 text-accent-foreground" />, value: `${avgCompletion}%`, label: "Avg Completion", details: trainingCompletionDetails, detailTitle: "Completion by Program" },
    { icon: <LayoutGrid className="w-5 h-5 text-accent-foreground" />, value: trainingByCategory.length.toString(), label: "Categories", details: trainingCategoryDetails, detailTitle: "Category Breakdown" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {trainingKPIs.map((kpi, i) => (
            <ExpandableKPI key={kpi.label} {...kpi} index={i} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-card rounded-xl border border-border p-5">
            <h3 className="font-display font-bold text-foreground mb-4">Participants by Program</h3>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={trainingData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(40, 15%, 88%)" />
                <XAxis type="number" tick={{ fontSize: 12 }} stroke="hsl(150, 10%, 45%)" />
                <YAxis type="category" dataKey="program" width={140} tick={{ fontSize: 10 }} stroke="hsl(150, 10%, 45%)" />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="participants" fill="hsl(36, 60%, 52%)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-card rounded-xl border border-border p-5">
            <h3 className="font-display font-bold text-foreground mb-4">Category Performance</h3>
            <ResponsiveContainer width="100%" height={320}>
              <RadarChart data={trainingByCategory}>
                <PolarGrid stroke="hsl(40, 15%, 88%)" />
                <PolarAngleAxis dataKey="category" tick={{ fontSize: 11 }} stroke="hsl(150, 10%, 45%)" />
                <PolarRadiusAxis tick={{ fontSize: 10 }} />
                <Radar name="Avg Completion %" dataKey="avgCompletion" stroke="hsl(152, 45%, 28%)" fill="hsl(152, 45%, 28%)" fillOpacity={0.3} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="p-5 border-b border-border">
            <h3 className="font-display font-bold text-foreground">All Training Programs</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted">
                  <th className="text-left px-5 py-3 font-medium text-muted-foreground">Program</th>
                  <th className="text-left px-5 py-3 font-medium text-muted-foreground">Category</th>
                  <th className="text-right px-5 py-3 font-medium text-muted-foreground">Participants</th>
                  <th className="text-right px-5 py-3 font-medium text-muted-foreground">Completion</th>
                </tr>
              </thead>
              <tbody>
                {trainingData.map((t) => (
                  <tr key={t.program} className="border-t border-border hover:bg-muted/50 transition-colors">
                    <td className="px-5 py-3 font-medium text-foreground">{t.program}</td>
                    <td className="px-5 py-3">
                      <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-accent text-accent-foreground">{t.category}</span>
                    </td>
                    <td className="text-right px-5 py-3 text-foreground">{t.participants}</td>
                    <td className="text-right px-5 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <div className="w-16 bg-muted rounded-full h-1.5">
                          <div className="bg-primary h-1.5 rounded-full" style={{ width: `${t.completionRate}%` }} />
                        </div>
                        <span className="text-foreground font-medium">{t.completionRate}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
