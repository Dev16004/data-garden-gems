import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell,
} from "recharts";
import { Users, Ruler, Wheat, TrendingUp } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import ExpandableKPI from "@/components/dashboard/ExpandableKPI";
import { cropData } from "@/data/mockData";
import { farmerDetails, areaDetails, cropVarietyDetails, yieldDetails } from "@/data/kpiDetails";

const COLORS = [
  "hsl(152, 45%, 28%)", "hsl(36, 60%, 52%)", "hsl(200, 50%, 45%)",
  "hsl(25, 70%, 55%)", "hsl(280, 40%, 50%)", "hsl(142, 60%, 40%)",
  "hsl(36, 80%, 50%)", "hsl(152, 30%, 50%)",
];

const seasonData = [
  { name: "Kharif", value: cropData.filter(c => c.season === "Kharif").reduce((s, c) => s + c.area, 0) },
  { name: "Rabi", value: cropData.filter(c => c.season === "Rabi").reduce((s, c) => s + c.area, 0) },
];

const tooltipStyle = {
  backgroundColor: "hsl(40, 30%, 98%)",
  border: "1px solid hsl(40, 15%, 88%)",
  borderRadius: "8px",
  fontSize: "12px",
};

export default function Agriculture() {
  const totalFarmers = cropData.reduce((s, c) => s + c.farmers, 0);
  const totalArea = cropData.reduce((s, c) => s + c.area, 0);
  const avgYield = (cropData.reduce((s, c) => s + c.yield, 0) / cropData.length).toFixed(1);

  const agriKPIs = [
    { icon: <Users className="w-5 h-5 text-accent-foreground" />, value: totalFarmers.toLocaleString(), label: "Total Farmers", details: farmerDetails, detailTitle: "Farmers by Crop" },
    { icon: <Ruler className="w-5 h-5 text-accent-foreground" />, value: totalArea.toLocaleString(), label: "Total Area (ha)", details: areaDetails, detailTitle: "Area by Crop" },
    { icon: <Wheat className="w-5 h-5 text-accent-foreground" />, value: cropData.length.toString(), label: "Crop Varieties", details: cropVarietyDetails, detailTitle: "Crop Breakdown" },
    { icon: <TrendingUp className="w-5 h-5 text-accent-foreground" />, value: avgYield, label: "Avg Yield (t/ha)", details: yieldDetails, detailTitle: "Yield by Crop" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {agriKPIs.map((kpi, i) => (
            <ExpandableKPI key={kpi.label} {...kpi} index={i} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-card rounded-xl border border-border p-5">
            <h3 className="font-display font-bold text-foreground mb-4">Area by Crop (Hectares)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={cropData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(40, 15%, 88%)" />
                <XAxis type="number" tick={{ fontSize: 12 }} stroke="hsl(150, 10%, 45%)" />
                <YAxis type="category" dataKey="crop" width={120} tick={{ fontSize: 11 }} stroke="hsl(150, 10%, 45%)" />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="area" fill="hsl(152, 45%, 28%)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-card rounded-xl border border-border p-5">
            <h3 className="font-display font-bold text-foreground mb-4">Season-wise Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={seasonData} cx="50%" cy="50%" innerRadius={70} outerRadius={110} dataKey="value" label={({ name, percent }: any) => `${name} ${(percent * 100).toFixed(0)}%`}>
                  {seasonData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="p-5 border-b border-border">
            <h3 className="font-display font-bold text-foreground">Crop-wise Details</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted">
                  <th className="text-left px-5 py-3 font-medium text-muted-foreground">Crop</th>
                  <th className="text-right px-5 py-3 font-medium text-muted-foreground">Area (ha)</th>
                  <th className="text-right px-5 py-3 font-medium text-muted-foreground">Yield (t/ha)</th>
                  <th className="text-right px-5 py-3 font-medium text-muted-foreground">Farmers</th>
                  <th className="text-left px-5 py-3 font-medium text-muted-foreground">Season</th>
                </tr>
              </thead>
              <tbody>
                {cropData.map((c) => (
                  <tr key={c.crop} className="border-t border-border hover:bg-muted/50 transition-colors">
                    <td className="px-5 py-3 font-medium text-foreground">{c.crop}</td>
                    <td className="text-right px-5 py-3 text-foreground">{c.area.toLocaleString()}</td>
                    <td className="text-right px-5 py-3 text-foreground">{c.yield}</td>
                    <td className="text-right px-5 py-3 text-foreground">{c.farmers.toLocaleString()}</td>
                    <td className="px-5 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        c.season === "Kharif" ? "bg-accent text-accent-foreground" : "bg-secondary/20 text-secondary"
                      }`}>{c.season}</span>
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
