"use server";

import { supabase } from "@/lib/supabase";

interface QuoteFormData {
    fullName: string;
    companyName?: string;
    phone: string;
    email: string;
    category: string;
    quantity: string;
    requirements?: string;
}

interface ContactFormData {
    fullName: string;
    phone: string;
    email: string;
    subject: string;
    message: string;
}

export async function submitQuote(formData: QuoteFormData) {
    const { error } = await supabase
        .from("quotes")
        .insert([
            {
                full_name: formData.fullName,
                company_name: formData.companyName,
                phone: formData.phone,
                email: formData.email,
                category: formData.category,
                quantity: formData.quantity,
                requirements: formData.requirements,
            },
        ]);

    if (error) {
        console.error("Error submitting quote:", error);
        return { success: false, error: error.message };
    }

    return { success: true };
}

export async function submitContact(formData: ContactFormData) {
    const { error } = await supabase
        .from("contact_inquiries")
        .insert([
            {
                full_name: formData.fullName,
                phone: formData.phone,
                email: formData.email,
                subject: formData.subject,
                message: formData.message,
            },
        ]);

    if (error) {
        console.error("Error submitting contact inquiry:", error);
        return { success: false, error: error.message };
    }

    return { success: true };
}
