"use client";

import SectionHeading from "@/components/global/SectionHeading";
import { useContent } from "@/components/global/LanguageProvider";

export default function MissionVision() {
  const c = useContent();
  const { missionVision } = c.about;

  return (
    <section className="section section--tinted">
      <div className="shell">
        <SectionHeading
          eyebrow={missionVision.eyebrow}
          title={
            <>
              {missionVision.title.before}{" "}
              <span className="text-ice">{missionVision.title.accent}</span>
            </>
          }
        />

        <div className="mission-grid">
          <article className="glass-card mission-card">
            <span className="mission-card__label">{missionVision.mission.label}</span>
            <h3>{missionVision.mission.title}</h3>
            <p>{missionVision.mission.description}</p>
            <ul className="check-list">
              {missionVision.mission.points.map((point) => (
                <li key={point}>
                  <span aria-hidden="true">✓</span>
                  {point}
                </li>
              ))}
            </ul>
          </article>

          <article className="glass-card mission-card">
            <span className="mission-card__label">{missionVision.vision.label}</span>
            <h3>{missionVision.vision.title}</h3>
            {missionVision.vision.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </article>
        </div>
      </div>
    </section>
  );
}
