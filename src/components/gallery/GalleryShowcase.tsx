"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { useContent } from "@/components/global/LanguageProvider";

export default function GalleryShowcase() {
  const c = useContent();
  const images = c.data.galleryImages;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const active = activeIndex === null ? null : (images[activeIndex] ?? null);

  const close = useCallback(() => setActiveIndex(null), []);
  const previous = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current - 1 + images.length) % images.length,
    );
  }, [images.length]);
  const next = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % images.length,
    );
  }, [images.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") previous();
      if (event.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.dispatchEvent(new Event("app:lock-scroll"));
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      window.dispatchEvent(new Event("app:unlock-scroll"));
    };
  }, [activeIndex, close, previous, next]);

  return (
    <section className="section gallery-section">
      <div className="shell">
        <div className="gallery-grid">
          {images.map((image, index) => (
            <button
              type="button"
              className={index === 0 ? "gallery-tile gallery-tile--featured" : "gallery-tile"}
              key={image.src}
              onClick={() => setActiveIndex(index)}
              aria-label={`${c.gallery.openImage} ${index + 1}: ${image.title}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 700px) 46vw, (max-width: 1100px) 31vw, 280px"
                unoptimized
              />
              <span className="gallery-tile__overlay">
                <span className="gallery-tile__index">{String(index + 1).padStart(2, "0")}</span>
                <span className="gallery-tile__title">{image.title}</span>
              </span>
            </button>
          ))}
        </div>
        <p className="gallery-note">{c.gallery.note}</p>
      </div>

      {active ? (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={close}
        >
          <button type="button" className="lightbox__close" onClick={close} aria-label={c.gallery.closeImage}>
            ✕
          </button>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            onClick={(event) => {
              event.stopPropagation();
              previous();
            }}
            aria-label={c.gallery.previousImage}
          >
            ←
          </button>
          <div className="lightbox__content" onClick={(event) => event.stopPropagation()}>
            <Image
              src={active.src}
              alt={active.alt}
              width={active.width}
              height={active.height}
              sizes="(max-width: 800px) 90vw, 60vw"
              className="lightbox__image"
              unoptimized
            />
            <div className="lightbox__caption">
              <h2>{active.title}</h2>
              <p>{active.caption}</p>
              <span>
                {(activeIndex ?? 0) + 1} / {images.length}
              </span>
            </div>
          </div>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            onClick={(event) => {
              event.stopPropagation();
              next();
            }}
            aria-label={c.gallery.nextImage}
          >
            →
          </button>
        </div>
      ) : null}
    </section>
  );
}
