import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeDomainInput,
  isValidDomainOrBrand,
  calculateGrowthProjection,
  calculatePricing,
  validateLeadForm,
} from './growthEngine';
import {
  buildInquiryBriefText,
  buildMailtoInquiryUrl,
  splitEmailOrPhone,
} from './contactSubmit';
import {
  generateChatbotReply,
  OFFICIAL_SUPPORT_EMAIL,
} from './chatbotEngine';
import contactHandler, { buildLeadEmailHtml, buildLeadEmailText } from '../../api/contact';

test('normalizeDomainInput strips protocol, www, and path', () => {
  assert.equal(normalizeDomainInput('https://www.Aiplicity.io/pricing?ref=1'), 'aiplicity.io');
  assert.equal(normalizeDomainInput('  http://acme.com/demo '), 'acme.com');
  assert.equal(normalizeDomainInput(''), '');
});

test('isValidDomainOrBrand rejects empty or malformed input and accepts valid domains', () => {
  assert.equal(isValidDomainOrBrand(''), false);
  assert.equal(isValidDomainOrBrand('a'), false);
  assert.equal(isValidDomainOrBrand('acme.io'), true);
  assert.equal(isValidDomainOrBrand('https://novahealth.com'), true);
});

test('calculateGrowthProjection returns deterministic projections and stack for valid domain', () => {
  const res = calculateGrowthProjection('https://novahealth.io', 'healthcare');
  assert.ok(res !== null);
  assert.equal(res.normalizedDomain, 'novahealth.io');
  assert.equal(res.industryLabel, 'Healthcare');
  assert.ok(res.projectedTrafficLiftPct >= 120);
  assert.equal(res.onboardingWindow, 'Flexible guided onboarding');
  assert.ok(res.recommendedStack.includes('SEO Automation'));

  const edtechRes = calculateGrowthProjection('skillforge.edu', 'edtech');
  assert.ok(edtechRes !== null);
  assert.equal(edtechRes.industryLabel, 'EdTech & Education');
  assert.ok(edtechRes.recommendedStack.includes('EduVerb Learning'));

  const logisticsRes = calculateGrowthProjection('swifthaul.io', 'logistics');
  assert.ok(logisticsRes !== null);
  assert.equal(logisticsRes.industryLabel, 'Logistics & Auto');

  assert.equal(calculateGrowthProjection('   ', 'saas'), null);
});

test('calculatePricing computes 20% annual savings accurately', () => {
  const monthly = calculatePricing('growth', 'monthly');
  assert.equal(monthly.monthlyEquivalent, 1299);
  assert.equal(monthly.annualSavings, 0);

  const annual = calculatePricing('growth', 'annual');
  assert.equal(annual.monthlyEquivalent, 1039);
  assert.equal(annual.billedAmount, 1039 * 12);
  assert.equal(annual.annualSavings, (1299 - 1039) * 12);
});

