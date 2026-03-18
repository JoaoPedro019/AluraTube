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
