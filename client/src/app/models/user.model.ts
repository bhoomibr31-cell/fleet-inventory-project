export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'viewer';
}

export interface AuthResponse {
  token: string;
  user: User;
}
