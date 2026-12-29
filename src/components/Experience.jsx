import { motion } from "framer-motion";

const DEFAULT_EXPERIENCES = [
  {
    year: "2025",
    type: "Experience",
    role: "Software Developer Intern",
    company: "Hebbale Academy",
    period: "May — June 2025",
    description:
      "Developed a cloud-based Home Inventory application using a serverless AWS architecture, with a Python backend and web frontend.",
    technologies: [
      "Python",
      "AWS Lambda",
      "API Gateway",
      "Amazon S3",
      "DynamoDB",
    ],
  },
  {
    year: "2026",
    type: "Independent",
    role: "Full-Stack Developer",
    company: "Independent Projects",
    period: "2026 — Present",
    description:
      "Building full-stack products combining modern web interfaces, real-time communication, cloud services and AI-powered functionality.",
    technologies: [
      "React",
      "Node.js",
      "MongoDB",
      "Socket.io",
      "WebRTC",
      "AI",
    ],
  },
];

const DEFAULT_EDUCATION = [
  {
    year: "2026",
    degree: "Master of Computer Applications",
    institution: "GIET University",
    detail: "Master",
  },
  {
    year: "2024",
    degree: "Bachelor's Degree",
    institution: "Utkal University",
    detail: "Undergraduate",
  },
];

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

