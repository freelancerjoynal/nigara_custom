import type { Metadata } from "next";
import { en } from "@/content";
import { GalleryHero, GalleryShowcase } from "@/components/gallery";

export const metadata: Metadata = {
  title: en.pages.gallery.title,
  description: en.pages.gallery.description,
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <GalleryHero />
      <GalleryShowcase />
    </>
  );
}
