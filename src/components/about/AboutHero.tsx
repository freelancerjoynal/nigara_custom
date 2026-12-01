"use client";

import Image from "next/image";
import PageHero from "@/components/global/PageHero";
import { useContent } from "@/components/global/LanguageProvider";

export default function AboutHero() {
  const c = useContent();
  const { hero } = c.about;

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        description={hero.description}
      />
      <section className="about-lead">
        <div className="shell about-lead__grid">
          <div className="about-lead__image">
            <Image
              src="/pictures/5.jpeg"
              alt={hero.imageAlt}
              fill
              sizes="(max-width: 900px) 90vw, 440px"
            />
          </div>
          <div className="about-lead__copy">
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              {hero.pointOfView}
            </p>
            <h2 className="section-title">{hero.titleBlock}</h2>
            {hero.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
