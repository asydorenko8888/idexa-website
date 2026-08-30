"use client";

import { useState, type FormEvent } from "react";
import { company } from "@/data/company";
import {
  isHoneypotTriggered,
  validateContactForm,
  type ContactFormData,
  type ContactFormErrors,
} from "@/lib/contact";
import { cn } from "@/lib/utils";

type FormStatus = "idle" | "loading" | "success" | "error";

const initialFormData: ContactFormData = {
  name: "",
  email: "",
  company: "",
  subject: "",
  message: "",
  companyWebsite: "",
};

const fieldClassName =
  "w-full border border-border bg-background-elevated px-3.5 py-2.5 text-[0.9375rem] text-foreground placeholder:text-foreground-subtle/70 transition-colors focus:border-border-strong focus:outline-none";

const labelClassName =
  "mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-foreground-subtle";

export function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function updateField<K extends keyof ContactFormData>(
    field: K,
    value: ContactFormData[K],
  ) {
    setFormData((current) => ({ ...current, [field]: value }));
    if (errors[field as keyof ContactFormErrors]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field as keyof ContactFormErrors];
        return next;
      });
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validateContactForm(formData);
    if (validationErrors) {
      setErrors(validationErrors);
      setStatus("idle");
      setErrorMessage("");
      return;
    }

    if (isHoneypotTriggered(formData)) {
      setStatus("success");
      setErrors({});
      setErrorMessage("");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(
          payload?.error ??
            "We could not send your inquiry. Please try again or email us directly.",
        );
      }

      setStatus("success");
      setFormData(initialFormData);
      setErrors({});
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "We could not send your inquiry. Please try again or email us directly.",
      );
    }
  }

  if (status === "success") {
    return (
      <div
        id="contact-form"
        className="border border-border bg-background-elevated px-4 py-5 sm:px-5 sm:py-6"
        role="status"
        aria-live="polite"
      >
        <p className="font-serif text-lg text-foreground sm:text-xl">
          Thank you for your inquiry.
        </p>
        <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
          Your message has been received. We will respond to your inquiry as
          soon as possible.
        </p>
        <p className="mt-4 text-sm text-foreground-subtle">
          For general inquiries:{" "}
          <a
            href={`mailto:${company.email}`}
            className="text-accent underline-offset-4 hover:underline"
          >
            {company.email}
          </a>
        </p>
      </div>
    );
  }

  return (
    <form
      id="contact-form"
      onSubmit={handleSubmit}
      noValidate
      className="border border-border bg-background-elevated px-4 py-5 sm:px-5 sm:py-6"
    >
      <div
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
        aria-hidden
      >
        <label htmlFor="companyWebsite">Company website</label>
        <input
          id="companyWebsite"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.companyWebsite}
          onChange={(event) =>
            updateField("companyWebsite", event.target.value)
          }
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClassName}>
            Name <span className="text-foreground-subtle">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={formData.name}
            onChange={(event) => updateField("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={cn(
              fieldClassName,
              errors.name && "border-border-strong",
            )}
          />
          {errors.name ? (
            <p id="name-error" className="mt-1.5 text-xs text-foreground-muted">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="email" className={labelClassName}>
            Email <span className="text-foreground-subtle">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={formData.email}
            onChange={(event) => updateField("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={cn(
              fieldClassName,
              errors.email && "border-border-strong",
            )}
          />
          {errors.email ? (
            <p id="email-error" className="mt-1.5 text-xs text-foreground-muted">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="company" className={labelClassName}>
            Company / Organization
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            value={formData.company}
            onChange={(event) => updateField("company", event.target.value)}
            className={fieldClassName}
          />
        </div>

        <div>
          <label htmlFor="subject" className={labelClassName}>
            Subject
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            value={formData.subject}
            onChange={(event) => updateField("subject", event.target.value)}
            className={fieldClassName}
          />
        </div>

        <div className="md:col-span-2">
          <label htmlFor="message" className={labelClassName}>
            Message <span className="text-foreground-subtle">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            value={formData.message}
            onChange={(event) => updateField("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={cn(
              fieldClassName,
              "resize-y",
              errors.message && "border-border-strong",
            )}
          />
          {errors.message ? (
            <p
              id="message-error"
              className="mt-1.5 text-xs text-foreground-muted"
            >
              {errors.message}
            </p>
          ) : null}
        </div>
      </div>

      {status === "error" ? (
        <p
          className="mt-4 text-sm text-foreground-muted"
          role="alert"
          aria-live="assertive"
        >
          {errorMessage}
        </p>
      ) : null}

      <div className="mt-5">
        <button
          type="submit"
          disabled={status === "loading"}
          aria-busy={status === "loading"}
          className="inline-flex w-full items-center justify-center bg-accent px-6 py-3 text-sm font-medium tracking-wide text-background-elevated transition-colors duration-200 hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {status === "loading" ? "Sending..." : "Send Inquiry"}
        </button>
      </div>

      <p className="mt-4 text-sm text-foreground-subtle">
        For general inquiries:{" "}
        <a
          href={`mailto:${company.email}`}
          className="text-accent underline-offset-4 hover:underline"
        >
          {company.email}
        </a>
      </p>
    </form>
  );
}
