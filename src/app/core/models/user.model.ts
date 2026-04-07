export interface User {
  id: string;
  name: string;
  email: string;
  role: 'STUDENT' | 'COMPANY' | 'SUPERVISOR' | 'ADMIN';
  avatarUrl?: string;
}
