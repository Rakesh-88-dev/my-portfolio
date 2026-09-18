import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";

function Cursor() {
  const [isDesktop, setIsDesktop] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isDark, setIsDark] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, {
    stiffness: 500,
    damping: 35,
    mass: 0.5,
  });

  const springY = useSpring(mouseY, {
    stiffness: 500,
    damping: 35,
    mass: 0.5,
  });

  /* =========================================
     DESKTOP CHECK
  ========================================== */

  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 768);
    };

    checkDesktop();

    window.addEventListener("resize", checkDesktop);

    return () => {
      window.removeEventListener("resize", checkDesktop);
    };
  }, []);

  /* =========================================
     MOUSE POSITION + DARK BACKGROUND
  ========================================== */

  useEffect(() => {
    if (!isDesktop) return;

    const handleMouseMove = (event) => {
      const { clientX, clientY } = event;

      // Update cursor position
      mouseX.set(clientX);
      mouseY.set(clientY);

      // Detect section underneath cursor
      const element = document.elementFromPoint(
        clientX,
        clientY
      );

      if (!element) return;

      const darkSection = element.closest(
        '[class*="bg-[#111111]"], [class*="bg-[#101010]"], [class*="bg-[#0d0b12]"], [class*="bg-black"]'
      );

      setIsDark(Boolean(darkSection));
    };

    window.addEventListener("mousemove", handleMouseMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [isDesktop, mouseX, mouseY]);

  /* =========================================
     INTERACTIVE ELEMENT HOVER
  ========================================== */

  useEffect(() => {
    if (!isDesktop) return;

    const handleMouseOver = (event) => {
      const target = event.target.closest(
        "a, button, [data-cursor]"
      );

      setIsHovering(Boolean(target));
    };

    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener(
        "mouseover",
        handleMouseOver
      );
    };
  }, [isDesktop]);

  /* =========================================
     CURSOR COLORS
  ========================================== */

  let cursorColor = "#111111";

  if (isDark) {
    cursorColor = "#f3f1e8";
  }

  if (isHovering) {
    cursorColor = "#facc15";
  }

  /* =========================================
     MOBILE
  ========================================== */

  if (!isDesktop) {
    return null;
  }

  /* =========================================
     CURSOR
  ========================================== */

  return (
    <motion.div
      className="
        pointer-events-none
        fixed
        left-0
        top-0
        z-[9999]
        will-change-transform
      "
      style={{
        x: springX,
        y: springY,
      }}
    >
      <motion.div
        animate={{
          width: isHovering ? 46 : 10,
          height: isHovering ? 46 : 10,
          backgroundColor: cursorColor,
          opacity: isHovering ? 0.95 : 1,
        }}
        transition={{
          duration: 0.2,
          ease: "easeOut",
        }}
        className="
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
        "
      />
    </motion.div>
  );
}

export default Cursor;