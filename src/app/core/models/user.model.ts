export interface User {
  id: string;
  name: string;
  email: string;
  role: 'STUDENT' | 'RECRUITER' | 'ADMIN' | 'COMPANY_REP';
  avatarUrl?: string;
}
