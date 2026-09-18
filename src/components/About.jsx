import { motion } from "framer-motion";

function About() {
  const skills = [
    "Full-Stack",
    "React",
    "Node.js",
    "MongoDB",
    "AI",
    "APIs",
    "Real-Time",
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#111111] px-5 py-24 text-[#f3f1e8] md:px-8 md:py-36"
    >
      {/* Section header */}
      <div className="mb-20 flex items-start justify-between border-b border-[#f3f1e8]/20 pb-4 md:mb-28">
        <p className="text-[10px] uppercase tracking-[0.18em] md:text-xs">
          About / 01
        </p>

        <p className="text-right text-[10px] uppercase leading-relaxed tracking-[0.14em] opacity-50 md:text-xs">
          Developer
          <br />
          Builder
          <br />
          Problem Solver
        </p>
      </div>

      {/* Main content */}
      <div className="grid gap-16 md:grid-cols-12 md:gap-8">
        {/* Large statement */}
        <div className="md:col-span-7">
          <motion.h2
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.9,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="text-[16vw] font-black uppercase leading-[0.78] tracking-[-0.075em] sm:text-[13vw] md:text-[8.2vw]"
          >
            I BUILD
            <br />
            DIGITAL
            <br />
            EXPERIENCES.
          </motion.h2>
        </div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 0.8,
            delay: 0.15,
          }}
          className="md:col-span-4 md:col-start-9 md:flex md:items-end"
        >
          <div className="max-w-md">
            <p className="mb-7 text-sm leading-relaxed text-[#f3f1e8]/70 md:text-base">
              I'm a full-stack developer focused on building modern web
              applications and intelligent digital products.
            </p>

            <p className="text-sm leading-relaxed text-[#f3f1e8]/70 md:text-base">
              I enjoy turning ideas into working products — from designing
              interfaces and building APIs to integrating real-time features
              and AI.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Profile details */}
      <div className="mt-24 border-t border-[#f3f1e8]/20 pt-6 md:mt-40">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          {/* Currently */}
          <div className="md:col-span-3">
            <p className="text-[10px] uppercase tracking-[0.18em] opacity-40">
              Currently
            </p>

            <p className="mt-3 text-sm uppercase tracking-[0.08em]">
              Building & Learning
            </p>
          </div>

          {/* Location */}
          <div className="md:col-span-3">
            <p className="text-[10px] uppercase tracking-[0.18em] opacity-40">
              Based
            </p>

            <p className="mt-3 text-sm uppercase tracking-[0.08em]">
              India
            </p>
          </div>

          {/* Focus */}
          <div className="md:col-span-6">
            <p className="mb-5 text-[10px] uppercase tracking-[0.18em] opacity-40">
              Focus
            </p>

            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="border-b border-[#f3f1e8]/30 pb-1 text-sm uppercase tracking-[0.08em]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;