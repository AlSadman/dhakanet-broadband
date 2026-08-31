import { z } from "zod";

export const connectionSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  phone: z
    .string()
    .min(11, "Phone number must be at least 11 digits")
    .regex(/^(\+?880|0)?1[3-9]\d{8}$/, "Please enter a valid Bangladesh mobile number"),
  email: z.string().email("Please enter a valid email address"),
  city: z.string().min(1, "Please select your city"),
  area: z.string().min(1, "Please select your area"),
  packageId: z.string().min(1, "Please select an internet package"),
  fullAddress: z.string().min(5, "Please enter your full address, building/flat details"),
  note: z.string().optional(),
});

export type ConnectionFormValues = z.infer<typeof connectionSchema>;

export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z
    .string()
    .min(11, "Phone number must be at least 11 digits")
    .regex(/^(\+?880|0)?1[3-9]\d{8}$/, "Please enter a valid mobile number"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters long"),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
