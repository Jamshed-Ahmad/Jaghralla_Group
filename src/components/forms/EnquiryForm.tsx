import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, Info, Loader2, Mail, Send } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const enquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  phone: z
    .string()
    .trim()
    .regex(
      /^[+\d\s()-]{7,20}$/,
      'Please enter a valid contact number (e.g. +91 98200 00000 or 022-26790000).'
    ),
  enquiryType: z.enum([
    'General Business Enquiry',
    'Project Information',
    'Business Partnership',
    'Other',
  ]),
  projectName: z.string().trim().max(120).optional(),
  message: z
    .string()
    .trim()
    .min(10, 'Please share a short summary of your enquiry (at least 10 characters).')
    .max(3000),
  consent: z.boolean().refine((v) => v === true, {
    message: 'Please confirm consent for Jagrala Group to respond to your enquiry.',
  }),
  website: z.string().optional(),
});

type EnquiryFormValues = z.infer<typeof enquirySchema>;

interface ServiceStatus {
  configured: boolean;
  provider: 'smtp' | 'resend';
  missingConfig: string[];
}

interface SubmissionFeedback {
  type: 'success' | 'unavailable' | 'error';
  message: string;
  missingConfig?: string[];
  mailtoHref?: string;
}

const ENQUIRY_RECIPIENT_FALLBACK = 'ajshrey6@gmail.com';

