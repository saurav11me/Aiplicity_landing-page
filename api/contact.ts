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

export interface NormalizedLead {
  referenceId: string;
  fullName: string;
  email: string;
  phone: string;
  companyOrWebsite: string;
  selectedService: string;
  timeline: string;
  projectNotes: string;
  sourcePage: string;
  submittedAtIso: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeText(val: unknown, maxLen = 1000): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function makeReferenceId(): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `AIPL-${stamp}${rand}`;
}

export function buildLeadEmailText(lead: NormalizedLead): string {
  return [
    `New Aiplicity Lead (${lead.referenceId})`,
    `Submitted At: ${lead.submittedAtIso}`,
    `Name: ${lead.fullName}`,
    lead.email ? `Email: ${lead.email}` : '',
    lead.phone ? `Phone / WhatsApp: ${lead.phone}` : '',
    lead.companyOrWebsite ? `Company / Website: ${lead.companyOrWebsite}` : '',
    `Service / Product: ${lead.selectedService}`,
    lead.timeline ? `Preferred Schedule: ${lead.timeline}` : '',
    `Source Page: ${lead.sourcePage}`,
    '',
    'Project Notes:',
    lead.projectNotes,
  ]
    .filter((line, idx, arr) => line !== '' || (idx > 0 && arr[idx - 1] !== ''))
    .join('\n');
}

export function buildLeadEmailHtml(lead: NormalizedLead): string {
  const rows: { label: string; valueHtml: string }[] = [
    { label: 'Full Name', valueHtml: `<strong>${escapeHtml(lead.fullName)}</strong>` },
    ...(lead.email
      ? [
          {
            label: 'Work Email',
            valueHtml: `<a href="mailto:${escapeHtml(lead.email)}" style="color:#0066FF;text-decoration:none;font-weight:600;">${escapeHtml(lead.email)}</a>`,
          },
        ]
      : []),
    ...(lead.phone
      ? [
          {
            label: 'Phone / WhatsApp',
            valueHtml: `<span style="font-weight:600;color:#090F2E;">${escapeHtml(lead.phone)}</span>`,
          },
        ]
      : []),
    ...(lead.companyOrWebsite
      ? [
          {
            label: 'Company / Website',
            valueHtml: escapeHtml(lead.companyOrWebsite),
          },
        ]
      : []),
    {
      label: 'Service / Product',
      valueHtml: `<span style="display:inline-block;padding:3px 10px;border-radius:999px;background:#EEF5FF;color:#0066FF;font-weight:700;font-size:12px;">${escapeHtml(lead.selectedService)}</span>`,
    },
    ...(lead.timeline ? [{ label: 'Schedule Preference', valueHtml: escapeHtml(lead.timeline) }] : []),
    { label: 'Source Page', valueHtml: `<code>${escapeHtml(lead.sourcePage)}</code>` },
    { label: 'Submitted At', valueHtml: escapeHtml(lead.submittedAtIso) },
  ];

  const rowsMarkup = rows
    .map(
      (r) => `
      <tr>
        <td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;width:165px;font-size:12px;font-weight:700;color:#475569;vertical-align:top;">${r.label}</td>
        <td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;font-size:13px;color:#090F2E;vertical-align:top;">${r.valueHtml}</td>
      </tr>`
    )
    .join('');

  return `<!doctype html>
<html>
  <body style="margin:0;padding:24px;background:#F8FAFF;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#090F2E;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;margin:0 auto;background:#FFFFFF;border:1px solid #DCE5FA;border-radius:16px;overflow:hidden;">
      <tr>
        <td style="background:#090F2E;padding:20px 24px;color:#FFFFFF;">
          <div style="font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#7DD3FC;">Aiplicity Inbound Lead</div>
          <h1 style="margin:6px 0 0;font-size:20px;line-height:1.25;font-weight:800;">${escapeHtml(lead.selectedService)}</h1>
          <div style="margin-top:8px;display:inline-block;padding:4px 10px;border-radius:999px;background:rgba(255,255,255,0.12);font-family:monospace;font-size:12px;color:#FFFFFF;">Ref: ${escapeHtml(lead.referenceId)}</div>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 24px 8px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
            ${rowsMarkup}
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 24px 24px;">
          <div style="font-size:12px;font-weight:700;color:#475569;margin-bottom:6px;">Project Goals / Inquiry Message</div>
          <div style="background:#F8FAFF;border:1px solid #E2EAF8;border-radius:12px;padding:14px;font-size:13px;line-height:1.6;color:#090F2E;white-space:pre-wrap;">${escapeHtml(lead.projectNotes)}</div>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

async function sendViaResend(
  lead: NormalizedLead,
  apiKey: string,
  fromEmail: string,
  toEmails: string[]
): Promise<{ ok: boolean; status?: number; message?: string }> {
  const payload: Record<string, unknown> = {
    from: fromEmail,
    to: toEmails,
    subject: `[${lead.referenceId}] New Lead: ${lead.selectedService} — ${lead.fullName}`,
    html: buildLeadEmailHtml(lead),
    text: buildLeadEmailText(lead),
  };

  if (EMAIL_RE.test(lead.email)) {
    payload.reply_to = lead.email;
  }

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (r.ok) {
    return { ok: true, status: r.status };
  }

  const errText = await r.text().catch(() => '');
  return {
    ok: false,
    status: r.status,
    message: errText.slice(0, 220),
  };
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

  const lead: NormalizedLead = {
    referenceId: makeReferenceId(),
    fullName,
    email,
    phone,
    companyOrWebsite,
    selectedService,
    timeline,
    projectNotes,
    sourcePage,
    submittedAtIso: new Date().toISOString(),
  };

  const rawTo = env.CONTACT_TO_EMAIL || 'enquire@aiplicity.io';
  const toEmails = rawTo
    .split(',')
    .map((item) => item.trim())
    .filter((item) => EMAIL_RE.test(item));
  const targetRecipients = toEmails.length > 0 ? toEmails : ['enquire@aiplicity.io'];

  const deliveredChannels: string[] = [];
  const summaryText = buildLeadEmailText(lead);

  const resendKey = env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const resendResult = await sendViaResend(
        lead,
        resendKey,
        env.CONTACT_FROM_EMAIL || 'Aiplicity Website <onboarding@resend.dev>',
        targetRecipients
      );
      if (resendResult.ok) {
        deliveredChannels.push('resend');
      } else {
        console.error('Resend API rejected request:', resendResult.status, resendResult.message);
      }
    } catch (err) {
      console.error('Resend API error:', err);
    }
  }

  const webhookUrl = env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const r = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...lead,
          text: `New Aiplicity Lead (${lead.referenceId}): ${fullName} <${email || phone}> — ${selectedService}`,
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
          subject: `[${lead.referenceId}] ${selectedService} — ${fullName}`,
          name: fullName,
          email: email || targetRecipients[0],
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
    referenceId: lead.referenceId,
    delivered: deliveredChannels.length > 0,
    channels: deliveredChannels,
    configured: {
      resend: Boolean(resendKey),
      webhook: Boolean(webhookUrl),
      web3forms: Boolean(web3Key),
    },
  });
}
