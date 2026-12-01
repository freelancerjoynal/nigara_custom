"use client";

import SectionHeading from "@/components/global/SectionHeading";
import { useContent } from "@/components/global/LanguageProvider";

export default function OrderProcess() {
  const c = useContent();
  const { orderProcess } = c.home;

  return (
    <section className="section section--tinted">
      <div className="shell">
        <SectionHeading
          eyebrow={orderProcess.eyebrow}
          title={
            <>
              {orderProcess.title.before}<span className="text-gold">{orderProcess.title.accent}</span>
            </>
          }
          description={orderProcess.description}
          align="center"
        />

        <ol className="step-grid">
          {c.data.orderSteps.map((step) => (
            <li className="step-card" key={step.number}>
              <span className="step-card__number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
