export interface Participant {
  peerId: string;
  userId: string;
  name: string;
  role: 'CANDIDATE' | 'INTERVIEWER';
  stream?: any; // MediaStream is not always available in Node environment
  audioEnabled: boolean;
  videoEnabled: boolean;
  connectionQuality: 'EXCELLENT' | 'GOOD' | 'POOR' | 'DISCONNECTED';
}
