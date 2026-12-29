import { useEffect, useState } from "react";
import { api } from "./api/client";

const DEFAULT_CONFIG = {
  // Global Identity & Hero
  brandName: "Rakesh Rath",
  brandMonogram: "RR",
  roleTitle: "Full-Stack Developer & Digital Experiences",
  availabilityText: "Available for work",
  locationText: "India",
  yearText: "2026",
  heroHeadline: "RAKESH RATH",
  heroSubheadline: "Building with code & curiosity.",
  resumeUrl: "",

  // Theme
  theme: {
    bgColor: "#f3f1e8",
    textColor: "#111111",
    accentColor: "#facc15",
    fontHeading: "Inter",
    fontBody: "Inter",
  },

  // About.jsx
  aboutSectionLabel: "About / 01",
  aboutPillars: ["Developer", "Builder", "Problem Solver"],
  aboutHeadline: "I BUILD\nDIGITAL\nEXPERIENCES.",
  aboutBioParagraph1:
    "I'm a full-stack developer focused on building modern web applications and intelligent digital products.",
  aboutBioParagraph2:
    "I enjoy turning ideas into working products — from designing interfaces and building APIs to integrating real-time features and AI.",
  aboutCurrently: "Building & Learning",
  aboutSkills: [
    "Full-Stack",
    "React",
    "Node.js",
    "MongoDB",
    "AI",
    "APIs",
    "Real-Time",
  ],

  // Work.jsx
  workLabel: "Work / 02",
  workHeadline: "Selected\nWork.",
  workBottomLabel: "Selected Projects",
  workBottomStatement:
    "I like building products where technology feels useful, personal and human.",

  // Experience.jsx
  experienceLabel: "Experience / 03",
  experienceHeadline: "EXPERIENCE\n& EDUCATION.",
  experiences: [],
  education: [],
  experienceCurrentlyLabel: "Currently",
  experienceCurrentlyText:
    "Building full-stack applications and exploring practical ways to integrate AI into useful digital products.",

  // Certifications.jsx
  certificationsLabel: "Certifications / 04",
  certificationsHeadline: "CERTIFIED\n& VERIFIED.",
  certifications: [],

  // Capabilities.jsx
  capabilitiesLabel: "Capabilities / 05",
  capabilitiesHeadline: "How I\nBuild.",
  capabilitiesApproach:
    "I combine product thinking, full-stack engineering and emerging AI technologies to build digital experiences that are useful, expressive and built to work.",
  capabilities: [],
  techStack: [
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
  ],
  careAboutValues: ["Useful products.", "Clean systems.", "Good experiences."],

  // Contact.jsx & Footer
  contactLabel: "Contact / 06",
  contactEyebrow: "Have a project in mind?",
  contactHeadline: "LET'S\nBUILD\nSOMETHING.",
  contactEmailNote:
    "For freelance projects, development opportunities or conversations around building something useful.",
  email: "rakeshrath2003@gmail.com",
  githubUrl: "https://github.com/Rakesh-88-dev",
  githubHandle: "Rakesh-88-dev",
  linkedinUrl: "https://www.linkedin.com/in/rakesh-rath-86153a23b/",
  linkedinLabel: "Rakesh Rath",
  footerFocus: "React / Node / AI",
};

const TABS = [
  { id: "theme", label: "01 · Theme & Hero" },
  { id: "about", label: "02 · About & Work" },
  { id: "experience", label: "03 · Exp & Certs" },
  { id: "capabilities", label: "04 · Capabilities" },
  { id: "contact", label: "05 · Contact & Footer" },
];

const GOOGLE_FONTS = [
  "Inter",
  "Space Grotesk",
  "Syne",
  "DM Sans",
  "Plus Jakarta Sans",
  "Manrope",
  "Sora",
  "Outfit",
  "Archivo",
  "Instrument Serif",
  "Playfair Display",
  "JetBrains Mono",
];

const toCsv = (arr) => (Array.isArray(arr) ? arr.join(", ") : "");
const fromCsv = (str) =>
  str
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

const inputClass =
  "w-full rounded-xl border border-[#f3f1e8]/12 bg-[#080808] px-4 py-2.5 text-sm text-[#f3f1e8] outline-none transition-colors focus:border-[#facc15]";
