export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  brand: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface SignupInput {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface AuthResponse {
  status: 'success' | 'error';
  message: string;
  data?: {
    user: User;
    accessToken: string;
  };
}

export interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  brand: string;
}


export interface ForgotPasswordInput {
  email: string;
}

export interface ResetPasswordInput {
  token: string;
  password: string;
  confirmPassword: string;
}

export interface ForgotPasswordResponse {
  status: 'success' | 'error';
  message: string;
}

export interface ResetPasswordResponse {
  status: 'success' | 'error';
  message: string;
}

export interface VerifyTokenResponse {
  status: 'success' | 'error';
  message: string;
}