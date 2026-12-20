import nodemailer from 'nodemailer';
import { z } from 'zod';

export const enquiryPayloadSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required.').max(120),
  email: z.string().trim().email('Please provide a valid email address.').max(160),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{7,20}$/, 'Please provide a valid telephone or mobile number.'),
  enquiryType: z.enum([
    'General Business Enquiry',
    'Project Information',
    'Business Partnership',
    'Other',
  ]),
  projectName: z.string().trim().max(120).optional(),
  message: z.string().trim().min(10, 'Please enter a brief message (minimum 10 characters).').max(3000),
  consent: z.literal(true, {
    errorMap: () => ({ message: 'Consent is required before submitting your enquiry.' }),
  }),
  website: z.string().optional(), // Honeypot field — must remain empty
});

export type EnquiryPayload = z.infer<typeof enquiryPayloadSchema>;

export interface EnquiryResponse {
  ok: boolean;
  code:
    | 'SENT'
    | 'VALIDATION_ERROR'
    | 'SPAM_REJECTED'
    | 'RATE_LIMITED'
    | 'SERVICE_UNCONFIGURED'
    | 'DELIVERY_FAILED';
  message: string;
  fieldErrors?: Record<string, string[] | undefined>;
  missingConfig?: string[];
}

// Simple in-memory IP rate limiter (best-effort protection against bursts)
const rateBuckets = new Map<string, { count: number; resetAt: number }>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;

function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const existing = rateBuckets.get(clientKey);
  if (!existing || now > existing.resetAt) {
    rateBuckets.set(clientKey, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (existing.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  existing.count += 1;
  return true;
}

const DEFAULT_ENQUIRY_RECIPIENT = 'ajshrey6@gmail.com';
const DEFAULT_SMTP_HOST = 'smtp.gmail.com';

function getMissingEmailConfig(): { provider: 'smtp' | 'resend'; missing: string[] } {
  const provider =
    process.env.ENQUIRY_EMAIL_PROVIDER?.toLowerCase() === 'resend' ? 'resend' : 'smtp';
  const missing: string[] = [];

  if (provider === 'resend') {
    if (!process.env.RESEND_API_KEY?.trim()) {
      missing.push('RESEND_API_KEY');
    }
    if (!process.env.ENQUIRY_FROM_EMAIL?.trim()) {
      missing.push('ENQUIRY_FROM_EMAIL');
    }
  } else {
    if (!process.env.SMTP_USER?.trim()) missing.push('SMTP_USER');
    if (!process.env.SMTP_PASS?.trim()) missing.push('SMTP_PASS');
  }

  return { provider, missing };
}

export function getEnquiryServiceStatus() {
  const { provider, missing } = getMissingEmailConfig();
  return {
    configured: missing.length === 0,
    provider,
    missingConfig: missing,
  };
}

function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export async function processEnquirySubmission(
  rawBody: unknown,
  clientIp = 'unknown'
): Promise<{ status: number; body: EnquiryResponse }> {
  if (!checkRateLimit(clientIp)) {
    return {
      status: 429,
      body: {
        ok: false,
        code: 'RATE_LIMITED',
        message: 'Too many enquiry attempts from this connection. Please wait a few minutes and try again.',
      },
    };
  }

  const parsed = enquiryPayloadSchema.safeParse(rawBody);
  if (!parsed.success) {
    return {
      status: 400,
      body: {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Please review the highlighted fields and try again.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
    };
  }

  const data = parsed.data;

  // Honeypot anti-spam check
  if (data.website && data.website.trim().length > 0) {
    return {
      status: 400,
      body: {
        ok: false,
        code: 'SPAM_REJECTED',
        message: 'Submission could not be verified.',
      },
    };
  }

  const { provider, missing } = getMissingEmailConfig();
  if (missing.length > 0) {
    return {
      status: 503,
      body: {
        ok: false,
        code: 'SERVICE_UNCONFIGURED',
        message:
          'Automated email delivery is not yet configured on this server. Please configure the required environment variables before enabling live submissions.',
        missingConfig: missing,
      },
    };
  }

  const recipient = process.env.ENQUIRY_RECIPIENT_EMAIL?.trim() || DEFAULT_ENQUIRY_RECIPIENT;
  const fromAddress =
    process.env.ENQUIRY_FROM_EMAIL?.trim() || process.env.SMTP_USER?.trim() || recipient;

  const subject = `[Jagrala Group Enquiry] ${data.enquiryType}${
    data.projectName ? ` — ${data.projectName}` : ''
  }`;

  const textBody = [
    `New Corporate Website Enquiry — Jagrala Group`,
    `--------------------------------------------------`,
    `Name:         ${data.fullName}`,
    `Email:        ${data.email}`,
    `Phone:        ${data.phone}`,
    `Enquiry Type: ${data.enquiryType}`,
    data.projectName ? `Project:      ${data.projectName}` : null,
    `Consent:      Confirmed`,
    ``,
    `Message:`,
    data.message,
  ]
    .filter(Boolean)
    .join('\n');

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #171A1B; max-width: 640px;">
      <h2 style="font-family: Georgia, serif; border-bottom: 1px solid #A58B65; padding-bottom: 8px;">
        Jagrala Group — Corporate Enquiry
      </h2>
      <table style="width: 100%; border-collapse: collapse; margin: 16px 0;">
        <tr><td style="padding: 6px 0; font-weight: bold; width: 140px;">Full Name</td><td>${escapeHtml(data.fullName)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Email</td><td>${escapeHtml(data.email)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Phone</td><td>${escapeHtml(data.phone)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Enquiry Type</td><td>${escapeHtml(data.enquiryType)}</td></tr>
        ${
          data.projectName
            ? `<tr><td style="padding: 6px 0; font-weight: bold;">Project</td><td>${escapeHtml(data.projectName)}</td></tr>`
            : ''
        }
      </table>
      <p style="font-weight: bold; margin-bottom: 6px;">Message:</p>
      <div style="background: #F2EFE8; padding: 14px; border-left: 3px solid #A58B65; white-space: pre-wrap;">${escapeHtml(data.message)}</div>
    </div>
  `;

  try {
    if (provider === 'resend') {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [recipient],
          reply_to: data.email,
          subject,
          text: textBody,
          html: htmlBody,
        }),
      });
      if (!res.ok) {
        throw new Error(`Resend API error (${res.status})`);
      }
    } else {
      const smtpHost = process.env.SMTP_HOST?.trim() || DEFAULT_SMTP_HOST;
      const port = Number(process.env.SMTP_PORT || '587');
      const secure = process.env.SMTP_SECURE === 'true' || port === 465;
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port,
        secure,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
      await transporter.sendMail({
        from: fromAddress,
        to: recipient,
        replyTo: data.email,
        subject,
        text: textBody,
        html: htmlBody,
      });
    }

    return {
      status: 200,
      body: {
        ok: true,
        code: 'SENT',
        message:
          'Thank you. Your enquiry has been received and transmitted to the Jagrala Group team.',
      },
    };
  } catch (err) {
    console.error('[enquiryHandler] Delivery failed:', err);
    return {
      status: 502,
      body: {
        ok: false,
        code: 'DELIVERY_FAILED',
        message:
          'We could not deliver your enquiry at this moment due to a mail-server error. Please try again later.',
      },
    };
  }
}
