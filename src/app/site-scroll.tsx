"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const smoothWheelQuery = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

export default function SiteScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const desktop = window.matchMedia(smoothWheelQuery);
    let teardown: (() => void) | undefined;

    function configure() {
      teardown?.();
      teardown = undefined;
      if (!desktop.matches) return;

      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({
        duration: 1,
        easing: (progress) => 1 - (1 - progress) ** 4,
        autoRaf: false,
        syncTouch: false,
        anchors: false,
        allowNestedScroll: true,
        virtualScroll: ({ event, deltaX, deltaY }) => !(event instanceof WheelEvent) || (
          event.cancelable && !event.defaultPrevented && !event.ctrlKey && !event.metaKey &&
          !event.shiftKey && !event.altKey && Math.abs(deltaY) > Math.abs(deltaX)
        ),
      });

      const unsubscribe = lenis.on("scroll", () => ScrollTrigger.update());
      const tick = (seconds: number) => lenis.raf(seconds * 1000);
      gsap.ticker.lagSmoothing(0);
      gsap.ticker.add(tick);
      ScrollTrigger.refresh(true);

      // Yield to native focus, keyboard, and history scrolling immediately.
      const interrupt = () => {
        if (lenis.isScrolling !== "smooth") return;
        lenis.stop();
        lenis.start();
      };
      const nativeEvents = ["keydown", "pointerdown", "focusin", "hashchange", "popstate", "pagehide"] as const;
      nativeEvents.forEach((event) => window.addEventListener(event, interrupt, true));

      teardown = () => {
        nativeEvents.forEach((event) => window.removeEventListener(event, interrupt, true));
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        unsubscribe();
        lenis.destroy();
      };
    }

    configure();
    desktop.addEventListener("change", configure);
    return () => {
      desktop.removeEventListener("change", configure);
      teardown?.();
    };
  }, [pathname]);

  return null;
}
