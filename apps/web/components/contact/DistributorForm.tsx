"use client";

import { useContactForm } from "../../lib/hooks/useContactForm";
import FormInput from "../../components/forms/FormInput";
import FormSelect from "../../components/forms/FormSelect";
import FormTextarea from "../../components/forms/FormTextarea";
import SuccessModal from "./SuccessModal";
import { BUSINESS_TYPES } from "../../types/contact";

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
            label="Business Name"
            name="businessName"
            register={register}
            error={errors.businessName}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormInput
            label="City"
            name="city"
            register={register}
            error={errors.city}
            required
          />

          <FormInput
            label="State"
            name="state"
            register={register}
            error={errors.state}
            required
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
          />
        </div>

        <FormInput
          label="Existing Brands (Comma separated)"
          name="existingBrands"
          register={register}
          error={errors.existingBrands}
          placeholder="e.g., Brand1, Brand2, Brand3"
        />

        <FormTextarea
          label="Additional Message (Optional)"
          name="message"
          register={register}
          error={errors.message}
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
          {isLoading ? "Submitting..." : "Submit Enquiry"}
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
