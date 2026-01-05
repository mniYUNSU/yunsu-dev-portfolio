"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { SectionTitle } from "@/components/ui/section-title";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { useLocale } from "@/context/locale-context";
import { sectionMotion } from "@/styles/animations";

const FORMSPREE_ENDPOINT =
  process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ??
  "https://formspree.io/f/yourFormId";

type ContactFormValues = {
  name: string;
  email: string;
  message: string;
  honeypot?: string;
};

export function ContactSection() {
  const { toast } = useToast();
  const { translations } = useLocale();
  const contactCopy = translations.contact;
  const contactFormCopy = contactCopy.form;
  const contactSchema = useMemo(
    () =>
      z.object({
        name: z.string().min(1, contactFormCopy.errors.nameRequired),
        email: z.string().email(contactFormCopy.errors.emailInvalid),
        message: z
          .string()
          .min(10, contactFormCopy.errors.messageMin),
        honeypot: z.string().max(0).optional(),
      }),
    [
      contactFormCopy.errors.emailInvalid,
      contactFormCopy.errors.messageMin,
      contactFormCopy.errors.nameRequired,
    ],
  );
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    defaultValues: { name: "", email: "", message: "", honeypot: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      parsed.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof ContactFormValues | undefined;
        if (!field) return;
        setError(field, { type: "manual", message: issue.message });
      });
      return;
    }

    // Honeypot triggered
    if (parsed.data.honeypot) {
      toast({
        variant: "destructive",
        title: contactFormCopy.honeypot.title,
        description: contactFormCopy.honeypot.description,
      });
      return;
    }

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: parsed.data.name,
          email: parsed.data.email,
          message: parsed.data.message,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(
          data?.message ?? contactFormCopy.error.description,
        );
      }

      toast({
        title: contactFormCopy.success.title,
        description: contactFormCopy.success.description,
      });
      reset();
    } catch (error) {
      toast({
        variant: "destructive",
        title: contactFormCopy.error.title,
        description:
          error instanceof Error
            ? error.message
            : contactFormCopy.error.description,
      });
    }
  });

  const errorText = (field: keyof ContactFormValues) => errors[field]?.message;

  return (
    <motion.section
      id="contact"
      className="mx-auto grid w-full max-w-[1200px] gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1fr_1fr]"
      {...sectionMotion}
    >
      <div className="space-y-6">
        <SectionTitle>{translations.sections.contact.title}</SectionTitle>
        <p className="text-base leading-relaxed text-neutral-500 md:text-lg dark:text-neutral-400">
          {contactCopy.intro} {contactCopy.emailPrompt}{" "}
          <a
            href="mailto:hello@yunsu.dev"
            className="text-brand font-semibold underline-offset-4 hover:underline"
          >
            {contactCopy.emailLinkLabel}
          </a>
        </p>
      </div>

      <Card className="p-8">
        <form className="space-y-6" onSubmit={onSubmit} noValidate>
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="company">{contactFormCopy.labels.company}</label>
            <input
              id="company"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              {...register("honeypot")}
            />
          </div>

          <fieldset className="space-y-2">
            <label
              className="text-foreground text-sm font-semibold"
              htmlFor="name"
            >
              {contactFormCopy.labels.name}
            </label>
            <input
              id="name"
              type="text"
              autoComplete="name"
              {...register("name")}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              className="border-border/60 bg-background/70 text-foreground focus:border-brand focus:ring-brand/70 w-full rounded-xl border px-4 py-2 text-sm transition outline-none focus:ring-1"
              placeholder={contactFormCopy.placeholders.name}
              disabled={isSubmitting}
            />
            {errorText("name") ? (
              <p
                id="name-error"
                role="status"
                className="text-brand text-xs font-medium"
              >
                {errorText("name")}
              </p>
            ) : null}
          </fieldset>

          <fieldset className="space-y-2">
            <label
              className="text-foreground text-sm font-semibold"
              htmlFor="email"
            >
              {contactFormCopy.labels.email}
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              {...register("email")}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              className="border-border/60 bg-background/70 text-foreground focus:border-brand focus:ring-brand/70 w-full rounded-xl border px-4 py-2 text-sm transition outline-none focus:ring-1"
              placeholder={contactFormCopy.placeholders.email}
              disabled={isSubmitting}
            />
            {errorText("email") ? (
              <p
                id="email-error"
                role="status"
                className="text-brand text-xs font-medium"
              >
                {errorText("email")}
              </p>
            ) : null}
          </fieldset>

          <fieldset className="space-y-2">
            <label
              className="text-foreground text-sm font-semibold"
              htmlFor="message"
            >
              {contactFormCopy.labels.message}
            </label>
            <textarea
              id="message"
              rows={4}
              {...register("message")}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
              className="border-border/60 bg-background/70 text-foreground focus:border-brand focus:ring-brand/70 w-full rounded-xl border px-4 py-2 text-sm transition outline-none focus:ring-1"
              placeholder={contactFormCopy.placeholders.message}
              disabled={isSubmitting}
            />
            {errorText("message") ? (
              <p
                id="message-error"
                role="status"
                className="text-brand text-xs font-medium"
              >
                {errorText("message")}
              </p>
            ) : null}
          </fieldset>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? translations.contact.submitting : translations.contact.submitCta}
          </Button>
        </form>
      </Card>
    </motion.section>
  );
}
