export type ContactFormData = {
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
  companyWebsite?: string;
};

export type ContactFormErrors = Partial<
  Record<keyof Omit<ContactFormData, "companyWebsite">, string>
>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(
  data: ContactFormData,
): ContactFormErrors | null {
  const errors: ContactFormErrors = {};

  if (!data.name.trim()) {
    errors.name = "Name is required.";
  }

  if (!data.email.trim()) {
    errors.email = "Email is required.";
  } else if (!EMAIL_PATTERN.test(data.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!data.message.trim()) {
    errors.message = "Message is required.";
  }

  return Object.keys(errors).length > 0 ? errors : null;
}

export function isHoneypotTriggered(data: ContactFormData): boolean {
  return Boolean(data.companyWebsite?.trim());
}
