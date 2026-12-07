import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizePathname,
  parseRoute,
  buildServicePath,
  buildContactPath,
  buildProductPath,
  buildProductDetailPath,
  buildClientPath,
} from './router';
import { resolveRouteSeo } from './seo';
import { CLIENT_PORTFOLIO, DIGITAL_PRODUCTS, SERVICE_DIVISIONS } from '../data/aiplicityData';
import { CRM_FAQS, CRM_FEATURE_INVENTORY } from '../data/crmProductData';
import {
  SCRNR_FAQS,
  SCRNR_FEATURE_MODULES,
  SCRNR_QUESTION_TYPES,
} from '../data/scrnrProductData';
import {
  SEO_ALL_CAPABILITIES,
  SEO_ARTICLE_CREDIT_COST,
  SEO_BILLING_PLANS,
  SEO_FAQS,
  SEO_SIX_PILLARS,
} from '../data/seoProductData';
import {
  YATRA_AUDIENCE_CORE,
  YATRA_BUSINESS_FEATURES,
  YATRA_FAQS,
  YATRA_FUTURE_EXPANSION,
  YATRA_TRAVELLER_FEATURES,
} from '../data/yatraProductData';
import {
  EDUVERB_FAQS,
  EDUVERB_INCLUSIONS,
  EDUVERB_PATHWAYS,
  EDUVERB_PROGRAMMES,
  EDUVERB_SHOWCASE_PROJECTS,
} from '../data/eduverbProductData';
import { SERVICE_SEO_PROFILES } from '../data/serviceSeoData';

test('normalizePathname cleans trailing slashes, query strings, and hashes', () => {
  assert.equal(normalizePathname('/services/'), '/services');
  assert.equal(normalizePathname('/products/?item=eduverb#top'), '/products');
  assert.equal(normalizePathname(''), '/');
});

test('parseRoute resolves all multi-page paths accurately', () => {
  assert.deepEqual(parseRoute('/'), { page: 'home' });
  assert.deepEqual(parseRoute('/services'), { page: 'services' });
  assert.deepEqual(parseRoute('/services/website-development'), {
    page: 'service-detail',
    slug: 'website-development',
  });
  assert.deepEqual(parseRoute('/products', '?item=eduverb'), {
    page: 'products',
    activeProductId: 'eduverb',
  });
  assert.deepEqual(parseRoute('/products/scrnr'), {
    page: 'product-detail',
    slug: 'scrnr',
  });
  assert.deepEqual(parseRoute('/products/travel'), {
    page: 'product-detail',
    slug: 'travel',
  });
  assert.deepEqual(parseRoute('/clients'), { page: 'clients' });
  assert.deepEqual(parseRoute('/clients/eduverb'), {
    page: 'clients',
    highlightSlug: 'eduverb',
  });
  assert.deepEqual(parseRoute('/about'), { page: 'about' });
  assert.deepEqual(parseRoute('/solutions'), { page: 'solutions' });
  assert.deepEqual(parseRoute('/pricing'), { page: 'pricing' });
  assert.deepEqual(parseRoute('/contact', '?service=AI%20%26%20Business%20Automation'), {
    page: 'contact',
    prefillService: 'AI & Business Automation',
  });
  assert.deepEqual(parseRoute('/unknown-route'), { page: 'home' });
});

test('path builders generate clean encoded URLs', () => {
  assert.equal(buildServicePath('mobile-app-development'), '/services/mobile-app-development');
  assert.equal(buildProductPath('crm'), '/products?item=crm');
  assert.equal(buildProductDetailPath('scrnr'), '/products/scrnr');
  assert.equal(buildProductDetailPath('eduverb'), '/products/eduverb');
  assert.equal(buildClientPath(), '/clients');
  assert.equal(buildClientPath('enrc-packers'), '/clients/enrc-packers');
  assert.equal(buildContactPath(), '/contact');
  assert.equal(buildContactPath('SEO Services'), '/contact?service=SEO%20Services');
});

test('all 10 service divisions provide complete SEO profiles, schemas, and valid internal links', () => {
  const clientSlugs = new Set(CLIENT_PORTFOLIO.map((c) => c.slug));
  const productSlugs = new Set(DIGITAL_PRODUCTS.map((p) => p.slug));
  const seenTitles = new Set<string>();

  assert.equal(SERVICE_DIVISIONS.length, 10);

  for (const div of SERVICE_DIVISIONS) {
    const profile = SERVICE_SEO_PROFILES[div.slug];
    assert.ok(profile, `Missing SEO profile for ${div.slug}`);
    assert.ok(!seenTitles.has(profile.metaTitle), `Duplicate metaTitle for ${div.slug}`);
    seenTitles.add(profile.metaTitle);

    assert.ok(profile.seoH1.length >= 25, `Short seoH1 for ${div.slug}`);
    assert.ok(profile.faqs.length >= 5, `Need >= 5 FAQs for ${div.slug}`);

    for (const cSlug of profile.matchedClientSlugs) {
      assert.ok(clientSlugs.has(cSlug), `Unknown matched client slug ${cSlug} in ${div.slug}`);
    }
    for (const pSlug of profile.matchedProductSlugs) {
      assert.ok(productSlugs.has(pSlug), `Unknown matched product slug ${pSlug} in ${div.slug}`);
    }

    const seo = resolveRouteSeo({ page: 'service-detail', slug: div.slug });
    assert.equal(seo.canonicalPath, `/services/${div.slug}`);
    assert.equal(seo.structuredData.length, 3);
  }
});

