"use client";

import SectionHeading from "@/components/global/SectionHeading";
import { useContent } from "@/components/global/LanguageProvider";

export default function AboutServices() {
  const c = useContent();
  const { services } = c.about;

  return (
    <section className="section">
      <div className="shell">
        <SectionHeading
          eyebrow={services.eyebrow}
          title={
            <>
              {services.title.before} <span className="text-ice">{services.title.accent}</span>
            </>
          }
          description={services.description}
        />

        <div className="card-grid card-grid--three">
          {c.data.services.map((service) => (
            <article className="glass-card service-card" key={service.number}>
              <span className="service-card__number">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
