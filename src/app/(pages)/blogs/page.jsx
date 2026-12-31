import BlogListClient from '@/components/blog/BlogListClient';
import { getBlogsPage } from '@/lib/blogs';
import { staticMetadata } from '@/lib/seo';


export async function generateMetadata() {
  return staticMetadata({
    title: "Travel Blog - Stories & Guides",
    description: "Travel stories, destination guides and practical tips from the Galaxy Travellers team.",
    path: "/blogs",
    image: "/assets/hero-blog.jpg"
  });
}

export default async function Page() {
  const limit = 9;
  const initialPage = await getBlogsPage({ page: 1, limit });

  return <BlogListClient initialPage={initialPage} limit={limit} />;
}
