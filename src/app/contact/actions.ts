"use server";

import { z } from "zod";

const formSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

type FormState = {
  success?: string;
  error?: string;
};

export async function submitContactForm(data: {
  name: string;
  email: string;
  message: string;
}): Promise<FormState> {
  const validatedFields = formSchema.safeParse(data);

  if (!validatedFields.success) {
    return {
      error: "Invalid data provided. Please check your inputs and try again.",
    };
  }
  
  // Here you would implement the email sending logic, e.g., using Firebase Functions, Resend, or Nodemailer.
  // For this example, we'll just log the data and simulate a successful submission.
  
  console.log("New contact form submission received:");
  console.log("Name:", validatedFields.data.name);
  console.log("Email:", validatedFields.data.email);
  console.log("Message:", validatedFields.data.message);

  try {
    // Simulate network delay for sending email
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // In a real application, you would check the response from your email service.
    // if (!emailSentSuccessfully) {
    //   return { error: "Failed to send message. Please try again later." };
    // }

    return { success: "Thank you for your message! I will get back to you soon." };
  } catch (e) {
    console.error("Error submitting contact form:", e);
    return { error: "An unexpected error occurred. Please try again later." };
  }
}
