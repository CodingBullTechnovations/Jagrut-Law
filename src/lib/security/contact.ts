import { z } from "zod";

export const contactEnquirySchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(7).max(20),
  email: z.string().trim().email().max(254),
  location: z.string().trim().min(2).max(120),
  legalCategory: z.string().trim().min(2).max(80),
  message: z.string().trim().min(10).max(1500),
  consent: z.literal(true)
});

export const contactRequestSchema = contactEnquirySchema.extend({
  website: z.string().trim().max(200).optional().default("")
});
