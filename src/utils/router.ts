export type AppRoute =
  | { page: 'home' }
  | { page: 'services' }
  | { page: 'service-detail'; slug: string }
  | { page: 'products'; activeProductId?: string }
  | { page: 'product-detail'; slug: string }
  | { page: 'clients'; highlightSlug?: string }
  | { page: 'about' }
  | { page: 'solutions' }
  | { page: 'pricing' }
  | { page: 'contact'; prefillService?: string };

export function normalizePathname(pathname: string): string {
  if (!pathname) return '/';
  const cleaned = pathname.split('?')[0].split('#')[0].replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

export function parseRoute(pathname: string, search = ''): AppRoute {
  const path = normalizePathname(pathname);
  const params = new URLSearchParams(search);

  if (path === '/') {
    return { page: 'home' };
  }
  if (path === '/services') {
    return { page: 'services' };
  }
  if (path.startsWith('/services/')) {
    const slug = decodeURIComponent(path.slice('/services/'.length)).trim();
    if (slug) {
      return { page: 'service-detail', slug };
    }
    return { page: 'services' };
  }
  if (path === '/products') {
    const product = params.get('item') || undefined;
    return { page: 'products', activeProductId: product };
  }
  if (path.startsWith('/products/')) {
    const slug = decodeURIComponent(path.slice('/products/'.length)).trim();
    if (slug) {
      return { page: 'product-detail', slug };
    }
    return { page: 'products' };
  }
  if (path === '/clients') {
    return { page: 'clients' };
  }
  if (path.startsWith('/clients/')) {
    const slug = decodeURIComponent(path.slice('/clients/'.length)).trim();
    if (slug) {
      return { page: 'clients', highlightSlug: slug };
    }
    return { page: 'clients' };
  }
  if (path === '/about') {
    return { page: 'about' };
  }
  if (path === '/solutions') {
    return { page: 'solutions' };
  }
  if (path === '/pricing') {
    return { page: 'pricing' };
  }
  if (path === '/contact') {
    const service = params.get('service') || undefined;
    return { page: 'contact', prefillService: service };
  }
  return { page: 'home' };
}

export function buildServicePath(slug: string): string {
  return `/services/${encodeURIComponent(slug.trim())}`;
}

export function buildContactPath(prefillService?: string): string {
  if (!prefillService) return '/contact';
  return `/contact?service=${encodeURIComponent(prefillService)}`;
}

export function buildProductPath(productId?: string): string {
  if (!productId) return '/products';
  return `/products?item=${encodeURIComponent(productId)}`;
}

export function buildProductDetailPath(slug: string): string {
  return `/products/${encodeURIComponent(slug.trim())}`;
}

export function buildClientPath(slug?: string): string {
  if (!slug) return '/clients';
  return `/clients/${encodeURIComponent(slug.trim())}`;
}
