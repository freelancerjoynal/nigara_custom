"use client";

import { useContent } from "@/components/global/LanguageProvider";

export default function PolicyContent() {
  const c = useContent();

  return (
    <section className="section policy-section">
      <div className="shell">
        <div className="policy-grid">
          {c.privacy.sections.map((section, index) => (
            <article className="glass-card policy-card" key={section.title} id={`section-${index + 1}`}>
              <span className="policy-card__number">{String(index + 1).padStart(2, "0")}</span>
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.points ? (
                <ul className="check-list">
                  {section.points.map((point) => (
                    <li key={point}>
                      <span aria-hidden="true">•</span>
                      {point}
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
