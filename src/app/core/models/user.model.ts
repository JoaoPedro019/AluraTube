export interface User {
  id: string;
  name: string;
  email: string;
  role: 'STUDENT' | 'COMPANY' | 'ADMIN';
  avatarUrl?: string;
}
