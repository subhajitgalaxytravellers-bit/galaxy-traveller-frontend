import TermsContent from "@/components/terms/TermsContent";
import { parsePolicy } from "@/lib/policy";
import { staticMetadata } from '@/lib/seo';

export async function generateMetadata() {
  return staticMetadata({
    title: "Terms & Conditions",
    description: "Booking, payment, cancellation and travel terms for Galaxy Travellers tours.",
    path: "/terms"
  });
}

async function getTerms() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/api/policy`, {
    cache: "force-cache",
    next: { revalidate: 3600 },
  });
  return res.json();
}

export default async function TermsPage() {
  const { terms, updatedAt } = await getTerms();
  const sections = parsePolicy(terms || "");

  return <TermsContent sections={sections} updatedAt={updatedAt} />;
}
