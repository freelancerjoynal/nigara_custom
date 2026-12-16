"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, useLenis } from "lenis/react";

function ScrollController() {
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

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // The admin dashboard uses its own native scrolling so it stays snappy and
  // never fights the site-wide smooth-scroll layer.
  if (pathname?.startsWith("/admin")) {
    return <>{children}</>;
  }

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
      <ScrollController />
    </ReactLenis>
  );
}
