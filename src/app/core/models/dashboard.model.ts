export interface DashboardMetrics {
  totalFeedbacks: number;
  averageScore: number;
  sentimentDistribution: { positive: number; negative: number; neutral: number };
  dropoutRisk: StudentRisk[];
  topIssues: string[];
  qualityScore: number;
}

export interface StudentRisk {
  studentId: string;
  studentName: string;
  dropoutProbability: number;           // 0.0 - 1.0
  riskFactors: string[];
}
