'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { Send, Leaf, AlertCircle, Sparkles } from 'lucide-react';
import { useContactForm } from '../../lib/hooks/useContactForm';
import FormInput from '../forms/FormInput';
import FormTextarea from '../forms/FormTextarea';
import SuccessModal from './SuccessModal';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().regex(/^[0-9]{10}$/, 'Please enter a valid 10-digit number'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

interface ContactFormProps {
  brandId: string;
  theme: any;
  isMagikPro: boolean;
}

export default function ContactForm({ brandId, theme, isMagikPro }: ContactFormProps) {
  const [charCount, setCharCount] = useState(0);
  const { form, isLoading, success, error, onSubmit, reset } = useContactForm("contact", brandId);
  const { register, handleSubmit, watch, formState: { errors } } = form;
  const message = watch('message', '');
  const brandColor = isMagikPro ? '#2563EB' : '#059669';

  const getErrorMessage = (error: any): string | undefined => {
    if (!error) return undefined;
    if (typeof error === 'string') return error;
    if (error.message) return error.message;
    return undefined;
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Form Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-gradient-to-r from-green-100 to-emerald-100 rounded-xl">
            <Leaf size={24} className="text-green-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Send us a Message</h2>
            <p className="text-sm text-gray-500">We'd love to hear from you</p>
          </div>
        </div>

        {/* Name & Email Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormInput
            label="Your Name"
            name="name"
            register={register}
            error={errors.name}
            required
            placeholder="John Doe"
          />

          <FormInput
            label="Email"
            name="email"
            type="email"
            register={register}
            error={errors.email}
            required
            placeholder="john@example.com"
          />
        </div>

        {/* Phone */}
        <FormInput
          label="Phone Number"
          name="phone"
          type="tel"
          register={register}
          error={errors.phone}
          required
          placeholder="9876543210"
        />

        {/* Subject */}
        <FormInput
          label="Subject"
          name="subject"
          register={register}
          error={errors.subject}
          required
          placeholder="What's this about?"
        />

        {/* Message */}
        <div>
          <FormTextarea
            label="Message"
            name="message"
            register={register}
            error={errors.message}
            required
            rows={5}
            placeholder="Tell us how we can help..."
          />
          <div className="flex justify-between mt-1">
            {errors.message ? (
              <p className="text-xs text-red-500">{getErrorMessage(errors.message)}</p>
            ) : (
              <p className="text-xs text-gray-400">Minimum 10 characters</p>
            )}
            <span className={`text-xs ${message.length >= 10 ? 'text-green-600' : 'text-gray-400'}`}>
              {message.length}/500
            </span>
          </div>
        </div>

        {/* Natural Promise Checkbox */}
        <div className="flex items-start gap-3 p-4 bg-green-50 rounded-xl border border-green-100">
          <input
            type="checkbox"
            id="promise"
            className="mt-1 w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
            required
          />
          <label htmlFor="promise" className="text-sm text-gray-600">
            I agree to receive updates about natural products and healthy living tips. 
            We promise no spam, just pure goodness. 🌿
          </label>
        </div>

        {/* Error Display */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3">
            <AlertCircle size={20} className="text-red-500 flex-shrink-0" />
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-4 px-6 bg-gradient-to-r from-green-600 to-green-500 text-white rounded-xl font-semibold hover:from-green-700 hover:to-green-600 transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-lg shadow-green-200"
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send size={18} />
              <span>Send Message</span>
              <Sparkles size={16} className="opacity-70" />
            </>
          )}
        </button>

        {/* Response Time Guarantee */}
        <p className="text-xs text-center text-gray-400 mt-4">
          🌱 We typically respond within 2-4 hours during business hours
        </p>
      </form>

      <SuccessModal
        isOpen={!!success}
        message={success || "Thank you for reaching out! We'll get back to you soon with natural goodness! 🌿"}
        onClose={reset}
        theme={theme}
      />
    </>
  );
}