export interface Interview {
  id: string;
  candidateId: string;
  candidateName: string;
  candidateEmail: string;
  interviewerId: string;
  interviewerName: string;
  scheduledAt: Date;
  duration: number;                     // minutos
  status: 'SCHEDULED' | 'WAITING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED' | 'NO_SHOW';
  roomLink: string;
  recordingConsent: boolean;
  recordingUrl?: string;
  transcriptionStatus?: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED';
  feedbackStatus?: 'PENDING' | 'GENERATING' | 'COMPLETED' | 'FAILED';
  createdAt: Date;
  updatedAt: Date;
}

export interface Participant {
  peerId: string;
  userId: string;
  name: string;
  role: 'CANDIDATE' | 'INTERVIEWER';
  stream?: MediaStream;
  audioEnabled: boolean;
  videoEnabled: boolean;
  connectionQuality: 'EXCELLENT' | 'GOOD' | 'POOR' | 'DISCONNECTED';
}

export interface Recording {
  id: string;
  interviewId: string;
  startedAt: Date;
  endedAt?: Date;
  duration: number;                     // segundos
  fileSize: number;                     // bytes
  format: 'webm' | 'mp4';
  uploadStatus: 'UPLOADING' | 'PROCESSING' | 'COMPLETED' | 'FAILED';
  uploadProgress: number;               // 0-100
  url?: string;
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

export interface Transcription {
  fullText: string;
  segments: TranscriptionSegment[];
  language: string;
  confidence: number;
}

export interface TranscriptionSegment {
  speaker: 'CANDIDATE' | 'INTERVIEWER';
  text: string;
  startTime: number;
  endTime: number;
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

export interface Feedback {
  id: string;
  authorId: string;
  targetId: string;
  targetType: 'STUDENT' | 'COMPANY' | 'SUPERVISOR';
  content: string;
  score: number;                        // 1-5
  categories: FeedbackCategory[];
  sentimentAnalysis?: SentimentResult;
  createdAt: Date;
  updatedAt: Date;
  status: 'DRAFT' | 'SUBMITTED' | 'ANALYZED';
}

export type FeedbackCategory =
  | 'TECHNICAL_SKILLS'
  | 'COMMUNICATION'
  | 'PUNCTUALITY'
  | 'PROACTIVITY'
  | 'TEAMWORK';

export interface SentimentResult {
  classification: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL';
  score: number;                        // 0.0 - 1.0
  keywords: string[];
  suggestions: string[];                // Do assistente de redação
  biasWarnings: string[];
}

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

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'RECRUITER' | 'CANDIDATE' | 'SUPERVISOR';
}
