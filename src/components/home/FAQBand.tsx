"use client";

import SectionHeading from "@/components/global/SectionHeading";
import { useContent } from "@/components/global/LanguageProvider";

export default function FAQBand() {
  const c = useContent();
  const { faq } = c.home;

  return (
    <section className="section section--faq">
      <div className="shell faq-grid">
        <div className="faq-grid__copy">
          <SectionHeading
            eyebrow={faq.eyebrow}
            title={
              <>
                {faq.title.before}<span className="text-gold">{faq.title.accent}</span>
              </>
            }
            description={faq.description}
          />
        </div>
        <div className="faq-list">
          {faq.items.map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
