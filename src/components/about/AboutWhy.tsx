"use client";

import CTALink from "@/components/global/CTALink";
import SectionHeading from "@/components/global/SectionHeading";
import { useContent } from "@/components/global/LanguageProvider";

export default function AboutWhy() {
  const c = useContent();
  const { why } = c.about;

  return (
    <section className="section section--tinted">
      <div className="shell">
        <SectionHeading
          eyebrow={why.eyebrow}
          title={
            <>
              {why.title.before} <span className="text-ice">{why.title.accent}</span>
            </>
          }
        />

        <div className="card-grid card-grid--three">
          {c.data.reasons.map((reason) => (
            <article className="glass-card reason-card" key={reason.title}>
              <span className="reason-card__check" aria-hidden="true">
                ✓
              </span>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </article>
          ))}
        </div>

        <div className="about-why__cta">
          <CTALink href="/contact">{why.cta}</CTALink>
        </div>
      </div>
    </section>
  );
}
