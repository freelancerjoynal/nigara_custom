import type { ClientReviewItem, ClientStoryItem, ImageTextItem, TextItem } from "@/content";

export type SiteSettingsData = {
  logoUrl: string | null;
  whatsappNumber: string;
  whatsappNumberIntl: string;
  phone: string;
  phoneIntl: string;
  addressEn: string;
  addressBn: string;
  contactEmail: string;
  heroMode: "video" | "images";
  heroVideoUrl: string | null;
};

export type ProductData = {
  id: string;
  titleEn: string;
  titleBn: string;
  noteEn: string;
  noteBn: string;
  image: string;
  accent: string;
};

export type BlogPostData = {
  id: string;
  slug: string;
  image: string;
  titleEn: string;
  titleBn: string;
  excerptEn: string;
  excerptBn: string;
  bodyEn: string;
  bodyBn: string;
};

export type HeroSlideData = {
  id: string;
  imageUrl: string;
  altEn: string;
  altBn: string;
};

export type ClientReviewData = {
  id: string;
  imageUrl: string;
};

export type PublicSiteData = {
  settings: SiteSettingsData;
  clientStories: Array<ClientStoryItem & { nameEn: string; nameBn: string; sectorEn: string; sectorBn: string; projectEn: string; projectBn: string; labelEn: string; labelBn: string; feedbackEn: string; feedbackBn: string; detailEn: string; detailBn: string }>;
  services: Array<TextItem & { titleEn: string; titleBn: string; descriptionEn: string; descriptionBn: string; imageUrl?: string | null }>;
  products: ProductData[];
  blogPosts: BlogPostData[];
  galleryImages: Array<ImageTextItem & { titleEn: string; titleBn: string; captionEn: string; captionBn: string; altEn: string; altBn: string }>;
  heroSlides: HeroSlideData[];
  clientReviews: ClientReviewData[];
};

function normalizePhone(value: string) {
  return value.replace(/[^\d+]/g, "");
}

function toWhatsappNumber(value: string) {
  const digits = normalizePhone(value).replace(/^\+/, "");
  if (digits.startsWith("880")) return digits;
  if (digits.startsWith("0")) return `88${digits}`;
  return digits;
}

export function whatsappLinkForNumber(number: string, message: string) {
  return `https://wa.me/${toWhatsappNumber(number)}?text=${encodeURIComponent(message)}`;
}

export function localizePublicData(data: PublicSiteData, locale: "en" | "bn") {
  const isBn = locale === "bn";
  return {
    settings: data.settings,
    clientStories: data.clientStories.map((item) => ({
      id: item.id,
      image: item.image,
      client: isBn ? item.nameBn : item.nameEn,
      sector: isBn ? item.sectorBn : item.sectorEn,
      project: isBn ? item.projectBn : item.projectEn,
      label: isBn ? item.labelBn : item.labelEn,
      feedback: isBn ? item.feedbackBn : item.feedbackEn,
      detail: isBn ? item.detailBn : item.detailEn,
    })),
    services: data.services.map((item) => ({
      number: item.number,
      title: isBn ? item.titleBn : item.titleEn,
      description: isBn ? item.descriptionBn : item.descriptionEn,
      imageUrl: item.imageUrl,
    })),
    products: data.products.map((item) => ({
      title: isBn ? item.titleBn : item.titleEn,
      note: isBn ? item.noteBn : item.noteEn,
      image: item.image,
      accent: item.accent,
    })),
    blogPosts: data.blogPosts.map((item) => ({
      slug: item.slug,
      image: item.image,
      title: isBn ? item.titleBn : item.titleEn,
      excerpt: isBn ? item.excerptBn : item.excerptEn,
      body: isBn ? item.bodyBn : item.bodyEn,
    })),
    galleryImages: data.galleryImages.map((item) => ({
      src: item.src,
      alt: isBn ? item.altBn : item.altEn,
      title: isBn ? item.titleBn : item.titleEn,
      caption: isBn ? item.captionBn : item.captionEn,
      width: item.width,
      height: item.height,
    })),
    heroSlides: (data.heroSlides || []).map((item) => ({
      id: item.id,
      imageUrl: item.imageUrl,
      alt: isBn ? item.altBn : item.altEn,
    })),
    clientReviews: (data.clientReviews || []).map((item, index): ClientReviewItem => ({
      id: item.id,
      image: item.imageUrl,
      alt: `${isBn ? "ক্লায়েন্ট রিভিউ স্ক্রিনশট" : "Client review screenshot"} ${index + 1}`,
    })),
  };
}
