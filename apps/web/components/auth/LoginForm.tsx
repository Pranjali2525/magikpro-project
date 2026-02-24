'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuth } from '../../lib/context/AuthContext';
import { loginSchema, LoginFormValues } from '../../lib/validations/authSchema';
import { Mail, Lock, AlertCircle } from 'lucide-react';

interface LoginFormProps {
  theme: any;
  onToggle: () => void;
}

export default function LoginForm({ theme, onToggle }: LoginFormProps) {
  const [error, setError] = useState<string | null>(null);
  const { login, isLoading } = useAuth();
  const isMagikPro = theme.name === 'magikpro';

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      setError(null);
      await login(data.email, data.password);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-2 text-red-600">
          <AlertCircle size={18} />
          <span className="text-sm">{error}</span>
        </div>
      )}

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Email</label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            {...register('email')}
            type="email"
            placeholder="Enter your email"
            className={`w-full pl-10 pr-4 py-3 text-black border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
              errors.email 
                ? 'border-red-500 focus:ring-red-200' 
                : `border-gray-300 focus:ring-${isMagikPro ? 'blue' : 'emerald'}-200 focus:border-${isMagikPro ? 'blue' : 'emerald'}-500`
            }`}
          />
        </div>
        {errors.email && (
          <p className="text-sm text-red-500">{errors.email.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Password</label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            {...register('password')}
            type="password"
            placeholder="Enter your password"
            className={`w-full pl-10 pr-4 py-3 border text-black rounded-lg focus:outline-none focus:ring-2 transition-colors ${
              errors.password 
                ? 'border-red-500 focus:ring-red-200' 
                : `border-gray-300 focus:ring-${isMagikPro ? 'blue' : 'emerald'}-200 focus:border-${isMagikPro ? 'blue' : 'emerald'}-500`
            }`}
          />
        </div>
        {errors.password && (
          <p className="text-sm text-red-500">{errors.password.message}</p>
        )}
      </div>

      <div className="flex items-center justify-between">
        <label className="flex items-center space-x-2">
          <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
          <span className="text-sm text-gray-600">Remember me</span>
        </label>
        <a href="#" className={`text-sm ${
          isMagikPro ? 'text-blue-600 hover:text-blue-700' : 'text-emerald-600 hover:text-emerald-700'
        }`}>
          Forgot password?
        </a>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className={`w-full py-3 px-4 rounded-lg text-white font-semibold transition-all ${
          isMagikPro 
            ? 'bg-blue-600 hover:bg-blue-700' 
            : 'bg-emerald-600 hover:bg-emerald-700'
        } ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
      >
        {isLoading ? 'Signing in...' : 'Sign In'}
      </button>

      <p className="text-center text-sm text-gray-600">
        Don't have an account?{' '}
        <button
          type="button"
          onClick={onToggle}
          className={`font-semibold ${
            isMagikPro ? 'text-blue-600 hover:text-blue-700' : 'text-emerald-600 hover:text-emerald-700'
          }`}
        >
          Sign up
        </button>
      </p>
    </form>
  );
}