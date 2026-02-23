import { z } from "zod";

export const contactSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    phone: z.string().min(10, "Phone number must be at least 10 digits"),
    city: z.string().optional(),
    state: z.string().optional(),
    country: z.string().optional(),
    pincode: z.string().optional(),
    message: z.string().min(10, "Message must be at least 10 characters"),
});

export const distributorSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    phone: z.string().min(10, "Phone number must be at least 10 digits"),
    city: z.string().min(2, "City is required"),
    state: z.string().min(2, "State is required"),
    businessName: z.string().min(2, "Business name is required"),
    businessType: z.string().min(2, "Business type is required"),
    annualTurnover: z.string().optional(),
    existingBrands: z.string().optional(),
    message: z.string().optional(),
});

export const callbackSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    phone: z.string().min(10, "Phone number must be at least 10 digits"),
    message: z.string().optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
export type DistributorFormValues = z.infer<typeof distributorSchema>;
export type CallbackFormValues = z.infer<typeof callbackSchema>;