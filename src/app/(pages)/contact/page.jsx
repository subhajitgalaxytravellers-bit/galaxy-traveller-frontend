import ContactClient from "./ContactClient";
import { staticMetadata } from '@/lib/seo';


export async function generateMetadata() {
  return staticMetadata({
    title: "Contact Us",
    description: "Get in touch to plan your next trip. Our team will help you tailor the perfect journey.",
    path: "/contact"
  });
}

export default function Page() {
  return <ContactClient />;
}