test('validateLeadForm enforces required fields and email format', () => {
  const invalid = validateLeadForm({
    fullName: 'A',
    email: 'not-an-email',
    website: '',
    serviceFocus: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.website);
  assert.ok(invalid.errors.serviceFocus);

  const valid = validateLeadForm({
    fullName: 'Aarav Mehta',
    email: 'aarav@acme.io',
    website: 'acme.io',
    serviceFocus: 'Custom Web App & SEO',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

import { filterServiceDivisions, validateContactForm } from './growthEngine';

test('filterServiceDivisions filters by category group and deliverable keywords', () => {
  const sample = [
    {
      id: '1',
      slug: 'website-development',
      group: 'development' as const,
      title: 'Website Development',
      summary: 'Corporate websites and e-commerce builds.',
      deliverables: ['Business & Corporate Websites', 'UI/UX Design'],
    },
    {
      id: '3',
      slug: 'ai-business-automation',
      group: 'automation' as const,
      title: 'AI & Business Automation',
      summary: 'End-to-end workflows and chatbots.',
      deliverables: ['WhatsApp Business Automation', 'CRM & Lead Automation'],
    },
  ];

  assert.equal(filterServiceDivisions(sample, 'all', '').length, 2);
  assert.equal(filterServiceDivisions(sample, 'development', '').length, 1);
  const whatsappMatches = filterServiceDivisions(sample, 'all', 'whatsapp');
  assert.equal(whatsappMatches.length, 1);
  assert.equal(whatsappMatches[0].slug, 'ai-business-automation');
});

test('validateContactForm validates required fields and phone format cleanly', () => {
  const invalid = validateContactForm({
    fullName: 'A',
    email: 'bad-email',
    phone: '12',
    companyOrWebsite: '',
    selectedService: '',
    projectNotes: 'short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.selectedService);
  assert.ok(invalid.errors.projectNotes);

  const valid = validateContactForm({
    fullName: 'Riya Sharma',
    email: 'riya@aiplicity.io',
    phone: '+91 98765 43210',
    companyOrWebsite: 'aiplicity.io',
    selectedService: 'AI & Business Automation',
    projectNotes: 'We need WhatsApp Business Automation and custom CRM workflow integration.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('contactSubmit builds formatted inquiry brief and mailto URL to enquire@aiplicity.io', () => {
  const payload = {
    fullName: 'Aarav Mehta',
    email: 'aarav@acme.io',
    phone: '+91 98765 43210',
    companyOrWebsite: 'https://acme.io',
    selectedService: 'Website Development',
    timeline: 'Launch Within 2 Weeks',
    projectNotes: 'Need custom React frontend and CRM workflow integration.',
    sourcePage: '/solutions',
  };

  const brief = buildInquiryBriefText(payload, 'AIPL-TEST1');
  assert.match(brief, /^Aiplicity Consultation Brief \(AIPL-TEST1\)/);
  assert.match(brief, /Name: Aarav Mehta/);
  assert.match(brief, /Service \/ Product Focus: Website Development/);
  assert.match(brief, /Source Page: \/solutions/);
  assert.match(brief, /Need custom React frontend and CRM workflow integration\./);

  const mailtoUrl = buildMailtoInquiryUrl(payload, 'AIPL-TEST1');
  assert.ok(mailtoUrl.startsWith('mailto:enquire@aiplicity.io?subject='));
  assert.ok(mailtoUrl.includes(encodeURIComponent('[AIPL-TEST1] Consultation Inquiry')));
  assert.ok(mailtoUrl.includes(encodeURIComponent('Aarav Mehta')));
  assert.ok(mailtoUrl.includes('&body='));

  assert.deepEqual(splitEmailOrPhone('team@aiplicity.io'), { email: 'team@aiplicity.io' });
  assert.deepEqual(splitEmailOrPhone('+91 98765 43210'), { phone: '+91 98765 43210' });
});

test('chatbotEngine answers service, product, and contact questions cleanly with enquire@aiplicity.io', () => {
  const scrnr = generateChatbotReply('Tell me about Scrnr coding test');
  assert.match(scrnr.answer, /Scrnr/);
  assert.ok(scrnr.links?.some((l) => l.path === '/products/scrnr'));

  const contact = generateChatbotReply('How can I contact support?');
  assert.ok(contact.answer.includes(OFFICIAL_SUPPORT_EMAIL));
  assert.equal(contact.showLeadFormPrompt, true);

  const fallback = generateChatbotReply('xyz custom enterprise question');
  assert.ok(fallback.answer.includes(OFFICIAL_SUPPORT_EMAIL));
  assert.doesNotMatch(fallback.answer, /48h|48–72/i);
});

test('api/contact builds XSS-safe Resend email HTML and handles phone-only and validation requests', async () => {
  const html = buildLeadEmailHtml({
    referenceId: 'AIPL-R1',
    fullName: 'Riya <script>alert(1)</script>',
    email: 'riya@aiplicity.io',
    phone: '+91 98765 43210',
    companyOrWebsite: 'aiplicity.io',
    selectedService: 'Website Development',
    timeline: 'Flexible',
    projectNotes: 'Need <b>custom</b> build',
    sourcePage: '/contact',
    submittedAtIso: '2026-12-06T00:00:00.000Z',
  });
  assert.doesNotMatch(html, /<script>/);
  assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.match(html, /AIPL-R1/);

  const text = buildLeadEmailText({
    referenceId: 'AIPL-R1',
    fullName: 'Riya',
    email: '',
    phone: '+91 9876543210',
    companyOrWebsite: '',
    selectedService: 'Scrnr',
    timeline: '',
    projectNotes: 'Need campus drive demo',
    sourcePage: '/products/scrnr',
    submittedAtIso: '2026-12-06T00:00:00.000Z',
  });
  assert.match(text, /Phone \/ WhatsApp: \+91 9876543210/);

  let statusCode = 0;
  let jsonBody: any = null;
  const mockRes = {
    setHeader() {},
    status(code: number) {
      statusCode = code;
      return {
        json(data: unknown) {
          jsonBody = data;
          return data;
        },
        end() {},
      };
    },
  };

  await contactHandler(
    {
      method: 'POST',
      body: {
        fullName: 'Test Phone Lead',
        contact: '+91 9876543210',
        selectedService: 'EduVerb',
        projectNotes: 'Phone only assessment inquiry',
        sourcePage: '/products/eduverb',
      },
    },
    mockRes
  );
  assert.equal(statusCode, 200);
  assert.equal(jsonBody.ok, true);
  assert.match(jsonBody.referenceId, /^AIPL-/);

  await contactHandler(
    {
      method: 'POST',
      body: { fullName: 'A', email: 'bad', projectNotes: 'hi' },
    },
    mockRes
  );
  assert.equal(statusCode, 400);
  assert.equal(jsonBody.ok, false);
});

