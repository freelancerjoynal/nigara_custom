"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import type { PropsWithChildren } from "react";

type LenisModule = typeof import("lenis/react");

function ScrollController({ useLenis }: { useLenis: LenisModule["useLenis"] }) {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    const stop = () => lenis.stop();
    const start = () => lenis.start();
    window.addEventListener("app:lock-scroll", stop);
    window.addEventListener("app:unlock-scroll", start);
    return () => {
      window.removeEventListener("app:lock-scroll", stop);
      window.removeEventListener("app:unlock-scroll", start);
    };
  }, [lenis]);

  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true });
  }, [pathname, lenis]);

  return null;
}

export default function SmoothScroll({ children }: PropsWithChildren) {
  const pathname = usePathname();
  const [mod, setMod] = useState<LenisModule | null>(null);

  const isAdmin = pathname?.startsWith("/admin");

  useEffect(() => {
    if (isAdmin) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointer = window.matchMedia("(hover: none) and (pointer: coarse)");
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reducedMotion.matches || coarsePointer.matches || saveData) return;

    let cancelled = false;
    const load = () => {
      void import("lenis/react").then((m) => {
        if (!cancelled) setMod(m);
      });
    };

    // Defer smooth-scroll JS so it doesn't compete with initial page load.
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(load, { timeout: 2000 });
      return () => {
        cancelled = true;
        w.cancelIdleCallback?.(id);
      };
    }

    const timer = window.setTimeout(load, 600);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [isAdmin]);

  // The admin dashboard uses native scrolling, and public mobile/touch users
  // get native scrolling for better speed and responsiveness.
  if (isAdmin || !mod) {
    return <>{children}</>;
  }

  const { ReactLenis, useLenis } = mod;
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.14,
        wheelMultiplier: 1,
        smoothWheel: true,
        syncTouch: false,
        virtualScroll: ({ event }) => !event.type.startsWith("touch"),
        anchors: true,
        stopInertiaOnNavigate: true,
        autoRaf: true,
      }}
    >
      {children}
      <ScrollController useLenis={useLenis} />
    </ReactLenis>
  );
}
