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
