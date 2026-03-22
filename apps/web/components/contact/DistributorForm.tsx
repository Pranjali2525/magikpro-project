// components/contact/DistributorForm.tsx
"use client";

import { useContactForm } from "../../lib/hooks/useContactForm";
import FormInput from "../../components/forms/FormInput";
import FormSelect from "../../components/forms/FormSelect";
import FormTextarea from "../../components/forms/FormTextarea";
import SuccessModal from "./SuccessModal";
import { BUSINESS_TYPES } from "../../types/contact";
import { Leaf, Sparkles } from "lucide-react";

interface DistributorFormProps {
  brandId: string;
  theme: any;
}

export default function DistributorForm({
  brandId,
  theme,
}: DistributorFormProps) {
  const { form, isLoading, success, error, onSubmit, reset } = useContactForm(
    "distributor",
    brandId,
  );
  const {
    register,
    formState: { errors },
  } = form;
  const isMagikPro = theme.name === "magikpro";
  const brandColor = isMagikPro ? "#2563EB" : "#059669";

  const businessTypeOptions = BUSINESS_TYPES.map((type) => ({
    value: type,
    label: type.charAt(0).toUpperCase() + type.slice(1),
  }));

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
            placeholder="Enter your full name"
          />

          <FormInput
            label="Email"
            name="email"
            type="email"
            register={register}
            error={errors.email}
            required
            placeholder="your@email.com"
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
            placeholder="10-digit mobile number"
          />

          <FormInput
            label="Business Name"
            name="businessName"
            register={register}
            error={errors.businessName}
            required
            placeholder="Your business name"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormInput
            label="City"
            name="city"
            register={register}
            error={errors.city}
            required
            placeholder="Your city"
          />

          <FormInput
            label="State"
            name="state"
            register={register}
            error={errors.state}
            required
            placeholder="Your state"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormSelect
            label="Business Type"
            name="businessType"
            options={businessTypeOptions}
            register={register}
            error={errors.businessType}
            required
          />

          <FormInput
            label="Annual Turnover (Optional)"
            name="annualTurnover"
            register={register}
            error={errors.annualTurnover}
            placeholder="e.g., 10-25 Lakhs"
          />
        </div>

        <FormInput
          label="Existing Brands (Comma separated)"
          name="existingBrands"
          register={register}
          error={errors.existingBrands}
          placeholder="e.g., Brand1, Brand2"
        />

        <FormTextarea
          label="Additional Message (Optional)"
          name="message"
          register={register}
          error={errors.message}
          rows={3}
          placeholder="Tell us why you're interested in partnering with us..."
        />

        {/* Natural Promise Note */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-100">
          <div className="flex items-start gap-3">
            <Leaf size={18} className="text-green-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-gray-800">Our Promise</p>
              <p className="text-xs text-gray-600 mt-1">
                As a distributor, you'll be representing products that are 100% natural, 
                preservative-free, and crafted with care. We support our partners with 
                training and marketing resources.
              </p>
            </div>
          </div>
        </div>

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
              ? "bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600"
              : "bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600"
          } ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Submitting...</span>
            </>
          ) : (
            <>
              <Sparkles size={18} />
              <span>Submit Enquiry</span>
              <Leaf size={16} className="opacity-70" />
            </>
          )}
        </button>

        <p className="text-xs text-center text-gray-400">
          We'll review your application and get back to you within 2-3 business days.
        </p>
      </form>

      <SuccessModal
        isOpen={!!success}
        message={success || "Thank you for your interest! Our team will contact you soon to discuss partnership opportunities. 🌿"}
        onClose={reset}
        theme={theme}
      />
    </>
  );
}