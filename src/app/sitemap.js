import { getAllDestinations } from '@/lib/destinations';
import { getTourGroups } from '@/lib/categories';

const SITE_URL = (
  process.env.NEXT_PUBLIC_URL || 'https://galaxytravellers.com'
).replace(/\/$/, '');
const API_BASE = (process.env.NEXT_PUBLIC_BASE_API || '').replace(/\/$/, '');

export const revalidate = 3600;

// Walk every page of a paginated list endpoint ({ items, totalPages }).
async function fetchAllPages(path) {
  const items = [];
  let page = 1;
  let totalPages = 1;
  try {
    do {
      const res = await fetch(`${API_BASE}/api/${path}?page=${page}&limit=50`, {
        next: { revalidate: 3600 },
      });
      if (!res.ok) break;
      const data = (await res.json())?.data;
      items.push(...(data?.items || []));
      totalPages = data?.totalPages || 1;
      page += 1;
    } while (page <= totalPages && page <= 50);
  } catch (e) {
    console.error(`Sitemap fetch failed for ${path}:`, e);
  }
  return items;
}

const lastMod = (doc) => {
  const d = new Date(doc?.updatedAt || doc?.createdAt || Date.now());
  return Number.isNaN(d.getTime()) ? new Date() : d;
};

export default async function sitemap() {
  const [destinationData, tours, blogs, groups] = await Promise.all([
    getAllDestinations().catch(() => null),
    fetchAllPages('tour'),
    fetchAllPages('blog'),
    getTourGroups().catch(() => []),
  ]);

  const destinations =
    destinationData?.data?.group?.flatMap((g) => g.destinations)?.filter((d) => d?.slug) || [];

  const staticUrls = ['', '/tours', '/destinations', '/blogs', '/flyer', '/about', '/contact', '/policy', '/terms'].map(
    (path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: new Date(),
      changeFrequency: path === '' ? 'daily' : 'weekly',
      priority: path === '' ? 1 : 0.7,
    }),
  );

  const categoryUrls = groups.flatMap((g) => [
    { url: `${SITE_URL}/tours/${g.tag}`, lastModified: new Date(), priority: 0.7 },
    ...(g.regions || []).map((r) => ({
      url: `${SITE_URL}/tours/${g.tag}/${r.tag}`,
      lastModified: new Date(),
      priority: 0.6,
    })),
  ]);

  const tourUrls = tours
    .filter((t) => t?.slug)
    .map((t) => ({ url: `${SITE_URL}/tour/${t.slug}`, lastModified: lastMod(t), priority: 0.9 }));

  const blogUrls = blogs
    .filter((b) => b?.slug)
    .map((b) => ({ url: `${SITE_URL}/blog/${b.slug}`, lastModified: lastMod(b), priority: 0.6 }));

  const destinationUrls = destinations.map((d) => ({
    url: `${SITE_URL}/destination/${d.slug}`,
    lastModified: lastMod(d),
    priority: 0.7,
  }));

  // De-duplicate in case a slug appears in more than one list.
  const seen = new Set();
  return [...staticUrls, ...categoryUrls, ...tourUrls, ...destinationUrls, ...blogUrls].filter((u) =>
    seen.has(u.url) ? false : seen.add(u.url),
  );
}
