import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="flex min-h-screen flex-col bg-[#f3f1e8] px-5 text-[#111111] sm:px-8 md:px-12 lg:px-16">
      <div className="mx-auto flex w-full max-w-[1500px] flex-1 flex-col justify-between py-6 md:py-8">
        {/* Top */}
        <div className="flex items-center justify-between">
          <Link
            to="/"
            data-cursor
            className="text-xl font-semibold tracking-[-0.08em] transition-opacity duration-300 hover:opacity-50"
          >
            RR
          </Link>

          <span className="text-[9px] uppercase tracking-[0.22em] text-black/40">
            Error / 404
          </span>
        </div>

        {/* Main */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="py-24"
        >
          <p className="text-[9px] uppercase tracking-[0.25em] text-black/40">
            Page not found
          </p>

          <h1 className="mt-8 max-w-[1100px] text-[17vw] font-semibold leading-[0.72] tracking-[-0.085em] sm:text-[14vw] md:text-[10vw] lg:text-[9vw]">
            THIS PAGE
            <br />
            DOESN&apos;T
            <br />
            EXIST.
          </h1>

          <div className="mt-10 h-2 w-24 bg-[#facc15] md:mt-14 md:h-3 md:w-32" />

          <p className="mt-8 max-w-md text-sm leading-relaxed text-black/55 md:text-base">
            The page you are looking for may have moved, been removed, or
            never existed in the first place.
          </p>

          <Link
            to="/"
            data-cursor
            className="
              group
              mt-10
              inline-flex
              items-center
              gap-4
              text-sm
              font-medium
            "
          >
            <span className="border-b border-black/30 pb-1 transition-colors duration-300 group-hover:border-black">
              Back to portfolio
            </span>

            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
          </Link>
        </motion.div>

        {/* Bottom */}
        <div className="flex flex-col gap-3 border-t border-black/15 pt-5 text-[9px] uppercase tracking-[0.2em] text-black/35 sm:flex-row sm:items-center sm:justify-between">
          <span>Rakesh Rath</span>
          <span>India / 2026</span>
        </div>
      </div>
    </main>
  );
}

export default NotFound;