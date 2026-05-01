import { KPIDetailRow } from "@/components/dashboard/ExpandableKPI";
import { cropData, waterData, trainingData, trainingByCategory, financeData, fundingSources } from "@/data/mockData";

// ===== OVERVIEW PAGE KPI DETAILS =====

export const beneficiaryDetails: KPIDetailRow[] = [
  { label: "Agriculture Program", value: "4,820", subtext: "Direct farmer beneficiaries", bar: 38 },
  { label: "Water Conservation", value: "3,260", subtext: "Households with improved water access", bar: 25 },
  { label: "Training & Capacity", value: "1,980", subtext: "Trained individuals", bar: 15 },
  { label: "Women Empowerment", value: "1,540", subtext: "Women-led SHG members", bar: 12 },
  { label: "Health & Nutrition", value: "720", subtext: "Health camp participants", bar: 6 },
  { label: "Youth & Education", value: "527", subtext: "Scholarship & skill recipients", bar: 4 },
];

export const villageDetails: KPIDetailRow[] = [
  { label: "Wadgaon", value: "1,240 pop", subtext: "12 structures · 420 beneficiaries" },
  { label: "Pargaon", value: "1,850 pop", subtext: "15 structures · 580 beneficiaries" },
  { label: "Mahimangad", value: "1,620 pop", subtext: "14 structures · 520 beneficiaries" },
  { label: "Dongarwadi", value: "1,180 pop", subtext: "11 structures · 440 beneficiaries" },
  { label: "Karandi", value: "980 pop", subtext: "10 structures · 390 beneficiaries" },
  { label: "Kumbhargaon", value: "920 pop", subtext: "9 structures · 350 beneficiaries" },
  { label: "Shindewadi", value: "870 pop", subtext: "8 structures · 310 beneficiaries" },
  { label: "Ambavade", value: "750 pop", subtext: "6 structures · 250 beneficiaries" },
];

export const waterStructureDetails: KPIDetailRow[] = [
  { label: "Check Dams", value: "98", subtext: "Avg capacity: 180 KL each", bar: 29 },
  { label: "Farm Ponds", value: "85", subtext: "Individual farmer-owned", bar: 25 },
  { label: "Percolation Tanks", value: "52", subtext: "Community-managed", bar: 15 },
  { label: "Recharge Shafts", value: "45", subtext: "Borewell recharge points", bar: 13 },
  { label: "Cement Nala Bunds", value: "38", subtext: "Stream diversion structures", bar: 11 },
  { label: "Gabion Structures", value: "24", subtext: "Erosion control", bar: 7 },
];

export const trainingProgramDetails: KPIDetailRow[] = [
  { label: "Agriculture", value: "18 programs", subtext: "2,150 participants · 91% completion", bar: 91 },
  { label: "Water Management", value: "12 programs", subtext: "1,480 participants · 87% completion", bar: 87 },
  { label: "Social Development", value: "10 programs", subtext: "1,340 participants · 92% completion", bar: 92 },
  { label: "Financial Literacy", value: "8 programs", subtext: "960 participants · 80% completion", bar: 80 },
  { label: "Health & Nutrition", value: "6 programs", subtext: "720 participants · 89% completion", bar: 89 },
  { label: "Technology", value: "4 programs", subtext: "380 participants · 84% completion", bar: 84 },
];

// ===== AGRICULTURE PAGE KPI DETAILS =====

export const farmerDetails: KPIDetailRow[] = cropData.map(c => ({
  label: c.crop,
  value: `${c.farmers.toLocaleString()} farmers`,
  subtext: `${c.season} · ${c.area} ha`,
  bar: Math.round((c.farmers / cropData.reduce((s, x) => s + x.farmers, 0)) * 100),
}));

export const areaDetails: KPIDetailRow[] = cropData.map(c => ({
  label: c.crop,
  value: `${c.area.toLocaleString()} ha`,
  subtext: `Yield: ${c.yield} t/ha · ${c.season}`,
  bar: Math.round((c.area / cropData.reduce((s, x) => s + x.area, 0)) * 100),
}));

export const cropVarietyDetails: KPIDetailRow[] = [
  { label: "Kharif Crops", value: cropData.filter(c => c.season === "Kharif").length.toString(), subtext: "Rice, Jowar, Groundnut, Cotton, Soybean" },
  { label: "Rabi Crops", value: cropData.filter(c => c.season === "Rabi").length.toString(), subtext: "Wheat, Gram, Onion" },
  { label: "Highest Yield", value: `${Math.max(...cropData.map(c => c.yield))} t/ha`, subtext: "Onion (Rabi season)" },
  { label: "Lowest Yield", value: `${Math.min(...cropData.map(c => c.yield))} t/ha`, subtext: "Gram/Chickpea (Rabi)" },
];

