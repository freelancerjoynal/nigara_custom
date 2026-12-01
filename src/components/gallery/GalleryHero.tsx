"use client";

import PageHero from "@/components/global/PageHero";
import { useContent } from "@/components/global/LanguageProvider";

export default function GalleryHero() {
  const c = useContent();
  const { hero } = c.gallery;

  return (
    <PageHero
      eyebrow={hero.eyebrow}
      title={hero.title}
      description={hero.description}
    />
  );
}
