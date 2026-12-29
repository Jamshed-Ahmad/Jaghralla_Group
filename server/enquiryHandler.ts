import { Resend } from 'resend';
import { z } from 'zod';

function stripControlChars(value: string, preserveNewlines = false): string {
  const cleaned = value.replace(
    preserveNewlines
      ? /[\u0000-\u0009\u000B\u000C\u000E-\u001F\u007F]/g
      : /[\u0000-\u001F\u007F]/g,
    ''
  );
  return preserveNewlines ? cleaned.replace(/\r\n?/g, '\n') : cleaned.replace(/\s+/g, ' ');
}

const singleLineString = (max: number, min = 0, minMsg?: string) =>
  z.preprocess(
    (val) => (typeof val === 'string' ? stripControlChars(val, false).trim() : val),
    min > 0 ? z.string().min(min, minMsg).max(max) : z.string().max(max)
  );

export const enquiryPayloadSchema = z.object({
  fullName: singleLineString(120, 2, 'Full name is required.'),
  email: z.preprocess(
    (val) => (typeof val === 'string' ? stripControlChars(val, false).trim().toLowerCase() : val),
    z.string().email('Please provide a valid email address.').max(160)
  ),
  phone: z.preprocess(
    (val) => (typeof val === 'string' ? stripControlChars(val, false).trim() : val),
    z
      .string()
      .regex(/^[+\d\s()-]{7,20}$/, 'Please provide a valid telephone or mobile number.')
      .refine((val) => {
        const digitCount = val.replace(/\D/g, '').length;
        return digitCount >= 7 && digitCount <= 15;
      }, 'Please provide a valid telephone or mobile number.')
  ),
  enquiryType: z.enum([
    'General Business Enquiry',
    'Project Information',
    'Business Partnership',
    'Other',
  ]),
  projectName: singleLineString(120).optional(),
  message: z.preprocess(
    (val) => (typeof val === 'string' ? stripControlChars(val, true).trim() : val),
    z.string().min(10, 'Please enter a brief message (minimum 10 characters).').max(3000)
  ),
  consent: z.literal(true, {
    errorMap: () => ({ message: 'Consent is required before submitting your enquiry.' }),
  }),
  website: z.string().max(200).optional(), // Honeypot field — must remain empty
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
}

// Best-effort per-instance IP rate limiter against automated bursts
const rateBuckets = new Map<string, { count: number; resetAt: number }>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;

function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  if (rateBuckets.size > 500) {
    for (const [key, bucket] of rateBuckets.entries()) {
      if (now > bucket.resetAt) rateBuckets.delete(key);
    }
  }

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

interface ResendRuntimeConfig {
  apiKey: string;
  clientEmail: string;
  fromEmail: string;
}

function getResendConfig(): ResendRuntimeConfig | null {
  const apiKey = process.env.RESEND_API_KEY?.trim() || '';
  const clientEmail =
    process.env.CLIENT_EMAIL?.trim() || process.env.ENQUIRY_RECIPIENT_EMAIL?.trim() || '';
  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() || process.env.ENQUIRY_FROM_EMAIL?.trim() || '';

  if (!apiKey || !clientEmail || !fromEmail) {
    return null;
  }

  return { apiKey, clientEmail, fromEmail };
}

export function isEnquiryServiceConfigured(): boolean {
  return getResendConfig() !== null;
}

function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function formatSubmissionTimestamp(date: Date): string {
  const formattedIst = new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'medium',
    timeZone: 'Asia/Kolkata',
  }).format(date);
  return `${formattedIst} IST (${date.toISOString()})`;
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
        message:
          'Too many enquiry attempts from this connection. Please wait a few minutes and try again.',
      },
    };
  }

  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return {
      status: 400,
      body: {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Invalid enquiry submission payload.',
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

  // Reject automated submissions that populate the hidden honeypot field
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

  const config = getResendConfig();
  if (!config) {
    console.error('[enquiryHandler] Email service unavailable: missing Resend env configuration.');
    return {
      status: 503,
      body: {
        ok: false,
        code: 'SERVICE_UNCONFIGURED',
        message:
          'Online enquiry delivery is temporarily unavailable. Please try again later or contact our office directly.',
      },
    };
  }

  const submittedAt = formatSubmissionTimestamp(new Date());
  const projectDisplay = data.projectName || 'Not specified';
  const subject = 'New Property Enquiry - Jagrala Group';

  const textBody = [
    'New Property Enquiry - Jagrala Group',
    '--------------------------------------------------',
    `Customer Name:            ${data.fullName}`,
    `Customer Email:           ${data.email}`,
    `Contact Number:           ${data.phone}`,
    `Property / Project Name:  ${projectDisplay}`,
    `Property / Enquiry Type:  ${data.enquiryType}`,
    `Submission Date & Time:   ${submittedAt}`,
    '',
    'Customer Message:',
    data.message,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #171A1B; max-width: 640px;">
      <h2 style="font-family: Georgia, serif; border-bottom: 1px solid #A58B65; padding-bottom: 8px; margin-bottom: 16px;">
        New Property Enquiry - Jagrala Group
      </h2>
      <table style="width: 100%; border-collapse: collapse; margin: 16px 0;">
        <tr><td style="padding: 6px 0; font-weight: bold; width: 190px;">Customer Name</td><td>${escapeHtml(data.fullName)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Customer Email</td><td>${escapeHtml(data.email)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Contact Number</td><td>${escapeHtml(data.phone)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Property / Project Name</td><td>${escapeHtml(projectDisplay)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Property / Enquiry Type</td><td>${escapeHtml(data.enquiryType)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Submission Date &amp; Time</td><td>${escapeHtml(submittedAt)}</td></tr>
      </table>
      <p style="font-weight: bold; margin-bottom: 6px;">Customer Message:</p>
      <div style="background: #F2EFE8; padding: 14px; border-left: 3px solid #A58B65; white-space: pre-wrap;">${escapeHtml(data.message)}</div>
    </div>
  `;

  try {
    const resend = new Resend(config.apiKey);
    const { data: sendResult, error } = await resend.emails.send({
      from: config.fromEmail,
      to: [config.clientEmail],
      replyTo: data.email,
      subject,
      text: textBody,
      html: htmlBody,
    });

    if (error || !sendResult?.id) {
      console.error('[enquiryHandler] Resend rejected enquiry email:', {
        name: error?.name ?? 'UnknownError',
        statusCode: error?.statusCode ?? null,
      });
      return {
        status: 502,
        body: {
          ok: false,
          code: 'DELIVERY_FAILED',
          message:
            'We could not deliver your enquiry at this moment. Please try again later or contact our office directly.',
        },
      };
    }

    return {
      status: 200,
      body: {
        ok: true,
        code: 'SENT',
        message: 'Thank you. Your enquiry has been sent to the Jagrala Group team.',
      },
    };
  } catch {
    console.error('[enquiryHandler] Unexpected error during Resend dispatch.');
    return {
      status: 502,
      body: {
        ok: false,
        code: 'DELIVERY_FAILED',
        message:
          'We could not deliver your enquiry at this moment. Please try again later or contact our office directly.',
      },
    };
  }
}
