import { useEffect } from "react";
import Lenis from "lenis";

function SmoothScroll() {
  useEffect(() => {
    // Respect users who prefer reduced motion.
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (prefersReducedMotion.matches) {
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1,
    });

    let animationFrame = null;
    let isPageVisible = !document.hidden;

    const raf = (time) => {
      if (isPageVisible) {
        lenis.raf(time);
      }

      animationFrame = requestAnimationFrame(raf);
    };

    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden;

      // Stop any active scrolling animation when leaving the page.
      if (!isPageVisible) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    animationFrame = requestAnimationFrame(raf);

    // Keep your existing global Lenis access.
    window.__lenis = lenis;

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );

      delete window.__lenis;

      lenis.destroy();
    };
  }, []);

  return null;
}

export default SmoothScroll;