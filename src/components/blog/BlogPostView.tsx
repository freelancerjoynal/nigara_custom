"use client";

import Image from "next/image";
import Link from "next/link";
import { useContent } from "@/components/global/LanguageProvider";

type Post = {
  slug: string;
  image: string;
  titleEn: string;
  titleBn: string;
  excerptEn: string;
  excerptBn: string;
  bodyEn: string;
  bodyBn: string;
};

export default function BlogPostView({ post }: { post: Post }) {
  const c = useContent();
  const isBn = c.locale === "bn";
  const title = isBn ? post.titleBn : post.titleEn;
  const excerpt = isBn ? post.excerptBn : post.excerptEn;
  const body = isBn ? post.bodyBn : post.bodyEn;

  return (
    <>
      <section className="blog-hero">
        <div className="shell">
          <p className="eyebrow"><span className="eyebrow__dot" aria-hidden="true" />{isBn ? "ব্লগ" : "Blog"}</p>
          <h1 className="section-title">{title}</h1>
          <p className="section-lead">{excerpt}</p>
          <div style={{ marginTop: "1rem" }}>
            <Link href="/#sectors" className="btn btn--ghost">{isBn ? "← ফিরে যান" : "← Back"}</Link>
          </div>
        </div>
      </section>
      <section className="blog-article">
        <div className="shell">
          <div className="blog-article__image">
            <Image src={post.image} alt={title} fill sizes="(max-width: 900px) 100vw, 1100px" />
          </div>
          <div className="blog-article__body">
            {body.split(/\n\n+/).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
