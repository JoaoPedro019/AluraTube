export interface User {
  id: string;
  name: string;
  email: string;
  role: 'STUDENT' | 'INTERVIEWER' | 'RECRUITER' | 'SUPERVISOR';
  avatarUrl?: string;
}
