import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactApi } from "../../lib/api/contact";
import {
    contactSchema,
    distributorSchema,
    callbackSchema,
    ContactFormValues,
    DistributorFormValues,
    CallbackFormValues
} from "../validations/contactSchema";

export function useContactForm(type: "contact" | "distributor" | "callback", brandId: string) {
    const [isLoading, setIsLoading] = useState(false);
    const [success, setSuccess] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    // Select the appropriate schema
    const schema = type === "contact"
        ? contactSchema
        : type === "distributor"
            ? distributorSchema
            : callbackSchema;

    const form = useForm<any>({
        resolver: zodResolver(schema),
        defaultValues: type === "contact"
            ? { name: "", email: "", phone: "", message: "" }
            : type === "distributor"
                ? { name: "", email: "", phone: "", city: "", state: "", businessName: "", businessType: "" }
                : { name: "", phone: "", message: "" }
    });

    const onSubmit = async (data: any) => {
        setIsLoading(true);
        setError(null);
        setSuccess(null);

        try {
            let response;

            if (type === "contact") {
                response = await contactApi.submitContact(data, brandId);
            } else if (type === "distributor") {
                response = await contactApi.submitDistributor(data, brandId);
            } else {
                response = await contactApi.requestCallback(data, brandId);
            }

            setSuccess(response.message);
            form.reset();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Something went wrong");
        } finally {
            setIsLoading(false);
        }
    };

    return {
        form,
        isLoading,
        success,
        error,
        onSubmit: form.handleSubmit(onSubmit),
        reset: () => {
            setError(null);
            setSuccess(null);
            form.reset();
        }
    };
}