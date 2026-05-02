export interface RiskLevels {
  major: number;
  large: number;
  general: number;
  low: number;
}

export interface EnvGauge {
  name: string;
  value: number;
  unit: string;
  max: number;
  warn: number;
}

export interface TodayWork {
  type: string;
  area: string;
  supervisor: string;
  start: string;
  end: string;
}

export interface Equipment {
  name: string;
  certNo: string;
  nextCheckDate: string;
  daysLeft: number;
}

export interface Case {
  title: string;
  imageUrl: string;
  tag: string;
  lesson: string;
}

export interface Regulation {
  name: string;
  pubDate: string;
  summary: string;
}

export interface File {
  title: string;
  date: string;
  type: string;
}

export interface DrillPlan {
  nextDrill: string;
  nextCheckup: string;
}

export interface BottomStats {
  training: number;
  hazards: number;
  rectificationRate: number;
  firstAidBoxes: number;
}

export interface DashboardData {
  safeDays: number;
  riskLevels: RiskLevels;
  envGauge: EnvGauge;
  healthRate: number;
  healthTrend: number[];
  todayWorks: TodayWork[];
  equipment: Equipment[];
  cases: Case[];
  regulations: Regulation[];
  files: File[];
  drillPlan: DrillPlan;
  bottomStats: BottomStats;
}

export interface Certificate {
  name: string;
  imageUrl: string;
  certNo: string;
  validFrom: string;
  validTo: string;
}

export interface Position {
  position: string;
  hazardFactors: string;
  workerCount: number;
}

export interface OccupationalHealthData {
  positions: Position[];
}

export interface InjuryRecord {
  year: number;
  month: number;
  type: string;
  description: string;
  severity: string;
  daysLost: number;
  dept: string;
}

export interface ExternalInspection {
  id: number;
  unit: string;
  inspectors: string;
  content: string;
  result: string;
  closed: boolean;
  date: string;
}
