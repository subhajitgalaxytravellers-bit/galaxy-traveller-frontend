import { notFound } from 'next/navigation';
import DestinationDetailsClient from '@/components/destinations/DestinationDetailsClient';
import { getDestination } from '@/lib/destinations';
import { absoluteImage, metaDescription, pageTitle } from '@/lib/seo';

// The API wraps the document as { success, data: {...} }.
async function loadDestination(slug) {
  const res = await getDestination(slug);
  return res?.data || null;
}

// Dynamic SEO for each destination
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const destination = await loadDestination(slug);

  if (!destination) {
    return {
      title: 'Destination Not Found',
      robots: { index: false, follow: true },
    };
  }

  const seo = destination.seo || {};
  const title = pageTitle(seo.metaTitle || destination.title, 'Travel Destination');
  const description = metaDescription(
    seo.metaDescription || destination.description,
    `Explore ${destination.title} with curated tours and experiences by Galaxy Travellers.`,
  );
  const shareImage = absoluteImage(
    seo.metaImage || seo.shareImage || destination.heroImg || destination.displayImg,
  );
  const url = `/destination/${slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      images: [{ url: shareImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [shareImage],
    },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const destination = await loadDestination(slug);

  if (!destination) notFound();

  return <DestinationDetailsClient destination={destination} />;
}
