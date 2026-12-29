import { motion } from "framer-motion";
import { Link } from "react-router-dom";

// Fallback OurSpace screenshots (used when backend has no uploaded images yet)
import ourspaceLanding from "../assets/projects/ourspace/landing.png";
import ourspaceDashboard from "../assets/projects/ourspace/dashboard.png";
import ourspaceRelationship from "../assets/projects/ourspace/relationship.png";
import ourspaceHealth from "../assets/projects/ourspace/relationship-health.png";
import ourspaceDates from "../assets/projects/ourspace/special-dates.png";
import ourspacePlanner from "../assets/projects/ourspace/date-planner.png";
import ourspaceAura from "../assets/projects/ourspace/aura.png";

/* -------------------------------------------------------
   Default fallback project data
------------------------------------------------------- */

const DEFAULT_PROJECTS = [
  {
    number: "01",
    title: "OurSpace",
    slug: "ourspace",
    category: "AI / FULL-STACK",
    description:
      "A private digital space built around memories, communication, shared plans and intelligent assistance.",
    stack:
      "React · Node.js · MongoDB · Socket.io · WebRTC · Gemini · Cloudinary",
    type: "OURSPACE",
    liveUrl: "https://ourspacepeapp.netlify.app/",
  },
  {
    number: "02",
    title: "Digital Evidence",
    slug: "digital-evidence",
    category: "SECURITY / FULL-STACK",
    description:
      "A digital evidence management platform designed to manage cases, evidence, verification and traceability through a role-based system.",
    stack: "React · Django · REST API · MongoDB · JWT · RBAC",
    type: "DEMS",
  },
  {
    number: "03",
    title: "Aura AI",
    slug: "aura-ai",
    category: "ARTIFICIAL INTELLIGENCE",
    description:
      "An AI assistant architecture with conversations, persistent context, tool execution and permission-aware actions.",
    stack: "Gemini · Node.js · AI Tools · MongoDB",
    type: "AURA",
  },
];

/* -------------------------------------------------------
   Shared animation
------------------------------------------------------- */

const reveal = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

/* -------------------------------------------------------
   Screenshot frame
------------------------------------------------------- */

function ScreenshotFrame({
  src,
  alt,
  className = "",
  imageClassName = "",
  priority = false,
}) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`
        group
        relative
        overflow-hidden
        rounded-[1.5rem]
        border
        border-black/10
        bg-black
        shadow-[0_25px_80px_rgba(0,0,0,0.16)]
        ${className}
      `}
    >
      {/* Browser-style top bar */}
      <div className="flex h-9 items-center gap-1.5 border-b border-white/10 bg-[#151515] px-4">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <div className="ml-4 h-4 flex-1 rounded-full bg-white/[0.05]" />
      </div>

      <div className="relative overflow-hidden">
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          className={`
            block
            h-auto
            w-full
            object-cover
            transition-transform
            duration-700
            ease-out
            group-hover:scale-[1.025]
            ${imageClassName}
          `}
        />
        <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/[0.04]" />
      </div>
    </motion.div>
  );
}

/* -------------------------------------------------------
   OurSpace visual (prefers uploaded images, falls back to local)
------------------------------------------------------- */

