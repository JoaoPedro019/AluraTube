export interface SentimentHistory {
    id: string;
    targetId: string;
    sentiment: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE';
    score: number;
    timestamp: Date;
}
