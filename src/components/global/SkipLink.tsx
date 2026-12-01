"use client";

import { useContent } from "./LanguageProvider";

export default function SkipLink() {
  const c = useContent();

  return (
    <a className="skip-link" href="#main-content">
      {c.common.skipToContent}
    </a>
  );
}
