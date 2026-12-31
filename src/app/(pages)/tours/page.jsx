import ToursClient from '@/components/tour/TourClient';
import { getSearchToursPage } from '@/lib/tours';
import { staticMetadata } from '@/lib/seo';

export async function generateMetadata() {
  return staticMetadata({
    title: "Explore Tours",
    description: "Browse India and international tour packages, honeymoon trips and group tours by Galaxy Travellers.",
    path: "/tours",
    image: "/assets/hero-travel.jpg"
  });
}

export default async function Page() {
  const limit = 6;
  const initialPage = await getSearchToursPage({ page: 1, limit });

  return <ToursClient initialPage={initialPage} limit={limit} />;
}
