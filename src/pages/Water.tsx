import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from "recharts";
import { Droplets, Gauge, BarChart3, Users } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import ExpandableKPI from "@/components/dashboard/ExpandableKPI";
import { waterData, waterTrendData } from "@/data/mockData";
import {
  waterStructuresByVillage, waterCapacityDetails,
  rechargeDetails, waterBeneficiaryDetails,
} from "@/data/kpiDetails";

const tooltipStyle = {
  backgroundColor: "hsl(40, 30%, 98%)",
  border: "1px solid hsl(40, 15%, 88%)",
  borderRadius: "8px",
  fontSize: "12px",
};

export default function Water() {
  const totalCapacity = waterData.reduce((s, w) => s + w.capacity, 0);
  const totalRecharged = waterData.reduce((s, w) => s + w.recharged, 0);

  const waterKPIs = [
    { icon: <Droplets className="w-5 h-5 text-accent-foreground" />, value: waterData.reduce((s, w) => s + w.structures, 0).toString(), label: "Water Structures", details: waterStructuresByVillage, detailTitle: "Structures by Village" },
    { icon: <BarChart3 className="w-5 h-5 text-accent-foreground" />, value: (totalCapacity / 1000).toFixed(0), label: "Total Capacity (KL)", details: waterCapacityDetails, detailTitle: "Capacity by Village" },
    { icon: <Gauge className="w-5 h-5 text-accent-foreground" />, value: `${((totalRecharged / totalCapacity) * 100).toFixed(1)}%`, label: "Recharge Rate", details: rechargeDetails, detailTitle: "Recharge by Village" },
    { icon: <Users className="w-5 h-5 text-accent-foreground" />, value: waterData.reduce((s, w) => s + w.beneficiaries, 0).toLocaleString(), label: "Beneficiaries", details: waterBeneficiaryDetails, detailTitle: "Beneficiaries by Village" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {waterKPIs.map((kpi, i) => (
            <ExpandableKPI key={kpi.label} {...kpi} index={i} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-card rounded-xl border border-border p-5">
            <h3 className="font-display font-bold text-foreground mb-4">Groundwater & Rainfall Trend</h3>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={waterTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(40, 15%, 88%)" />
                <XAxis dataKey="year" tick={{ fontSize: 12 }} stroke="hsl(150, 10%, 45%)" />
                <YAxis yAxisId="left" tick={{ fontSize: 12 }} stroke="hsl(150, 10%, 45%)" label={{ value: "Depth (m)", angle: -90, position: "insideLeft", style: { fontSize: 11 } }} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} stroke="hsl(150, 10%, 45%)" label={{ value: "Harvested (ML)", angle: 90, position: "insideRight", style: { fontSize: 11 } }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend iconSize={8} wrapperStyle={{ fontSize: "12px" }} />
                <Line yAxisId="left" type="monotone" dataKey="groundwaterLevel" name="Groundwater Depth" stroke="hsl(200, 50%, 45%)" strokeWidth={2} dot={{ r: 4 }} />
                <Line yAxisId="right" type="monotone" dataKey="rainfallHarvested" name="Rainfall Harvested" stroke="hsl(152, 45%, 28%)" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-card rounded-xl border border-border p-5">
            <h3 className="font-display font-bold text-foreground mb-4">Village-wise Structures</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={waterData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(40, 15%, 88%)" />
                <XAxis dataKey="village" tick={{ fontSize: 10 }} stroke="hsl(150, 10%, 45%)" angle={-30} textAnchor="end" height={60} />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(150, 10%, 45%)" />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="structures" fill="hsl(200, 50%, 45%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {waterData.slice(0, 4).map((v) => (
            <div key={v.village} className="bg-card rounded-xl border border-border p-4">
              <div className="flex items-center gap-2 mb-2">
                <Droplets className="w-4 h-4 text-info" />
                <h4 className="font-semibold text-foreground text-sm">{v.village}</h4>
              </div>
              <div className="space-y-1.5 text-xs text-muted-foreground">
                <div className="flex justify-between"><span>Structures</span><span className="text-foreground font-medium">{v.structures}</span></div>
                <div className="flex justify-between"><span>Capacity</span><span className="text-foreground font-medium">{(v.capacity / 1000).toFixed(0)} KL</span></div>
                <div className="flex justify-between"><span>Beneficiaries</span><span className="text-foreground font-medium">{v.beneficiaries}</span></div>
                <div className="w-full bg-muted rounded-full h-1.5 mt-2">
                  <div className="bg-info h-1.5 rounded-full" style={{ width: `${(v.recharged / v.capacity) * 100}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
