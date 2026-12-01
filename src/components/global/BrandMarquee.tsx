"use client";

import { useContent } from "./LanguageProvider";

export default function BrandMarquee() {
  const c = useContent();

  return (
    <div className="marquee" aria-label={c.marquee.aria}>
      <div className="marquee__track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <span className="marquee__group" key={copy}>
            {c.marquee.items.map((word) => (
              <span className="marquee__item" key={`${copy}-${word}`}>
                {word}
                <span className="marquee__star">✦</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
