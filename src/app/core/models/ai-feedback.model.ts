export interface TranscriptionSegment {
  speaker: 'CANDIDATE' | 'INTERVIEWER';
  text: string;
  startTime: number;
  endTime: number;
  confidence: number;
}

export interface Transcription {
  fullText: string;
  segments: TranscriptionSegment[];
  language: string;
  confidence: number;
}

export interface InterviewAnalysis {
  communicationScore: number;           // 0-100
  technicalKnowledgeScore: number;
  confidenceScore: number;
  clarityScore: number;
  keywords: string[];
  sentiment: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE';
  redFlags: string[];
}

export interface AIFeedback {
  id: string;
  interviewId: string;
  transcription: Transcription;
  analysis: InterviewAnalysis;
  recommendations: string[];
  strengths: string[];
  improvementAreas: string[];
  overallScore: number;                 // 0-100
  generatedAt: Date;
}
