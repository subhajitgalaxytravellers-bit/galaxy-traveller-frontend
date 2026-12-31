import BookingsClient from './BookingsClient';
import { staticMetadata } from '@/lib/seo';


export async function generateMetadata() {
  return staticMetadata({
    title: "My Bookings",
    description: "Review and manage your tour bookings, payments and invoices.",
    path: "/bookings",
    noindex: true
  });
}

export default function Page() {
  return <BookingsClient />;
}
