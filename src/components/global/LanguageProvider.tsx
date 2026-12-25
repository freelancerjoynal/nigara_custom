"use client";


import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  content,
  DEFAULT_LOCALE,
  isLocale,
  LOCALE_STORAGE_KEY,
  type Content,
  type Locale,
} from "@/content";
import type { PublicSiteData } from "@/lib/site-data-shared";
import { localizePublicData, whatsappLinkForNumber } from "@/lib/site-data-shared";

type LanguageContextValue = {
  locale: Locale;
  c: Content;
  dynamicData: PublicSiteData | null;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);
const LOCALE_CHANGE_EVENT = "ncw:locale-change";
let memoryLocale: Locale | null = null;

function readLocale(): Locale {
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (isLocale(stored)) return stored;
  } catch {
    // Storage may be unavailable in private browsing; use the in-memory value.
  }
  return memoryLocale ?? DEFAULT_LOCALE;
}

function getServerLocale(): Locale {
  return DEFAULT_LOCALE;
}

function subscribeToLocale(onStoreChange: () => void) {
  const onChange = () => onStoreChange();
  const onStorage = (event: StorageEvent) => {
    if (event.key === LOCALE_STORAGE_KEY) onStoreChange();
  };

  window.addEventListener(LOCALE_CHANGE_EVENT, onChange);
  window.addEventListener("storage", onStorage);

  return () => {
    window.removeEventListener(LOCALE_CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

function pageTitleFor(c: Content, pathname: string) {
  if (pathname === "/") return c.pages.home.title;
  if (pathname.startsWith("/about")) return c.pages.about.title;
  if (pathname.startsWith("/contact")) return c.pages.contact.title;
  if (pathname.startsWith("/gallery")) return c.pages.gallery.title;
  if (pathname.startsWith("/privacy-policy")) return c.pages.privacy.title;
  if (pathname.startsWith("/clients")) return c.home.clients.title.before + c.home.clients.title.accent;
  if (pathname.startsWith("/blog/")) return c.home.sectors.title.before + c.home.sectors.title.accent;
  return c.meta.defaultTitle;
}

function mergeContent(base: Content, dynamicData: PublicSiteData | null, locale: Locale): Content {
  if (!dynamicData) return base;
  const localized = localizePublicData(dynamicData, locale);
  const settings = dynamicData.settings;
  const quoteMessage = base.whatsapp.quoteMessage;
  const chatMessage = base.whatsapp.chatMessage;
  const merged = structuredClone(base);

  merged.site.phone = settings.phone;
  merged.site.phoneInternational = settings.phoneIntl;
  merged.site.whatsapp = `https://wa.me/${settings.whatsappNumberIntl.replace(/[^\d]/g, "") || settings.whatsappNumber.replace(/[^\d]/g, "")}`;
  merged.site.address = locale === "bn" ? settings.addressBn : settings.addressEn;
  merged.whatsapp.quoteUrl = whatsappLinkForNumber(settings.whatsappNumberIntl || settings.whatsappNumber, quoteMessage);
  merged.whatsapp.chatUrl = whatsappLinkForNumber(settings.whatsappNumberIntl || settings.whatsappNumber, chatMessage);

  merged.data.clientReviews = localized.clientReviews;
  if (localized.clientStories.length > 0) merged.data.clientStories = localized.clientStories;
  if (localized.services.length > 0) merged.data.services = localized.services;
  if (localized.galleryImages.length > 0) merged.data.galleryImages = localized.galleryImages;
  if (localized.products.length > 0) {
    merged.home.products.items = localized.products.map((item) => ({
      title: item.title,
      note: item.note,
      image: item.image,
      accent: item.accent,
    }));
  }
  if (localized.blogPosts.length > 0) {
    merged.home.sectors.items = localized.blogPosts.map((item) => ({
      title: item.title,
      image: item.image,
      slug: item.slug,
      excerpt: item.excerpt,
      body: item.body,
    })) as typeof merged.home.sectors.items;
  }

  return merged;
}

export function LanguageProvider({
  children,
  dynamicData = null,
}: {
  children: ReactNode;
  dynamicData?: PublicSiteData | null;
}) {

  const locale = useSyncExternalStore(subscribeToLocale, readLocale, getServerLocale);
  const c = useMemo(() => mergeContent(content[locale], dynamicData, locale), [locale, dynamicData]);

  useEffect(() => {
    const pathname = window.location.pathname;
    const root = document.documentElement;

    root.lang = c.htmlLang;
    root.classList.toggle("lang-en", locale === "en");
    root.classList.toggle("lang-bn", locale === "bn");

    document.title = c.meta.titleTemplate.replace("%s", pageTitleFor(c, pathname));

    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", c.meta.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", c.meta.ogTitle);

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute("content", c.meta.ogDescription);

    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute("content", c.ogLocale);
  }, [locale, c]);

  const setLocale = useCallback((next: Locale) => {
    memoryLocale = next;
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors; the language still changes for this visit.
    }
    window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(readLocale() === "en" ? "bn" : "en");
  }, [setLocale]);

  const value = useMemo<LanguageContextValue>(
    () => ({ locale, c, dynamicData, setLocale, toggleLocale }),
    [locale, c, dynamicData, setLocale, toggleLocale],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return context;
}

export function useContent() {
  return useLanguage().c;
}

export function useDynamicData() {
  return useLanguage().dynamicData;
}
