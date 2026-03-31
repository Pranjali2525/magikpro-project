'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { User, AuthContextType } from '../../types/auth';
import { authApi } from '../../lib/api/auth';
import Cookies from 'js-cookie';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children, brand }: { children: ReactNode; brand: string }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // Each brand has its OWN localStorage key
  const storageKey = `user_${brand}`;
  const tokenKey = `token_${brand}`;

  useEffect(() => {
    checkAuth();
  }, [brand]); // Re-check when brand changes

  const checkAuth = async () => {
    try {
      const token = localStorage.getItem(tokenKey);
      const storedUser = localStorage.getItem(storageKey);
      
      if (!token || !storedUser) {
        setIsLoading(false);
        return;
      }

      // Verify token with backend
      const response = await authApi.getCurrentUser(brand);
      if (response.status === 'success' && response.data?.user) {
        setUser(response.data.user);
        localStorage.setItem(storageKey, JSON.stringify(response.data.user));
      } else {
        // Token invalid - clear storage for THIS brand only
        localStorage.removeItem(tokenKey);
        localStorage.removeItem(storageKey);
      }
    } catch (error) {
      console.error('Auth check error:', error);
      localStorage.removeItem(tokenKey);
      localStorage.removeItem(storageKey);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const response = await authApi.login({ email, password }, brand);
      
      if (response.status === 'success' && response.data) {
        // Store in brand-specific keys
        localStorage.setItem(tokenKey, response.data.accessToken);
        localStorage.setItem(storageKey, JSON.stringify(response.data.user));

        Cookies.set(tokenKey, response.data.accessToken, { 
        expires: 7, // 7 days
        path: '/',
        sameSite: 'lax'
      });

        setUser(response.data.user);
        router.push('/');
      } else {
        throw new Error(response.message);
      }
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (name: string, email: string, password: string) => {
    setIsLoading(true);
    try {
      const response = await authApi.signup({ name, email, password, confirmPassword: password }, brand);
      
      if (response.status === 'success' && response.data) {
        localStorage.setItem(tokenKey, response.data.accessToken);
        localStorage.setItem(storageKey, JSON.stringify(response.data.user));

        Cookies.set(tokenKey, response.data.accessToken, { expires: 7, path: '/' });

        setUser(response.data.user);
        router.push('/');
      } else {
        throw new Error(response.message);
      }
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Signup failed');
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await authApi.logout(brand);
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Clear ONLY this brand's data
      localStorage.removeItem(tokenKey);
      localStorage.removeItem(storageKey);

      Cookies.remove(tokenKey);

      setUser(null);
      router.push('/');
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      isLoading,
      isAuthenticated: !!user,
      login,
      signup,
      logout,
      brand
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}