export interface User {
  id: string;
  name: string;
  email: string;
  role: 'STUDENT' | 'COMPANY' | 'ADMIN' | 'RECRUITER';
  avatar?: string;
}