const labelClass =
  "mb-1.5 block text-[10px] font-medium uppercase tracking-[0.2em] text-[#f3f1e8]/45";

function mergeConfig(data) {
  if (!data || typeof data !== "object") return DEFAULT_CONFIG;
  return {
    ...DEFAULT_CONFIG,
    ...data,
    theme: {
      ...DEFAULT_CONFIG.theme,
      ...(data.theme || {}),
    },
  };
}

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

export default function ConfigTab() {
  const [config, setConfig] = useState(DEFAULT_CONFIG);
  const [activeSubTab, setActiveSubTab] = useState("theme");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingResume, setUploadingResume] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: "", text: "" });

  const flash = (type, text) => {
    setStatusMsg({ type, text });
    setTimeout(() => setStatusMsg({ type: "", text: "" }), 4000);
  };

  useEffect(() => {
    setLoading(true);
    api
      .getConfig()
      .then((data) => setConfig(mergeConfig(data)))
      .catch((err) => flash("error", err.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadGoogleFont(config.theme.fontHeading);
    loadGoogleFont(config.theme.fontBody);
  }, [config.theme.fontHeading, config.theme.fontBody]);

  const updateField = (field, value) => {
    setConfig((prev) => ({ ...prev, [field]: value }));
  };

  const updateTheme = (field, value) => {
    setConfig((prev) => ({
      ...prev,
      theme: { ...prev.theme, [field]: value },
    }));
  };

  // Generic helpers for array-of-object sections
  const addItem = (key, template) => {
    setConfig((prev) => ({
      ...prev,
      [key]: [...(prev[key] || []), template],
    }));
  };

  const updateItem = (key, index, field, value) => {
    setConfig((prev) => {
      const copy = [...(prev[key] || [])];
      copy[index] = { ...copy[index], [field]: value };
      return { ...prev, [key]: copy };
    });
  };

  const removeItem = (key, index) => {
    setConfig((prev) => ({
      ...prev,
      [key]: (prev[key] || []).filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const updated = await api.updateConfig(config);
      setConfig(mergeConfig(updated));
      flash("success", "All site configuration changes saved.");
    } catch (err) {
      flash("error", err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingResume(true);
    try {
      const data = await api.uploadResume(file);
      updateField("resumeUrl", data.resumeUrl);
      flash("success", "Resume PDF uploaded and saved!");
    } catch (err) {
      flash("error", err.message);
    } finally {
      setUploadingResume(false);
      e.target.value = "";
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-xs uppercase tracking-[0.22em] text-[#f3f1e8]/40">
        Loading site configuration...
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#f3f1e8]/[0.08] pb-5">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#facc15]">
            Global CMS
          </p>
          <h2 className="mt-1 text-2xl font-medium tracking-[-0.03em] text-[#f3f1e8]">
            Site Configuration
          </h2>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="rounded-xl bg-[#facc15] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#080808] shadow-lg shadow-[#facc15]/15 transition-all hover:brightness-105 active:scale-[0.99] disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save All Changes"}
        </button>
      </div>

      {/* Inline Toast */}
      {statusMsg.text && (
        <div
          className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs ${
            statusMsg.type === "error"
              ? "border-red-500/25 bg-red-500/10 text-red-300"
              : "border-[#facc15]/30 bg-[#facc15]/10 text-[#facc15]"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              statusMsg.type === "error" ? "bg-red-400" : "bg-[#facc15]"
            }`}
          />
          {statusMsg.text}
        </div>
      )}

      {/* Sub-Tab Bar */}
      <div className="flex flex-wrap gap-2 border-b border-[#f3f1e8]/[0.08] pb-4">
        {TABS.map((tab) => {
          const active = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveSubTab(tab.id)}
              className={`rounded-xl px-4 py-2 text-[10px] font-medium uppercase tracking-[0.18em] transition-all ${
                active
                  ? "bg-[#facc15] text-[#080808]"
                  : "border border-[#f3f1e8]/[0.08] bg-[#111111]/70 text-[#f3f1e8]/60 hover:text-[#f3f1e8]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* =================================================
          TAB 1: THEME & HERO
      ================================================= */}
      {activeSubTab === "theme" && (
        <div className="space-y-6">
          {/* Live Mini Hero Preview */}
          <div
            className="overflow-hidden rounded-2xl border border-[#f3f1e8]/15 p-6 shadow-2xl transition-colors duration-300 sm:p-8"
            style={{
              backgroundColor: config.theme.bgColor,
              color: config.theme.textColor,
              fontFamily: config.theme.fontBody || undefined,
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-medium uppercase tracking-[0.22em] opacity-65">
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: config.theme.accentColor }}
                />
                {config.availabilityText}
              </span>
              <span>
                {config.locationText} · {config.yearText}
              </span>
            </div>
            <p
              className="mt-6 text-3xl font-bold leading-none tracking-[-0.04em] sm:text-5xl"
              style={{ fontFamily: config.theme.fontHeading || undefined }}
            >
              {config.heroHeadline}
            </p>
            <div
              className="mt-3 h-1 w-16"
              style={{ backgroundColor: config.theme.accentColor }}
            />
            <p className="mt-3 text-xs opacity-75 sm:text-sm">
              {config.heroSubheadline}
            </p>
          </div>

          <section className="rounded-2xl border border-[#f3f1e8]/[0.08] bg-[#111111]/70 p-6">
            <h3 className="text-sm font-medium text-[#f3f1e8]">Visual Theme</h3>
            <p className="mt-0.5 mb-5 text-xs text-[#f3f1e8]/45">
              Core palette and Google Font tokens synced to the live portfolio.
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { key: "bgColor", label: "Background Color" },
                { key: "textColor", label: "Text Color" },
                { key: "accentColor", label: "Accent Color" },
              ].map(({ key, label }) => (
                <div key={key}>
                  <label className={labelClass}>{label}</label>
                  <div className="flex items-center gap-2.5 rounded-xl border border-[#f3f1e8]/12 bg-[#080808] p-2">
                    <input
                      type="color"
                      value={config.theme[key]}
                      onChange={(e) => updateTheme(key, e.target.value)}
                      className="h-8 w-10 cursor-pointer rounded-lg border-0 bg-transparent p-0"
                    />
                    <input
                      type="text"
                      value={config.theme[key]}
                      onChange={(e) => updateTheme(key, e.target.value)}
                      className="w-full bg-transparent text-xs uppercase tracking-wider text-[#f3f1e8] outline-none"
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Heading Font</label>
                <select
                  value={config.theme.fontHeading}
                  onChange={(e) => updateTheme("fontHeading", e.target.value)}
                  className={inputClass}
                >
                  <option value="">Default (System / CSS)</option>
                  {GOOGLE_FONTS.map((font) => (
                    <option key={font} value={font}>
                      {font}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClass}>Body Font</label>
                <select
                  value={config.theme.fontBody}
                  onChange={(e) => updateTheme("fontBody", e.target.value)}
                  className={inputClass}
                >
                  <option value="">Default (System / CSS)</option>
                  {GOOGLE_FONTS.map((font) => (
                    <option key={font} value={font}>
                      {font}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-[#f3f1e8]/[0.08] bg-[#111111]/70 p-6">
            <h3 className="text-sm font-medium text-[#f3f1e8]">Hero &amp; Identity</h3>
            <p className="mt-0.5 mb-5 text-xs text-[#f3f1e8]/45">
              Global display name, badge, role title, and resume URL / PDF.
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className={labelClass}>Brand / Display Name</label>
                <input
                  type="text"
                  value={config.brandName}
                  onChange={(e) => updateField("brandName", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Monogram</label>
                <input
                  type="text"
                  value={config.brandMonogram}
                  onChange={(e) => updateField("brandMonogram", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Year</label>
                <input
                  type="text"
                  value={config.yearText}
                  onChange={(e) => updateField("yearText", e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Hero Headline</label>
                <input
                  type="text"
                  value={config.heroHeadline}
                  onChange={(e) => updateField("heroHeadline", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Hero Subheadline</label>
                <input
                  type="text"
                  value={config.heroSubheadline}
                  onChange={(e) => updateField("heroSubheadline", e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <div>
                <label className={labelClass}>Availability Badge</label>
                <input
                  type="text"
                  value={config.availabilityText}
                  onChange={(e) => updateField("availabilityText", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Location</label>
                <input
                  type="text"
                  value={config.locationText}
                  onChange={(e) => updateField("locationText", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Resume URL / PDF</label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={config.resumeUrl}
                    onChange={(e) => updateField("resumeUrl", e.target.value)}
                    placeholder="https://... or upload PDF →"
                    className={inputClass}
                  />
                  <label
                    className={`inline-flex shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#facc15]/40 bg-[#facc15]/10 px-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#facc15] transition-colors hover:bg-[#facc15]/20 ${
                      uploadingResume ? "pointer-events-none opacity-50" : ""
                    }`}
                  >
                    {uploadingResume ? "..." : "Upload PDF"}
                    <input
                      type="file"
                      accept="application/pdf"
                      onChange={handleResumeUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <label className={labelClass}>Role Title / Tagline</label>
              <input
                type="text"
                value={config.roleTitle}
                onChange={(e) => updateField("roleTitle", e.target.value)}
                className={inputClass}
              />
            </div>
          </section>
        </div>
      )}

      {/* =================================================
          TAB 2: ABOUT & WORK
      ================================================= */}
      {activeSubTab === "about" && (
        <div className="space-y-6">
          <section className="rounded-2xl border border-[#f3f1e8]/[0.08] bg-[#111111]/70 p-6">
            <h3 className="text-sm font-medium text-[#f3f1e8]">About Section</h3>
            <p className="mt-0.5 mb-5 text-xs text-[#f3f1e8]/45">
              Maps directly to <code className="text-[#facc15]">About.jsx</code>. Use new lines in headlines for line breaks.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Section Label</label>
                <input
                  type="text"
                  value={config.aboutSectionLabel}
                  onChange={(e) => updateField("aboutSectionLabel", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Right-Side Pillars (comma-separated)</label>
                <input
                  type="text"
                  value={toCsv(config.aboutPillars)}
                  onChange={(e) => updateField("aboutPillars", fromCsv(e.target.value))}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="mt-4">
              <label className={labelClass}>Oversized Statement Headline</label>
              <textarea
                rows={3}
                value={config.aboutHeadline}
                onChange={(e) => updateField("aboutHeadline", e.target.value)}
                className={inputClass}
              />
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Bio Paragraph 1</label>
                <textarea
                  rows={3}
                  value={config.aboutBioParagraph1}
                  onChange={(e) => updateField("aboutBioParagraph1", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Bio Paragraph 2</label>
                <textarea
                  rows={3}
                  value={config.aboutBioParagraph2}
                  onChange={(e) => updateField("aboutBioParagraph2", e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Currently Status</label>
                <input
                  type="text"
                  value={config.aboutCurrently}
                  onChange={(e) => updateField("aboutCurrently", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Focus / Skills (comma-separated)</label>
                <input
                  type="text"
                  value={toCsv(config.aboutSkills)}
                  onChange={(e) => updateField("aboutSkills", fromCsv(e.target.value))}
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-[#f3f1e8]/[0.08] bg-[#111111]/70 p-6">
            <h3 className="text-sm font-medium text-[#f3f1e8]">Work Section Copy</h3>
            <p className="mt-0.5 mb-5 text-xs text-[#f3f1e8]/45">
              Header and closing statement for <code className="text-[#facc15]">Work.jsx</code>. Manage individual projects in the Projects tab.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Section Label</label>
                <input
                  type="text"
                  value={config.workLabel}
                  onChange={(e) => updateField("workLabel", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Closing Label</label>
                <input
                  type="text"
                  value={config.workBottomLabel}
                  onChange={(e) => updateField("workBottomLabel", e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Section Headline</label>
                <textarea
                  rows={2}
                  value={config.workHeadline}
                  onChange={(e) => updateField("workHeadline", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Closing Statement</label>
                <textarea
                  rows={2}
                  value={config.workBottomStatement}
                  onChange={(e) => updateField("workBottomStatement", e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          </section>
        </div>
      )}

      {/* =================================================
          TAB 3: EXPERIENCE, EDUCATION & CERTIFICATIONS
      ================================================= */}
      {activeSubTab === "experience" && (
        <div className="space-y-6">
          {/* Experience Header + List */}
          <section className="rounded-2xl border border-[#f3f1e8]/[0.08] bg-[#111111]/70 p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-medium text-[#f3f1e8]">
                  Experience ({config.experiences.length})
                </h3>
                <p className="mt-0.5 text-xs text-[#f3f1e8]/45">
                  Roles &amp; independent work shown in <code className="text-[#facc15]">Experience.jsx</code>.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  addItem("experiences", {
                    year: "2026",
                    type: "Experience",
                    role: "",
                    company: "",
                    period: "",
                    description: "",
                    technologies: [],
                  })
                }
                className="rounded-xl border border-[#facc15]/40 bg-[#facc15]/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#facc15]"
              >
                + Add Experience
              </button>
            </div>

            <div className="mb-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Section Label</label>
                <input
                  type="text"
                  value={config.experienceLabel}
                  onChange={(e) => updateField("experienceLabel", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Section Headline</label>
                <input
                  type="text"
                  value={config.experienceHeadline}
                  onChange={(e) => updateField("experienceHeadline", e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="space-y-4">
              {config.experiences.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#f3f1e8]/10 bg-[#0b0b0b] p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#facc15]">
                      Entry {idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeItem("experiences", idx)}
                      className="text-[10px] uppercase tracking-[0.18em] text-red-400 hover:text-red-300"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <input
                      placeholder="Year (2026)"
                      value={item.year}
                      onChange={(e) => updateItem("experiences", idx, "year", e.target.value)}
                      className={inputClass}
                    />
                    <input
                      placeholder="Type (Experience / Independent)"
                      value={item.type}
                      onChange={(e) => updateItem("experiences", idx, "type", e.target.value)}
                      className={inputClass}
                    />
                    <input
                      placeholder="Period (May — June 2025)"
                      value={item.period}
                      onChange={(e) => updateItem("experiences", idx, "period", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      placeholder="Role Title"
                      value={item.role}
                      onChange={(e) => updateItem("experiences", idx, "role", e.target.value)}
                      className={inputClass}
                    />
                    <input
                      placeholder="Company"
                      value={item.company}
                      onChange={(e) => updateItem("experiences", idx, "company", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Description"
                    value={item.description}
                    onChange={(e) => updateItem("experiences", idx, "description", e.target.value)}
                    className={inputClass}
                  />
                  <input
                    placeholder="Technologies (comma-separated)"
                    value={toCsv(item.technologies)}
                    onChange={(e) =>
                      updateItem("experiences", idx, "technologies", fromCsv(e.target.value))
                    }
                    className={inputClass}
                  />
                </div>
              ))}
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div>
                <label className={labelClass}>Bottom Label</label>
                <input
                  type="text"
                  value={config.experienceCurrentlyLabel}
                  onChange={(e) => updateField("experienceCurrentlyLabel", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>Bottom &quot;Currently&quot; Statement</label>
                <input
                  type="text"
                  value={config.experienceCurrentlyText}
                  onChange={(e) => updateField("experienceCurrentlyText", e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          {/* Education List */}
          <section className="rounded-2xl border border-[#f3f1e8]/[0.08] bg-[#111111]/70 p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-medium text-[#f3f1e8]">
                  Education ({config.education.length})
                </h3>
                <p className="mt-0.5 text-xs text-[#f3f1e8]/45">
                  Academic history listed below Experience.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  addItem("education", {
                    year: "2026",
                    degree: "",
                    institution: "",
                    detail: "",
                  })
                }
                className="rounded-xl border border-[#facc15]/40 bg-[#facc15]/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#facc15]"
              >
                + Add Education
              </button>
            </div>
            <div className="space-y-4">
              {config.education.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#f3f1e8]/10 bg-[#0b0b0b] p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#facc15]">
                      Degree {idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeItem("education", idx)}
                      className="text-[10px] uppercase tracking-[0.18em] text-red-400 hover:text-red-300"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      placeholder="Degree"
                      value={item.degree}
                      onChange={(e) => updateItem("education", idx, "degree", e.target.value)}
                      className={inputClass}
                    />
                    <input
                      placeholder="Institution"
                      value={item.institution}
                      onChange={(e) => updateItem("education", idx, "institution", e.target.value)}
                      className={inputClass}
                    />
                    <input
                      placeholder="Year (2026)"
                      value={item.year}
                      onChange={(e) => updateItem("education", idx, "year", e.target.value)}
                      className={inputClass}
                    />
                    <input
                      placeholder="Detail (Master / Undergraduate)"
                      value={item.detail}
                      onChange={(e) => updateItem("education", idx, "detail", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications List */}
          <section className="rounded-2xl border border-[#f3f1e8]/[0.08] bg-[#111111]/70 p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-medium text-[#f3f1e8]">
                  Certifications ({config.certifications.length})
                </h3>
                <p className="mt-0.5 text-xs text-[#f3f1e8]/45">
                  Powers the new <code className="text-[#facc15]">Certifications.jsx</code> section.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  addItem("certifications", {
                    year: "2026",
                    title: "",
                    issuer: "",
                    credentialId: "",
                    credentialUrl: "",
                    skills: [],
                  })
                }
                className="rounded-xl border border-[#facc15]/40 bg-[#facc15]/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#facc15]"
              >
                + Add Certification
              </button>
            </div>

            <div className="mb-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Section Label</label>
                <input
                  type="text"
                  value={config.certificationsLabel}
                  onChange={(e) => updateField("certificationsLabel", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Section Headline</label>
                <input
                  type="text"
                  value={config.certificationsHeadline}
                  onChange={(e) => updateField("certificationsHeadline", e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="space-y-4">
              {config.certifications.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#f3f1e8]/10 bg-[#0b0b0b] p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#facc15]">
                      Cert {idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeItem("certifications", idx)}
                      className="text-[10px] uppercase tracking-[0.18em] text-red-400 hover:text-red-300"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <input
                      placeholder="Year (2026)"
                      value={item.year}
                      onChange={(e) => updateItem("certifications", idx, "year", e.target.value)}
                      className={inputClass}
                    />
                    <input
                      placeholder="Issuer (AWS, Google Cloud...)"
                      value={item.issuer}
                      onChange={(e) => updateItem("certifications", idx, "issuer", e.target.value)}
                      className={inputClass}
                    />
                    <input
                      placeholder="Credential ID"
                      value={item.credentialId}
                      onChange={(e) =>
                        updateItem("certifications", idx, "credentialId", e.target.value)
                      }
                      className={inputClass}
                    />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      placeholder="Certification Title"
                      value={item.title}
                      onChange={(e) => updateItem("certifications", idx, "title", e.target.value)}
                      className={inputClass}
                    />
                    <input
                      placeholder="Verify URL (https://...)"
                      value={item.credentialUrl}
                      onChange={(e) =>
                        updateItem("certifications", idx, "credentialUrl", e.target.value)
                      }
                      className={inputClass}
                    />
                  </div>
                  <input
                    placeholder="Skills (comma-separated)"
                    value={toCsv(item.skills)}
                    onChange={(e) =>
                      updateItem("certifications", idx, "skills", fromCsv(e.target.value))
                    }
                    className={inputClass}
                  />
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* =================================================
          TAB 4: CAPABILITIES
      ================================================= */}
      {activeSubTab === "capabilities" && (
        <section className="rounded-2xl border border-[#f3f1e8]/[0.08] bg-[#111111]/70 p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-medium text-[#f3f1e8]">
                Capabilities ({config.capabilities.length})
              </h3>
              <p className="mt-0.5 text-xs text-[#f3f1e8]/45">
                Maps directly to <code className="text-[#facc15]">Capabilities.jsx</code>.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                addItem("capabilities", {
                  number: String(config.capabilities.length + 1).padStart(2, "0"),
                  title: "",
                  description: "",
                  technologies: [],
                })
              }
              className="rounded-xl border border-[#facc15]/40 bg-[#facc15]/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#facc15]"
            >
              + Add Capability
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Section Label</label>
              <input
                type="text"
                value={config.capabilitiesLabel}
                onChange={(e) => updateField("capabilitiesLabel", e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Section Headline</label>
              <input
                type="text"
                value={config.capabilitiesHeadline}
                onChange={(e) => updateField("capabilitiesHeadline", e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Approach Intro Statement</label>
            <textarea
              rows={2}
              value={config.capabilitiesApproach}
              onChange={(e) => updateField("capabilitiesApproach", e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="space-y-4">
            {config.capabilities.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[#f3f1e8]/10 bg-[#0b0b0b] p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#facc15]">
                    Capability {item.number || idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeItem("capabilities", idx)}
                    className="text-[10px] uppercase tracking-[0.18em] text-red-400 hover:text-red-300"
                  >
                    Remove
                  </button>
                </div>
                <div className="grid gap-3 sm:grid-cols-4">
                  <input
                    placeholder="01"
                    value={item.number}
                    onChange={(e) => updateItem("capabilities", idx, "number", e.target.value)}
                    className={inputClass}
                  />
                  <input
                    placeholder="Title (e.g. Frontend)"
                    value={item.title}
                    onChange={(e) => updateItem("capabilities", idx, "title", e.target.value)}
                    className={`${inputClass} sm:col-span-3`}
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Description"
                  value={item.description}
                  onChange={(e) => updateItem("capabilities", idx, "description", e.target.value)}
                  className={inputClass}
                />
                <input
                  placeholder="Technologies (comma-separated)"
                  value={toCsv(item.technologies)}
                  onChange={(e) =>
                    updateItem("capabilities", idx, "technologies", fromCsv(e.target.value))
                  }
                  className={inputClass}
                />
              </div>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 border-t border-[#f3f1e8]/[0.08] pt-5">
            <div>
              <label className={labelClass}>Technology Stack Bar (comma-separated)</label>
              <input
                type="text"
                value={toCsv(config.techStack)}
                onChange={(e) => updateField("techStack", fromCsv(e.target.value))}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>&quot;What I Care About&quot; (comma-separated)</label>
              <input
                type="text"
                value={toCsv(config.careAboutValues)}
                onChange={(e) => updateField("careAboutValues", fromCsv(e.target.value))}
                className={inputClass}
              />
            </div>
          </div>
        </section>
      )}

      {/* =================================================
          TAB 5: CONTACT & FOOTER
      ================================================= */}
      {activeSubTab === "contact" && (
        <section className="rounded-2xl border border-[#f3f1e8]/[0.08] bg-[#111111]/70 p-6 space-y-5">
          <div>
            <h3 className="text-sm font-medium text-[#f3f1e8]">
              Contact &amp; Footer
            </h3>
            <p className="mt-0.5 text-xs text-[#f3f1e8]/45">
              Maps directly to <code className="text-[#facc15]">Contact.jsx</code>.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Section Label</label>
              <input
                type="text"
                value={config.contactLabel}
                onChange={(e) => updateField("contactLabel", e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>CTA Eyebrow</label>
              <input
                type="text"
                value={config.contactEyebrow}
                onChange={(e) => updateField("contactEyebrow", e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Main CTA Headline</label>
            <textarea
              rows={2}
              value={config.contactHeadline}
              onChange={(e) => updateField("contactHeadline", e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Public Email</label>
              <input
                type="email"
                value={config.email}
                onChange={(e) => updateField("email", e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Footer Focus Summary</label>
              <input
                type="text"
                value={config.footerFocus}
                onChange={(e) => updateField("footerFocus", e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Email Note Copy</label>
            <textarea
              rows={2}
              value={config.contactEmailNote}
              onChange={(e) => updateField("contactEmailNote", e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>GitHub URL</label>
              <input
                type="url"
                value={config.githubUrl}
                onChange={(e) => updateField("githubUrl", e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>GitHub Display Handle</label>
              <input
                type="text"
                value={config.githubHandle}
                onChange={(e) => updateField("githubHandle", e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>LinkedIn URL</label>
              <input
                type="url"
                value={config.linkedinUrl}
                onChange={(e) => updateField("linkedinUrl", e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>LinkedIn Display Name</label>
              <input
                type="text"
                value={config.linkedinLabel}
                onChange={(e) => updateField("linkedinLabel", e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
        </section>
      )}
    </form>
  );
}