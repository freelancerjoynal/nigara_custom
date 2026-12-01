"use client";

import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/global/SectionHeading";
import { useContent } from "@/components/global/LanguageProvider";

export default function ServicesOverview() {
  const c = useContent();
  const { services } = c.home;
  const { overview } = services;

  return (
    <section className="section" id="services">
      <div className="shell">
        <div className="section__head-row">
          <SectionHeading
            eyebrow={overview.eyebrow}
            title={
              <>
                {overview.title.before} <span className="text-ice">{overview.title.accent}</span>
              </>
            }
            description={overview.description}
          />
          <Link href="/about" className="text-link">
            {services.allServices} <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="services-layout">
          <div className="services-visual">
            <Image
              src="/pictures/3.jpeg"
              alt={services.visual.imageAlt}
              fill
              sizes="(max-width: 1020px) 90vw, 320px"
            />
            <div className="services-visual__shade" aria-hidden="true" />
            <div className="services-visual__copy">
              <span className="services-visual__badge">{services.visual.badge}</span>
              <p>{services.visual.copy}</p>
            </div>
          </div>

          <div className="card-grid card-grid--two">
            {c.data.services.map((service) => (
              <article className="glass-card service-card" key={service.number}>
                <span className="service-card__number">{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
