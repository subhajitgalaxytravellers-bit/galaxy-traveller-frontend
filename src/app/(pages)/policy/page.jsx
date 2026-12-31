import PolicyContent from "@/components/policy/PolicyContent";
import { parsePolicy } from "@/lib/policy";
import { staticMetadata } from '@/lib/seo';

export async function generateMetadata() {
  return staticMetadata({
    title: "Privacy Policy",
    description: "How Galaxy Travellers collects, uses and protects your personal information.",
    path: "/policy"
  });
}

async function getPolicy() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/api/policy`, {
    cache: "force-cache",
    next: { revalidate: 3600 },
  });
  return res.json();
}

export default async function PrivacyPolicyPage() {
  const { policies, updatedAt } = await getPolicy();
  const sections = parsePolicy(policies);

  return <PolicyContent sections={sections} updatedAt={updatedAt} />;
}
