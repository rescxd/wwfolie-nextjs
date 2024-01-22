"use server";

import { contactSchema } from "@/lib/contact-schema";
import axios from "axios";
import { z } from "zod";

type Inputs = z.infer<typeof contactSchema>;

const verifyEndpoint =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

const SendEmail = async (data: Inputs) => {
  const validation = contactSchema.safeParse(data);

  if (validation.success) {
    const res = await axios.post(
      verifyEndpoint,
      `secret=${encodeURIComponent(process.env.TURNSTILE_SECRET_KEY as string)}&response=${encodeURIComponent(validation.data.captcha)}`,
      {
        headers: {
          "content-type": "application/x-www-form-urlencoded",
        },
      },
    );
    if (res.data.success) {
      return { success: true };
    }

    return { success: false, errors: "Nie udało się zweryfikować reCAPTCHA" };
  }

  return { success: false, errors: validation.error.format() };
};

export default SendEmail;
