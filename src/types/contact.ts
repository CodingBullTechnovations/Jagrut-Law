import type { z } from "zod";
import { contactEnquirySchema } from "@/lib/security/contact";

export type ContactEnquiryInput = z.infer<typeof contactEnquirySchema>;
