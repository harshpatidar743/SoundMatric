export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo?: string;
  _count?: {
    products: number;
  };
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'USER' | 'ADMIN';
}

export interface AuthResponse {
  message: string;
  token: string;
  user: User;
}
