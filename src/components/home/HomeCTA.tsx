"use client";

import Image from "next/image";
import CTALink from "@/components/global/CTALink";
import { useContent } from "@/components/global/LanguageProvider";

export default function HomeCTA() {
  const c = useContent();
  const { cta } = c.home;

  return (
    <section className="section home-cta">
      <div className="shell">
        <div className="home-cta__panel">
          <div className="home-cta__glow" aria-hidden="true" />
          <div className="cta-photo cta-photo--one" aria-hidden="true">
            <Image src="/pictures/4.jpeg" alt="" fill sizes="(max-width: 800px) 0px, 190px" />
          </div>
          <div className="cta-photo cta-photo--two" aria-hidden="true">
            <Image src="/pictures/8.jpeg" alt="" fill sizes="(max-width: 800px) 0px, 150px" />
          </div>

          <div className="home-cta__content">
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              {cta.eyebrow}
            </p>
            <h2 className="section-title">
              {cta.title.before}<span className="text-gold">{cta.title.accent}</span>
            </h2>
            <p>{cta.description}</p>
            <div className="home-cta__actions">
              <CTALink href="/contact">{cta.contact}</CTALink>
              <a className="text-link" href={`tel:${c.site.phoneInternational}`}>
                {cta.orCall} {c.site.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
