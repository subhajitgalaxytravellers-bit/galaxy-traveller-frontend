import FlyersClient from "@/components/flyer/FlyersClient";
import { getFlyers } from "@/lib/flyers";
import { staticMetadata } from '@/lib/seo';

export async function generateMetadata() {
  return staticMetadata({
    title: "Travel Offers & Flyers",
    description: "Latest travel offers, packages and promotional flyers from Galaxy Travellers.",
    path: "/flyer"
  });
}

export default async function Page() {
  const limit = 12;
  const result = await getFlyers({ page: 1, limit });
  const initialData = result?.data ?? null;

  if (!initialData) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <p className="text-muted-foreground text-lg">No flyers available right now.</p>
      </div>
    );
  }

  return <FlyersClient initialData={initialData} limit={limit} />;
}
