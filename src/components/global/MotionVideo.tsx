"use client";

import { useEffect, useRef, useState } from "react";
import { useContent } from "./LanguageProvider";

type MotionVideoProps = {
  className?: string;
  poster?: string;
  label?: string;
  lazy?: boolean;
  src?: string;
};

const defaultVideoSrc = "/videos/niagrawaterfall.mp4";

export default function MotionVideo({
  className = "",
  poster = "/pictures/herobg.png",
  label,
  lazy = false,
  src,
}: MotionVideoProps) {
  const c = useContent();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection;
    const shouldPlay = !reducedMotion.matches && !connection?.saveData;
    setEnabled(shouldPlay);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !enabled) return;
    video.muted = true;

    const play = () => {
      void video.play().catch(() => {
        // Autoplay can be blocked by the browser; the poster remains visible.
      });
    };

    if (!lazy) {
      play();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          play();
        } else {
          video.pause();
        }
      },
      { rootMargin: "120px 0px", threshold: 0.1 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [lazy, enabled]);

  if (!enabled) {
    return (
      <img
        src={poster}
        alt={label || ""}
        className={className}
        loading="lazy"
        aria-hidden={label ? undefined : true}
      />
    );
  }

  return (
    <video
      ref={videoRef}
      className={className}
      muted
      loop
      playsInline
      autoPlay
      preload="metadata"
      poster={poster}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      tabIndex={-1}
    >
      <source src={src || defaultVideoSrc} type="video/mp4" />
      {c.common.videoFallback}
    </video>
  );
}
