"use client";

import CTALink from "@/components/global/CTALink";
import MotionVideo from "@/components/global/MotionVideo";
import SectionHeading from "@/components/global/SectionHeading";
import { useContent } from "@/components/global/LanguageProvider";

export default function SourceStory() {
  const c = useContent();
  const { source } = c.home;

  return (
    <section className="section section--source" id="source">
      <div className="shell source-layout">
        <div className="source-video">
          <MotionVideo
            lazy
            className="source-video__media"
            label={source.videoLabel}
          />
          <span className="source-video__badge" aria-hidden="true">
            {source.badge}
          </span>
        </div>

        <div className="source-copy">
          <SectionHeading
            eyebrow={source.eyebrow}
            title={
              <>
                {source.title.before}<span className="text-gold">{source.title.accent}</span>
              </>
            }
            description={source.description}
          />
          <ul className="source-notes">
            {source.notes.map((note) => (
              <li key={note.number}>
                <span className="source-notes__num">{note.number}</span>
                <div>
                  <h3>{note.title}</h3>
                  <p>{note.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <CTALink href="/about" className="source-cta">
            {source.cta}
          </CTALink>
        </div>
      </div>
    </section>
  );
}
