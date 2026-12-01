"use client";

import { usePathname } from "next/navigation";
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

type LanguageContextValue = {
  locale: Locale;
  c: Content;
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
  return c.meta.defaultTitle;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const locale = useSyncExternalStore(subscribeToLocale, readLocale, getServerLocale);

  useEffect(() => {
    const c = content[locale];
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
  }, [locale, pathname]);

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
    () => ({ locale, c: content[locale], setLocale, toggleLocale }),
    [locale, setLocale, toggleLocale],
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
