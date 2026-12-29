import { motion, useScroll, useTransform } from "framer-motion";

const revealUp = {
  hidden: {
    opacity: 0,
    y: 60,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const revealSmall = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function Hero({ config }) {
  const { scrollY } = useScroll();

  /* =========================================
     DYNAMIC CONFIG WITH SAFE FALLBACKS
  ========================================== */
  const theme = config?.theme || {};
  const bgColor = theme.bgColor || "#f3f1e8";
  const textColor = theme.textColor || "#111111";
  const accentColor = theme.accentColor || "#facc15";
  const fontHeading = theme.fontHeading || undefined;

  const availabilityText = config?.availabilityText || "Available for work";
  const locationText = config?.locationText || "India";
  const yearText = config?.yearText || "2026";
  const heroSubheadline = config?.heroSubheadline || "Code & curiosity.";
  const footerFocus = config?.footerFocus || "React / Node / AI";

  // Split roleTitle on "&" into two clean lines if present
  const roleParts = (
    config?.roleTitle || "Full-Stack Developer & AI & Digital Experiences"
  )
    .split(/\s*&\s*/)
    .filter(Boolean);
  const roleLine1 = roleParts[0] || "Full-Stack Developer";
  const roleLine2 = roleParts.slice(1).join(" & ") || "AI & Digital Experiences";

  // Split heroHeadline into 2 staggered display lines
  const headlineWords = (config?.heroHeadline || "RAKESH RATH")
    .trim()
    .split(/\s+/);
  const headlineLine1 = headlineWords[0] || "RAKESH";
  const headlineLine2 = headlineWords.slice(1).join(" ") || "";

  /* =========================================
     SCROLL TRANSFORMS
  ========================================== */

  const titleY = useTransform(scrollY, [0, 700], [0, -120]);
  const titleOpacity = useTransform(scrollY, [0, 550], [1, 0.35]);
  const metaY = useTransform(scrollY, [0, 500], [0, -50]);
  const bottomY = useTransform(scrollY, [0, 500], [0, 40]);
  const scrollOpacity = useTransform(scrollY, [0, 150], [1, 0]);

  return (
    <section
      id="home"
      style={{ backgroundColor: bgColor, color: textColor }}
      className="
        relative
        flex
        min-h-screen
        w-full
        overflow-hidden
        px-5
        pb-8
        pt-28
        sm:px-8
        md:px-12
        md:pb-10
        md:pt-32
        lg:px-16
      "
    >
      <div
        className="
          relative
          mx-auto
          flex
          min-h-[calc(100vh-9rem)]
          w-full
          max-w-[1500px]
          flex-col
          justify-between
          md:min-h-[calc(100vh-10rem)]
        "
      >
        {/* =========================================
            TOP INFORMATION
        ========================================== */}

        <motion.div
          style={{ y: metaY }}
          initial="hidden"
          animate="visible"
          variants={revealSmall}
          className="grid gap-8 md:grid-cols-12"
        >
          {/* Left */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5">
                <span
                  style={{ backgroundColor: accentColor }}
                  className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
                />
                <span
                  style={{ backgroundColor: accentColor }}
                  className="relative inline-flex h-2.5 w-2.5 rounded-full"
                />
              </span>

              <span className="text-[10px] font-medium uppercase tracking-[0.2em] opacity-50">
                {availabilityText}
              </span>
            </div>
          </div>

          {/* Center */}
          <div className="md:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.2em] opacity-40">
              {roleLine1}
            </p>

            <p className="mt-1 text-[10px] uppercase tracking-[0.2em] opacity-40">
              {roleLine2}
            </p>
          </div>

          {/* Right */}
          <div className="md:col-span-4 md:text-right">
            <p className="text-[10px] uppercase tracking-[0.2em] opacity-40">
              {locationText}
            </p>

            <p className="mt-1 text-[10px] uppercase tracking-[0.2em] opacity-40">
              {yearText}
            </p>
          </div>
        </motion.div>

        {/* =========================================
            MAIN NAME
        ========================================== */}

        <motion.div
          style={{
            y: titleY,
            opacity: titleOpacity,
          }}
          initial="hidden"
          animate="visible"
          variants={revealUp}
          className="relative z-10 my-auto py-20 md:py-24"
        >
          {/* Small label */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              delay: 0.25,
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mb-5 flex items-center gap-3 md:mb-7"
          >
            <span className="h-px w-8 bg-current opacity-30 md:w-12" />
            <span className="text-[10px] uppercase tracking-[0.22em] opacity-40">
              Hello, I&apos;m
            </span>
          </motion.div>

          {/* Line 1 */}
          <div className="overflow-hidden">
            <motion.h1
              style={{ fontFamily: fontHeading }}
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{
                delay: 0.15,
                duration: 1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
                whitespace-nowrap
                text-[19vw]
                font-semibold
                uppercase
                leading-[0.72]
                tracking-[-0.085em]
                sm:text-[18vw]
                md:text-[13vw]
                lg:text-[12vw]
              "
            >
              {headlineLine1}
            </motion.h1>
          </div>

          {/* Line 2 */}
          {headlineLine2 && (
            <div className="overflow-hidden">
              <motion.h1
                style={{ fontFamily: fontHeading }}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{
                  delay: 0.25,
                  duration: 1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="
                  ml-[8vw]
                  whitespace-nowrap
                  text-[19vw]
                  font-semibold
                  uppercase
                  leading-[0.72]
                  tracking-[-0.085em]
                  sm:text-[18vw]
                  md:ml-[10vw]
                  md:text-[13vw]
                  lg:ml-[8vw]
                  lg:text-[12vw]
                "
              >
                {headlineLine2}
              </motion.h1>
            </div>
          )}

          {/* Accent bar */}
          <motion.div
            style={{ backgroundColor: accentColor }}
            initial={{ width: 0 }}
            animate={{ width: "clamp(70px, 12vw, 180px)" }}
            transition={{
              delay: 1,
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-7 h-2 md:mt-10 md:h-3"
          />
        </motion.div>

        {/* =========================================
            BOTTOM INFORMATION
        ========================================== */}

        <motion.div
          style={{ y: bottomY }}
          initial="hidden"
          animate="visible"
          variants={revealSmall}
          transition={{ delay: 0.7 }}
          className="grid gap-8 border-t border-current/15 pt-5 md:grid-cols-12 md:pt-6"
        >
          {/* Left */}
          <div className="md:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.2em] opacity-40">
              Building with
            </p>
            <p className="mt-2 text-sm font-medium">{heroSubheadline}</p>
          </div>

          {/* Center */}
          <div className="md:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.2em] opacity-40">
              Focus
            </p>
            <p className="mt-2 text-sm font-medium">{footerFocus}</p>
          </div>

          {/* Right */}
          <div className="md:col-span-4 md:text-right">
            <p className="text-[10px] uppercase tracking-[0.2em] opacity-40">
              Scroll to explore
            </p>
            <p className="mt-2 text-sm font-medium">↓</p>
          </div>
        </motion.div>

        {/* =========================================
            SCROLL INDICATOR
        ========================================== */}

        <motion.div
          style={{ opacity: scrollOpacity }}
          className="
            pointer-events-none
            absolute
            bottom-24
            left-1/2
            hidden
            -translate-x-1/2
            flex-col
            items-center
            gap-3
            md:flex
          "
        >
          <span className="text-[9px] uppercase tracking-[0.25em] opacity-30">
            Scroll
          </span>

          <motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="h-10 w-px bg-current opacity-25"
          />
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;