function buildEnquiryMailto(values: EnquiryFormValues): string {
  const subject = `[Jagrala Group Enquiry] ${values.enquiryType}${
    values.projectName ? ` - ${values.projectName}` : ''
  }`;
  const body = [
    `Name: ${values.fullName}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone}`,
    `Enquiry Type: ${values.enquiryType}`,
    values.projectName ? `Project: ${values.projectName}` : null,
    '',
    'Message:',
    values.message,
  ]
    .filter((line): line is string => line !== null)
    .join('\n');

  return `mailto:${ENQUIRY_RECIPIENT_FALLBACK}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

interface EnquiryFormProps {
  defaultProjectName?: string;
}

export function EnquiryForm({ defaultProjectName = '' }: EnquiryFormProps) {
  const [serviceStatus, setServiceStatus] = useState<ServiceStatus | null>(null);
  const [feedback, setFeedback] = useState<SubmissionFeedback | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      enquiryType: defaultProjectName ? 'Project Information' : 'General Business Enquiry',
      projectName: defaultProjectName,
      message: '',
      consent: false,
      website: '',
    },
  });

  const selectedEnquiryType = watch('enquiryType');

  useEffect(() => {
    let mounted = true;
    fetch('/api/enquiry')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: ServiceStatus | null) => {
        if (mounted && data) {
          setServiceStatus(data);
        }
      })
      .catch(() => {
        // Endpoint unreachable (e.g. static-only hosting without API route)
        if (mounted) {
          setServiceStatus({
            configured: false,
            provider: 'smtp',
            missingConfig: ['API_ENDPOINT_UNAVAILABLE'],
          });
        }
      });
    return () => {
      mounted = false;
    };
  }, []);

  const onSubmit = async (values: EnquiryFormValues) => {
    setFeedback(null);
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        code?: string;
        message?: string;
        missingConfig?: string[];
      } | null;

      if (response.ok && payload?.ok) {
        setFeedback({
          type: 'success',
          message:
            payload.message ||
            'Your enquiry has been transmitted to the Jagrala Group team.',
        });
        reset({
          fullName: '',
          email: '',
          phone: '',
          enquiryType: 'General Business Enquiry',
          projectName: '',
          message: '',
          consent: false,
          website: '',
        });
        return;
      }

      if (response.status === 503 || payload?.code === 'SERVICE_UNCONFIGURED') {
        setFeedback({
          type: 'unavailable',
          message:
            'Direct server email delivery is not activated yet. You can send this enquiry directly via your email app below.',
          missingConfig: payload?.missingConfig,
          mailtoHref: buildEnquiryMailto(values),
        });
        return;
      }

      setFeedback({
        type: 'error',
        message:
          payload?.message ||
          'We were unable to process your enquiry. Please review your details and try again.',
      });
    } catch {
      setFeedback({
        type: 'unavailable',
        message:
          'Direct server email delivery is currently unreachable. You can send this enquiry directly via your email app below.',
        mailtoHref: buildEnquiryMailto(values),
      });
    }
  };

  return (
    <div className="rounded-2xl bg-[#FFFFFF] border border-[#171A1B]/12 p-6 sm:p-10">
      <div className="mb-8">
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A58B65]">
          Corporate Enquiry Desk
        </span>
        <h2 className="mt-2 font-display text-3xl font-medium text-[#171A1B]">
          Send an Enquiry
        </h2>
        <p className="mt-2 text-sm text-[#77766F]">
          Complete the form below for corporate, project, or partnership enquiries.
        </p>
      </div>

      {serviceStatus && !serviceStatus.configured ? (
        <div
          role="status"
          className="mb-8 flex items-start gap-3.5 rounded-xl border border-[#A58B65]/50 bg-[#F2EFE8] p-4 text-sm text-[#171A1B]"
        >
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#876F4C]" aria-hidden="true" />
          <div className="space-y-1">
            <p className="font-semibold text-[#171A1B]">
              Email Delivery Pending Server Configuration
            </p>
            <p className="text-xs leading-relaxed text-[#77766F]">
              Direct automated server email delivery is pending mail-server credentials. Submitting
              this form will prepare a pre-filled enquiry message ready to send from your email app.
            </p>
          </div>
        </div>
      ) : null}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="enquiry-website">Website</label>
          <input
            id="enquiry-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register('website')}
          />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="fullName"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#171A1B]"
            >
              Full Name <span className="text-[#876F4C]">*</span>
            </label>
            <input
              id="fullName"
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'fullName-error' : undefined}
              className="mt-2 w-full rounded-xl border border-[#171A1B]/20 bg-[#F2EFE8]/40 px-4 py-3 text-sm text-[#171A1B] placeholder:text-[#77766F]/65 focus:border-[#A58B65] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
              {...register('fullName')}
            />
            {errors.fullName ? (
              <p id="fullName-error" className="mt-1.5 text-xs text-red-700" role="alert">
                {errors.fullName.message}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#171A1B]"
            >
              Email Address <span className="text-[#876F4C]">*</span>
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="name@company.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
              className="mt-2 w-full rounded-xl border border-[#171A1B]/20 bg-[#F2EFE8]/40 px-4 py-3 text-sm text-[#171A1B] placeholder:text-[#77766F]/65 focus:border-[#A58B65] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
              {...register('email')}
            />
            {errors.email ? (
              <p id="email-error" className="mt-1.5 text-xs text-red-700" role="alert">
                {errors.email.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="phone"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#171A1B]"
            >
              Phone Number <span className="text-[#876F4C]">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 98XXX XXXXX"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
              className="mt-2 w-full rounded-xl border border-[#171A1B]/20 bg-[#F2EFE8]/40 px-4 py-3 text-sm text-[#171A1B] placeholder:text-[#77766F]/65 focus:border-[#A58B65] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
              {...register('phone')}
            />
            {errors.phone ? (
              <p id="phone-error" className="mt-1.5 text-xs text-red-700" role="alert">
                {errors.phone.message}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="enquiryType"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#171A1B]"
            >
              Enquiry Type <span className="text-[#876F4C]">*</span>
            </label>
            <select
              id="enquiryType"
              aria-invalid={Boolean(errors.enquiryType)}
              className="mt-2 w-full rounded-xl border border-[#171A1B]/20 bg-[#F2EFE8]/40 px-4 py-3 text-sm text-[#171A1B] focus:border-[#A58B65] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
              {...register('enquiryType')}
            >
              <option value="General Business Enquiry">General Business Enquiry</option>
              <option value="Project Information">Project Information</option>
              <option value="Business Partnership">Business Partnership</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        {selectedEnquiryType === 'Project Information' || defaultProjectName ? (
          <div>
            <label
              htmlFor="projectName"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#171A1B]"
            >
              Development Reference (Optional)
            </label>
            <input
              id="projectName"
              type="text"
              placeholder="e.g., J Crown, Silicon Park, Hotel Clifton"
              className="mt-2 w-full rounded-xl border border-[#171A1B]/20 bg-[#F2EFE8]/40 px-4 py-3 text-sm text-[#171A1B] placeholder:text-[#77766F]/65 focus:border-[#A58B65] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
              {...register('projectName')}
            />
          </div>
        ) : null}

        <div>
          <label
            htmlFor="message"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#171A1B]"
          >
            Message <span className="text-[#876F4C]">*</span>
          </label>
          <textarea
            id="message"
            rows={5}
            placeholder="Please outline your enquiry..."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'message-error' : undefined}
            className="mt-2 w-full rounded-xl border border-[#171A1B]/20 bg-[#F2EFE8]/40 px-4 py-3 text-sm text-[#171A1B] placeholder:text-[#77766F]/65 focus:border-[#A58B65] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
            {...register('message')}
          />
          {errors.message ? (
            <p id="message-error" className="mt-1.5 text-xs text-red-700" role="alert">
              {errors.message.message}
            </p>
          ) : null}
        </div>

        <div>
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? 'consent-error' : undefined}
              className="mt-1 h-4 w-4 accent-[#171A1B] border-[#171A1B]/30"
              {...register('consent')}
            />
            <span className="text-xs leading-relaxed text-[#77766F]">
              I consent to Jagrala Group using the information provided above solely to review and
              respond to this enquiry.
            </span>
          </label>
          {errors.consent ? (
            <p id="consent-error" className="mt-1.5 text-xs text-red-700" role="alert">
              {errors.consent.message}
            </p>
          ) : null}
        </div>

        {feedback ? (
          <div
            role="status"
            aria-live="polite"
            className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
              feedback.type === 'success'
                ? 'border-emerald-700/30 bg-emerald-50 text-emerald-950'
                : feedback.type === 'unavailable'
                  ? 'border-[#A58B65] bg-[#F2EFE8] text-[#171A1B]'
                  : 'border-red-700/30 bg-red-50 text-red-950'
            }`}
          >
            {feedback.type === 'success' ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
            ) : feedback.type === 'unavailable' ? (
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#876F4C]" aria-hidden="true" />
            ) : (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
            )}
            <div className="space-y-2.5">
              <p className="font-medium">{feedback.message}</p>
              {feedback.mailtoHref ? (
                <a
                  href={feedback.mailtoHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#171A1B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F2EFE8] transition-colors hover:bg-[#A58B65] hover:text-[#171A1B]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Send via Email App</span>
                </a>
              ) : null}
            </div>
          </div>
        ) : null}

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-[#171A1B] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F2EFE8] transition-colors hover:bg-[#A58B65] hover:text-[#171A1B] disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Submitting Enquiry...</span>
            </>
          ) : (
            <>
              <span>Submit Enquiry</span>
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
