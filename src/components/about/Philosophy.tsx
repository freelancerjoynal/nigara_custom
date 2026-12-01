"use client";

import Image from "next/image";
import { useContent } from "@/components/global/LanguageProvider";

export default function Philosophy() {
  const c = useContent();
  const { philosophy } = c.about;

  return (
    <section className="section philosophy">
      <div className="shell philosophy__grid">
        <div className="philosophy__image">
          <Image
            src="/pictures/2.jpeg"
            alt={philosophy.imageAlt}
            fill
            sizes="(max-width: 900px) 90vw, 340px"
          />
          <span>{philosophy.imageCaption}</span>
        </div>
        <div className="philosophy__panel">
          <p className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            {philosophy.eyebrow}
          </p>
          <blockquote>
            <p>{philosophy.quote}</p>
            <footer>{philosophy.footer}</footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
