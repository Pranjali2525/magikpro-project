'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuth } from '../../lib/context/AuthContext';
import { signupSchema, SignupFormValues } from '../../lib/validations/authSchema';
import { Mail, Lock, User, AlertCircle, EyeOff, Eye } from 'lucide-react';
import Link from 'next/link';

interface SignupFormProps {
  theme: any;
  onToggle: () => void;
}

export default function SignupForm({ theme, onToggle }: SignupFormProps) {
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false); 
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { signup, isLoading } = useAuth();
  const isMagikPro = theme.name === 'magikpro';

  const { register, handleSubmit, formState: { errors } } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupFormValues) => {
    try {
      setError(null);
      await signup(data.name, data.email, data.password);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {error && (
        <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded-lg flex items-start space-x-3">
          <AlertCircle size={20} className="text-red-500 shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-red-800">Signup Failed</p>
            <p className="text-sm text-red-600 mt-0.5">{error}</p>
          </div>
          <button
            type="button"
            onClick={() => setError(null)}
            className="text-red-400 hover:text-red-600"
          >
            ×
          </button>
        </div>
      )}

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Full Name</label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            {...register('name')}
            type="text"
            placeholder="Enter your full name"
            className={`w-full pl-10 pr-4 text-black py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
              errors.name 
                ? 'border-red-500 focus:ring-red-200' 
                : `border-gray-300 focus:ring-${isMagikPro ? 'blue' : 'emerald'}-200 focus:border-${isMagikPro ? 'blue' : 'emerald'}-500`
            }`}
          />
        </div>
        {errors.name && (
          <p className="text-sm text-red-500">{errors.name.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Email</label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            {...register('email')}
            type="email"
            placeholder="Enter your email"
            className={`w-full pl-10 text-black pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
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
            type={showPassword ? 'text' : 'password'}
            placeholder="Create a password"
            className={`w-full pl-10 pr-4 py-3 text-black border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
              errors.password 
                ? 'border-red-500 focus:ring-red-200' 
                : `border-gray-300 focus:ring-${isMagikPro ? 'blue' : 'emerald'}-200 focus:border-${isMagikPro ? 'blue' : 'emerald'}-500`
            }`}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {errors.password && (
          <p className="text-sm text-red-500">{errors.password.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Confirm Password</label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            {...register('confirmPassword')}
            type={showConfirmPassword ? 'text' : 'password'}
            placeholder="Confirm your password"
            className={`w-full pl-10 pr-4 py-3 text-black border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
              errors.confirmPassword 
                ? 'border-red-500 focus:ring-red-200' 
                : `border-gray-300 focus:ring-${isMagikPro ? 'blue' : 'emerald'}-200 focus:border-${isMagikPro ? 'blue' : 'emerald'}-500`
            }`}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
          >
            {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {errors.confirmPassword && (
          <p className="text-sm text-red-500">{errors.confirmPassword.message}</p>
        )}
      </div>

      <div className="flex items-start space-x-2">
        <input
          type="checkbox"
          className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          required
        />
        <span className="text-sm text-gray-600">
          I agree to the{' '}
          <Link href="/terms-conditions" className={isMagikPro ? 'text-blue-600' : 'text-emerald-600'}>Terms of Service</Link>
          {' '}and{' '}
          <Link href="/privacy-policy" className={isMagikPro ? 'text-blue-600' : 'text-emerald-600'}>Privacy Policy</Link>
        </span>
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
        {isLoading ? 'Creating account...' : 'Create Account'}
      </button>

      <p className="text-center text-sm text-gray-600">
        Already have an account?{' '}
        <button
          type="button"
          onClick={onToggle}
          className={`font-semibold ${
            isMagikPro ? 'text-blue-600 hover:text-blue-700' : 'text-emerald-600 hover:text-emerald-700'
          }`}
        >
          Sign in
        </button>
      </p>
    </form>
  );
}