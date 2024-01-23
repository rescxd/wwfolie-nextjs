"use server";

import { contactSchema } from "@/lib/contact-schema";
import axios from "axios";
import { z } from "zod";

import nodemailer from "nodemailer";

type Inputs = z.infer<typeof contactSchema>;

const verifyEndpoint =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_SENDER_HOST,
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_SENDER_LOGIN,
    pass: process.env.EMAIL_SENDER_PASSWORD,
  },
});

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
      await transporter.sendMail({
        from: `'"Kontakt ${data.email}'`,
        to: process.env.EMAIL_SENDER_LOGIN,
        subject: `Nowa wiadomość! - ${data.topic} - ${data.name}`,
        text:
          "" +
          "Imię i nazwisko:<br/>" +
          `${data.name}` +
          "<br/>" +
          "Email:<br/>" +
          `${data.email}` +
          "<br/>" +
          "Numer telefonu:<br/>" +
          `${data.phoneNumber || "Brak"}` +
          "<br/>" +
          "Temat:<br/>" +
          `${data.topic}` +
          "<br/>" +
          "Treść wiadomości:<br/>" +
          `${data.message}`,
        html:
          "<p>" +
          "<strong>Imię i nazwisko:</strong><br/>" +
          `${data.name}` +
          "</p><br/>" +
          "<p>" +
          "<strong>Email:</strong><br/>" +
          `${data.email}` +
          "</p><br/>" +
          "<p>" +
          "<strong>Numer telefonu:</strong><br/>" +
          `${data.phoneNumber || "Brak"}` +
          "</p><br/>" +
          "<p>" +
          "<strong>Temat:</strong><br/>" +
          `${data.topic}` +
          "</p><br/>" +
          "<p>" +
          "<strong>Treść wiadomości:</strong><br/>" +
          `${data.message}` +
          "</p>",
      });

      return { success: true, error: null };
    }

    return { success: false, error: "captcha_err" };
  }

  return { success: false, error: "validate_err" };
};

export default SendEmail;
