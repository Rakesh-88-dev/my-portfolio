import { motion } from "framer-motion";
import { Link, useParams } from "react-router-dom";

import Cursor from "../components/Cursor";

import landing from "../assets/projects/ourspace/landing.png";
import dashboard from "../assets/projects/ourspace/dashboard.png";
import relationship from "../assets/projects/ourspace/relationship.png";
import relationshipHealth from "../assets/projects/ourspace/relationship-health.png";
import specialDates from "../assets/projects/ourspace/special-dates.png";
import datePlanner from "../assets/projects/ourspace/date-planner.png";
import aura from "../assets/projects/ourspace/aura.png";

/* =========================================================
   PROJECT DATA
========================================================= */

const projects = {
  ourspace: {
    number: "01",
    title: "OurSpace",
    category: "AI / FULL-STACK",
    year: "2026",

    intro:
      "A private digital space built around memories, communication, shared plans and intelligent assistance.",

    overview:
      "OurSpace is a personal digital environment designed to bring shared memories, communication, relationship features, planning and AI assistance into one cohesive product.",

    stack: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.io",
      "WebRTC",
      "Gemini",
      "Cloudinary",
      "Tailwind CSS",
      "Vite",
    ],

    features: [
      "Shared memories and timeline",
      "Real-time chat",
      "WebRTC audio and video calls",
      "Relationship dashboard",
      "Special dates",
      "Date Planner",
      "Shared wishlist",
      "Aura AI assistant",
    ],

    images: [
      {
        src: landing,
        label: "Product Landing",
      },
      {
        src: dashboard,
        label: "Dashboard",
      },
      {
        src: relationship,
        label: "Relationship Space",
      },
      {
        src: relationshipHealth,
        label: "Relationship Health",
      },
      {
        src: specialDates,
        label: "Special Dates",
      },
      {
        src: datePlanner,
        label: "Date Planner",
      },
      {
        src: aura,
        label: "Aura AI",
      },
    ],
  },

  "digital-evidence": {
    number: "02",
    title: "Digital Evidence",
    category: "SECURITY / FULL-STACK",
    year: "2026",

    intro:
      "A digital evidence management platform designed around cases, verification, access control and traceability.",

    overview:
      "The Digital Evidence Management System focuses on organizing digital evidence through structured case management, role-based access and API-driven application architecture.",

    stack: [
      "React",
      "Django",
      "REST API",
      "JWT",
      "RBAC",
    ],

    features: [
      "Case management",
      "Evidence management",
      "Role-based access",
      "Authentication",
      "Verification workflows",
      "Traceability",
      "REST API architecture",
    ],

    images: [],
  },

  "aura-ai": {
    number: "03",
    title: "Aura AI",
    category: "ARTIFICIAL INTELLIGENCE",
    year: "2026",

    intro:
      "An AI assistant architecture built around conversations, persistent context, tools and permission-aware actions.",

    overview:
      "Aura is the intelligent layer of OurSpace. Instead of treating AI as a simple chatbot, the architecture gives the assistant access to structured application tools while keeping actions controlled through permissions.",

    stack: [
      "Gemini",
      "Node.js",
      "MongoDB",
      "AI Tools",
      "Tool Registry",
      "Permission System",
    ],

    features: [
      "Persistent conversations",
      "Conversation history",
      "AI memory",
      "Tool manifest",
      "Tool registry",
      "Tool executor",
      "Permission-aware actions",
      "Provider-based AI architecture",
    ],

    images: [
      {
        src: aura,
        label: "Aura inside OurSpace",
      },
    ],
  },
};

/* =========================================================
   SECTION LABEL
========================================================= */

function SectionLabel({ children }) {
  return (
    <p className="text-[9px] uppercase tracking-[0.25em] text-black/35">
      {children}
    </p>
  );
}

/* =========================================================
   CINEMATIC IMAGE FRAME
   Lightweight version for smoother scrolling
========================================================= */

