export interface User {
  userId: number;
  username: string;
  fullName?: string | null;
  email?: string | null;
}

export interface AuthState {
  token: string | null;
  user: User | null;
  status: 'idle' | 'loading' | 'authenticated' | 'error';
  error?: string | null;
}
