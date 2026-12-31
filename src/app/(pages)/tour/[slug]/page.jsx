import { getTour, getSimilarTours } from '@/lib/tours';
import TourPageClient from '@/components/tour/TourDetailsClient';
import toTourModel from '@/lib/mapTourModel'; // move mapper OUT of client
import { notFound } from 'next/navigation';
import { SITE_URL, absoluteImage, metaDescription, pageTitle } from '@/lib/seo';

// ----------------------
// DYNAMIC SEO
// ----------------------
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const apiTour = await getTour(slug);

  if (!apiTour) {
    return {
      title: 'Tour Not Found',
      robots: { index: false, follow: true },
    };
  }

  const seo = apiTour?.seo || {};
  const title = pageTitle(seo.metaTitle || apiTour.title, 'Tour Details');
  const description = metaDescription(
    seo.metaDescription || apiTour.brief || apiTour.description,
    `${apiTour.title} tour package by Galaxy Travellers.`,
  );
  const image = absoluteImage(seo.metaImage || seo.shareImage || apiTour.heroImg);
  const url = `/tour/${slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

// ----------------------
// PAGE SSR
// ----------------------
export default async function Page({ params }) {
  const { slug } = await params;
  const apiTour = await getTour(slug);

  if (!apiTour) return notFound();

  const tour = await toTourModel(apiTour); // MAP ON SERVER
  const similar = await getSimilarTours(apiTour);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: apiTour.title,
    description: metaDescription(apiTour.seo?.metaDescription || apiTour.brief || apiTour.description),
    image: absoluteImage(apiTour.heroImg),
    url: `${SITE_URL}/tour/${slug}`,
    ...(apiTour.place && { touristType: apiTour.place }),
    provider: { '@type': 'TravelAgency', name: 'Galaxy Travellers', url: SITE_URL },
  };

  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <TourPageClient tour={tour} similar={similar} />
    </>
  );
}
