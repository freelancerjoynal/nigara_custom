"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import SectionHeading from "@/components/global/SectionHeading";
import { useContent } from "@/components/global/LanguageProvider";

type Props = {
  limit?: number;
  showAllLink?: boolean;
};

export default function ClientsSection({ limit, showAllLink = false }: Props) {
  const c = useContent();
  const stories = c.data.clientStories;
  const visibleStories = typeof limit === "number" ? stories.slice(0, limit) : stories;
  const [selected, setSelected] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (selected === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.dispatchEvent(new Event("app:lock-scroll"));

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelected(null);
      } else if (event.key === "ArrowLeft") {
        setSelected((current) =>
          current === null
            ? null
            : (current - 1 + visibleStories.length) % visibleStories.length,
        );
      } else if (event.key === "ArrowRight") {
        setSelected((current) =>
          current === null ? null : (current + 1) % visibleStories.length,
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.dispatchEvent(new Event("app:unlock-scroll"));
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected, visibleStories.length]);

  useEffect(() => {
    if (selected !== null) closeButtonRef.current?.focus();
  }, [selected]);

  const story = selected === null ? null : visibleStories[selected];
  const reference = selected === null ? "" : String(selected + 1).padStart(2, "0");

  const step = (direction: number) => {
    setSelected((current) =>
      current === null
        ? null
        : (current + direction + visibleStories.length) % visibleStories.length,
    );
  };

  return (
    <section id="clients" className="section section--clients">
      <div className="shell">
        <div className="section__head-row">
          <SectionHeading
            eyebrow={c.home.clients.eyebrow}
            title={
              <>
                {c.home.clients.title.before}
                <span className="text-gold">{c.home.clients.title.accent}</span>
              </>
            }
            description={c.home.clients.description}
          />
          <p className="section-side-note">{c.home.clients.sideNote}</p>
        </div>

        <div className="client-grid">
          {visibleStories.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`client-card${index >= 4 ? " client-card--desktop-only" : ""}`}
              onClick={() => setSelected(index)}
              aria-label={`${c.home.clients.openDetails} ${item.client}`}
            >
              <span className="client-card__inner">
                <Image
                  src={item.image}
                  alt={`${c.home.clients.cardAlt} ${item.client}`}
                  fill
                  sizes="(max-width: 700px) 45vw, (max-width: 1200px) 30vw, 20rem"
                />
                <span className="client-card__sector">{item.sector}</span>
                <span className="client-card__quote">“{item.feedback}”</span>
              </span>
            </button>
          ))}
        </div>

        {showAllLink ? (
          <div className="section__actions section__actions--center">
            <Link href="/clients" className="btn btn--ghost">
              {c.home.clientShowcase.viewAll} <span aria-hidden="true">→</span>
            </Link>
          </div>
        ) : null}
      </div>

      {story ? (
        <div
          className="client-modal"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelected(null);
          }}
        >
          <div
            className="client-modal__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="client-modal-title"
          >
            <button
              ref={closeButtonRef}
              type="button"
              className="client-modal__close"
              onClick={() => setSelected(null)}
              aria-label={c.home.clients.closeStory}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>

            <div className="client-modal__media">
              <Image
                key={story.id}
                src={story.image}
                alt={`${c.home.clients.cardAlt} ${story.client}`}
                fill
                sizes="(max-width: 700px) 90vw, 420px"
              />
            </div>

            <div className="client-modal__body">
              <p className="eyebrow">
                <span className="eyebrow__dot" aria-hidden="true" />
                {c.home.clients.storyLabel} {reference}
              </p>
              <h2 id="client-modal-title" className="client-modal__title">
                {story.client}
              </h2>
              <p className="client-modal__feedback">“{story.feedback}”</p>
              <p className="client-modal__detail">{story.detail}</p>

              <dl className="client-modal__details">
                <div>
                  <dt>{c.home.clients.labels.reference}</dt>
                  <dd>{story.id}</dd>
                </div>
                <div>
                  <dt>{c.home.clients.labels.sector}</dt>
                  <dd>{story.sector}</dd>
                </div>
                <div>
                  <dt>{c.home.clients.labels.project}</dt>
                  <dd>{story.project}</dd>
                </div>
                <div>
                  <dt>{c.home.clients.labels.labelStyle}</dt>
                  <dd>{story.label}</dd>
                </div>
              </dl>

              <div className="client-modal__actions">
                <button type="button" className="client-modal__nav" onClick={() => step(-1)}>
                  {c.home.clients.previous}
                </button>
                <button type="button" className="client-modal__nav" onClick={() => step(1)}>
                  {c.home.clients.next}
                </button>
                <a
                  href={c.whatsapp.quoteUrl}
                  className="btn btn--primary client-modal__order"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {c.home.clients.order}
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
