
export interface AnalysisResult {
  explanation: string;
  abnormalValues: Array<{term: string, value: string, explanation: string}>;
  recommendations: string[];
  summary: string;
}
