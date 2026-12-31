import { notFound } from "next/navigation";
import BlogDetailClient from "@/components/blog/BlogDetailClient";
import { getBlog } from "@/lib/blogs";
import { SITE_URL, absoluteImage, metaDescription, pageTitle } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getBlog(slug);

  if (!post) return { title: "Blog Not Found", robots: { index: false, follow: true } };

  const title = pageTitle(post.seo?.metaTitle || post.title, "Travel Blog");
  const description = metaDescription(
    post.seo?.metaDescription || post.bodyAlt || post.description,
    `${post.title} - travel stories and guides from Galaxy Travellers.`,
  );
  const image = absoluteImage(post.seo?.shareImage || post.displayImg);
  const url = `/blog/${slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title,
      description,
      url,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const post = await getBlog(slug);

  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    image: absoluteImage(post.displayImg || post.seo?.shareImage),
    datePublished: post.createdAt,
    dateModified: post.updatedAt || post.createdAt,
    author: { "@type": "Organization", name: post.author || "Galaxy Travellers" },
    publisher: { "@type": "Organization", name: "Galaxy Travellers", logo: { "@type": "ImageObject", url: `${SITE_URL}/assets/logo.png` } },
    mainEntityOfPage: `${SITE_URL}/blog/${slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <BlogDetailClient post={post} />
    </>
  );
}
