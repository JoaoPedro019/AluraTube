export interface User {
  id: string;
  name: string;
  email: string;
  role: 'STUDENT' | 'RECRUITER' | 'COMPANY_REP' | 'ADMIN';
  avatarUrl?: string;
}
