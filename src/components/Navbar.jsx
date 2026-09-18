import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const menuItems = [
  { number: "01", label: "About", target: "about" },
  { number: "02", label: "Work", target: "work" },
  { number: "03", label: "Experience", target: "experience" },
  { number: "04", label: "Resume", target: "resume" },
  { number: "05", label: "Capabilities", target: "capabilities" },
  { number: "06", label: "Contact", target: "contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDarkSection, setIsDarkSection] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateNavbar = () => {
      const navbar = document.querySelector("[data-navbar]");
      if (!navbar) return;

      const navbarRect = navbar.getBoundingClientRect();
      const sampleY = navbarRect.bottom + 5;

      const elements = document.elementsFromPoint(
        window.innerWidth / 2,
        sampleY
      );

      const darkElement = elements.find((element) => {
        const className =
          typeof element.className === "string"
            ? element.className
            : "";

        return (
          className.includes("bg-[#111111]") ||
          className.includes("bg-[#101010]") ||
          className.includes("bg-[#0d0b12]") ||
          className.includes("bg-black")
        );
      });

      setIsDarkSection(Boolean(darkElement));
      setScrolled(window.scrollY > 40);
    };

    updateNavbar();

    window.addEventListener("scroll", updateNavbar, {
      passive: true,
    });

    window.addEventListener("resize", updateNavbar);

    return () => {
      window.removeEventListener("scroll", updateNavbar);
      window.removeEventListener("resize", updateNavbar);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const navigateTo = (target) => {
    setMenuOpen(false);

    const element = document.getElementById(target);

    if (!element) return;

    if (window.__lenis) {
      window.__lenis.scrollTo(element, {
        offset: 0,
        duration: 1.2,
      });
    } else {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const goHome = () => {
    setMenuOpen(false);

    if (window.__lenis) {
      window.__lenis.scrollTo(0, {
        duration: 1.2,
      });
    } else {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  const textColor = isDarkSection
    ? "text-[#f3f1e8]"
    : "text-[#111111]";

  const mutedColor = isDarkSection
    ? "text-[#f3f1e8]/50"
    : "text-black/45";

  return (
    <>
      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <motion.header
        data-navbar
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.8,
          delay: 0.2,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          fixed
          left-0
          top-0
          z-[100]
          w-full
          px-5
          py-5
          sm:px-8
          md:px-12
          md:py-6
          lg:px-16
        "
      >
        <div
          className="
            mx-auto
            flex
            max-w-[1500px]
            items-center
            justify-between
          "
        >
          {/* =================================================
              LOGO
          ================================================= */}

          <button
            type="button"
            onClick={goHome}
            data-cursor
            className={`
              group
              flex
              items-center
              gap-3
              transition-colors
              duration-500
              ${textColor}
            `}
          >
            <span className="text-xl font-semibold tracking-[-0.08em]">
              RR
            </span>

            <span
              className={`
                h-4
                w-px
                transition-colors
                duration-500
                ${
                  isDarkSection
                    ? "bg-[#f3f1e8]/30"
                    : "bg-black/20"
                }
              `}
            />

            <span
              className={`
                text-[9px]
                uppercase
                tracking-[0.2em]
                transition-colors
                duration-500
                ${mutedColor}
              `}
            >
              26
            </span>
          </button>

          {/* =================================================
              CENTER STATUS
          ================================================= */}

          <div
            className={`
              absolute
              left-1/2
              hidden
              -translate-x-1/2
              items-center
              gap-2
              transition-colors
              duration-500
              md:flex
              ${mutedColor}
            `}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#facc15] opacity-60" />

              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#facc15]" />
            </span>

            <span className="text-[9px] uppercase tracking-[0.2em]">
              Available for work
            </span>
          </div>

          {/* =================================================
              MENU BUTTON
          ================================================= */}

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            data-cursor
            className={`
              group
              flex
              items-center
              gap-3
              transition-colors
              duration-500
              ${textColor}
            `}
          >
            <span className="hidden text-[9px] uppercase tracking-[0.2em] sm:block">
              Menu
            </span>

            <span className="flex w-8 flex-col gap-1.5">
              <span
                className={`
                  h-px
                  w-full
                  transition-colors
                  duration-500
                  ${
                    isDarkSection
                      ? "bg-[#f3f1e8]"
                      : "bg-[#111111]"
                  }
                `}
              />

              <span
                className={`
                  ml-auto
                  h-px
                  w-5
                  transition-colors
                  duration-500
                  ${
                    isDarkSection
                      ? "bg-[#f3f1e8]"
                      : "bg-[#111111]"
                  }
                `}
              />
            </span>
          </button>
        </div>
      </motion.header>

      {/* =====================================================
          FULLSCREEN MENU
      ===================================================== */}

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="
              fixed
              inset-0
              z-[200]
              flex
              min-h-screen
              flex-col
              bg-[#111111]
              text-[#f3f1e8]
            "
          >
            {/* =================================================
                MENU TOP
            ================================================= */}

            <div
              className="
                flex
                items-center
                justify-between
                px-5
                py-5
                sm:px-8
                md:px-12
                md:py-6
                lg:px-16
              "
            >
              {/* Logo */}

              <button
                type="button"
                onClick={goHome}
                data-cursor
                className="flex items-center gap-3"
              >
                <span className="text-xl font-semibold tracking-[-0.08em]">
                  RR
                </span>

                <span className="h-4 w-px bg-[#f3f1e8]/30" />

                <span className="text-[9px] uppercase tracking-[0.2em] text-[#f3f1e8]/50">
                  26
                </span>
              </button>

              {/* Close */}

              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                data-cursor
                className="group flex items-center gap-3"
              >
                <span className="hidden text-[9px] uppercase tracking-[0.2em] text-[#f3f1e8]/50 sm:block">
                  Close
                </span>

                <span className="relative flex h-8 w-8 items-center justify-center">
                  <span className="absolute h-px w-8 rotate-45 bg-[#f3f1e8]" />
                  <span className="absolute h-px w-8 -rotate-45 bg-[#f3f1e8]" />
                </span>
              </button>
            </div>

            {/* =================================================
                MENU CONTENT
            ================================================= */}

            <div className="flex flex-1 items-center px-5 sm:px-8 md:px-12 lg:px-16">
              <div className="w-full">
                <div className="mb-8 text-[9px] uppercase tracking-[0.25em] text-[#f3f1e8]/30">
                  Navigation
                </div>

                <nav>
                  {menuItems.map((item, index) => (
                    <motion.button
                      key={item.target}
                      type="button"
                      onClick={() => navigateTo(item.target)}
                      data-cursor
                      initial={{
                        opacity: 0,
                        x: -30,
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                      }}
                      transition={{
                        delay: 0.08 + index * 0.07,
                        duration: 0.6,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="
                        group
                        flex
                        w-full
                        items-center
                        gap-5
                        border-b
                        border-[#f3f1e8]/15
                        py-4
                        text-left
                        transition-colors
                        duration-300
                        hover:bg-[#facc15]
                        hover:text-[#111111]
                        sm:py-5
                        md:py-6
                      "
                    >
                      {/* Number */}

                      <span className="w-8 text-[9px] tracking-[0.2em] opacity-40 transition-opacity group-hover:opacity-100">
                        {item.number}
                      </span>

                      {/* Label */}

                      <span className="text-5xl font-medium tracking-[-0.06em] sm:text-6xl md:text-7xl lg:text-8xl">
                        {item.label}
                      </span>

                      {/* Arrow */}

                      <span className="ml-auto hidden text-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:block">
                        ↗
                      </span>
                    </motion.button>
                  ))}
                </nav>
              </div>
            </div>

            {/* =================================================
                MENU FOOTER
            ================================================= */}

            <div
              className="
                grid
                gap-6
                border-t
                border-[#f3f1e8]/15
                px-5
                py-6
                sm:px-8
                md:grid-cols-3
                md:px-12
                lg:px-16
              "
            >
              {/* Based */}

              <div>
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#f3f1e8]/30">
                  Based in
                </p>

                <p className="mt-2 text-sm">
                  India
                </p>
              </div>

              {/* Connect */}

              <div>
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#f3f1e8]/30">
                  Connect
                </p>

                <div className="mt-2 flex gap-5 text-sm">
                  <a
                    href="https://github.com/Rakesh-88-dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor
                    className="transition-colors hover:text-[#facc15]"
                  >
                    GitHub ↗
                  </a>

                  <a
                    href="https://www.linkedin.com/in/rakesh-rath-86153a23b/"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor
                    className="transition-colors hover:text-[#facc15]"
                  >
                    LinkedIn ↗
                  </a>
                </div>
              </div>

              {/* Email */}

              <div className="md:text-right">
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#f3f1e8]/30">
                  Email
                </p>

                <a
                  href="mailto:rakeshrath2003@gmail.com"
                  data-cursor
                  className="mt-2 inline-block text-sm transition-colors hover:text-[#facc15]"
                >
                  rakeshrath2003@gmail.com
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;