function ImageFrame({ src, label, index, total }) {
  return (
    <motion.figure
      initial={{
        opacity: 0,
        y: 35,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.12,
      }}
      transition={{
        duration: 0.65,
        delay: Math.min(index * 0.03, 0.12),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="mx-auto w-full max-w-[1120px]"
    >
      {/* ===================================================
          IMAGE FRAME
      =================================================== */}

      <div
        className="
          group
          relative
          overflow-hidden
          rounded-[1.25rem]
          border
          border-black/10
          bg-[#111111]
          shadow-[0_20px_60px_rgba(0,0,0,0.12)]
          transition-transform
          duration-500
          ease-out
          hover:-translate-y-1
        "
      >
        {/* Browser top bar */}

        <div
          className="
            flex
            h-9
            items-center
            border-b
            border-white/10
            bg-[#171717]
            px-4
          "
        >
          {/* Browser dots */}

          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
          </div>

          {/* Fake browser address bar */}

          <div
            className="
              mx-auto
              hidden
              h-4
              w-[38%]
              rounded-full
              bg-white/[0.045]
              sm:block
            "
          />
        </div>

        {/* Screenshot */}

        <div className="overflow-hidden">
          <img
            src={src}
            alt={label}
            loading={index === 0 ? "eager" : "lazy"}
            decoding="async"
            className="
              block
              h-auto
              w-full
              max-w-full
              object-contain
              object-center
              will-change-transform
              transition-transform
              duration-700
              ease-out
              group-hover:scale-[1.01]
            "
          />
        </div>
      </div>

      {/* ===================================================
          CAPTION
      =================================================== */}

      <figcaption
        className="
          mt-4
          flex
          items-center
          justify-between
          border-t
          border-black/10
          pt-3
          text-[9px]
          uppercase
          tracking-[0.2em]
          text-black/35
        "
      >
        <span>{label}</span>

        <span>
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(total).padStart(2, "0")}
        </span>
      </figcaption>
    </motion.figure>
  );
}

/* =========================================================
   PROJECT CASE STUDY
========================================================= */

function ProjectCaseStudy() {
  const { slug } = useParams();

  const project = projects[slug];

  /* =======================================================
     INVALID PROJECT
  ======================================================= */

  if (!project) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f3f1e8] px-6 text-[#111111]">
        <Cursor />

        <div className="text-center">
          <p className="text-[9px] uppercase tracking-[0.25em] text-black/40">
            404
          </p>

          <h1 className="mt-4 text-5xl font-medium tracking-[-0.06em]">
            Project not found.
          </h1>

          <Link
            to="/"
            data-cursor
            className="
              mt-8
              inline-block
              text-[10px]
              uppercase
              tracking-[0.2em]
              underline
              underline-offset-4
            "
          >
            Back home
          </Link>
        </div>
      </main>
    );
  }

  /* =======================================================
     DYNAMIC PROJECT NAVIGATION
  ======================================================= */

  const projectKeys = Object.keys(projects);

  const currentIndex = projectKeys.indexOf(slug);

  const previousIndex =
    currentIndex === 0
      ? projectKeys.length - 1
      : currentIndex - 1;

  const nextIndex =
    currentIndex === projectKeys.length - 1
      ? 0
      : currentIndex + 1;

  const previousProject = projects[projectKeys[previousIndex]];
  const nextProject = projects[projectKeys[nextIndex]];

  const previousSlug = projectKeys[previousIndex];
  const nextSlug = projectKeys[nextIndex];

  /* =======================================================
     PAGE
  ======================================================= */

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f3f1e8] text-[#111111]">

      {/* =====================================================
          CUSTOM CURSOR
      ===================================================== */}

      <Cursor />

      {/* =====================================================
          TOP NAVIGATION
      ===================================================== */}

      <header
        className="
          fixed
          left-0
          top-0
          z-50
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
          <Link
            to="/"
            data-cursor
            className="
              text-xl
              font-semibold
              tracking-[-0.08em]
              transition-opacity
              hover:opacity-60
            "
          >
            RR
          </Link>

          <Link
            to="/"
            data-cursor
            className="
              text-[9px]
              uppercase
              tracking-[0.2em]
              text-black/45
              transition-colors
              hover:text-black
            "
          >
            ← Back to portfolio
          </Link>
        </div>
      </header>

      {/* =====================================================
          HERO
      ===================================================== */}

      <section
        className="
          px-5
          pb-20
          pt-36
          sm:px-8
          md:px-12
          md:pb-32
          md:pt-44
          lg:px-16
        "
      >
        <div className="mx-auto max-w-[1500px]">

          <div className="grid gap-10 md:grid-cols-12">

            {/* Number */}

            <div className="md:col-span-2">
              <span className="text-[10px] uppercase tracking-[0.2em] text-black/35">
                {project.number}
              </span>
            </div>

            {/* Title */}

            <div className="md:col-span-7">

              <p className="text-[9px] uppercase tracking-[0.25em] text-black/40">
                {project.category}
              </p>

              <h1
                className="
                  mt-7
                  text-[18vw]
                  font-medium
                  leading-[0.72]
                  tracking-[-0.085em]
                  sm:text-[15vw]
                  md:text-[11vw]
                "
              >
                {project.title}
              </h1>

              <div className="mt-8 h-2 w-24 bg-[#facc15] md:mt-12 md:h-3 md:w-32" />

            </div>

            {/* Year */}

            <div className="md:col-span-3 md:text-right">

              <p className="text-[9px] uppercase tracking-[0.2em] text-black/35">
                Year
              </p>

              <p className="mt-2 text-sm font-medium">
                {project.year}
              </p>

            </div>

          </div>

          {/* Introduction */}

          <div
            className="
              mt-20
              grid
              gap-8
              border-t
              border-black/15
              pt-6
              md:mt-28
              md:grid-cols-12
            "
          >
            <div className="md:col-span-4">
              <SectionLabel>
                Project Introduction
              </SectionLabel>
            </div>

            <div className="md:col-span-7 md:col-start-6">

              <p
                className="
                  text-2xl
                  font-medium
                  leading-[1.15]
                  tracking-[-0.04em]
                  sm:text-3xl
                  md:text-4xl
                "
              >
                {project.intro}
              </p>

            </div>
          </div>

        </div>
      </section>

      {/* =====================================================
          OVERVIEW
      ===================================================== */}

      <section
        className="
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

          <div className="grid gap-10 md:grid-cols-12">

            <div className="md:col-span-4">

              <p className="text-[9px] uppercase tracking-[0.25em] text-[#f3f1e8]/40">
                01 / Overview
              </p>

            </div>

            <div className="md:col-span-7 md:col-start-6">

              <p
                className="
                  text-2xl
                  leading-[1.3]
                  tracking-[-0.035em]
                  text-[#f3f1e8]/85
                  sm:text-3xl
                  md:text-4xl
                "
              >
                {project.overview}
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* =====================================================
          FEATURES
      ===================================================== */}

      <section
        className="
          px-5
          py-24
          sm:px-8
          md:px-12
          md:py-36
          lg:px-16
        "
      >
        <div className="mx-auto max-w-[1500px]">

          <div className="grid gap-12 md:grid-cols-12">

            {/* Information */}

            <div className="md:col-span-4">

              <SectionLabel>
                02 / Features
              </SectionLabel>

              <p className="mt-5 max-w-sm text-sm leading-[1.5] text-black/55">
                The product was built as a collection of connected
                experiences rather than isolated screens.
              </p>

            </div>

            {/* Feature list */}

            <div className="md:col-span-7 md:col-start-6">

              <div>

                {project.features.map((feature, index) => (

                  <div
                    key={feature}
                    className="
                      group
                      flex
                      items-center
                      gap-5
                      border-b
                      border-black/15
                      py-5
                      transition-colors
                      duration-300
                      hover:bg-[#facc15]
                    "
                  >

                    <span className="w-8 text-[9px] text-black/35">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span
                      className="
                        text-xl
                        font-medium
                        tracking-[-0.035em]
                        sm:text-2xl
                      "
                    >
                      {feature}
                    </span>

                    <span
                      className="
                        ml-auto
                        opacity-0
                        transition-opacity
                        duration-300
                        group-hover:opacity-100
                      "
                    >
                      ↗
                    </span>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* =====================================================
          INTERFACE / SCREENSHOTS
      ===================================================== */}

      {project.images.length > 0 && (

        <section
          className="
            px-5
            pb-28
            sm:px-8
            md:px-12
            md:pb-40
            lg:px-16
          "
        >

          <div className="mx-auto max-w-[1300px]">

            {/* Interface Header */}

            <div className="border-t border-black/15 pt-8">

              <div className="flex items-end justify-between">

                <SectionLabel>
                  03 / Interface
                </SectionLabel>

                <span
                  className="
                    hidden
                    text-[9px]
                    uppercase
                    tracking-[0.2em]
                    text-black/25
                    sm:block
                  "
                >
                  Selected Views
                </span>

              </div>

            </div>

            {/* Screenshots */}

            <div
              className="
                mt-14
                space-y-24
                md:mt-24
                md:space-y-40
              "
            >

              {project.images.map((image, index) => (

                <ImageFrame
                  key={image.label}
                  src={image.src}
                  label={image.label}
                  index={index}
                  total={project.images.length}
                />

              ))}

            </div>

          </div>

        </section>

      )}

      {/* =====================================================
          TECHNOLOGY
      ===================================================== */}

      <section
        className="
          bg-[#facc15]
          px-5
          py-24
          sm:px-8
          md:px-12
          md:py-32
          lg:px-16
        "
      >

        <div className="mx-auto max-w-[1500px]">

          <div className="grid gap-12 md:grid-cols-12">

            {/* Information */}

            <div className="md:col-span-4">

              <p className="text-[9px] uppercase tracking-[0.25em] text-black/50">
                04 / Technology
              </p>

              <p className="mt-5 max-w-sm text-sm leading-[1.5] text-black/65">
                Tools and technologies used to turn the product concept
                into a working application.
              </p>

            </div>

            {/* Technologies */}

            <div className="md:col-span-8">

              <div className="flex flex-wrap gap-3">

                {project.stack.map((technology) => (

                  <span
                    key={technology}
                    className="
                      border
                      border-black/25
                      px-4
                      py-3
                      text-sm
                      font-medium
                      transition-all
                      duration-300
                      hover:bg-[#111111]
                      hover:text-[#facc15]
                    "
                  >
                    {technology}
                  </span>

                ))}

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          PREVIOUS / NEXT PROJECT
      ===================================================== */}

      <section
        className="
          bg-[#f3f1e8]
          px-5
          py-24
          sm:px-8
          md:px-12
          md:py-32
          lg:px-16
        "
      >

        <div className="mx-auto max-w-[1500px]">

          {/* Header */}

          <div className="border-t border-black/15 pt-6">

            <p className="text-[9px] uppercase tracking-[0.25em] text-black/35">
              Continue Exploring
            </p>

          </div>

          {/* Project Navigation */}

          <div
            className="
              mt-12
              grid
              border-b
              border-black/15
              md:grid-cols-2
            "
          >

            {/* Previous */}

            <Link
              to={`/work/${previousSlug}`}
              data-cursor
              className="
                group
                border-b
                border-black/15
                py-10
                transition-colors
                duration-500
                hover:bg-[#facc15]
                md:border-b-0
                md:border-r
                md:pr-12
              "
            >

              <div className="flex items-start justify-between">

                <div>

                  <p className="text-[9px] uppercase tracking-[0.25em] text-black/35">
                    Previous Project
                  </p>

                  <h2
                    className="
                      mt-5
                      text-4xl
                      font-medium
                      tracking-[-0.06em]
                      transition-transform
                      duration-500
                      group-hover:translate-x-2
                      sm:text-5xl
                      md:text-6xl
                    "
                  >
                    {previousProject.title}
                  </h2>

                </div>

                <span
                  className="
                    text-2xl
                    transition-transform
                    duration-500
                    group-hover:-translate-x-2
                    group-hover:-translate-y-2
                  "
                >
                  ↖
                </span>

              </div>

              <p className="mt-6 text-[9px] uppercase tracking-[0.2em] text-black/35">
                {previousProject.category}
              </p>

            </Link>

            {/* Next */}

            <Link
              to={`/work/${nextSlug}`}
              data-cursor
              className="
                group
                py-10
                transition-colors
                duration-500
                hover:bg-[#111111]
                hover:text-[#f3f1e8]
                md:pl-12
              "
            >

              <div className="flex items-start justify-between">

                <div>

                  <p className="text-[9px] uppercase tracking-[0.25em] text-black/35 group-hover:text-[#f3f1e8]/40">
                    Next Project
                  </p>

                  <h2
                    className="
                      mt-5
                      text-4xl
                      font-medium
                      tracking-[-0.06em]
                      transition-transform
                      duration-500
                      group-hover:translate-x-2
                      sm:text-5xl
                      md:text-6xl
                    "
                  >
                    {nextProject.title}
                  </h2>

                </div>

                <span
                  className="
                    text-2xl
                    transition-transform
                    duration-500
                    group-hover:translate-x-2
                    group-hover:-translate-y-2
                  "
                >
                  ↗
                </span>

              </div>

              <p className="mt-6 text-[9px] uppercase tracking-[0.2em] text-black/35 group-hover:text-[#f3f1e8]/40">
                {nextProject.category}
              </p>

            </Link>

          </div>

        </div>

      </section>

      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer
        className="
          bg-[#111111]
          px-5
          py-16
          text-[#f3f1e8]
          sm:px-8
          md:px-12
          md:py-20
          lg:px-16
        "
      >

        <div
          className="
            mx-auto
            flex
            max-w-[1500px]
            flex-col
            gap-10
            md:flex-row
            md:items-end
            md:justify-between
          "
        >

          <div>

            <p className="text-[9px] uppercase tracking-[0.25em] text-[#f3f1e8]/35">
              Back
            </p>

            <Link
              to="/"
              data-cursor
              className="
                mt-4
                block
                text-5xl
                font-medium
                tracking-[-0.06em]
                transition-colors
                hover:text-[#facc15]
                sm:text-6xl
              "
            >
              Back to Work ↗
            </Link>

          </div>

          <p className="text-[9px] uppercase tracking-[0.2em] text-[#f3f1e8]/35">
            Rakesh Rath / 2026
          </p>

        </div>

      </footer>

    </main>
  );
}

export default ProjectCaseStudy;