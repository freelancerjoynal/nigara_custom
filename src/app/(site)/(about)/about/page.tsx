import type { Metadata } from "next";
import { en } from "@/content";
import {
  AboutHero,
  AboutServices,
  AboutWhy,
  MissionVision,
  Philosophy,
} from "@/components/about";

export const metadata: Metadata = {
  title: en.pages.about.title,
  description: en.pages.about.description,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Philosophy />
      <MissionVision />
      <AboutServices />
      <AboutWhy />
    </>
  );
}
