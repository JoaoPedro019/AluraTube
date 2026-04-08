export interface User {
  id: string;
  name: string;
  email: string;
  role: 'STUDENT' | 'RECRUITER' | 'SUPERVISOR' | 'COMPANY_ADMIN';
  avatar?: string;
}
