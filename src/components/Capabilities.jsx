import { motion } from "framer-motion";

const capabilities = [
  {
    number: "01",
    title: "Frontend",
    description:
      "Interfaces that feel fast, intentional and responsive — from product dashboards to immersive web experiences.",
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Vite",
      "HTML",
      "CSS",
    ],
  },
  {
    number: "02",
    title: "Backend",
    description:
      "Reliable server-side systems, APIs and application logic built around real product requirements.",
    technologies: [
      "Node.js",
      "Express.js",
      "Django",
      "REST APIs",
      "JWT",
      "Mongoose",
    ],
  },
  {
    number: "03",
    title: "AI & Real-Time",
    description:
      "Intelligent and real-time experiences combining AI assistants, persistent context, live communication and WebRTC.",
    technologies: [
      "Gemini",
      "AI Tools",
      "Socket.io",
      "WebRTC",
      "AI Memory",
      "Tool Systems",
    ],
  },
  {
    number: "04",
    title: "Database",
    description:
      "Structured application data designed around relationships, scalability and practical access patterns.",
    technologies: [
      "MongoDB",
      "Mongoose",
      "SQL",
      "Data Modeling",
      "CRUD",
      "Aggregation",
    ],
  },
  {
    number: "05",
    title: "Cloud & Tools",
    description:
      "Deploying, connecting and managing the services that turn applications into usable products.",
    technologies: [
      "AWS",
      "Cloudinary",
      "Git",
      "GitHub",
      "Render",
      "Netlify",
    ],
  },
];

