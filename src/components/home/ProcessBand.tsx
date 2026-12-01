"use client";

import Image from "next/image";
import SectionHeading from "@/components/global/SectionHeading";
import { useContent } from "@/components/global/LanguageProvider";

export default function ProcessBand() {
  const c = useContent();
  const { process } = c.home;

  return (
    <section className="section section--process">
      <div className="shell process-grid">
        <div className="process-grid__media">
          <div className="process-media">
            <Image
              src="/pictures/reference/factory.png"
              alt={process.imageAlt}
              fill
              sizes="(max-width: 900px) 90vw, 520px"
            />
          </div>
          <div className="process-badge">
            <strong>{process.badgeValue}</strong>
            <span>{process.badgeLabel}</span>
          </div>
        </div>
        <div className="process-grid__copy">
          <SectionHeading
            eyebrow={process.eyebrow}
            title={
              <>
                {process.title.before}<span className="text-gold">{process.title.accent}</span>
              </>
            }
            description={process.description}
          />
          <div className="process-steps">
            {c.data.orderSteps.map((step) => (
              <div className="process-step" key={step.number}>
                <span className="process-step__num">{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
