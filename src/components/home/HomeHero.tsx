"use client";

import CTALink from "@/components/global/CTALink";
import MotionVideo from "@/components/global/MotionVideo";
import { useContent } from "@/components/global/LanguageProvider";
import ClientShowcase from "./ClientShowcase";

export default function HomeHero() {
  const c = useContent();
  const { hero } = c.home;

  return (
    <section className="hero">
      <div className="hero__backdrop" aria-hidden="true">
        <MotionVideo className="hero__video" />
      </div>
      <div className="hero__aura hero__aura--gold" aria-hidden="true" />
      <div className="hero__aura hero__aura--cyan" aria-hidden="true" />

      <div className="shell hero__grid">
        <div className="hero__copy">
          <p className="hero__kicker">
            <span aria-hidden="true" /> {hero.kicker}
          </p>
          <h1 className="hero__title">
            {hero.titleLines[0]}
            <span className="hero__title-gold">{hero.titleLines[1]}</span>
            <span className="hero__title-white">{hero.titleLines[2]}</span>
          </h1>
          <p className="hero__lead">{hero.lead}</p>
          <div className="hero__actions">
            <CTALink href="/contact">{hero.primaryCta}</CTALink>
            <CTALink href="/about" variant="ghost">
              {hero.secondaryCta}
            </CTALink>
          </div>

          <ul className="hero__points">
            {hero.points.map((point) => (
              <li key={point.label}>
                <span aria-hidden="true">{point.icon}</span>
                {point.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__visual" aria-label={hero.visualAria}>
          <div className="hero__ring hero__ring--one" aria-hidden="true" />
          <div className="hero__ring hero__ring--two" aria-hidden="true" />
          <div className="hero__glow" aria-hidden="true" />
          <ClientShowcase />
          <div className="hero__float hero__float--label">
            <span className="hero__float-dot" aria-hidden="true" />
            <span>
              <strong>{hero.realClientLabels}</strong>
              <small>{hero.madeForYourBrand}</small>
            </span>
          </div>
          <div className="hero__float hero__float--cold">
            <span aria-hidden="true">❄</span>
            {hero.mountainCold}
          </div>
          <div className="hero__price-tag">
            <small>{hero.startingFrom}</small>
            <strong>{hero.customQuote}</strong>
          </div>
        </div>
      </div>

      <div className="shell hero__footer">
        <div className="hero__stats">
          {hero.stats.map((stat) => (
            <div className="hero__stat" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
        <a className="hero__scroll" href="#intro">
          <span>{hero.scrollToExplore}</span>
          <span className="hero__scroll-line" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
