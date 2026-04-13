export interface SentimentResult {
  classification: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL';
  score: number;                        // 0.0 - 1.0
  keywords: string[];
  suggestions: string[];                // Do assistente de redação
  biasWarnings: string[];
}
