"use client";

import SendEmail from "@/actions/contact";
import { contactSchema } from "@/lib/contact-schema";
import { useTranslations } from "next-intl";
import { useState, useTransition } from "react";
import { SubmitHandler, useForm } from "react-hook-form";

import Turnstile, { useTurnstile } from "react-turnstile";

import { z } from "zod";

type Inputs = z.infer<typeof contactSchema>;

const ContactForm: React.FC = () => {
  const turnstile = useTurnstile();

  const t = useTranslations("Contact-page");

  const [isPending, setIsPending] = useTransition();
  const [sendEmail, setSendEmail] = useState<null | {
    message: string;
    success: boolean;
  }>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Inputs>();

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    setIsPending(() => {
      SendEmail(data)
        .then((sendEmail) => {
          if (sendEmail.success) {
            setSendEmail({
              message: t("success-sent"),
              success: true,
            });
            reset();
          } else {
            if (sendEmail.error == "captcha_err") {
              setSendEmail({
                message: t("captcha-error"),
                success: false,
              });
            } else {
              setSendEmail({
                message: t("error-sent"),
                success: false,
              });
            }
          }
        })
        .catch((error) => {
          setSendEmail({
            message: t("error-sent"),
            success: false,
          });
        })
        .finally(() => {
          turnstile.reset();
        });
    });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white lg:rounded-3xl lg:p-8 lg:shadow-[0px_4px_25px_0px_rgba(32,_36,_48,_0.10)]"
    >
      <div className="grid gap-[15px]">
        <input
          {...register("name", {
            required: t("name-and-surname-required"),
            maxLength: {
              value: 64,
              message: t("name-and-surname-max"),
            },
            minLength: {
              value: 4,
              message: t("name-and-surname-min"),
            },
          })}
          type="text"
          id="fullName"
          placeholder={t("name-and-surname")}
          className={`mt-2 block w-full rounded-[5px] border border-[#1C1C1C]/20 placeholder:text-sm placeholder:font-medium placeholder:text-[#1C1C1C]/70 placeholder:lg:text-base ${errors.name ? "border-[#FF2626] text-[#FF2626]" : ""} p-5 lg:p-7`}
        />
        {errors.name && (
          <span className="text-xs text-red-500 lg:text-sm">
            {errors.name.message}
          </span>
        )}
        <input
          {...register("email", {
            required: t("email-required"),
            maxLength: {
              value: 64,
              message: t("email-max"),
            },
            minLength: {
              value: 4,
              message: t("email-min"),
            },
            pattern: {
              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
              message: t("email-invalid"),
            },
          })}
          type="email"
          id="email"
          placeholder={t("email")}
          className={`mt-2 block w-full rounded-[5px] border border-[#1C1C1C]/20 placeholder:text-sm placeholder:font-medium placeholder:text-[#1C1C1C]/70 placeholder:lg:text-base ${errors.email ? "border-[#FF2626] text-[#FF2626]" : ""} p-5 lg:p-7`}
        />
        {errors.email && (
          <span className="text-xs text-red-500 lg:text-sm">
            {errors.email.message}
          </span>
        )}
        <input
          {...register("phoneNumber", {
            minLength: {
              value: 9,
              message: "min 9",
            },
            maxLength: {
              value: 32,
              message: "max 32",
            },
          })}
          type="tel"
          id="phoneNumber"
          placeholder={t("phone")}
          className={`mt-2 block w-full rounded-[5px] border border-[#1C1C1C]/20 placeholder:text-sm placeholder:font-medium placeholder:text-[#1C1C1C]/70 placeholder:lg:text-base ${errors.phoneNumber ? "border-[#FF2626] text-[#FF2626]" : ""} p-5 lg:p-7`}
        />
        {errors.phoneNumber && (
          <span className="text-xs text-red-500 lg:text-sm">
            {errors.phoneNumber.message}
          </span>
        )}
        <input
          {...register("topic", {
            required: t("topic-required"),
            maxLength: {
              value: 128,
              message: t("topic-max"),
            },
            minLength: {
              value: 8,
              message: t("topic-min"),
            },
          })}
          type="text"
          id="topic"
          placeholder={t("topic")}
          className={`mt-2 block w-full rounded-[5px] border border-[#1C1C1C]/20 placeholder:text-sm placeholder:font-medium placeholder:text-[#1C1C1C]/70 placeholder:lg:text-base ${errors.topic ? "border-[#FF2626] text-[#FF2626]" : ""} p-5 lg:p-7`}
        />
        {errors.topic && (
          <span className="text-xs text-red-500 lg:text-sm">
            {errors.topic.message}
          </span>
        )}
        <textarea
          {...register("message", {
            required: t("message-required"),
            maxLength: {
              value: 512,
              message: t("message-max"),
            },
            minLength: {
              value: 16,
              message: t("message-min"),
            },
          })}
          id="message"
          placeholder={t("message")}
          className={`mt-2 block w-full rounded-[5px] border border-[#1C1C1C]/20 placeholder:text-sm placeholder:font-medium placeholder:text-[#1C1C1C]/70 placeholder:lg:text-base ${errors.message ? "border-[#FF2626] text-[#FF2626]" : ""} p-5 lg:p-7`}
        />
        {errors.message && (
          <span className="text-xs text-red-500 lg:text-sm">
            {errors.message.message}
          </span>
        )}
        <div className="inline-flex items-start">
          <input
            {...register("checkbox", {
              required: t("privacy-policy-required"),
            })}
            type="checkbox"
            id="checkbox"
            className="mt-1 h-4 w-4"
          />
          <p className="medium ml-2 text-xs leading-5 text-[#1C1C1C]/50 lg:text-sm">
            {t("privacy-policy")}
          </p>
        </div>

        {errors.checkbox && (
          <span className="text-xs text-red-500 lg:text-sm">
            {errors.checkbox.message}
          </span>
        )}
      </div>

      <div className="mt-7 grid grid-rows-2 gap-9 lg:grid-cols-2 lg:grid-rows-none lg:gap-24">
        <Turnstile
          sitekey={`${process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}`}
          theme="light"
          onVerify={(token) => {
            register("captcha", { required: true, value: token });
          }}
          className="w-1/2"
        />
        <button
          disabled={isPending}
          className="flex w-full items-center justify-center rounded-[5px] bg-[#0066A8] px-5 py-6 text-[15px] font-semibold leading-6 text-[#FFFFFF] transition-all hover:bg-[#2C89C4] active:bg-[#005287] lg:px-9 lg:text-[18px]"
        >
          {isPending ? (
            <svg
              aria-hidden="true"
              className="h-8 w-8 animate-spin fill-[#014f83] text-gray-200"
              viewBox="0 0 100 101"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                fill="currentColor"
              />
              <path
                d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                fill="currentFill"
              />
            </svg>
          ) : (
            <span>{t("send")}</span>
          )}
        </button>
      </div>

      {sendEmail && (
        <p
          className={`text-sm ${sendEmail.success ? "text-green-400" : "text-red-500"} mt-4 w-full text-center lg:mt-1.5 lg:text-left`}
        >
          {sendEmail.message}
        </p>
      )}
    </form>
  );
};

export default ContactForm;
