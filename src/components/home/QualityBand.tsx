"use client";

import Image from "next/image";
import SectionHeading from "@/components/global/SectionHeading";
import { useContent } from "@/components/global/LanguageProvider";

export default function QualityBand() {
  const c = useContent();
  const { quality } = c.home;

  return (
    <section className="section section--quality">
      <div className="shell quality-grid">
        <div className="quality-grid__copy">
          <SectionHeading
            eyebrow={quality.eyebrow}
            title={
              <>
                {quality.title.before}<span className="text-gold">{quality.title.accent}</span>
              </>
            }
            description={quality.description}
          />
          <ul className="quality-list">
            {quality.points.map((point) => (
              <li key={point}>
                <span aria-hidden="true">✓</span>
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div className="quality-grid__media">
          <div className="quality-media">
            <Image
              src="/pictures/8.jpeg"
              alt={quality.imageAlts.main}
              fill
              sizes="(max-width: 900px) 90vw, 540px"
            />
          </div>
          <div className="quality-media quality-media--small">
            <Image
              src="/pictures/reference/purification.jpg"
              alt={quality.imageAlts.small}
              fill
              sizes="280px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
