"use client";

import Link from "next/link";
import { useContent } from "./LanguageProvider";
import BrandMark from "./BrandMark";

export default function SiteFooter() {
  const c = useContent();

  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer__grid">
          <div className="footer__brand">
            <BrandMark variant="footer" />
            <p>{c.footer.description}</p>
            <p className="footer__tagline">{c.site.tagline}</p>
          </div>

          <div className="footer__column">
            <h2 className="footer__heading">{c.footer.explore}</h2>
            <ul>
              {c.navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/privacy-policy">{c.common.privacyPolicy}</Link>
              </li>
            </ul>
          </div>

          <div className="footer__column">
            <h2 className="footer__heading">{c.footer.businessContact}</h2>
            <ul>
              <li>
                <a href={`tel:${c.site.phoneInternational}`}>{c.site.phone}</a>
              </li>
              <li>
                <a href="mailto:contact@niagaracustombd.com">contact@niagaracustombd.com</a>
              </li>
              <li>
                <a href={c.site.whatsapp} target="_blank" rel="noopener noreferrer">
                  {c.footer.whatsappDirectOrders}
                </a>
              </li>
              <li className="footer__address">{c.site.address}</li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>{c.footer.copyright}</p>
          <p>
            {c.footer.madeBy}{" "}
            <a href="https://uddoktafly.com" target="_blank" rel="noopener noreferrer">
              uddoktafly.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