test('CRM product page provides complete module inventory, FAQs, and SoftwareApplication SEO schemas', () => {
  const crmSeo = resolveRouteSeo({ page: 'product-detail', slug: 'crm' });
  assert.equal(crmSeo.canonicalPath, '/products/crm');
  assert.ok(crmSeo.title.includes('Institute Management Platform'));
  assert.equal(crmSeo.structuredData.length, 2);
  assert.ok(CRM_FEATURE_INVENTORY.length >= 12);
  assert.ok(CRM_FAQS.length >= 5);
});

test('Scrnr product page provides all 12 modules, 15 question formats, and SEO schemas', () => {
  const scrnrSeo = resolveRouteSeo({ page: 'product-detail', slug: 'scrnr' });
  assert.equal(scrnrSeo.canonicalPath, '/products/scrnr');
  assert.ok(scrnrSeo.title.includes('Scrnr Assessment Platform'));
  assert.equal(scrnrSeo.structuredData.length, 2);
  assert.equal(SCRNR_QUESTION_TYPES.length, 15);
  assert.equal(SCRNR_FEATURE_MODULES.length, 12);
  assert.ok(SCRNR_FAQS.length >= 5);
});

test('SEO Automation product page aligns billing plans, 2-credit cost, 17 capabilities, and SEO schemas', () => {
  const seoMeta = resolveRouteSeo({ page: 'product-detail', slug: 'seo-automation' });
  assert.equal(seoMeta.canonicalPath, '/products/seo-automation');
  assert.ok(seoMeta.title.includes('AI SEO Research'));
  assert.equal(seoMeta.structuredData.length, 2);
  assert.equal(SEO_ARTICLE_CREDIT_COST, 2);
  assert.equal(SEO_SIX_PILLARS.length, 6);
  assert.equal(SEO_ALL_CAPABILITIES.length, 17);
  assert.equal(SEO_BILLING_PLANS.length, 3);
  assert.deepEqual(
    SEO_BILLING_PLANS.map((p) => [p.name, p.priceInrMonthly, p.priceUsdMonthly, p.creditsPerMonth]),
    [
      ['Starter', 1499, 19, 30],
      ['Small Business', 2999, 39, 80],
      ['Agency', 4999, 59, 150],
    ]
  );
  assert.ok(SEO_FAQS.length >= 5);
});

test('YatraSathi Travel & Business SaaS aligns dual modules, future expansion scope, and SEO schemas', () => {
  const yatraSeo = resolveRouteSeo({ page: 'product-detail', slug: 'travel' });
  assert.equal(yatraSeo.canonicalPath, '/products/travel');
  assert.ok(yatraSeo.title.includes('YatraSathi'));
  assert.equal(yatraSeo.structuredData.length, 2);
  assert.equal(YATRA_TRAVELLER_FEATURES.length, 6);
  assert.equal(YATRA_BUSINESS_FEATURES.length, 8);
  assert.equal(YATRA_AUDIENCE_CORE.length, 4);
  assert.equal(YATRA_FUTURE_EXPANSION.length, 2);
  assert.equal(YATRA_FAQS.length, 8);
});

test('EduVerb product page aligns 13 programmes, 4 proposed tracks, 5 pathways, 8 showcases, and SEO schemas', () => {
  const eduSeo = resolveRouteSeo({ page: 'product-detail', slug: 'eduverb' });
  assert.equal(eduSeo.canonicalPath, '/products/eduverb');
  assert.ok(eduSeo.title.includes('EduVerb'));
  assert.equal(eduSeo.structuredData.length, 2);
  assert.equal(EDUVERB_PROGRAMMES.length, 13);
  assert.equal(EDUVERB_PROGRAMMES.filter((p) => p.provisional).length, 4);
  assert.equal(EDUVERB_PATHWAYS.length, 5);
  assert.equal(EDUVERB_INCLUSIONS.length, 8);
  assert.equal(EDUVERB_SHOWCASE_PROJECTS.length, 8);
  assert.equal(EDUVERB_FAQS.length, 5);
});

test('SEO structured data uses https://www.aiplicity.io canonical origin', () => {
  const homeSeo = resolveRouteSeo({ page: 'home' });
  const serialized = JSON.stringify(homeSeo.structuredData);
  assert.ok(serialized.includes('https://www.aiplicity.io'));
  assert.ok(!serialized.includes('aiplicity-web.vercel.app'));
});
