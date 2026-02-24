export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  confirmPassword?: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthResponse {
  status: 'success' | 'error';
  message: string;
  data?: {
    user: {
      id: string;
      name: string;
      email: string;
      role: string;
      brand: string;
    };
    accessToken?: string;
  };
}

export interface DecodedToken {
  id: string;
  role: string;
  brand: string;
  iat: number;
  exp: number;
}