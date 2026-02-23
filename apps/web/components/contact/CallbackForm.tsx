"use client";

import { useContactForm } from "../../lib/hooks/useContactForm";
import FormInput from "../../components/forms/FormInput";
import FormTextarea from "../../components/forms/FormTextarea";
import SuccessModal from "./SuccessModal";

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
          placeholder="Enter your 10-digit phone number"
        />

        <FormTextarea
          label="Message (Optional)"
          name="message"
          register={register}
          error={errors.message}
          placeholder="Tell us briefly why you'd like us to call you"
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
          className={`w-full py-3 px-6 rounded-lg text-white font-semibold transition-all ${
            isMagikPro
              ? "bg-blue-600 hover:bg-blue-700"
              : "bg-emerald-600 hover:bg-emerald-700"
          } ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          {isLoading ? "Requesting..." : "Request Callback"}
        </button>

        <p className="text-xs text-gray-500 text-center mt-4">
          We'll call you back within 24 hours during business hours.
        </p>
      </form>

      <SuccessModal
        isOpen={!!success}
        message={success || ""}
        onClose={reset}
        theme={theme}
      />
    </>
  );
}
