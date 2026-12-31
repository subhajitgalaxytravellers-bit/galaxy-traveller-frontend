import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { SITE_URL } from '@/lib/seo';

/**
 * Visible breadcrumb trail plus matching BreadcrumbList structured data.
 * items: [{ label, href }] — the last item is the current page (href optional).
 * tone: 'light' on dark hero images, 'default' on light backgrounds.
 */
export default function Breadcrumbs({ items = [], tone = 'default', className = '' }) {
  const trail = [{ label: 'Home', href: '/' }, ...items.filter((i) => i?.label)];
  if (trail.length < 2) return null;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      ...(item.href ? { item: `${SITE_URL}${item.href === '/' ? '' : item.href}` } : {}),
    })),
  };

  const muted = tone === 'light' ? 'text-white/70 hover:text-white' : 'text-muted-foreground hover:text-primary';
  const current = tone === 'light' ? 'text-white' : 'text-foreground';
  const sep = tone === 'light' ? 'text-white/40' : 'text-muted-foreground/60';

  return (
    <nav aria-label='Breadcrumb' className={className}>
      <ol className='flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs sm:text-sm'>
        {trail.map((item, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={`${item.label}-${i}`} className='flex min-w-0 items-center gap-1.5'>
              {last || !item.href ? (
                <span aria-current={last ? 'page' : undefined} className={`line-clamp-1 font-medium ${current}`}>
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className={`transition-colors ${muted}`}>
                  {item.label}
                </Link>
              )}
              {!last && <ChevronRight aria-hidden className={`h-3.5 w-3.5 shrink-0 ${sep}`} />}
            </li>
          );
        })}
      </ol>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
    </nav>
  );
}
