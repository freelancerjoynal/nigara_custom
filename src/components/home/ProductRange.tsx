"use client";

import Image from "next/image";
import SectionHeading from "@/components/global/SectionHeading";
import { useContent } from "@/components/global/LanguageProvider";

export default function ProductRange() {
  const c = useContent();
  const { products } = c.home;

  return (
    <section className="section section--products">
      <div className="shell">
        <div className="section__head-row">
          <SectionHeading
            eyebrow={products.eyebrow}
            title={
              <>
                {products.title.before}<span className="text-gold">{products.title.accent}</span>
              </>
            }
            description={products.description}
          />
        </div>

        <div className="product-grid">
          {products.items.map((item) => (
            <article className={`product-card product-card--${item.accent}`} key={item.title}>
              <div className="product-card__image">
                <Image src={item.image} alt={item.title} fill sizes="(max-width: 900px) 90vw, 33vw" />
              </div>
              <div className="product-card__body">
                <h3>{item.title}</h3>
                <p>{item.note}</p>
                <span className="product-card__chip">{products.chip}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
