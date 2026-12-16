"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useAppSelector } from "@/store/hooks";

const SnowGlobeScene = dynamic(() => import("./SnowGlobeScene"), { ssr: false });

// Deterministic values keep server HTML and client HTML identical on hydration.
const flakes = Array.from({ length: 20 }, (_, index) => ({
  left: (index * 37) % 100,
  size: 2 + (index % 4),
  duration: 12 + (index % 8),
  delay: -(index * 1.9),
  drift: ((index % 7) - 3) * 14,
  opacity: 0.22 + ((index % 5) * 0.1),
}));

export default function Atmosphere() {
  const pathname = usePathname();
  const snowEnabled = useAppSelector((state) => state.ui.snowEnabled);
  const isAdmin = pathname?.startsWith("/admin");
  const [enable3DSnow, setEnable3DSnow] = useState(false);
  const [ready, setReady] = useState(false);

  // Defer decorative atmosphere work so it doesn't compete with LCP/initial paint.
  useEffect(() => {
    const start = () => setReady(true);
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(start, { timeout: 1500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(start, 300);
    return () => window.clearTimeout(t);
  }, []);

  // The WebGL snow globe is heavy on small/low-power devices. Keep the CSS
  // snowfall but skip loading Three.js where it would hurt scrolling.
  useEffect(() => {
    if (!ready) return;
    const coarsePointer = window.matchMedia("(hover: none) and (pointer: coarse)");
    const smallScreen = window.matchMedia("(max-width: 700px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection;
    setEnable3DSnow(
      !reducedMotion.matches &&
      !coarsePointer.matches &&
      !smallScreen.matches &&
      !connection?.saveData,
    );
  }, [ready]);

  if (isAdmin) return null;
  if (!snowEnabled) return null;

  return (
    <div
      className={snowEnabled ? "atmosphere" : "atmosphere atmosphere--still"}
      aria-hidden="true"
    >
      <div className="atmosphere__sky" />
      <div className="atmosphere__vessel">
        {snowEnabled && enable3DSnow ? <SnowGlobeScene /> : null}
        <div className="atmosphere__vessel-glass" />
      </div>
      <div className="atmosphere__ridge atmosphere__ridge--far" />
      <div className="atmosphere__ridge atmosphere__ridge--mid" />
      <div className="atmosphere__ridge atmosphere__ridge--near" />
      <div className="atmosphere__fog atmosphere__fog--one" />
      <div className="atmosphere__fog atmosphere__fog--two" />
      {ready ? (
        <div className="atmosphere__snow">
          {flakes.map((flake, index) => (
            <span
              key={index}
              className="snowflake"
              style={
                {
                  left: `${flake.left}%`,
                  "--size": `${flake.size}px`,
                  "--duration": `${flake.duration}s`,
                  "--delay": `${flake.delay}s`,
                  "--drift": `${flake.drift}px`,
                  "--flake-opacity": flake.opacity,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      ) : null}
      <div className="atmosphere__veil" />
    </div>
  );
}
