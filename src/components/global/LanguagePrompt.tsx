"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  DEFAULT_LOCALE,
  LOCALE_PROMPT_KEY,
  LOCALE_STORAGE_KEY,
  type Locale,
} from "@/content";
import { useContent, useLanguage } from "./LanguageProvider";

const PROMPT_DELAY = 3000;

export default function LanguagePrompt() {
  const pathname = usePathname();
  const { locale, setLocale } = useLanguage();
  const c = useContent();
  const [open, setOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const isAdmin = pathname?.startsWith("/admin");

  const dismiss = useCallback(() => {
    setOpen(false);
    try {
      window.localStorage.setItem(LOCALE_PROMPT_KEY, "seen");
    } catch {
      // Ignore storage errors; the prompt stays closed for this visit.
    }
  }, []);

  useEffect(() => {
    if (isAdmin) return;
    try {
      if (
        locale !== DEFAULT_LOCALE ||
        window.localStorage.getItem(LOCALE_PROMPT_KEY) ||
        window.localStorage.getItem(LOCALE_STORAGE_KEY)
      ) {
        return;
      }
    } catch {
      // Storage may be unavailable; the prompt still appears for this visit.
    }

    const timer = window.setTimeout(() => setOpen(true), PROMPT_DELAY);
    return () => window.clearTimeout(timer);
  }, [locale, isAdmin]);

  useEffect(() => {
    if (!open || isAdmin) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.dispatchEvent(new Event("app:lock-scroll"));
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.dispatchEvent(new Event("app:unlock-scroll"));
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, isAdmin, dismiss]);

  // Safety: never leave the page scroll-locked on admin routes.
  useEffect(() => {
    if (!isAdmin) return;
    document.body.style.overflow = "";
    window.dispatchEvent(new Event("app:unlock-scroll"));
  }, [isAdmin]);

  const choose = (next: Locale) => {
    setLocale(next);
    dismiss();
  };

  if (isAdmin || !open) return null;

  return (
    <div
      className="language-prompt"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
    >
      <div
        className="language-prompt__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="language-prompt-title"
        aria-describedby="language-prompt-description"
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="language-prompt__close"
          onClick={dismiss}
          aria-label={c.prompt.close}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        <p className="eyebrow">
          <span className="eyebrow__dot" aria-hidden="true" />
          {c.prompt.eyebrow}
        </p>
        <h2 id="language-prompt-title" className="language-prompt__title">
          {c.prompt.title}
        </h2>
        <p id="language-prompt-description" className="language-prompt__description">
          {c.prompt.description}
        </p>

        <div className="language-prompt__choices">
          <button type="button" className="language-prompt__choice" onClick={() => choose("en")}>
            <strong lang="en">{c.prompt.english}</strong>
            <span>{c.prompt.englishNote}</span>
          </button>
          <button type="button" className="language-prompt__choice" onClick={() => choose("bn")}>
            <strong lang="bn">{c.prompt.bangla}</strong>
            <span>{c.prompt.banglaNote}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
