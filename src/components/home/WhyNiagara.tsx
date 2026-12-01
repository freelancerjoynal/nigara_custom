"use client";

import Image from "next/image";
import SectionHeading from "@/components/global/SectionHeading";
import { useContent } from "@/components/global/LanguageProvider";

export default function WhyNiagara() {
  const c = useContent();
  const { why } = c.home;

  return (
    <section className="section section--why">
      <div className="why-bg" aria-hidden="true">
        <Image src="/pictures/6.jpeg" alt="" fill sizes="100vw" />
      </div>
      <div className="shell">
        <SectionHeading
          eyebrow={why.eyebrow}
          title={
            <>
              {why.title.before}<span className="text-gold">{why.title.accent}</span>
            </>
          }
          description={why.description}
        />

        <div className="why-cards">
          {c.data.reasons.map((reason) => (
            <article className="why-card-dark" key={reason.title}>
              <span className="why-card-dark__icon" aria-hidden="true">✦</span>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
