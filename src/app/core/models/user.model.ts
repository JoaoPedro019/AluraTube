export interface User {
  id: string;
  name: string;
  email: string;
  role: 'STUDENT' | 'COMPANY' | 'SUPERVISOR' | 'INTERVIEWER' | 'ADMIN';
  avatarUrl?: string;
}
