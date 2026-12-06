export interface ContactSubmissionPayload {
  fullName: string;
  email?: string;
  phone?: string;
  contact?: string;
  companyOrWebsite?: string;
  selectedService: string;
  timeline?: string;
  projectNotes: string;
  sourcePage?: string;
}

const SIMPLE_EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function splitEmailOrPhone(rawContact: string): { email?: string; phone?: string } {
  const trimmed = rawContact.trim();
  if (!trimmed) return {};
  if (SIMPLE_EMAIL_RE.test(trimmed)) return { email: trimmed };
  return { phone: trimmed };
}

export interface ContactSubmissionResult {
  ok: boolean;
  referenceId: string;
  delivered: boolean;
  channels: string[];
  error?: string;
}

export function buildInquiryBriefText(
  payload: ContactSubmissionPayload,
  referenceId: string
): string {
  return [
    `Aiplicity Consultation Brief (${referenceId})`,
    `Name: ${payload.fullName.trim()}`,
    payload.email?.trim() ? `Email: ${payload.email.trim()}` : '',
    payload.phone?.trim() ? `Phone / WhatsApp: ${payload.phone.trim()}` : '',
    !payload.email?.trim() && !payload.phone?.trim() && payload.contact?.trim()
      ? `Contact: ${payload.contact.trim()}`
      : '',
    payload.companyOrWebsite?.trim()
      ? `Company / Website: ${payload.companyOrWebsite.trim()}`
      : '',
    `Service / Product Focus: ${payload.selectedService.trim()}`,
    payload.timeline?.trim() ? `Target Timeline: ${payload.timeline.trim()}` : '',
    payload.sourcePage ? `Source Page: ${payload.sourcePage}` : '',
    '',
    'Project Notes:',
    payload.projectNotes.trim(),
  ]
    .filter((line, idx, arr) => line !== '' || (idx > 0 && arr[idx - 1] !== ''))
    .join('\n');
}

export function buildMailtoInquiryUrl(
  payload: ContactSubmissionPayload,
  referenceId: string,
  recipient = 'enquire@aiplicity.io'
): string {
  const subject = `[${referenceId}] Consultation Inquiry: ${payload.selectedService} — ${payload.fullName}`;
  const body = buildInquiryBriefText(payload, referenceId);
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function localReferenceId(): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `AIPL-${stamp}${rand}`;
}

export async function submitContactInquiry(
  payload: ContactSubmissionPayload
): Promise<ContactSubmissionResult> {
  const fallbackRef = localReferenceId();

  // Attempt server relay endpoint first when deployed on Vercel
  if (typeof window !== 'undefined' && typeof fetch === 'function') {
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...payload,
          sourcePage: payload.sourcePage || window.location.pathname,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.includes('application/json')) {
        const data = (await response.json()) as Partial<ContactSubmissionResult>;
        if (data.ok) {
          return {
            ok: true,
            referenceId: data.referenceId || fallbackRef,
            delivered: Boolean(data.delivered),
            channels: Array.isArray(data.channels) ? data.channels : [],
          };
        }
      }
    } catch {
      // Fallback cleanly on static preview or local Vite without /api runtime
    }

    // Optional client-side Web3Forms relay if configured via Vite env
    const web3Key = (import.meta as { env?: Record<string, string | undefined> }).env
      ?.VITE_WEB3FORMS_KEY;
    if (web3Key) {
      try {
        const w3Res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            access_key: web3Key,
            subject: `[${fallbackRef}] ${payload.selectedService} — ${payload.fullName}`,
            name: payload.fullName,
            email: payload.email,
            phone: payload.phone || '',
            company: payload.companyOrWebsite || '',
            service: payload.selectedService,
            message: buildInquiryBriefText(payload, fallbackRef),
          }),
        });
        if (w3Res.ok) {
          return {
            ok: true,
            referenceId: fallbackRef,
            delivered: true,
            channels: ['web3forms-client'],
          };
        }
      } catch {
        // Fallback cleanly below
      }
    }
  }

  return {
    ok: true,
    referenceId: fallbackRef,
    delivered: false,
    channels: ['client-handoff'],
  };
}

