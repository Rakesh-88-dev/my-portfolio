import { motion } from "framer-motion";

const reveal = {
  hidden: {
    opacity: 0,
    y: 50,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function Contact() {
  const scrollToTop = () => {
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

  return (
    <section
      id="contact"
      className="
        relative
        overflow-hidden
        bg-[#111111]
        px-5
        pb-8
        pt-24
        text-[#f3f1e8]
        sm:px-8
        md:px-12
        md:pb-10
        md:pt-36
        lg:px-16
      "
    >
      <div className="mx-auto max-w-[1500px]">

        {/* =================================================
            TOP LABEL
        ================================================= */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          variants={reveal}
          className="
            grid
            gap-8
            border-t
            border-[#f3f1e8]/15
            pt-6
            md:grid-cols-12
          "
        >
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#facc15] opacity-60" />

                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#facc15]" />
              </span>

              <span className="text-[9px] uppercase tracking-[0.25em] text-[#f3f1e8]/45">
                Available for work
              </span>
            </div>
          </div>

          <div className="md:col-span-4">
            <p className="text-[9px] uppercase tracking-[0.25em] text-[#f3f1e8]/30">
              Contact / 05
            </p>
          </div>

          <div className="md:col-span-4 md:text-right">
            <p className="text-[9px] uppercase tracking-[0.25em] text-[#f3f1e8]/30">
              India / 2026
            </p>
          </div>
        </motion.div>

        {/* =================================================
            MAIN CTA
        ================================================= */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          variants={reveal}
          className="mt-20 md:mt-32"
        >
          <p className="mb-6 text-[9px] uppercase tracking-[0.25em] text-[#f3f1e8]/30">
            Have a project in mind?
          </p>

          <a
            href="mailto:rakeshrath2003@gmail.com"
            data-cursor
            className="group block"
          >
            <h2
              className="
                text-[17vw]
                font-medium
                leading-[0.76]
                tracking-[-0.085em]
                transition-colors
                duration-500
                group-hover:text-[#facc15]
                sm:text-[15vw]
                md:text-[11vw]
                lg:text-[10vw]
              "
            >
              LET&apos;S
              <br />
              BUILD
              <br />
              SOMETHING.
            </h2>
          </a>
        </motion.div>

        {/* =================================================
            EMAIL
        ================================================= */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          variants={reveal}
          className="
            mt-16
            border-t
            border-[#f3f1e8]/15
            pt-8
            md:mt-24
            md:pt-10
          "
        >
          <div className="grid gap-8 md:grid-cols-12 md:items-end">

            <div className="md:col-span-4">
              <p className="text-[9px] uppercase tracking-[0.25em] text-[#f3f1e8]/30">
                Email
              </p>

              <p className="mt-4 max-w-sm text-sm leading-[1.5] text-[#f3f1e8]/50">
                For freelance projects, development opportunities or
                conversations around building something useful.
              </p>
            </div>

            <div className="md:col-span-8">
              <a
                href="mailto:rakeshrath2003@gmail.com"
                data-cursor
                className="
                  group
                  flex
                  items-center
                  justify-between
                  gap-6
                  border-b
                  border-[#f3f1e8]/20
                  pb-4
                  transition-colors
                  duration-300
                  hover:border-[#facc15]
                "
              >
                <span
                  className="
                    break-all
                    text-xl
                    font-medium
                    tracking-[-0.03em]
                    transition-colors
                    duration-300
                    group-hover:text-[#facc15]
                    sm:text-2xl
                    md:text-3xl
                  "
                >
                  rakeshrath2003@gmail.com
                </span>

                <span
                  className="
                    shrink-0
                    text-xl
                    transition-transform
                    duration-300
                    group-hover:translate-x-1
                    group-hover:-translate-y-1
                  "
                >
                  ↗
                </span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* =================================================
            SOCIAL LINKS
        ================================================= */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          variants={reveal}
          className="mt-16 md:mt-24"
        >
          <div className="grid gap-8 md:grid-cols-12">

            <div className="md:col-span-4">
              <p className="text-[9px] uppercase tracking-[0.25em] text-[#f3f1e8]/30">
                Connect
              </p>
            </div>

            <div className="md:col-span-8">
              <div className="grid sm:grid-cols-2">

                {/* GitHub */}
                <a
                  href="https://github.com/Rakesh-88-dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor
                  className="
                    group
                    flex
                    items-center
                    justify-between
                    border-t
                    border-[#f3f1e8]/15
                    px-0
                    py-6
                    transition-colors
                    duration-300
                    hover:bg-[#facc15]
                    hover:px-5
                    hover:text-[#111111]
                  "
                >
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.2em] opacity-40">
                      GitHub
                    </p>

                    <p className="mt-2 text-xl font-medium tracking-[-0.03em]">
                      Rakesh-88-dev
                    </p>
                  </div>

                  <span
                    className="
                      text-xl
                      transition-transform
                      duration-300
                      group-hover:translate-x-1
                      group-hover:-translate-y-1
                    "
                  >
                    ↗
                  </span>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/rakesh-rath-86153a23b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor
                  className="
                    group
                    flex
                    items-center
                    justify-between
                    border-t
                    border-[#f3f1e8]/15
                    px-0
                    py-6
                    transition-colors
                    duration-300
                    hover:bg-[#facc15]
                    hover:px-5
                    hover:text-[#111111]
                  "
                >
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.2em] opacity-40">
                      LinkedIn
                    </p>

                    <p className="mt-2 text-xl font-medium tracking-[-0.03em]">
                      Rakesh Rath
                    </p>
                  </div>

                  <span
                    className="
                      text-xl
                      transition-transform
                      duration-300
                      group-hover:translate-x-1
                      group-hover:-translate-y-1
                    "
                  >
                    ↗
                  </span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* =================================================
            FINAL FOOTER
        ================================================= */}

        <motion.footer
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          variants={reveal}
          className="
            mt-24
            border-t
            border-[#f3f1e8]/15
            pt-6
            md:mt-36
          "
        >
          <div className="grid gap-8 md:grid-cols-12 md:items-end">

            {/* Logo */}
            <div className="md:col-span-4">
              <p className="text-3xl font-semibold tracking-[-0.08em]">
                RR
              </p>

              <p className="mt-2 text-[9px] uppercase tracking-[0.2em] text-[#f3f1e8]/30">
                Full-Stack Developer
              </p>
            </div>

            {/* Footer info */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-5">
              <div>
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#f3f1e8]/30">
                  Based in
                </p>

                <p className="mt-2 text-sm">
                  India
                </p>
              </div>

              <div>
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#f3f1e8]/30">
                  Focus
                </p>

                <p className="mt-2 text-sm">
                  React / Node / AI
                </p>
              </div>

              <div>
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#f3f1e8]/30">
                  Year
                </p>

                <p className="mt-2 text-sm">
                  2026
                </p>
              </div>
            </div>

            {/* Back to top */}
            <div className="md:col-span-3 md:text-right">
              <button
                type="button"
                onClick={scrollToTop}
                data-cursor
                className="
                  group
                  inline-flex
                  items-center
                  gap-3
                  text-[9px]
                  uppercase
                  tracking-[0.2em]
                  text-[#f3f1e8]/45
                  transition-colors
                  duration-300
                  hover:text-[#facc15]
                "
              >
                <span>
                  Back to top
                </span>

                <span
                  className="
                    text-base
                    transition-transform
                    duration-300
                    group-hover:-translate-y-1
                  "
                >
                  ↑
                </span>
              </button>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-12 flex flex-col gap-3 border-t border-[#f3f1e8]/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[9px] uppercase tracking-[0.18em] text-[#f3f1e8]/25">
              © 2026 Rakesh Rath
            </p>

            <p className="text-[9px] uppercase tracking-[0.18em] text-[#f3f1e8]/25">
              Built with code &amp; curiosity.
            </p>
          </div>
        </motion.footer>
      </div>
    </section>
  );
}

export default Contact;