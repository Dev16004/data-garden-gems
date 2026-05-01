// GRD Mock Data - Agriculture, Water, Training, Finance

export interface KPI {
  label: string;
  value: string;
  change: number;
  icon: string;
}

export interface MonthlyData {
  month: string;
  agriculture: number;
  water: number;
  training: number;
  finance: number;
}

export interface CropData {
  crop: string;
  area: number;
  yield: number;
  farmers: number;
  season: string;
}

export interface WaterData {
  village: string;
  structures: number;
  capacity: number;
  recharged: number;
  beneficiaries: number;
}

export interface TrainingData {
  program: string;
  participants: number;
  completionRate: number;
  category: string;
  month: string;
}

export interface FinanceData {
  category: string;
  allocated: number;
  spent: number;
  month: string;
}

export interface ETLPipelineStep {
  step: number;
  name: string;
  description: string;
  status: "completed" | "running" | "pending";
  records: number;
  duration: string;
}

export const kpis: KPI[] = [
  { label: "Total Beneficiaries", value: "12,847", change: 14.2, icon: "users" },
  { label: "Villages Covered", value: "186", change: 8.5, icon: "map" },
  { label: "Water Structures", value: "342", change: 22.1, icon: "droplets" },
  { label: "Training Programs", value: "58", change: 11.3, icon: "graduation-cap" },
];

export const monthlyOverview: MonthlyData[] = [
  { month: "Jul", agriculture: 420, water: 180, training: 95, finance: 320 },
  { month: "Aug", agriculture: 510, water: 220, training: 120, finance: 380 },
  { month: "Sep", agriculture: 680, water: 310, training: 85, finance: 450 },
  { month: "Oct", agriculture: 590, water: 280, training: 140, finance: 410 },
  { month: "Nov", agriculture: 720, water: 350, training: 110, finance: 520 },
  { month: "Dec", agriculture: 480, water: 290, training: 75, finance: 390 },
  { month: "Jan", agriculture: 550, water: 320, training: 130, finance: 460 },
  { month: "Feb", agriculture: 630, water: 380, training: 155, finance: 510 },
  { month: "Mar", agriculture: 810, water: 420, training: 170, finance: 580 },
  { month: "Apr", agriculture: 750, water: 390, training: 145, finance: 540 },
  { month: "May", agriculture: 880, water: 450, training: 160, finance: 620 },
  { month: "Jun", agriculture: 920, water: 480, training: 180, finance: 670 },
];

export const cropData: CropData[] = [
  { crop: "Rice (Paddy)", area: 1250, yield: 4.2, farmers: 820, season: "Kharif" },
  { crop: "Wheat", area: 980, yield: 3.8, farmers: 650, season: "Rabi" },
  { crop: "Jowar (Sorghum)", area: 760, yield: 2.1, farmers: 480, season: "Kharif" },
  { crop: "Groundnut", area: 540, yield: 1.9, farmers: 340, season: "Kharif" },
  { crop: "Gram (Chickpea)", area: 620, yield: 1.5, farmers: 390, season: "Rabi" },
  { crop: "Onion", area: 320, yield: 18.5, farmers: 210, season: "Rabi" },
  { crop: "Cotton", area: 480, yield: 1.8, farmers: 290, season: "Kharif" },
  { crop: "Soybean", area: 680, yield: 2.4, farmers: 420, season: "Kharif" },
];

export const secondCroppingData = [
  { year: "2019", withIntervention: 12, withoutIntervention: 5 },
  { year: "2020", withIntervention: 22, withoutIntervention: 7 },
  { year: "2021", withIntervention: 35, withoutIntervention: 9 },
  { year: "2022", withIntervention: 48, withoutIntervention: 11 },
  { year: "2023", withIntervention: 62, withoutIntervention: 14 },
  { year: "2024", withIntervention: 71, withoutIntervention: 16 },
];

export const waterData: WaterData[] = [
  { village: "Wadgaon", structures: 12, capacity: 45000, recharged: 38000, beneficiaries: 420 },
  { village: "Shindewadi", structures: 8, capacity: 32000, recharged: 28500, beneficiaries: 310 },
  { village: "Pargaon", structures: 15, capacity: 58000, recharged: 51000, beneficiaries: 580 },
  { village: "Karandi", structures: 10, capacity: 40000, recharged: 35000, beneficiaries: 390 },
  { village: "Ambavade", structures: 6, capacity: 24000, recharged: 21000, beneficiaries: 250 },
  { village: "Mahimangad", structures: 14, capacity: 52000, recharged: 46000, beneficiaries: 520 },
  { village: "Kumbhargaon", structures: 9, capacity: 36000, recharged: 31000, beneficiaries: 350 },
  { village: "Dongarwadi", structures: 11, capacity: 43000, recharged: 38500, beneficiaries: 440 },
];

