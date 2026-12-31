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

const DEFAULT_FROM_EMAIL = 'Jaghrala Group <website@jagralagroup.com>';
const EMAIL_CHECK = z.string().email();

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
    process.env.RESEND_FROM_EMAIL?.trim() ||
    process.env.ENQUIRY_FROM_EMAIL?.trim() ||
    DEFAULT_FROM_EMAIL;

  if (!apiKey || !clientEmail || !EMAIL_CHECK.safeParse(clientEmail).success) {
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
        message: 'Unable to submit your enquiry at the moment. Please try again later.',
      },
    };
  }

  const submittedAt = formatSubmissionTimestamp(new Date());
  const projectDisplay = data.projectName || 'Not specified';
  const subject = 'New Website Enquiry - Jaghrala Group';

  const textBody = [
    'New Website Enquiry - Jaghrala Group',
    '--------------------------------------------------',
    `Customer Name:            ${data.fullName}`,
    `Customer Email:           ${data.email}`,
    `Contact Number:           ${data.phone}`,
    `Enquiry Type:             ${data.enquiryType}`,
    `Project / Property Name:  ${projectDisplay}`,
    `Submission Date & Time:   ${submittedAt}`,
    '',
    'Customer Message:',
    data.message,
  ].join('\n');

  const htmlBody = `
    <div style="margin: 0; padding: 16px; background-color: #F2EFE8; font-family: Arial, Helvetica, sans-serif; color: #171A1B;">
      <div style="max-width: 640px; margin: 0 auto; background-color: #FFFFFF; border: 1px solid #E2DDD2; border-radius: 12px; overflow: hidden;">
        <div style="background-color: #171A1B; padding: 20px 24px; border-bottom: 2px solid #A58B65;">
          <p style="margin: 0; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #A58B65; font-weight: bold;">
            Jaghrala Group
          </p>
          <h2 style="margin: 6px 0 0; font-family: Georgia, serif; font-size: 22px; font-weight: normal; color: #F2EFE8;">
            New Website Enquiry
          </h2>
        </div>
        <div style="padding: 24px;">
          <table role="presentation" style="width: 100%; border-collapse: collapse; margin-bottom: 18px; font-size: 14px;">
            <tr><td style="padding: 8px 12px 8px 0; font-weight: bold; color: #77766F; width: 170px; vertical-align: top;">Customer Name</td><td style="padding: 8px 0; color: #171A1B;">${escapeHtml(data.fullName)}</td></tr>
            <tr><td style="padding: 8px 12px 8px 0; font-weight: bold; color: #77766F; vertical-align: top;">Customer Email</td><td style="padding: 8px 0; color: #171A1B;">${escapeHtml(data.email)}</td></tr>
            <tr><td style="padding: 8px 12px 8px 0; font-weight: bold; color: #77766F; vertical-align: top;">Contact Number</td><td style="padding: 8px 0; color: #171A1B;">${escapeHtml(data.phone)}</td></tr>
            <tr><td style="padding: 8px 12px 8px 0; font-weight: bold; color: #77766F; vertical-align: top;">Enquiry Type</td><td style="padding: 8px 0; color: #171A1B;">${escapeHtml(data.enquiryType)}</td></tr>
            <tr><td style="padding: 8px 12px 8px 0; font-weight: bold; color: #77766F; vertical-align: top;">Property / Project</td><td style="padding: 8px 0; color: #171A1B;">${escapeHtml(projectDisplay)}</td></tr>
            <tr><td style="padding: 8px 12px 8px 0; font-weight: bold; color: #77766F; vertical-align: top;">Submitted On</td><td style="padding: 8px 0; color: #171A1B;">${escapeHtml(submittedAt)}</td></tr>
          </table>
          <p style="margin: 0 0 8px; font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px; color: #77766F;">Customer Message</p>
          <div style="background-color: #F2EFE8; padding: 14px 16px; border-left: 3px solid #A58B65; border-radius: 6px; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(data.message)}</div>
        </div>
      </div>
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
          message: 'Unable to submit your enquiry at the moment. Please try again later.',
        },
      };
    }

    return {
      status: 200,
      body: {
        ok: true,
        code: 'SENT',
        message:
          'Thank you for contacting Jaghrala Group. Your enquiry has been submitted successfully. Our team will contact you shortly.',
      },
    };
  } catch {
    console.error('[enquiryHandler] Unexpected error during Resend dispatch.');
    return {
      status: 502,
      body: {
        ok: false,
        code: 'DELIVERY_FAILED',
        message: 'Unable to submit your enquiry at the moment. Please try again later.',
      },
    };
  }
}
