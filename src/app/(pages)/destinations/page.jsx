import DestinationsClient from "@/components/destinations/DestinationsClient";
import { getAllDestinations } from "@/lib/destinations";
import { staticMetadata } from '@/lib/seo';


export async function generateMetadata() {
  return staticMetadata({
    title: "Destinations",
    description: "Explore destinations across India and abroad, with tours and travel experiences by Galaxy Travellers.",
    path: "/destinations"
  });
}

export default async function Page() {
  let continents = [];
  try {
    const data = await getAllDestinations();
    continents = data?.data?.group || [];
  } catch {
    // API unavailable — render empty state gracefully
  }

  return <DestinationsClient continents={continents} />;
}
