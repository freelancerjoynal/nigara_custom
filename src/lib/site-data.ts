import { cacheLife, cacheTag } from "next/cache";
import { en } from "@/content";
import { prisma } from "./prisma";
import type { PublicSiteData, SiteSettingsData } from "./site-data-shared";

export type { PublicSiteData, SiteSettingsData, ProductData, BlogPostData } from "./site-data-shared";
export { localizePublicData, whatsappLinkForNumber } from "./site-data-shared";

const defaultSettings: SiteSettingsData = {
  logoUrl: null,
  whatsappNumber: en.site.phone,
  whatsappNumberIntl: en.site.phoneInternational,
  phone: en.site.phone,
  phoneIntl: en.site.phoneInternational,
  addressEn: en.site.address,
  addressBn: "বাংলা মোটর, কাজী নজরুল ইসলাম এভিনিউ, ঢাকা, বাংলাদেশ",
  contactEmail: "contact@niagaracustombd.com",
  heroMode: "video",
  heroVideoUrl: null,
};

export async function getPublicSiteData(): Promise<PublicSiteData> {
  "use cache";
  cacheTag("site-data");
  cacheLife("hours");

  try {
    const [settings, clientStories, services, products, blogPosts, galleryImages, heroSlides, clientReviews] = await Promise.all([
      prisma.siteSettings.findUnique({ where: { id: 1 } }),
      prisma.clientStory.findMany({ where: { active: true }, orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }] }),
      prisma.service.findMany({ where: { active: true }, orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] }),
      prisma.product.findMany({ where: { active: true }, orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] }),
      prisma.blogPost.findMany({ where: { active: true }, orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }] }),
      prisma.galleryImage.findMany({ where: { active: true }, orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] }),
      prisma.heroSlide.findMany({ where: { active: true }, orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] }).catch(() => []),
      prisma.clientReview.findMany({ where: { active: true }, orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }] }).catch(() => []),
    ]);

    return {
      settings: settings
        ? {
            logoUrl: settings.logoUrl,
            whatsappNumber: settings.whatsappNumber || defaultSettings.whatsappNumber,
            whatsappNumberIntl: settings.whatsappNumberIntl || defaultSettings.whatsappNumberIntl,
            phone: settings.phone || defaultSettings.phone,
            phoneIntl: settings.phoneIntl || defaultSettings.phoneIntl,
            addressEn: settings.addressEn || defaultSettings.addressEn,
            addressBn: settings.addressBn || defaultSettings.addressBn,
            contactEmail: settings.contactEmail || defaultSettings.contactEmail,
            heroMode: settings.heroMode === "images" ? "images" : "video",
            heroVideoUrl: settings.heroVideoUrl || null,
          }
        : defaultSettings,
      clientStories: clientStories.map((item) => ({
        id: item.slug || item.id,
        image: item.imageUrl,
        client: item.nameEn,
        sector: item.sectorEn,
        project: item.projectEn,
        label: item.labelEn,
        feedback: item.feedbackEn,
        detail: item.detailEn,
        nameEn: item.nameEn,
        nameBn: item.nameBn,
        sectorEn: item.sectorEn,
        sectorBn: item.sectorBn,
        projectEn: item.projectEn,
        projectBn: item.projectBn,
        labelEn: item.labelEn,
        labelBn: item.labelBn,
        feedbackEn: item.feedbackEn,
        feedbackBn: item.feedbackBn,
        detailEn: item.detailEn,
        detailBn: item.detailBn,
      })),
      services: services.map((item) => ({
        number: item.number,
        title: item.titleEn,
        description: item.descriptionEn,
        titleEn: item.titleEn,
        titleBn: item.titleBn,
        descriptionEn: item.descriptionEn,
        descriptionBn: item.descriptionBn,
        imageUrl: item.imageUrl,
      })),
      products: products.map((item) => ({
        id: item.id,
        titleEn: item.titleEn,
        titleBn: item.titleBn,
        noteEn: item.noteEn,
        noteBn: item.noteBn,
        image: item.imageUrl,
        accent: item.accent || "blue",
      })),
      blogPosts: blogPosts.map((item) => ({
        id: item.id,
        slug: item.slug,
        image: item.imageUrl,
        titleEn: item.titleEn,
        titleBn: item.titleBn,
        excerptEn: item.excerptEn,
        excerptBn: item.excerptBn,
        bodyEn: item.bodyEn,
        bodyBn: item.bodyBn,
      })),
      galleryImages: galleryImages.map((item) => ({
        src: item.src,
        alt: item.altEn,
        title: item.titleEn,
        caption: item.captionEn,
        width: item.width,
        height: item.height,
        titleEn: item.titleEn,
        titleBn: item.titleBn,
        captionEn: item.captionEn,
        captionBn: item.captionBn,
        altEn: item.altEn,
        altBn: item.altBn,
      })),
      heroSlides: heroSlides.map((item) => ({
        id: item.id,
        imageUrl: item.imageUrl,
        altEn: item.altEn,
        altBn: item.altBn,
      })),
      clientReviews: clientReviews.map((item) => ({
        id: item.id,
        imageUrl: item.imageUrl,
      })),
    };
  } catch (error) {
    console.error("getPublicSiteData failed, using static content fallback", error);
    return {
      settings: defaultSettings,
      clientStories: [],
      services: [],
      products: [],
      blogPosts: [],
      galleryImages: [],
      heroSlides: [],
      clientReviews: [],
    };
  }
}
