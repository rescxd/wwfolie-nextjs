import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(4).max(64),
  email: z.string().email().min(4).max(64),
  phoneNumber: z.string().min(9).max(32).optional().or(z.literal("")),
  topic: z.string().max(128).min(8),
  message: z.string().max(512).min(16),
  checkbox: z.boolean().refine((val) => val),
  captcha: z.string(),
});
