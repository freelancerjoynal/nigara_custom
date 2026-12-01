"use client";

import PageHero from "@/components/global/PageHero";
import { useContent } from "@/components/global/LanguageProvider";

export default function PolicyHero() {
  const c = useContent();
  const { hero } = c.privacy;

  return (
    <PageHero
      eyebrow={hero.eyebrow}
      title={hero.title}
      description={hero.description}
    />
  );
}