export const waterTrendData = [
  { year: "2019", groundwaterLevel: 8.2, rainfallHarvested: 120 },
  { year: "2020", groundwaterLevel: 7.5, rainfallHarvested: 280 },
  { year: "2021", groundwaterLevel: 6.8, rainfallHarvested: 450 },
  { year: "2022", groundwaterLevel: 5.9, rainfallHarvested: 620 },
  { year: "2023", groundwaterLevel: 5.1, rainfallHarvested: 810 },
  { year: "2024", groundwaterLevel: 4.6, rainfallHarvested: 980 },
];

export const trainingData: TrainingData[] = [
  { program: "Sustainable Farming", participants: 245, completionRate: 92, category: "Agriculture", month: "Jan" },
  { program: "Water Management", participants: 180, completionRate: 88, category: "Water", month: "Feb" },
  { program: "Organic Certification", participants: 120, completionRate: 95, category: "Agriculture", month: "Mar" },
  { program: "Drip Irrigation Setup", participants: 165, completionRate: 85, category: "Water", month: "Apr" },
  { program: "Crop Diversification", participants: 200, completionRate: 90, category: "Agriculture", month: "May" },
  { program: "Financial Literacy", participants: 310, completionRate: 78, category: "Finance", month: "Jun" },
  { program: "Women Empowerment", participants: 280, completionRate: 94, category: "Social", month: "Jul" },
  { program: "Soil Testing & Health", participants: 150, completionRate: 91, category: "Agriculture", month: "Aug" },
  { program: "Market Linkage", participants: 190, completionRate: 82, category: "Finance", month: "Sep" },
  { program: "Watershed Planning", participants: 140, completionRate: 87, category: "Water", month: "Oct" },
];

export const trainingByCategory = [
  { category: "Agriculture", programs: 18, participants: 2150, avgCompletion: 91 },
  { category: "Water", programs: 12, participants: 1480, avgCompletion: 87 },
  { category: "Finance", programs: 8, participants: 960, avgCompletion: 80 },
  { category: "Social", programs: 10, participants: 1340, avgCompletion: 92 },
  { category: "Health", programs: 6, participants: 720, avgCompletion: 89 },
  { category: "Technology", programs: 4, participants: 380, avgCompletion: 84 },
];

export const financeData: FinanceData[] = [
  { category: "Agriculture Programs", allocated: 2500000, spent: 2180000, month: "Q1" },
  { category: "Water Conservation", allocated: 3200000, spent: 2950000, month: "Q1" },
  { category: "Training & Capacity", allocated: 1800000, spent: 1620000, month: "Q1" },
  { category: "Community Dev", allocated: 1200000, spent: 1050000, month: "Q1" },
  { category: "Administration", allocated: 800000, spent: 720000, month: "Q1" },
  { category: "Technology & Data", allocated: 600000, spent: 480000, month: "Q1" },
];

export const financeTrend = [
  { quarter: "Q1 2023", income: 4200000, expenditure: 3800000 },
  { quarter: "Q2 2023", income: 3800000, expenditure: 3500000 },
  { quarter: "Q3 2023", income: 5100000, expenditure: 4600000 },
  { quarter: "Q4 2023", income: 4600000, expenditure: 4200000 },
  { quarter: "Q1 2024", income: 5500000, expenditure: 4900000 },
  { quarter: "Q2 2024", income: 4900000, expenditure: 4500000 },
  { quarter: "Q3 2024", income: 6200000, expenditure: 5600000 },
  { quarter: "Q4 2024", income: 5800000, expenditure: 5200000 },
];

export const fundingSources = [
  { source: "Government Grants", amount: 8500000, percentage: 42 },
  { source: "CSR Funding", amount: 5200000, percentage: 26 },
  { source: "International Donors", amount: 3800000, percentage: 19 },
  { source: "Self-Generated", amount: 1600000, percentage: 8 },
  { source: "Individual Donors", amount: 1000000, percentage: 5 },
];

export const etlPipeline: ETLPipelineStep[] = [
  { step: 1, name: "Data Ingestion", description: "Extract data from Excel sheets, paper registers, and field surveys", status: "completed", records: 48520, duration: "2m 14s" },
  { step: 2, name: "Data Cleaning", description: "Remove duplicates, handle missing values, standardize formats", status: "completed", records: 45890, duration: "3m 42s" },
  { step: 3, name: "Data Transformation", description: "Merge datasets, calculate derived metrics, normalize categories", status: "completed", records: 45890, duration: "1m 58s" },
  { step: 4, name: "Validation", description: "Cross-check totals, verify referential integrity, flag anomalies", status: "running", records: 45120, duration: "4m 10s" },
  { step: 5, name: "Load to Database", description: "Insert cleaned records into structured PostgreSQL tables", status: "pending", records: 0, duration: "—" },
  { step: 6, name: "Dashboard Refresh", description: "Update all KPIs, charts, and reports with latest data", status: "pending", records: 0, duration: "—" },
];

export const dataQualityMetrics = [
  { metric: "Completeness", score: 94.2, target: 95 },
  { metric: "Accuracy", score: 97.8, target: 98 },
  { metric: "Consistency", score: 91.5, target: 92 },
  { metric: "Timeliness", score: 88.3, target: 90 },
  { metric: "Uniqueness", score: 99.1, target: 99 },
];
