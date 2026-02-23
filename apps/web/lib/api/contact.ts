import axios from "axios";
import { ContactFormData, DistributorFormData, CallbackFormData, ContactFormResponse } from "../../types/contact";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export const contactApi = {
    // Submit contact form
    submitContact: async (data: ContactFormData, brandId: string): Promise<ContactFormResponse> => {
        try {
            const response = await axios.post(`${API_BASE_URL}/contact`, {
                ...data,
                brandId,
                type: "contact"
            });
            return response.data;
        } catch (error) {
            if (axios.isAxiosError(error) && error.response) {
                throw new Error(error.response.data.message || "Failed to submit form");
            }
            throw new Error("Network error. Please try again.");
        }
    },

    // Submit distributor enquiry
    submitDistributor: async (data: DistributorFormData, brandId: string): Promise<ContactFormResponse> => {
        try {
            const response = await axios.post(`${API_BASE_URL}/distributor-enquiry`, {
                ...data,
                brandId,
                type: "distributor"
            });
            return response.data;
        } catch (error) {
            if (axios.isAxiosError(error) && error.response) {
                throw new Error(error.response.data.message || "Failed to submit form");
            }
            throw new Error("Network error. Please try again.");
        }
    },

    // Request callback
    requestCallback: async (data: CallbackFormData, brandId: string): Promise<ContactFormResponse> => {
        try {
            const response = await axios.post(`${API_BASE_URL}/callback`, {
                ...data,
                brandId,
                type: "callback"
            });
            return response.data;
        } catch (error) {
            if (axios.isAxiosError(error) && error.response) {
                throw new Error(error.response.data.message || "Failed to submit form");
            }
            throw new Error("Network error. Please try again.");
        }
    }
};