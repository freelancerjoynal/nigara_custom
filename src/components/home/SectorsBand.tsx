"use client";

import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/global/SectionHeading";
import { useContent } from "@/components/global/LanguageProvider";

export default function SectorsBand() {
  const c = useContent();
  const { sectors } = c.home;

  return (
    <section className="section section--sectors">
      <div className="shell">
        <SectionHeading
          eyebrow={sectors.eyebrow}
          title={
            <>
              {sectors.title.before}<span className="text-gold">{sectors.title.accent}</span>
            </>
          }
          description={sectors.description}
          align="center"
        />
        <div className="sector-grid">
          {sectors.items.map((sector) => {
            const inner = (
              <>
                <div className="sector-card__image">
                  <Image src={sector.image} alt="" fill sizes="(max-width: 700px) 90vw, 25vw" />
                </div>
                <div className="sector-card__body">
                  <h3>{sector.title}</h3>
                  <p>{sector.excerpt || sectors.note}</p>
                  {sector.slug ? <span className="blog-card__link">{c.common.getQuote ? (c.locale === "bn" ? "বিস্তারিত দেখুন →" : "Read more →") : "Read more →"}</span> : null}
                </div>
              </>
            );

            return sector.slug ? (
              <Link className="sector-card blog-card" key={sector.slug} href={`/blog/${sector.slug}`}>
                {inner}
              </Link>
            ) : (
              <article className="sector-card" key={sector.title}>
                {inner}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
