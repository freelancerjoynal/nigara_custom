"use client";

import PageHero from "@/components/global/PageHero";
import { useContent } from "@/components/global/LanguageProvider";

export default function ContactHero() {
  const c = useContent();
  const { hero } = c.contact;

  return (
    <PageHero
      eyebrow={hero.eyebrow}
      title={hero.title}
      description={hero.description}
    />
  );
}
