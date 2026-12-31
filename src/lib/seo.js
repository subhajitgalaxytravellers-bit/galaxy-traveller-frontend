// SEO helpers shared by page-level generateMetadata functions.

export const SITE_URL = (
  process.env.NEXT_PUBLIC_URL || 'https://galaxytravellers.com'
).replace(/\/$/, '');

export const DEFAULT_SHARE_IMAGE = '/opengraph-home.jpg';

// The root layout's title template already appends " | Galaxy Travellers",
// so strip the brand from page titles to avoid "X | Galaxy Travellers | Galaxy Travellers".
export function pageTitle(title, fallback = '') {
  const t = String(title || fallback || '')
    .replace(/\s*[|\-–—]\s*Galaxy\s*Travell?ers?\s*$/i, '')
    .trim();
  return t || fallback;
}

// Trim descriptions to ~160 chars on a word boundary and drop placeholder dots.
export function metaDescription(text, fallback = '') {
  const clean = String(text || fallback || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[,\s]*\.{3,}/g, '.')
    .replace(/\s+/g, ' ')
    .trim();
  if (clean.length <= 160) return clean;
  const cut = clean.slice(0, 157);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:\s]+$/, '')}...`;
}

export function absoluteImage(src) {
  if (!src) return `${SITE_URL}${DEFAULT_SHARE_IMAGE}`;
  if (/^https?:\/\//i.test(src)) return src;
  return `${SITE_URL}${src.startsWith('/') ? '' : '/'}${src}`;
}

// Metadata for fixed pages (about, contact, listings...). Each page keeps its
// own title; the site-wide default SEO from the CMS is only used on the home page.
export function staticMetadata({ title, description, path, image, noindex = false }) {
  const t = pageTitle(title);
  const img = absoluteImage(image);
  return {
    title: t,
    description,
    alternates: { canonical: path },
    ...(noindex && { robots: { index: false, follow: true } }),
    openGraph: {
      title: t,
      description,
      url: path,
      images: [{ url: img, width: 1200, height: 630, alt: t }],
    },
    twitter: { card: 'summary_large_image', title: t, description, images: [img] },
  };
}
