import type { Metadata } from "next";
import { en } from "@/content";
import BrandMarquee from "@/components/global/BrandMarquee";
import {
  ClientReviews,
  ClientsSection,
  ColorfulServices,
  FAQBand,
  GalleryTeaser,
  HomeCTA,
  HomeHero,
  IntroStory,
  ProductRange,
  ProcessBand,
  QualityBand,
  SectorsBand,
  SourceStory,
  WhyNiagara,
} from "@/components/home";

export const metadata: Metadata = {
  title: en.pages.home.title,
  description: en.pages.home.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <BrandMarquee />
      <IntroStory />
      <ClientsSection limit={8} showAllLink />
      <SourceStory />
      <ColorfulServices limit={8} />
      <ProductRange />
      <ProcessBand />
      <QualityBand />
      <SectorsBand />
      <WhyNiagara />
      <GalleryTeaser />
      <ClientReviews />
      <FAQBand />
      <HomeCTA />
    </>
  );
}
