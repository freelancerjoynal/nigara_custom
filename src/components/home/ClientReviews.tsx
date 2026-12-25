"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import SectionHeading from "@/components/global/SectionHeading";
import { useContent } from "@/components/global/LanguageProvider";

export default function ClientReviews() {
  const c = useContent();
  const reviews = c.data.clientReviews;
  const copy = c.home.reviews;
  const viewportRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const updateControls = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const maxScroll = viewport.scrollWidth - viewport.clientWidth;
    setCanPrev(viewport.scrollLeft > 2);
    setCanNext(viewport.scrollLeft < maxScroll - 2);
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    updateControls();
    viewport.addEventListener("scroll", updateControls, { passive: true });
    const observer = new ResizeObserver(updateControls);
    observer.observe(viewport);
    return () => {
      viewport.removeEventListener("scroll", updateControls);
      observer.disconnect();
    };
  }, [reviews.length, updateControls]);

  if (reviews.length === 0) return null;

  const scrollByCard = (direction: 1 | -1) => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const track = viewport.firstElementChild as HTMLElement | null;
    const card = viewport.querySelector<HTMLElement>(".review-card");
    if (!card) return;
    const gap = parseFloat(getComputedStyle(track || viewport).columnGap || "0") || 0;
    const step = card.getBoundingClientRect().width + gap;
    const maxScroll = viewport.scrollWidth - viewport.clientWidth;
    const target = Math.min(Math.max(viewport.scrollLeft + direction * step, 0), maxScroll);
    viewport.scrollTo({ left: target, behavior: "smooth" });
  };

  return (
    <section id="reviews" className="section section--reviews">
      <div className="shell">
        <div className="section__head-row reviews-head">
          <SectionHeading
            eyebrow={copy.eyebrow}
            title={
              <>
                {copy.title.before}
                <span className="text-gold">{copy.title.accent}</span>
              </>
            }
            description={copy.description}
          />
          <div className="reviews-controls">
            <button
              type="button"
              className="reviews-control"
              onClick={() => scrollByCard(-1)}
              disabled={!canPrev}
              aria-label={copy.previous}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              className="reviews-control"
              onClick={() => scrollByCard(1)}
              disabled={!canNext}
              aria-label={copy.next}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        <div
          ref={viewportRef}
          className="reviews-viewport"
          role="region"
          aria-label={copy.carouselAria}
          tabIndex={0}
        >
          <div className="reviews-track">
            {reviews.map((review, index) => (
              <figure className="review-card" key={review.id}>
                <div className="review-card__media">
                  <Image
                    src={review.image}
                    alt={review.alt || `${copy.screenshotAlt} ${index + 1}`}
                    fill
                    sizes="(max-width: 560px) 82vw, (max-width: 800px) 46vw, (max-width: 1100px) 31vw, 22rem"
                  />
                </div>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
