import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .min(4, "Minimalna długość imienia i nazwiska to 4 znaki")
    .max(64, "Maksymalna długość imienia i nazwiska to 64 znaki"),
  email: z
    .string()
    .email("Podaj prawidłowy adres e-mail")
    .min(4, "Podaj prawidłowy adres e-mail")
    .max(64, "Podaj prawidłowy adres e-mail"),
  phoneNumber: z
    .string()
    .optional()
    .refine(
      (val) =>
        /^(\+[0-9]{1,3})? ?[0-9]{3} ?[0-9]{3} ?[0-9]{3}$/.test(val ?? ""),
      "Podaj prawidłowy numer telefonu",
    ),
  topic: z
    .string()
    .max(128, "Maksymalna długość tematu to 128 znaków")
    .min(8, "Minimalna długość tematu to 8 znaków"),
  message: z
    .string()
    .max(512, "Maksymalna długość wiadomości to 1024 znaki")
    .min(16, "Minimalna długość wiadomości to 16 znaków"),
  checkbox: z
    .boolean()
    .refine(
      (val) => val,
      "Żeby kontynuować zaznacz zgodę na przetwarzanie danych",
    ),
  captcha: z.string(),
});
