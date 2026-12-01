"use client";

import Image from "next/image";
import SectionHeading from "@/components/global/SectionHeading";
import { useContent } from "@/components/global/LanguageProvider";

export default function SectorsBand() {
  const c = useContent();
  const { sectors } = c.home;

  return (
    <section className="section section--sectors">
      <div className="shell">
        <SectionHeading
          eyebrow={sectors.eyebrow}
          title={
            <>
              {sectors.title.before}<span className="text-gold">{sectors.title.accent}</span>
            </>
          }
          description={sectors.description}
          align="center"
        />
        <div className="sector-grid">
          {sectors.items.map((sector) => (
            <article className="sector-card" key={sector.title}>
              <div className="sector-card__image">
                <Image src={sector.image} alt="" fill sizes="(max-width: 700px) 90vw, 25vw" />
              </div>
              <div className="sector-card__body">
                <h3>{sector.title}</h3>
                <p>{sectors.note}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
