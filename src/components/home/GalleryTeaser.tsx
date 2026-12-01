"use client";

import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/global/SectionHeading";
import { useContent } from "@/components/global/LanguageProvider";

export default function GalleryTeaser() {
  const c = useContent();
  const { gallery } = c.home;

  return (
    <section className="section section--gallery-teaser">
      <div className="shell">
        <div className="section__head-row">
          <SectionHeading
            eyebrow={gallery.eyebrow}
            title={
              <>
                {gallery.title.before}<span className="text-gold">{gallery.title.accent}</span>
              </>
            }
          />
          <Link href="/gallery" className="text-link">
            {gallery.viewAll} <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="teaser-grid">
          {c.data.galleryImages.slice(0, 4).map((image) => (
            <Link href="/gallery" className="teaser-tile" key={image.src}>
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 700px) 45vw, (max-width: 1100px) 25vw, 270px"
              />
              <span className="teaser-tile__caption">{image.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
