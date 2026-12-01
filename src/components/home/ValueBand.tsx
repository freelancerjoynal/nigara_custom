"use client";

import { useContent } from "@/components/global/LanguageProvider";

export default function ValueBand() {
  const c = useContent();

  return (
    <section className="value-band">
      <div className="shell value-band__grid">
        {c.home.valueBand.map((value, index) => (
          <div className="value-band__item" key={value.title}>
            <span className="value-band__number">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h2>{value.title}</h2>
              <p>{value.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
