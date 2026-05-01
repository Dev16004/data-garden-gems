import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, PieChart, Pie, Cell,
} from "recharts";
import { Wallet, CreditCard, Gauge, Building } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import ExpandableKPI from "@/components/dashboard/ExpandableKPI";
import { financeData, financeTrend, fundingSources } from "@/data/mockData";
import {
  financeAllocatedDetails, financeSpentDetails,
  financeUtilizationDetails, fundingSourceDetails,
} from "@/data/kpiDetails";

const COLORS = [
  "hsl(152, 45%, 28%)", "hsl(36, 60%, 52%)", "hsl(200, 50%, 45%)",
  "hsl(25, 70%, 55%)", "hsl(280, 40%, 50%)",
];

const tooltipStyle = {
  backgroundColor: "hsl(40, 30%, 98%)",
  border: "1px solid hsl(40, 15%, 88%)",
  borderRadius: "8px",
  fontSize: "12px",
};

const formatCurrency = (v: number) => `₹${(v / 100000).toFixed(1)}L`;

export default function Finance() {
  const totalAllocated = financeData.reduce((s, f) => s + f.allocated, 0);
  const totalSpent = financeData.reduce((s, f) => s + f.spent, 0);

  const financeKPIs = [
    { icon: <Wallet className="w-5 h-5 text-accent-foreground" />, value: `₹${(totalAllocated / 100000).toFixed(1)}L`, label: "Total Allocated", details: financeAllocatedDetails, detailTitle: "Allocation by Category" },
    { icon: <CreditCard className="w-5 h-5 text-accent-foreground" />, value: `₹${(totalSpent / 100000).toFixed(1)}L`, label: "Total Spent", details: financeSpentDetails, detailTitle: "Expenditure by Category" },
    { icon: <Gauge className="w-5 h-5 text-accent-foreground" />, value: `${((totalSpent / totalAllocated) * 100).toFixed(1)}%`, label: "Utilization Rate", details: financeUtilizationDetails, detailTitle: "Utilization by Category" },
    { icon: <Building className="w-5 h-5 text-accent-foreground" />, value: fundingSources.length.toString(), label: "Funding Sources", details: fundingSourceDetails, detailTitle: "Funding Breakdown" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {financeKPIs.map((kpi, i) => (
            <ExpandableKPI key={kpi.label} {...kpi} index={i} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-card rounded-xl border border-border p-5">
            <h3 className="font-display font-bold text-foreground mb-4">Income vs Expenditure</h3>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={financeTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(40, 15%, 88%)" />
                <XAxis dataKey="quarter" tick={{ fontSize: 10 }} stroke="hsl(150, 10%, 45%)" />
                <YAxis tick={{ fontSize: 11 }} stroke="hsl(150, 10%, 45%)" tickFormatter={(v) => `${(v / 1000000).toFixed(1)}M`} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => formatCurrency(v)} />
                <Legend iconSize={8} wrapperStyle={{ fontSize: "12px" }} />
                <Line type="monotone" dataKey="income" stroke="hsl(152, 45%, 28%)" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="expenditure" stroke="hsl(36, 60%, 52%)" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-card rounded-xl border border-border p-5">
            <h3 className="font-display font-bold text-foreground mb-4">Funding Sources</h3>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={fundingSources} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="amount" nameKey="source" label={({ name, percent }: any) => `${name} (${(percent * 100).toFixed(0)}%)`}>
                  {fundingSources.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => formatCurrency(v)} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="p-5 border-b border-border">
            <h3 className="font-display font-bold text-foreground">Budget Allocation vs Expenditure</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted">
                  <th className="text-left px-5 py-3 font-medium text-muted-foreground">Category</th>
                  <th className="text-right px-5 py-3 font-medium text-muted-foreground">Allocated</th>
                  <th className="text-right px-5 py-3 font-medium text-muted-foreground">Spent</th>
                  <th className="text-right px-5 py-3 font-medium text-muted-foreground">Utilization</th>
                </tr>
              </thead>
              <tbody>
                {financeData.map((f) => {
                  const util = (f.spent / f.allocated) * 100;
                  return (
                    <tr key={f.category} className="border-t border-border hover:bg-muted/50 transition-colors">
                      <td className="px-5 py-3 font-medium text-foreground">{f.category}</td>
                      <td className="text-right px-5 py-3 text-foreground">{formatCurrency(f.allocated)}</td>
                      <td className="text-right px-5 py-3 text-foreground">{formatCurrency(f.spent)}</td>
                      <td className="text-right px-5 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <div className="w-16 bg-muted rounded-full h-1.5">
                            <div className="bg-primary h-1.5 rounded-full" style={{ width: `${util}%` }} />
                          </div>
                          <span className="text-foreground font-medium">{util.toFixed(1)}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