const reveal = {
  hidden: {
    opacity: 0,
    y: 35,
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

function CapabilityRow({ item }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.15,
      }}
      variants={reveal}
      className="
        group
        relative
        border-b
        border-black/15
        transition-colors
        duration-500
        hover:bg-[#facc15]
      "
    >
      <div
        className="
          grid
          gap-8
          py-10
          md:grid-cols-12
          md:py-14
          lg:py-16
        "
      >
        {/* =========================================
            NUMBER
        ========================================== */}

        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <span
              className="
                text-xs
                font-medium
                tracking-[0.2em]
                text-black/35
                transition-colors
                duration-300
                group-hover:text-black
              "
            >
              {item.number}
            </span>

            <span
              className="
                h-px
                w-8
                bg-black/15
                transition-all
                duration-500
                group-hover:w-14
                group-hover:bg-black
              "
            />
          </div>
        </div>

        {/* =========================================
            TITLE
        ========================================== */}

        <div className="md:col-span-4">
          <h3
            className="
              text-4xl
              font-medium
              tracking-[-0.045em]
              text-black
              transition-transform
              duration-500
              ease-out
              group-hover:translate-x-2
              sm:text-5xl
              md:text-6xl
              lg:text-7xl
            "
          >
            {item.title}
          </h3>
        </div>

        {/* =========================================
            DESCRIPTION
        ========================================== */}

        <div className="md:col-span-3">
          <p
            className="
              max-w-sm
              text-sm
              leading-relaxed
              text-black/55
              transition-colors
              duration-300
              group-hover:text-black
              md:text-base
            "
          >
            {item.description}
          </p>
        </div>

        {/* =========================================
            TECHNOLOGIES
        ========================================== */}

        <div className="md:col-span-3">
          <div className="flex flex-wrap gap-2">
            {item.technologies.map((technology) => (
              <span
                key={technology}
                className="
                  border
                  border-black/10
                  px-2.5
                  py-1.5
                  text-[9px]
                  uppercase
                  tracking-[0.12em]
                  text-black/45
                  transition-all
                  duration-300
                  group-hover:border-black/30
                  group-hover:text-black
                "
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* =========================================
          BOTTOM BLACK ACCENT LINE
      ========================================== */}

      <div
        className="
          absolute
          bottom-0
          left-0
          h-[2px]
          w-0
          bg-black
          transition-all
          duration-500
          ease-out
          group-hover:w-full
        "
      />
    </motion.div>
  );
}

function Capabilities() {
  return (
    <section
      id="capabilities"
      className="
        overflow-hidden
        bg-[#f3f1e8]
        px-5
        py-24
        text-[#111111]
        sm:px-8
        md:px-12
        md:py-32
        lg:px-16
      "
    >
      <div className="mx-auto max-w-[1500px]">

        {/* =========================================
            HEADER
        ========================================== */}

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
            gap-10
            border-b
            border-black/15
            pb-14
            md:grid-cols-12
          "
        >
          {/* Section label */}

          <div className="md:col-span-3">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-black/40">
              Capabilities / 04
            </p>
          </div>

          {/* Main heading */}

          <div className="md:col-span-9">
            <h2
              className="
                text-[15vw]
                font-semibold
                leading-[0.8]
                tracking-[-0.07em]
                sm:text-[12vw]
                md:text-[9vw]
                lg:text-[8vw]
              "
            >
              How I
              <br />
              Build.
            </h2>
          </div>
        </motion.div>

        {/* =========================================
            INTRODUCTION
        ========================================== */}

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
            py-16
            md:grid-cols-12
            md:py-24
          "
        >
          {/* Label */}

          <div className="md:col-span-3">
            <p className="text-xs uppercase tracking-[0.2em] text-black/35">
              Approach
            </p>
          </div>

          {/* Text */}

          <div className="md:col-span-8">
            <p
              className="
                max-w-4xl
                text-2xl
                font-medium
                leading-tight
                tracking-[-0.03em]
                sm:text-3xl
                md:text-4xl
                lg:text-5xl
              "
            >
              I combine product thinking, full-stack engineering and emerging
              AI technologies to build digital experiences that are useful,
              expressive and built to work.
            </p>
          </div>
        </motion.div>

        {/* =========================================
            CAPABILITY LIST
        ========================================== */}

        <div>
          {capabilities.map((item) => (
            <CapabilityRow
              key={item.number}
              item={item}
            />
          ))}
        </div>

        {/* =========================================
            TECHNOLOGY STACK
        ========================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          variants={reveal}
          className="
            mt-24
            border-t
            border-black/15
            pt-12
            md:mt-32
            md:pt-16
          "
        >
          <div className="grid gap-8 md:grid-cols-12">

            {/* Label */}

            <div className="md:col-span-3">
              <p className="text-xs uppercase tracking-[0.2em] text-black/35">
                Technology Stack
              </p>
            </div>

            {/* Technologies */}

            <div className="md:col-span-9">
              <div className="flex flex-wrap gap-x-5 gap-y-3">
                {[
                  "React",
                  "JavaScript",
                  "Node.js",
                  "Express",
                  "Django",
                  "MongoDB",
                  "SQL",
                  "Tailwind CSS",
                  "Socket.io",
                  "WebRTC",
                  "Gemini",
                  "AWS",
                  "Cloudinary",
                  "Git",
                  "GitHub",
                ].map((technology) => (
                  <span
                    key={technology}
                    className="
                      text-lg
                      font-medium
                      tracking-tight
                      text-black/35
                      transition-colors
                      duration-300
                      hover:text-[#facc15]
                      sm:text-xl
                      md:text-2xl
                    "
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* =========================================
            CLOSING STATEMENT
        ========================================== */}

        <motion.div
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
            border-black/15
            pt-12
            md:mt-40
            md:pt-16
          "
        >
          <div className="grid gap-8 md:grid-cols-12">

            {/* Label */}

            <div className="md:col-span-4">
              <p className="text-xs uppercase tracking-[0.2em] text-black/35">
                What I Care About
              </p>
            </div>

            {/* Statement */}

            <div className="md:col-span-8">
              <div
                className="
                  flex
                  flex-wrap
                  gap-x-4
                  gap-y-2
                  text-2xl
                  font-medium
                  tracking-tight
                  md:text-4xl
                "
              >
                <span>Useful products.</span>

                <span className="text-black/25">/</span>

                <span>Clean systems.</span>

                <span className="text-black/25">/</span>

                <span>Good experiences.</span>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Capabilities;