function ExperienceRow({ item, accentColor }) {
  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={reveal}
      className="
        group
        border-t
        border-[#f3f1e8]/15
        py-10
        transition-colors
        duration-500
        md:py-14
      "
    >
      <div className="grid gap-8 md:grid-cols-12">
        {/* YEAR */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium tracking-[-0.02em] text-[#f3f1e8]/80">
              {item.year}
            </span>

            <span className="h-px w-8 bg-[#f3f1e8]/20 transition-all duration-500 group-hover:w-14 group-hover:bg-[#facc15]" />
          </div>

          <p className="mt-3 text-[9px] uppercase tracking-[0.2em] text-[#f3f1e8]/30">
            {item.type}
          </p>
        </div>

        {/* ROLE */}
        <div className="md:col-span-5">
          <h3 className="text-3xl font-medium tracking-[-0.045em] text-[#f3f1e8] transition-transform duration-500 group-hover:translate-x-2 sm:text-4xl md:text-5xl">
            {item.role}
          </h3>

          <p
            style={{ color: accentColor }}
            className="mt-3 text-sm font-medium"
          >
            {item.company}
          </p>

          <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[#f3f1e8]/35">
            {item.period}
          </p>
        </div>

        {/* DESCRIPTION */}
        <div className="md:col-span-5">
          <p className="max-w-lg text-sm leading-[1.6] text-[#f3f1e8]/55 md:text-base">
            {item.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {(item.technologies || []).map((technology) => (
              <span
                key={technology}
                className="
                  border
                  border-[#f3f1e8]/15
                  px-3
                  py-2
                  text-[9px]
                  uppercase
                  tracking-[0.12em]
                  text-[#f3f1e8]/45
                  transition-all
                  duration-300
                  group-hover:border-[#f3f1e8]/25
                  group-hover:text-[#f3f1e8]/70
                "
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function EducationRow({ item, accentColor }) {
  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={reveal}
      className="
        group
        border-t
        border-[#f3f1e8]/15
        py-10
        md:py-14
      "
    >
      <div className="grid gap-8 md:grid-cols-12">
        {/* YEAR */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-[#f3f1e8]/80">
              {item.year}
            </span>

            <span className="h-px w-8 bg-[#f3f1e8]/20 transition-all duration-500 group-hover:w-14 group-hover:bg-[#facc15]" />
          </div>
        </div>

        {/* DEGREE */}
        <div className="md:col-span-6">
          <h3 className="text-3xl font-medium tracking-[-0.045em] text-[#f3f1e8] transition-transform duration-500 group-hover:translate-x-2 sm:text-4xl md:text-5xl">
            {item.degree}
          </h3>

          <p
            style={{ color: accentColor }}
            className="mt-3 text-sm font-medium"
          >
            {item.institution}
          </p>
        </div>

        {/* DETAIL */}
        <div className="md:col-span-4 md:text-right">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#f3f1e8]/35">
            {item.detail}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

function Experience({ config }) {
  const sectionLabel = config?.experienceLabel || "Experience / 03";
  const headline =
    config?.experienceHeadline || "EXPERIENCE\n& EDUCATION.";
  const experiences =
    Array.isArray(config?.experiences) && config.experiences.length > 0
      ? config.experiences
      : DEFAULT_EXPERIENCES;
  const education =
    Array.isArray(config?.education) && config.education.length > 0
      ? config.education
      : DEFAULT_EDUCATION;
  const currentlyLabel = config?.experienceCurrentlyLabel || "Currently";
  const currentlyText =
    config?.experienceCurrentlyText ||
    "Building full-stack applications and exploring practical ways to integrate AI into useful digital products.";
  const accentColor = config?.theme?.accentColor || "#facc15";
  const fontHeading = config?.theme?.fontHeading || undefined;

  return (
    <section
      id="experience"
      className="
        relative
        overflow-hidden
        bg-[#111111]
        px-5
        py-24
        text-[#f3f1e8]
        sm:px-8
        md:px-12
        md:py-36
        lg:px-16
      "
    >
      <div className="mx-auto max-w-[1500px]">
        {/* HEADER */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={reveal}
          className="grid gap-10 border-b border-[#f3f1e8]/15 pb-12 md:grid-cols-12"
        >
          <div className="md:col-span-3">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#f3f1e8]/25" />

              <p className="text-[9px] uppercase tracking-[0.25em] text-[#f3f1e8]/40">
                {sectionLabel}
              </p>
            </div>
          </div>

          <div className="md:col-span-9">
            <h2
              style={{ fontFamily: fontHeading }}
              className="
                whitespace-pre-line
                text-[15vw]
                font-semibold
                leading-[0.78]
                tracking-[-0.075em]
                sm:text-[12vw]
                md:text-[9vw]
                lg:text-[8vw]
              "
            >
              {headline}
            </h2>
          </div>
        </motion.div>

        {/* EXPERIENCE */}
        <div className="mt-20 md:mt-28">
          <div className="mb-8 md:mb-10">
            <p className="text-[9px] uppercase tracking-[0.25em] text-[#f3f1e8]/30">
              Professional Experience
            </p>
          </div>

          {experiences.map((item, index) => (
            <ExperienceRow
              key={`${item.year}-${item.role}-${index}`}
              item={item}
              accentColor={accentColor}
            />
          ))}
        </div>

        {/* EDUCATION */}
        <div className="mt-24 md:mt-36">
          <div className="mb-8 md:mb-10">
            <p className="text-[9px] uppercase tracking-[0.25em] text-[#f3f1e8]/30">
              Education
            </p>
          </div>

          {education.map((item, index) => (
            <EducationRow
              key={`${item.year}-${item.degree}-${index}`}
              item={item}
              accentColor={accentColor}
            />
          ))}
        </div>

        {/* END STATEMENT */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={reveal}
          className="mt-24 border-t border-[#f3f1e8]/15 pt-10 md:mt-36 md:pt-14"
        >
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="text-[9px] uppercase tracking-[0.25em] text-[#f3f1e8]/30">
                {currentlyLabel}
              </p>
            </div>

            <div className="md:col-span-8">
              <p
                className="
                  max-w-4xl
                  text-2xl
                  font-medium
                  leading-[1.1]
                  tracking-[-0.04em]
                  text-[#f3f1e8]
                  sm:text-3xl
                  md:text-4xl
                  lg:text-5xl
                "
              >
                {currentlyText}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Experience;