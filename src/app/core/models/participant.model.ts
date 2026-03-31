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
