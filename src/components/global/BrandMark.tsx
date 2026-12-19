"use client";

import Image from "next/image";
import Link from "next/link";
import { useContent, useDynamicData } from "./LanguageProvider";

type BrandMarkProps = {
  variant?: "header" | "footer";
};

export default function BrandMark({ variant = "header" }: BrandMarkProps) {
  const c = useContent();
  const dynamic = useDynamicData();
  const logoUrl = dynamic?.settings.logoUrl || null;
  const homeAria = `${c.site.name} — ${c.common.home}`;

  if (variant === "footer") {
    const footerDefault = !logoUrl;
    return (
      <Link href="/" className="brand-mark brand-mark--footer" aria-label={homeAria}>
        <Image
          src={logoUrl || "/pictures/logo-transparent.png"}
          alt={c.site.name}
          width={880}
          height={1202}
          className={`brand-mark__logo brand-mark__logo--footer${footerDefault ? "" : " brand-mark__logo--custom"}`}
          sizes="80px"
        />
      </Link>
    );
  }

  return (
    <Link href="/" className="brand-mark brand-mark--header" aria-label={homeAria}>
      <Image
        src={logoUrl || "/pictures/logo-white.jpg"}
        alt=""
        width={880}
        height={1202}
        className="brand-mark__logo"
        sizes="90px"
        priority
      />
      <span className="brand-mark__words" aria-hidden="true">
        <span className="brand-mark__name">Niagara</span>
        <span className="brand-mark__sub">Custom</span>
      </span>
    </Link>
  );
}
