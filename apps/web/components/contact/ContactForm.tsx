"use client";

import { useContactForm } from "../../lib/hooks/useContactForm";
import FormInput from "../../components/forms/FormInput";
import FormTextarea from "../../components/forms/FormTextarea";
import SuccessModal from "./SuccessModal";

interface ContactFormProps {
  brandId: string;
  theme: any;
}

export default function ContactForm({ brandId, theme }: ContactFormProps) {
  const { form, isLoading, success, error, onSubmit, reset } = useContactForm(
    "contact",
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormInput
            label="Full Name"
            name="name"
            register={register}
            error={errors.name}
            required
          />

          <FormInput
            label="Email"
            name="email"
            type="email"
            register={register}
            error={errors.email}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormInput
            label="Phone"
            name="phone"
            type="tel"
            register={register}
            error={errors.phone}
            required
          />

          <FormInput
            label="City"
            name="city"
            register={register}
            error={errors.city}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormInput
            label="State"
            name="state"
            register={register}
            error={errors.state}
          />

          <FormInput
            label="Pincode"
            name="pincode"
            register={register}
            error={errors.pincode}
          />
        </div>

        <FormTextarea
          label="Message"
          name="message"
          register={register}
          error={errors.message}
          required
          rows={5}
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
          {isLoading ? "Sending..." : "Send Message"}
        </button>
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
