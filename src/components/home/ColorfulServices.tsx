"use client";

import Image from "next/image";
import SectionHeading from "@/components/global/SectionHeading";
import { useContent } from "@/components/global/LanguageProvider";

const serviceStyles = [
  { className: "service-card--blue", icon: "◆", image: "/pictures/4.jpeg" },
  { className: "service-card--gold", icon: "✦", image: "/pictures/5.jpeg" },
  { className: "service-card--mint", icon: "●", image: "/pictures/6.jpeg" },
  { className: "service-card--rose", icon: "★", image: "/pictures/7.jpeg" },
  { className: "service-card--violet", icon: "◇", image: "/pictures/8.jpeg" },
  { className: "service-card--sky", icon: "✧", image: "/pictures/2.jpeg" },
];

type Props = { limit?: number };

export default function ColorfulServices({ limit }: Props) {
  const c = useContent();
  const { services } = c.home;
  const items = typeof limit === "number" ? c.data.services.slice(0, limit) : c.data.services;

  return (
    <section className="section section--services" id="services">
      <div className="shell">
        <div className="section__head-row">
          <SectionHeading
            eyebrow={services.eyebrow}
            title={
              <>
                {services.title.before}<span className="text-gold">{services.title.accent}</span>
              </>
            }
            description={services.description}
          />
          <p className="section-side-note">{services.sideNote}</p>
        </div>

        <div className="service-showcase">
          {items.map((service, index) => {
            const style = serviceStyles[index % serviceStyles.length];
            return (
              <article
                className={`service-showcase__card ${style.className}${index >= 4 ? " service-card--desktop-only" : ""}`}
                key={`${service.number}-${service.title}`}
              >
                <div className="service-showcase__image">
                  <Image src={style.image} alt="" fill sizes="(max-width: 800px) 80vw, 310px" />
                </div>
                <div className="service-showcase__body">
                  <span className="service-showcase__icon" aria-hidden="true">
                    {style.icon}
                  </span>
                  <span className="service-showcase__number">{service.number}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
