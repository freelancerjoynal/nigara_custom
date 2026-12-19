"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { closeMenu, toggleMenu, toggleSnow } from "@/store/slices/uiSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useContent } from "./LanguageProvider";
import LanguageSwitcher from "./LanguageSwitcher";
import BrandMark from "./BrandMark";
import WhatsAppChat from "./WhatsAppChat";
import WhatsAppIcon from "./WhatsAppIcon";

export default function SiteHeader() {
  const c = useContent();
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const menuOpen = useAppSelector((state) => state.ui.menuOpen);
  const snowEnabled = useAppSelector((state) => state.ui.snowEnabled);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const isHome = pathname === "/";

  useEffect(() => {
    dispatch(closeMenu());
  }, [pathname, dispatch]);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const delta = y - lastY;
      const scrollingDown = delta > 6;
      const scrollingUp = delta < -6;
      if (y <= 24 || menuOpen) {
        setHidden(false);
      } else if (scrollingDown) {
        setHidden(true);
      } else if (scrollingUp) {
        setHidden(false);
      }
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.dispatchEvent(new Event("app:lock-scroll"));
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") dispatch(closeMenu());
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.dispatchEvent(new Event("app:unlock-scroll"));
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen, dispatch]);

  const solid = scrolled || menuOpen || !isHome;

  return (
    <header
      className={`site-header${solid ? " site-header--scrolled" : ""}${menuOpen ? " site-header--menu-open" : ""}${hidden ? " site-header--hidden" : ""}`}
    >
      <div className="shell site-header__inner">
        <BrandMark />

        <nav className="site-nav" aria-label={c.common.primaryNavigation}>
          {c.navigation.map((item) => {
            const active = !item.href.includes("#") && pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="site-nav__link"
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="site-header__actions">
          <button
            type="button"
            className="snow-toggle"
            onClick={() => dispatch(toggleSnow())}
            aria-pressed={snowEnabled}
            aria-label={snowEnabled ? c.common.snowOn : c.common.snowOff}
            title={snowEnabled ? c.common.snowOnTitle : c.common.snowOffTitle}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 2v20M4 7l16 10M20 7 4 17M12 6l-3-3m3 3 3-3m-3 15-3 3m3-3 3 3"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
          <LanguageSwitcher />
          <a
            href={c.whatsapp.quoteUrl}
            className="header-cta"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={c.common.getQuoteAria}
          >
            <WhatsAppIcon className="header-cta__icon" />
            {c.common.getQuote}
          </a>
          <button
            type="button"
            className="menu-button"
            onClick={() => dispatch(toggleMenu())}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? c.common.closeMenu : c.common.openMenu}
          >
            <span className={menuOpen ? "menu-button__bar is-open" : "menu-button__bar"} />
            <span className={menuOpen ? "menu-button__bar is-open" : "menu-button__bar"} />
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={menuOpen ? "mobile-nav mobile-nav--open" : "mobile-nav"}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-nav__top">
          <Image
            src="/pictures/logo-transparent.png"
            alt={c.site.name}
            width={880}
            height={1202}
            className="mobile-nav__logo"
            sizes="64px"
          />
          <button
            type="button"
            className="mobile-nav__close"
            onClick={() => dispatch(closeMenu())}
            aria-label={c.common.closeMenu}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <nav aria-label={c.common.mobileNavigation}>
          {c.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="mobile-nav__link"
              aria-current={!item.href.includes("#") && pathname === item.href ? "page" : undefined}
              onClick={() => dispatch(closeMenu())}
            >
              {item.label}
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
          <a
            href={c.whatsapp.quoteUrl}
            className="btn btn--primary mobile-nav__cta"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={c.common.getQuoteAria}
          >
            <WhatsAppIcon className="mobile-nav__cta-icon" />
            {c.common.getQuote}
          </a>
          <WhatsAppChat inline />
        </nav>

        <div className="mobile-nav__bottom">
          <p className="mobile-nav__tagline">{c.site.tagline}</p>
          <div className="mobile-nav__contact">
            <a href={`tel:${c.site.phoneInternational}`}>{c.site.phone}</a>
            <span aria-hidden="true">•</span>
            <a
              href={c.whatsapp.quoteUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {c.common.whatsappDirectOrders}
            </a>
          </div>
          <p className="mobile-nav__address">{c.site.address}</p>
        </div>
      </div>
    </header>
  );
}
