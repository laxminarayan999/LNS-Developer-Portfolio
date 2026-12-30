import emailjs from '@emailjs/browser';
import { personalInfo } from '../data/personalInfo.js';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export const isEmailConfigured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

export function validateContactForm({ name, email, subject, message, website }) {
  const errors = {};

  if (website && website.trim() !== '') {
    errors.website = 'Spam detected. Please leave this field empty.';
  }
  if (!name || name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  } else if (name.trim().length > 100) {
    errors.name = 'Name must be under 100 characters.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!email || !emailPattern.test(email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!subject || subject.trim().length < 3) {
    errors.subject = 'Please enter a subject (at least 3 characters).';
  } else if (subject.trim().length > 150) {
    errors.subject = 'Subject must be under 150 characters.';
  }

  if (!message || message.trim().length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  } else if (message.trim().length > 3000) {
    errors.message = 'Message must be under 3000 characters.';
  }

  return errors;
}

/**
 * Sends the form through EmailJS when configured.
 * EmailJS template should use: {{from_name}}, {{from_email}}, {{subject}},
 * {{message}}, {{to_email}}, {{reply_to}}.
 */
export async function sendContactEmail(form) {
  const errors = validateContactForm(form);
  if (Object.keys(errors).length > 0) {
    throw new Error(Object.values(errors)[0]);
  }

  if (!isEmailConfigured) {
    throw new Error(
      'EmailJS is not configured yet. Add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY to .env (see .env.example), or email directly at ' +
        personalInfo.email
    );
  }

  return emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    {
      from_name: form.name.trim(),
      from_email: form.email.trim(),
      reply_to: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
      to_email: personalInfo.email,
    },
    { publicKey: PUBLIC_KEY }
  );
}
