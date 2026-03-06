export interface User {
  id: string;
  name: string;
  email: string;
  role: 'STUDENT' | 'COMPANY' | 'SUPERVISOR' | 'RECRUITER';
  avatarUrl?: string;
}