export const yieldDetails: KPIDetailRow[] = cropData.map(c => ({
  label: c.crop,
  value: `${c.yield} t/ha`,
  subtext: `${c.farmers} farmers · ${c.area} ha`,
  bar: Math.round((c.yield / Math.max(...cropData.map(x => x.yield))) * 100),
}));

// ===== WATER PAGE KPI DETAILS =====

export const waterStructuresByVillage: KPIDetailRow[] = waterData.map(w => ({
  label: w.village,
  value: `${w.structures} structures`,
  subtext: `Capacity: ${(w.capacity / 1000).toFixed(0)} KL · ${w.beneficiaries} beneficiaries`,
  bar: Math.round((w.structures / Math.max(...waterData.map(x => x.structures))) * 100),
}));

export const waterCapacityDetails: KPIDetailRow[] = waterData.map(w => ({
  label: w.village,
  value: `${(w.capacity / 1000).toFixed(0)} KL`,
  subtext: `Recharged: ${(w.recharged / 1000).toFixed(0)} KL (${((w.recharged / w.capacity) * 100).toFixed(0)}%)`,
  bar: Math.round((w.recharged / w.capacity) * 100),
}));

export const rechargeDetails: KPIDetailRow[] = waterData.map(w => ({
  label: w.village,
  value: `${((w.recharged / w.capacity) * 100).toFixed(1)}%`,
  subtext: `${(w.recharged / 1000).toFixed(0)} of ${(w.capacity / 1000).toFixed(0)} KL recharged`,
  bar: Math.round((w.recharged / w.capacity) * 100),
}));

export const waterBeneficiaryDetails: KPIDetailRow[] = waterData.map(w => ({
  label: w.village,
  value: `${w.beneficiaries.toLocaleString()}`,
  subtext: `${w.structures} structures · ${(w.capacity / 1000).toFixed(0)} KL capacity`,
  bar: Math.round((w.beneficiaries / Math.max(...waterData.map(x => x.beneficiaries))) * 100),
}));

// ===== TRAINING PAGE KPI DETAILS =====

export const trainingProgramList: KPIDetailRow[] = trainingData.map(t => ({
  label: t.program,
  value: `${t.participants}`,
  subtext: `${t.category} · ${t.completionRate}% completion`,
  bar: t.completionRate,
}));

export const trainingParticipantDetails: KPIDetailRow[] = trainingByCategory.map(c => ({
  label: c.category,
  value: `${c.participants.toLocaleString()}`,
  subtext: `${c.programs} programs · ${c.avgCompletion}% avg completion`,
  bar: Math.round((c.participants / Math.max(...trainingByCategory.map(x => x.participants))) * 100),
}));

export const trainingCompletionDetails: KPIDetailRow[] = trainingData.map(t => ({
  label: t.program,
  value: `${t.completionRate}%`,
  subtext: `${t.participants} participants · ${t.category}`,
  bar: t.completionRate,
}));

export const trainingCategoryDetails: KPIDetailRow[] = trainingByCategory.map(c => ({
  label: c.category,
  value: `${c.programs} programs`,
  subtext: `${c.participants.toLocaleString()} participants · ${c.avgCompletion}% completion`,
}));

// ===== FINANCE PAGE KPI DETAILS =====

export const financeAllocatedDetails: KPIDetailRow[] = financeData.map(f => ({
  label: f.category,
  value: `₹${(f.allocated / 100000).toFixed(1)}L`,
  subtext: `Spent: ₹${(f.spent / 100000).toFixed(1)}L (${((f.spent / f.allocated) * 100).toFixed(0)}%)`,
  bar: Math.round((f.allocated / Math.max(...financeData.map(x => x.allocated))) * 100),
}));

export const financeSpentDetails: KPIDetailRow[] = financeData.map(f => ({
  label: f.category,
  value: `₹${(f.spent / 100000).toFixed(1)}L`,
  subtext: `Budget: ₹${(f.allocated / 100000).toFixed(1)}L`,
  bar: Math.round((f.spent / f.allocated) * 100),
}));

export const financeUtilizationDetails: KPIDetailRow[] = financeData.map(f => ({
  label: f.category,
  value: `${((f.spent / f.allocated) * 100).toFixed(1)}%`,
  subtext: `₹${(f.spent / 100000).toFixed(1)}L of ₹${(f.allocated / 100000).toFixed(1)}L`,
  bar: Math.round((f.spent / f.allocated) * 100),
}));

export const fundingSourceDetails: KPIDetailRow[] = fundingSources.map(s => ({
  label: s.source,
  value: `₹${(s.amount / 100000).toFixed(1)}L`,
  subtext: `${s.percentage}% of total funding`,
  bar: s.percentage,
}));
