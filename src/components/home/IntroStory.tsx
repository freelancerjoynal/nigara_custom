"use client";

import Image from "next/image";
import SectionHeading from "@/components/global/SectionHeading";
import { useContent } from "@/components/global/LanguageProvider";

export default function IntroStory() {
  const c = useContent();
  const { intro } = c.home;

  return (
    <section className="section section--intro" id="intro">
      <div className="shell intro-grid">
        <div className="intro-grid__copy">
          <SectionHeading
            eyebrow={intro.eyebrow}
            title={
              <>
                {intro.title.before}
                <span className="text-gold">{intro.title.accent}</span>
              </>
            }
            description={intro.description}
          />
          <div className="intro-points">
            {intro.points.map((point, index) => (
              <div className="intro-point" key={point.title}>
                <span className="intro-point__num">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{point.title}</h3>
                  <p>{point.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="intro-grid__media">
          <div className="intro-card intro-card--main">
            <Image
              src="/pictures/3.jpeg"
              alt={intro.imageAlts.main}
              fill
              sizes="(max-width: 900px) 90vw, 520px"
            />
          </div>
          <div className="intro-card intro-card--mini intro-card--mini-a">
            <Image
              src="/pictures/reference/aqua-label.png"
              alt={intro.imageAlts.label}
              fill
              sizes="220px"
            />
          </div>
          <div className="intro-card intro-card--mini intro-card--mini-b">
            <Image
              src="/pictures/reference/bottle-mockup.png"
              alt={intro.imageAlts.mockup}
              fill
              sizes="220px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
