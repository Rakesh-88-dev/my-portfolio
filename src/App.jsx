import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { io } from "socket.io-client";

import { fetchProjects, fetchSiteConfig, fetchSiteStatus } from "./api";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Work from "./components/Work";
import Experience from "./components/Experience";
import Capabilities from "./components/Capabilities";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import SmoothScroll from "./components/SmoothScroll";
import Cursor from "./components/Cursor";
import Resume from "./components/Resume";

import ProjectCaseStudy from "./pages/ProjectCaseStudy";
import NotFound from "./pages/NotFound";

function loadGoogleFont(fontName) {
  if (!fontName) return;
  const id = `gfont-${fontName.toLowerCase().replace(/\s+/g, "-")}`;
  if (document.getElementById(id)) return;

  const link = document.createElement("link");
  link.id = id;
  link.rel = "stylesheet";
  link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(
    fontName
  ).replace(/%20/g, "+")}:wght@300;400;500;600;700;900&display=swap`;
  document.head.appendChild(link);
}

function Home({ config, projects }) {
  const theme = config?.theme || {};

  return (
    <>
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
        style={{
          backgroundColor: theme.bgColor || "#f3f1e8",
          color: theme.textColor || "#111111",
          fontFamily: theme.fontBody || undefined,
        }}
        className="min-h-screen w-full overflow-x-hidden"
      >
        <SmoothScroll />
        <Cursor />

        <Navbar config={config} />
        <Hero config={config} />
        <About config={config} />
        <Work config={config} projects={projects} />
        <Experience config={config} />
        <Certifications config={config} />
        <Resume config={config} />
        <Capabilities config={config} />
        <Contact config={config} />
      </main>
    </>
  );
}

function App() {
  const [config, setConfig] = useState(null);
  const [projects, setProjects] = useState([]);
  const [isLive, setIsLive] = useState(true);

  const loadData = () => {
    Promise.all([
      fetchSiteConfig().catch(() => null),
      fetchProjects().catch(() => []),
      fetchSiteStatus().catch(() => null),
    ]).then(([configData, projectsData, statusData]) => {
      if (configData) setConfig(configData);
      if (Array.isArray(projectsData)) setProjects(projectsData);
      if (statusData && typeof statusData.isLive === "boolean") {
        setIsLive(statusData.isLive);
      }
    });
  };

  useEffect(() => {
    loadData();

    // Real-time Socket.io connection
    const socketUrl = (
      import.meta.env.VITE_API_URL || "http://localhost:5000/api"
    ).replace(/\/api\/?$/, "");

    const socket = io(socketUrl);

    socket.on("configUpdated", (newConfig) => {
      if (newConfig) setConfig(newConfig);
    });

    socket.on("projectsUpdated", () => {
      fetchProjects()
        .then((data) => {
          if (Array.isArray(data)) setProjects(data);
        })
        .catch(() => {});
    });

    socket.on("statusUpdated", (status) => {
      if (status && typeof status.isLive === "boolean") {
        setIsLive(status.isLive);
      }
    });

    // Fallback: refetch when switching back to the tab
    const handleVisibility = () => {
      if (document.visibilityState === "visible") loadData();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      socket.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  // Dynamically load selected Google Fonts whenever theme updates
  useEffect(() => {
    if (!config?.theme) return;
    loadGoogleFont(config.theme.fontHeading);
    loadGoogleFont(config.theme.fontBody);
  }, [config?.theme?.fontHeading, config?.theme?.fontBody]);

  // If the admin switched the site offline, show NotFound for all routes
  if (!isLive) {
    return (
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <NotFound />
        </BrowserRouter>
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={<Home config={config} projects={projects} />}
          />
          <Route
            path="/work/:slug"
            element={<ProjectCaseStudy config={config} projects={projects} />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;