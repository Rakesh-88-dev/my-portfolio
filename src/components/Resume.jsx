import { motion } from "framer-motion";
import resume from "../assets/Rakesh Rath Resume2026.pdf";

function Resume() {
  return (
    <section
      id="resume"
      className="
        bg-[#f3f1e8]
        px-5
        py-24
        text-[#111111]
        sm:px-8
        md:px-12
        md:py-36
        lg:px-16
      "
    >
      <div className="mx-auto max-w-[1500px]">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="border-t border-black/15 pt-6">

          <div className="flex items-center justify-between">

            <p className="text-[9px] uppercase tracking-[0.25em] text-black/35">
              05 / Resume
            </p>

            <p className="hidden text-[9px] uppercase tracking-[0.2em] text-black/25 sm:block">
              Curriculum Vitae
            </p>

          </div>

        </div>

        {/* =====================================================
            MAIN INTRO
        ===================================================== */}

        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12">

          {/* Heading */}

          <div className="md:col-span-8">

            <motion.h2
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
                max-w-5xl
                text-[13vw]
                font-medium
                leading-[0.8]
                tracking-[-0.075em]
                sm:text-[10vw]
                md:text-[8vw]
              "
            >
              MY EXPERIENCE,
              <br />
              EDUCATION &
              <br />
              <span className="text-black/35">
                TECHNICAL JOURNEY.
              </span>
            </motion.h2>

          </div>

          {/* Description */}

          <div className="md:col-span-3 md:col-start-10">

            <p className="max-w-sm text-sm leading-[1.5] text-black/55">
              A concise overview of my education, experience,
              technical skills and the projects I have built.
            </p>

            <div className="mt-8 h-2 w-16 bg-[#facc15]" />

          </div>

        </div>

        {/* =====================================================
            RESUME CARD
        ===================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.15,
          }}
          transition={{
            duration: 0.7,
            delay: 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            mt-20
            border-t
            border-black/15
            md:mt-28
          "
        >

          <div className="grid md:grid-cols-12">

            {/* =================================================
                RESUME INFORMATION
            ================================================= */}

            <div
              className="
                border-b
                border-black/15
                py-8
                md:col-span-4
                md:border-b-0
                md:border-r
                md:pr-12
              "
            >

              <p className="text-[9px] uppercase tracking-[0.25em] text-black/35">
                Resume
              </p>

              <h3 className="mt-5 text-3xl font-medium tracking-[-0.05em]">
                Rakesh Rath
              </h3>

              <p className="mt-3 text-sm text-black/50">
                Full-Stack Developer
              </p>

              <p className="mt-1 text-sm text-black/50">
                React / Node.js / AI
              </p>

              <p className="mt-6 text-[9px] uppercase tracking-[0.2em] text-black/30">
                Resume / 2026
              </p>

            </div>

            {/* =================================================
                DOWNLOAD BUTTON
            ================================================= */}

            <div className="md:col-span-8">

              <a
                href={resume}
                download="Rakesh-Rath-Resume-2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor
                className="
                  group
                  flex
                  min-h-[220px]
                  items-center
                  justify-between
                  px-0
                  py-10
                  transition-colors
                  duration-500
                  hover:bg-[#facc15]
                  md:min-h-[280px]
                  md:px-12
                "
              >

                <div>

                  <p className="text-[9px] uppercase tracking-[0.25em] text-black/35">
                    Download
                  </p>

                  <h3
                    className="
                      mt-4
                      text-5xl
                      font-medium
                      tracking-[-0.065em]
                      transition-transform
                      duration-500
                      group-hover:translate-x-2
                      sm:text-6xl
                      md:text-7xl
                    "
                  >
                    RESUME
                  </h3>

                </div>

                <span
                  className="
                    text-3xl
                    transition-transform
                    duration-500
                    group-hover:translate-x-2
                    group-hover:-translate-y-2
                  "
                >
                  ↓
                </span>

              </a>

            </div>

          </div>

        </motion.div>

        {/* =====================================================
            BOTTOM DETAILS
        ===================================================== */}

        <div
          className="
            mt-8
            grid
            gap-6
            text-[9px]
            uppercase
            tracking-[0.2em]
            text-black/35
            sm:grid-cols-3
          "
        >

          {/* Focus */}

          <div>

            <span className="text-black/20">
              Focus
            </span>

            <p className="mt-2 text-black/55">
              Full-Stack Development
            </p>

          </div>

          {/* Specialization */}

          <div>

            <span className="text-black/20">
              Specialization
            </span>

            <p className="mt-2 text-black/55">
              React / Node / AI
            </p>

          </div>

          {/* Updated */}

          <div className="sm:text-right">

            <span className="text-black/20">
              Updated
            </span>

            <p className="mt-2 text-black/55">
              2026
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Resume;