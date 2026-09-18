import { BrowserRouter, Route, Routes } from "react-router-dom";
import { MotionConfig } from "framer-motion";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Work from "./components/Work";
import Experience from "./components/Experience";
import Capabilities from "./components/Capabilities";
import Contact from "./components/Contact";
import SmoothScroll from "./components/SmoothScroll";
import Cursor from "./components/Cursor";
import Resume from "./components/Resume";

import ProjectCaseStudy from "./pages/ProjectCaseStudy";
import NotFound from "./pages/NotFound";

function Home() {
  return (
    <>
      {/* Accessibility: keyboard users can skip navigation */}
      <a
        href="#main-content"
        className="
          fixed
          left-4
          top-4
          z-[10000]
          -translate-y-[150%]
          bg-[#111111]
          px-4
          py-3
          text-sm
          font-medium
          text-[#f3f1e8]
          transition-transform
          focus:translate-y-0
        "
      >
        Skip to content
      </a>

      <main
        id="main-content"
        className="min-h-screen w-full overflow-x-hidden bg-[#f3f1e8] text-[#111111]"
      >
        <SmoothScroll />
        <Cursor />

        <Navbar />
        <Hero />
        <About />
        <Work />
        <Experience />
        <Resume />
        <Capabilities />
        <Contact />
      </main>
    </>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          {/* Home */}
          <Route
            path="/"
            element={<Home />}
          />

          {/* Project case studies */}
          <Route
            path="/work/:slug"
            element={<ProjectCaseStudy />}
          />

          {/* 404 - unknown routes */}
          <Route
            path="*"
            element={<NotFound />}
          />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;