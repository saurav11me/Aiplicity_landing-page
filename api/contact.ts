interface ContactPayload {
  fullName?: string;
  email?: string;
  phone?: string;
  contact?: string;
  companyOrWebsite?: string;
  selectedService?: string;
  timeline?: string;
  projectNotes?: string;
  sourcePage?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeText(val: unknown, maxLen = 1000): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function makeReferenceId(): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `AIPL-${stamp}${rand}`;
}

export default async function handler(req: any, res: any) {
  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  let body: ContactPayload = {};
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
  } catch {
    return res.status(400).json({ ok: false, error: 'Invalid JSON request body' });
  }

  const fullName = sanitizeText(body.fullName, 120);
  const rawContact = sanitizeText(body.contact, 160);
  const emailInput = sanitizeText(body.email, 160);
  const email = EMAIL_RE.test(emailInput)
    ? emailInput
    : EMAIL_RE.test(rawContact)
      ? rawContact
      : '';
  const phone =
    sanitizeText(body.phone, 40) ||
    (!EMAIL_RE.test(rawContact) ? rawContact.slice(0, 40) : '');
  const companyOrWebsite = sanitizeText(body.companyOrWebsite, 160);
  const selectedService = sanitizeText(body.selectedService, 180) || 'General Consultation';
  const timeline = sanitizeText(body.timeline, 80);
  const projectNotes = sanitizeText(body.projectNotes, 2500);
  const sourcePage = sanitizeText(body.sourcePage, 120) || '/contact';
  const phoneDigits = phone.replace(/\D/g, '').length;

  if (fullName.length < 2 || (!EMAIL_RE.test(email) && phoneDigits < 7) || projectNotes.length < 5) {
    return res.status(400).json({
      ok: false,
      error: 'Valid fullName, email or phone number, and projectNotes are required.',
    });
  }

  const env =
    (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env || {};

  const referenceId = makeReferenceId();
  const toEmail = env.CONTACT_TO_EMAIL || 'enquire@aiplicity.io';
  const deliveredChannels: string[] = [];

  const summaryText = [
    `Reference: ${referenceId}`,
    `Name: ${fullName}`,
    email ? `Email: ${email}` : '',
    phone ? `Phone / WhatsApp: ${phone}` : '',
    companyOrWebsite ? `Company / Website: ${companyOrWebsite}` : '',
    `Service / Product: ${selectedService}`,
    timeline ? `Target Timeline: ${timeline}` : '',
    `Source Page: ${sourcePage}`,
    `Notes:\n${projectNotes}`,
  ]
    .filter(Boolean)
    .join('\n');

  const resendKey = env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: env.CONTACT_FROM_EMAIL || 'Aiplicity Website <onboarding@resend.dev>',
          to: [toEmail],
          reply_to: email || toEmail,
          subject: `[${referenceId}] New Inquiry: ${selectedService} — ${fullName}`,
          text: summaryText,
        }),
      });
      if (r.ok) deliveredChannels.push('resend');
    } catch {
      // Relay attempt errors fall through gracefully
    }
  }

  const webhookUrl = env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const r = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          referenceId,
          fullName,
          email,
          phone,
          companyOrWebsite,
          selectedService,
          timeline,
          projectNotes,
          sourcePage,
          text: `New Aiplicity Lead (${referenceId}): ${fullName} <${email}> — ${selectedService}`,
        }),
      });
      if (r.ok) deliveredChannels.push('webhook');
    } catch {
      // Webhook relay errors fall through gracefully
    }
  }

  const web3Key = env.WEB3FORMS_ACCESS_KEY;
  if (web3Key) {
    try {
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: web3Key,
          subject: `[${referenceId}] ${selectedService} — ${fullName}`,
          name: fullName,
          email: email || toEmail,
          phone,
          company: companyOrWebsite,
          service: selectedService,
          message: summaryText,
        }),
      });
      if (r.ok) deliveredChannels.push('web3forms');
    } catch {
      // Web3Forms relay errors fall through gracefully
    }
  }

  return res.status(200).json({
    ok: true,
    referenceId,
    delivered: deliveredChannels.length > 0,
    channels: deliveredChannels,
  });
}
