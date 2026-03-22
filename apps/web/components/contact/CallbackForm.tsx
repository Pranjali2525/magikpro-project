// components/contact/CallbackForm.tsx
"use client";

import { useContactForm } from "../../lib/hooks/useContactForm";
import FormInput from "../../components/forms/FormInput";
import FormTextarea from "../../components/forms/FormTextarea";
import SuccessModal from "./SuccessModal";
import { PhoneCall, Clock, Sparkles } from "lucide-react";

interface CallbackFormProps {
  brandId: string;
  theme: any;
}

export default function CallbackForm({ brandId, theme }: CallbackFormProps) {
  const { form, isLoading, success, error, onSubmit, reset } = useContactForm(
    "callback",
    brandId,
  );
  const {
    register,
    formState: { errors },
  } = form;
  const isMagikPro = theme.name === "magikpro";
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const brandColor = isMagikPro ? "#2563EB" : "#059669";

  return (
    <>
      <form onSubmit={onSubmit} className="space-y-6">
        <FormInput
          label="Full Name"
          name="name"
          register={register}
          error={errors.name}
          required
          placeholder="Enter your full name"
        />

        <FormInput
          label="Phone Number"
          name="phone"
          type="tel"
          register={register}
          error={errors.phone}
          required
          placeholder="10-digit mobile number"
        />

        <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
          <div className="flex items-start gap-3">
            <Clock size={18} className="text-blue-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-gray-800">Best Time to Call</p>
              <p className="text-xs text-gray-500 mt-1">
                We will call you between <span className="font-medium">10:00 AM - 7:00 PM</span>, Monday to Saturday.
                If you'd prefer a specific time, please mention in the message below.
              </p>
            </div>
          </div>
        </div>

        <FormTextarea
          label="Message (Optional)"
          name="message"
          register={register}
          error={errors.message}
          placeholder="Tell us briefly why you'd like us to call you, or specify a preferred time..."
          rows={3}
        />

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-4 px-6 rounded-xl text-white font-semibold transition-all transform hover:scale-[1.02] shadow-lg flex items-center justify-center gap-2 ${
            isMagikPro
              ? "bg-linear-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600"
              : "bg-linear-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600"
          } ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Requesting...</span>
            </>
          ) : (
            <>
              <PhoneCall size={18} />
              <span>Request Callback</span>
              <Sparkles size={16} className="opacity-70" />
            </>
          )}
        </button>

        <p className="text-xs text-center text-gray-400 mt-4">
          We'll call you back within 24 hours during business hours.
        </p>
      </form>

      <SuccessModal
        isOpen={!!success}
        message={success || "Great! We'll call you back soon. Our wellness experts are excited to connect with you! 🌿"}
        onClose={reset}
        theme={theme}
      />
    </>
  );
}