function OurSpaceVisual({ images = [] }) {
  const img = (index, fallback) => images[index]?.src || fallback;
  const alt = (index, fallback) => images[index]?.label || fallback;

  return (
    <div className="mt-14 space-y-7">
      {/* Main landing page */}
      <ScreenshotFrame
        src={img(0, ourspaceLanding)}
        alt={alt(0, "OurSpace landing page")}
        className="rounded-[2rem]"
        priority
      />

      {/* Intro line */}
      <div className="grid gap-8 py-5 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-black/45">
            The Product
          </p>
        </div>

        <div className="md:col-span-7">
          <p className="text-lg leading-relaxed text-black/70 md:text-xl">
            OurSpace brings memories, conversations, relationship insights,
            shared plans and AI assistance into one private digital space.
          </p>
        </div>
      </div>

      {/* Dashboard + Relationship */}
      <div className="grid gap-7 md:grid-cols-2">
        <ScreenshotFrame
          src={img(1, ourspaceDashboard)}
          alt={alt(1, "OurSpace dashboard")}
        />
        <ScreenshotFrame
          src={img(2, ourspaceRelationship)}
          alt={alt(2, "OurSpace relationship page")}
        />
      </div>

      {/* Relationship Health */}
      <div className="grid gap-8 pt-4 md:grid-cols-12">
        <div className="md:col-span-3">
          <div className="sticky top-24">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-black/45">
              Relationship
            </p>
            <h4 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
              Understand the journey.
            </h4>
          </div>
        </div>

        <div className="md:col-span-9">
          <ScreenshotFrame
            src={img(3, ourspaceHealth)}
            alt={alt(3, "OurSpace relationship health dashboard")}
            className="rounded-[2rem]"
          />
        </div>
      </div>

      {/* Special Dates + Date Planner */}
      <div className="grid gap-7 pt-4 md:grid-cols-2">
        <div>
          <ScreenshotFrame
            src={img(4, ourspaceDates)}
            alt={alt(4, "OurSpace special dates")}
          />
          <p className="mt-4 text-xs uppercase tracking-[0.18em] text-black/40">
            {alt(4, "Shared milestones")}
          </p>
        </div>

        <div>
          <ScreenshotFrame
            src={img(5, ourspacePlanner)}
            alt={alt(5, "OurSpace date planner")}
          />
          <p className="mt-4 text-xs uppercase tracking-[0.18em] text-black/40">
            {alt(5, "AI-assisted planning")}
          </p>
        </div>
      </div>

      {/* Aura */}
      <div className="grid gap-8 pt-6 md:grid-cols-12">
        <div className="md:col-span-3">
          <div className="sticky top-24">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-black/45">
              Aura AI
            </p>
            <h4 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
              Intelligence inside the relationship.
            </h4>
            <p className="mt-4 text-sm leading-relaxed text-black/55">
              Aura acts as the intelligent layer of OurSpace, helping users
              interact with memories, plans and relationship data.
            </p>
          </div>
        </div>

        <div className="md:col-span-9">
          <ScreenshotFrame
            src={img(6, ourspaceAura)}
            alt={alt(6, "Aura AI assistant inside OurSpace")}
            className="rounded-[2rem]"
          />
        </div>
      </div>

      {/* Technical architecture */}
      <div className="border-y border-black/10 py-10 md:py-14">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-black/45">
              Built With
            </p>
          </div>

          <div className="md:col-span-8">
            <div className="flex flex-wrap gap-x-3 gap-y-2">
              {[
                "React",
                "Vite",
                "Tailwind CSS",
                "Node.js",
                "Express",
                "MongoDB",
                "Mongoose",
                "Socket.io",
                "WebRTC",
                "Gemini",
                "Cloudinary",
                "JWT",
              ].map((tech) => (
                <span
                  key={tech}
                  className="border border-black/15 px-3 py-2 text-xs uppercase tracking-[0.12em] text-black/65 transition-colors duration-300 hover:border-black hover:text-black"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------
   DEMS visual
------------------------------------------------------- */

function DemsVisual() {
  return (
    <div className="relative mt-12 overflow-hidden rounded-[2rem] border border-black/10 bg-[#101010] p-5 md:p-8">
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/[0.06] blur-3xl" />

      <div className="relative">
        <div className="flex items-center justify-between border-b border-white/10 pb-5">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-white/35">
              Evidence Management
            </p>
            <h4 className="mt-2 text-xl font-medium text-white md:text-2xl">
              Case Overview
            </h4>
          </div>
          <span className="border border-white/15 px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-white/55">
            SECURE
          </span>
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {[
            ["128", "Evidence Items"],
            ["24", "Active Cases"],
            ["96%", "Verified"],
          ].map(([value, label]) => (
            <motion.div
              key={label}
              whileHover={{ y: -4 }}
              className="border border-white/10 bg-white/[0.035] p-5"
            >
              <div className="text-3xl font-semibold tracking-tight text-white">
                {value}
              </div>
              <div className="mt-2 text-xs uppercase tracking-[0.14em] text-white/35">
                {label}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-5 border border-white/10 bg-white/[0.025]">
          <div className="grid grid-cols-12 border-b border-white/10 px-4 py-3 text-[9px] uppercase tracking-[0.16em] text-white/30">
            <span className="col-span-5">Evidence</span>
            <span className="col-span-3">Case</span>
            <span className="col-span-2">Status</span>
            <span className="col-span-2 text-right">ID</span>
          </div>

          {[
            ["Digital Document", "CASE-042", "Verified", "EV-1028"],
            ["Image Evidence", "CASE-038", "Pending", "EV-1027"],
            ["System Record", "CASE-031", "Verified", "EV-1026"],
          ].map(([name, caseId, status, id]) => (
            <div
              key={id}
              className="grid grid-cols-12 items-center border-b border-white/5 px-4 py-4 last:border-0"
            >
              <span className="col-span-5 text-xs text-white/75">{name}</span>
              <span className="col-span-3 text-xs text-white/35">{caseId}</span>
              <span className="col-span-2 text-[10px] uppercase tracking-wider text-white/50">
                {status}
              </span>
              <span className="col-span-2 text-right font-mono text-[10px] text-white/25">
                {id}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------
   Aura visual
------------------------------------------------------- */

function AuraVisual() {
  return (
    <div className="relative mt-12 overflow-hidden rounded-[2rem] border border-black/10 bg-[#0d0b12] p-6 md:p-10">
      <div className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-purple-500/20 blur-[100px]" />

      <div className="relative">
        <div className="mx-auto flex h-44 w-44 items-center justify-center rounded-full border border-purple-300/20 bg-gradient-to-br from-purple-500/70 via-violet-500/60 to-blue-400/50 shadow-[0_0_100px_rgba(139,92,246,0.35)]">
          <div className="flex h-28 w-28 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md">
            <span className="text-4xl text-white">✦</span>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-[10px] uppercase tracking-[0.25em] text-purple-300/60">
            Personal Intelligence Layer
          </p>
          <h4 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Aura AI
          </h4>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/45">
            Conversations, persistent context and permission-aware tools
            designed to let an AI assistant interact with the user&apos;s
            relationship data.
          </p>
        </div>

        <div className="mt-9 flex flex-wrap justify-center gap-2">
          {[
            "Gemini",
            "Conversations",
            "AI Memory",
            "Tool Registry",
            "Permissions",
            "Tool Executor",
          ].map((item) => (
            <span
              key={item}
              className="border border-white/10 bg-white/[0.04] px-3 py-2 text-[10px] uppercase tracking-[0.12em] text-white/50"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------
   Dynamic gallery for newly created / generic projects
------------------------------------------------------- */

function GenericGallery({ images = [], title }) {
  if (!images.length) return null;

  return (
    <div className="mt-12 space-y-6">
      <ScreenshotFrame
        src={images[0].src}
        alt={images[0].label || `${title} preview`}
        className="rounded-[2rem]"
      />
      {images.length > 1 && (
        <div className="grid gap-6 md:grid-cols-2">
          {images.slice(1).map((img, i) => (
            <div key={img.publicId || i}>
              <ScreenshotFrame
                src={img.src}
                alt={img.label || `${title} screenshot ${i + 2}`}
              />
              {img.label && (
                <p className="mt-3 text-xs uppercase tracking-[0.18em] text-black/40">
                  {img.label}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------
   Project visual router
------------------------------------------------------- */

function ProjectVisual({ project }) {
  const images = Array.isArray(project.images) ? project.images : [];

  if (project.type === "OURSPACE") {
    return <OurSpaceVisual images={images} />;
  }
  if (project.type === "DEMS" && images.length === 0) {
    return <DemsVisual />;
  }
  if (project.type === "AURA" && images.length === 0) {
    return <AuraVisual />;
  }
  return <GenericGallery images={images} title={project.title} />;
}

/* -------------------------------------------------------
   Main Work component
------------------------------------------------------- */

function Work({ config, projects }) {
  const sectionLabel = config?.workLabel || "Work / 02";
  const headline = config?.workHeadline || "Selected\nWork.";
  const bottomLabel = config?.workBottomLabel || "Selected Projects";
  const bottomStatement =
    config?.workBottomStatement ||
    "I like building products where technology feels useful, personal and human.";
  const fontHeading = config?.theme?.fontHeading || undefined;

  const projectList =
    Array.isArray(projects) && projects.length > 0
      ? projects
      : DEFAULT_PROJECTS;

  return (
    <section
      id="work"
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
        {/* Section heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={reveal}
          className="grid gap-8 border-b border-black/15 pb-12 md:grid-cols-12"
        >
          <div className="md:col-span-3">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-black/45">
              {sectionLabel}
            </p>
          </div>

          <div className="md:col-span-9">
            <h2
              style={{ fontFamily: fontHeading }}
              className="whitespace-pre-line text-[15vw] font-semibold leading-[0.8] tracking-[-0.07em] sm:text-[12vw] md:text-[9vw] lg:text-[8vw]"
            >
              {headline}
            </h2>
          </div>
        </motion.div>

        {/* Projects */}
        <div className="mt-20 md:mt-28">
          {projectList.map((project, index) => (
            <motion.article
              key={project.slug || project.number || index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.08 }}
              variants={reveal}
              className={
                index !== 0
                  ? "mt-28 border-t border-black/15 pt-28 md:mt-40 md:pt-40"
                  : ""
              }
            >
              {/* Project header */}
              <div className="grid gap-8 md:grid-cols-12">
                <div className="md:col-span-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-medium tracking-[0.18em] text-black/40">
                      {project.number || String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px w-10 bg-black/20" />
                  </div>
                </div>

                <div className="md:col-span-7">
                  <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-black/45">
                    {project.category}
                  </div>
                  <h3
                    style={{ fontFamily: fontHeading }}
                    className="mt-4 text-[15vw] font-semibold leading-[0.82] tracking-[-0.065em] sm:text-[12vw] md:text-[8vw] lg:text-[7vw]"
                  >
                    {project.title}
                  </h3>
                </div>

                <div className="flex flex-col justify-end md:col-span-3">
                  <p className="max-w-sm text-sm leading-relaxed text-black/60 md:text-base">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Visual */}
              <ProjectVisual project={project} />

              {/* Project footer */}
              <div className="mt-10 grid gap-8 border-t border-black/10 pt-6 md:grid-cols-12">
                <div className="md:col-span-3">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-black/40">
                    Technologies
                  </p>
                </div>

                <div className="md:col-span-6">
                  <p className="text-sm leading-relaxed text-black/65">
                    {project.stack}
                  </p>
                </div>

                <div className="md:col-span-3 md:text-right">
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-4 md:justify-end">
                    <Link
                      to={`/work/${project.slug}`}
                      data-cursor
                      className="group inline-flex items-center gap-3 text-sm font-medium"
                    >
                      <span className="border-b border-black/30 pb-1 transition-colors duration-300 group-hover:border-black">
                        View Case Study
                      </span>
                      <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                        ↗
                      </span>
                    </Link>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor
                        className="group inline-flex items-center gap-3 text-sm font-medium"
                      >
                        <span className="border-b border-black/30 pb-1 transition-colors duration-300 group-hover:border-black">
                          Live Project
                        </span>
                        <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                          ↗
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom statement */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={reveal}
          className="mt-32 border-t border-black/15 pt-10 md:mt-48 md:pt-14"
        >
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="text-xs uppercase tracking-[0.2em] text-black/40">
                {bottomLabel}
              </p>
            </div>

            <div className="md:col-span-8">
              <p className="max-w-4xl text-2xl font-medium leading-tight tracking-tight md:text-4xl lg:text-5xl">
                {bottomStatement}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Work;