import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, AreaChart, Area,
} from "recharts";
import { Users, MapPin, Droplets, GraduationCap } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import ExpandableKPI from "@/components/dashboard/ExpandableKPI";
import { kpis, monthlyOverview, secondCroppingData } from "@/data/mockData";
import {
  beneficiaryDetails, villageDetails,
  waterStructureDetails, trainingProgramDetails,
} from "@/data/kpiDetails";

const chartColors = {
  agriculture: "hsl(152, 45%, 28%)",
  water: "hsl(200, 50%, 45%)",
  training: "hsl(36, 60%, 52%)",
  withIntervention: "hsl(152, 45%, 28%)",
  withoutIntervention: "hsl(36, 60%, 52%)",
};

const overviewKPIs = [
  { icon: <Users className="w-5 h-5 text-accent-foreground" />, details: beneficiaryDetails, detailTitle: "Beneficiaries by Program" },
  { icon: <MapPin className="w-5 h-5 text-accent-foreground" />, details: villageDetails, detailTitle: "Villages Covered" },
  { icon: <Droplets className="w-5 h-5 text-accent-foreground" />, details: waterStructureDetails, detailTitle: "Structure Types" },
  { icon: <GraduationCap className="w-5 h-5 text-accent-foreground" />, details: trainingProgramDetails, detailTitle: "Training by Category" },
];

export default function Index() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map((kpi, i) => (
            <ExpandableKPI
              key={kpi.label}
              icon={overviewKPIs[i].icon}
              value={kpi.value}
              label={kpi.label}
              change={kpi.change}
              details={overviewKPIs[i].details}
              detailTitle={overviewKPIs[i].detailTitle}
              index={i}
            />
          ))}
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-card rounded-xl border border-border p-5">
            <h3 className="font-display font-bold text-foreground mb-1">Monthly Activity</h3>
            <p className="text-xs text-muted-foreground mb-4">Beneficiary reach across programs</p>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={monthlyOverview}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(40, 15%, 88%)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(150, 10%, 45%)" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(150, 10%, 45%)" />
                <Tooltip contentStyle={{ backgroundColor: "hsl(40, 30%, 98%)", border: "1px solid hsl(40, 15%, 88%)", borderRadius: "8px", fontSize: "12px" }} />
                <Legend iconSize={8} wrapperStyle={{ fontSize: "12px" }} />
                <Area type="monotone" dataKey="agriculture" stackId="1" fill={chartColors.agriculture} fillOpacity={0.6} stroke={chartColors.agriculture} />
                <Area type="monotone" dataKey="water" stackId="1" fill={chartColors.water} fillOpacity={0.6} stroke={chartColors.water} />
                <Area type="monotone" dataKey="training" stackId="1" fill={chartColors.training} fillOpacity={0.6} stroke={chartColors.training} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-card rounded-xl border border-border p-5">
            <h3 className="font-display font-bold text-foreground mb-1">Second Cropping Adoption</h3>
            <p className="text-xs text-muted-foreground mb-4">% farmers adopting after water interventions</p>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={secondCroppingData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(40, 15%, 88%)" />
                <XAxis dataKey="year" tick={{ fontSize: 12 }} stroke="hsl(150, 10%, 45%)" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(150, 10%, 45%)" unit="%" />
                <Tooltip contentStyle={{ backgroundColor: "hsl(40, 30%, 98%)", border: "1px solid hsl(40, 15%, 88%)", borderRadius: "8px", fontSize: "12px" }} />
                <Legend iconSize={8} wrapperStyle={{ fontSize: "12px" }} />
                <Bar dataKey="withIntervention" name="With Intervention" fill={chartColors.withIntervention} radius={[4, 4, 0, 0]} />
                <Bar dataKey="withoutIntervention" name="Without Intervention" fill={chartColors.withoutIntervention} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick summary */}
        <div className="bg-card rounded-xl border border-border p-5">
          <h3 className="font-display font-bold text-foreground mb-3">Program Impact Summary</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { label: "Hectares Irrigated", value: "5,630" },
              { label: "Training Sessions", value: "286" },
              { label: "Water Structures Built", value: "342" },
              { label: "Farmer Yield Increase", value: "+28%" },
            ].map((item) => (
              <div key={item.label} className="p-3 rounded-lg bg-muted">
                <p className="text-xl font-bold font-display text-foreground">{item.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
