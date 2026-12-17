# Diran Container Services

Corporate website for Diran Container Services (SMC-Private) Limited.

## Run locally

**Prerequisite:** Node.js

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and add your EmailJS service ID, template ID, and public key.
3. In the EmailJS template, keep **To Email** set to your receiving address and set **Reply To** to `{{email}}`. The form sends `title`, `name`, `email`, `time`, and `message` to match the template placeholders.
4. Start the development server with `npm run dev`.

The contact form sends inquiries to the recipient configured in the EmailJS template. Restart the dev server after changing `.env.local`. For production, add the same `VITE_EMAILJS_*` variables to your hosting provider's environment settings.
