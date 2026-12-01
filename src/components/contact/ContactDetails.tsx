"use client";

import { useContent } from "@/components/global/LanguageProvider";

export default function ContactDetails() {
  const c = useContent();
  const { details } = c.contact;

  return (
    <section className="section section--tinted">
      <div className="shell">
        <div className="contact-details__grid">
          <article className="glass-card contact-card">
            <span className="contact-card__icon" aria-hidden="true">
              ☎
            </span>
            <h2>{details.businessContact.title}</h2>
            <p>{details.businessContact.description}</p>
            <a className="contact-card__link" href={`tel:${c.site.phoneInternational}`}>
              {details.businessContact.link}
            </a>
          </article>

          <article className="glass-card contact-card">
            <span className="contact-card__icon" aria-hidden="true">
              ↗
            </span>
            <h2>{details.whatsapp.title}</h2>
            <p>{details.whatsapp.description}</p>
            <a
              className="contact-card__link"
              href={c.site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              {details.whatsapp.link}
            </a>
          </article>

          <article className="glass-card contact-card">
            <span className="contact-card__icon" aria-hidden="true">
              ◈
            </span>
            <h2>{details.address.title}</h2>
            <p>{details.address.description}</p>
            <p className="contact-card__address">{c.site.address}</p>
          </article>
        </div>
        <p className="contact-details__note">{details.note}</p>
      </div>
    </section>
  );
}
