import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(4).max(64),
  email: z.string().email().min(4).max(64),
  phoneNumber: z
    .string()
    .optional()
    .refine((val) =>
      /^(\+[0-9]{1,3})? ?[0-9]{3} ?[0-9]{3} ?[0-9]{3}$/.test(val ?? ""),
    ),
  topic: z.string().max(128).min(8),
  message: z.string().max(512).min(16),
  checkbox: z.boolean().refine((val) => val),
  captcha: z.string(),
});
