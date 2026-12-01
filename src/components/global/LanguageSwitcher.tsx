"use client";

import { useContent, useLanguage } from "./LanguageProvider";

export default function LanguageSwitcher() {
  const { locale, toggleLocale } = useLanguage();
  const c = useContent();
  const targetLabel = locale === "en" ? c.prompt.bangla : c.prompt.english;

  return (
    <button
      type="button"
      className="language-switch"
      onClick={toggleLocale}
      aria-label={`${c.common.languageSwitch}: ${targetLabel}`}
      title={`${c.common.languageSwitch}: ${targetLabel}`}
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M3.4 9h17.2M3.4 15h17.2M12 3c2.2 2.4 3.3 5.3 3.3 9S14.2 18.6 12 21c-2.2-2.4-3.3-5.3-3.3-9S9.8 5.4 12 3Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <span lang={locale === "en" ? "en" : "bn"}>{locale === "en" ? "EN" : "বাং"}</span>
    </button>
  );
}
