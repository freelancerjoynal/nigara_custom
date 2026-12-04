import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import BlogPostView from "@/components/blog/BlogPostView";

type Props = { params: Promise<{ slug: string }> };

const fallbackSlugs = [
  { slug: "restaurants" },
  { slug: "hotels-cafes" },
  { slug: "corporate-offices" },
  { slug: "weddings-events" },
];

async function getAllSlugs() {
  "use cache";
  cacheTag("site-data");
  cacheLife("hours");
  try {
    const posts = await prisma.blogPost.findMany({ where: { active: true }, select: { slug: true } });
    if (posts.length > 0) return posts.map((p) => ({ slug: p.slug }));
    return fallbackSlugs;
  } catch {
    return fallbackSlugs;
  }
}

export async function generateStaticParams() {
  return getAllSlugs();
}

async function getPost(slug: string) {
  "use cache";
  cacheTag("site-data");
  cacheTag(`blog-${slug}`);
  cacheLife("hours");
  try {
    return await prisma.blogPost.findUnique({ where: { slug, active: true } });
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Post" };
  return {
    title: post.titleEn,
    description: post.excerptEn,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { images: post.imageUrl ? [post.imageUrl] : [] },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <BlogPostView
      post={{
        slug: post.slug,
        image: post.imageUrl,
        titleEn: post.titleEn,
        titleBn: post.titleBn,
        excerptEn: post.excerptEn,
        excerptBn: post.excerptBn,
        bodyEn: post.bodyEn,
        bodyBn: post.bodyBn,
      }}
    />
  );
}
