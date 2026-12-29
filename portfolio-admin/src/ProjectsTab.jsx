import { useEffect, useState } from "react";
import { api } from "./api/client";

const EMPTY_FORM = {
  number: "01",
  title: "",
  slug: "",
  category: "",
  year: "2026",
  type: "GENERIC",
  description: "",
  intro: "",
  overview: "",
  stack: "",
  features: "",
  liveUrl: "",
  repoUrl: "",
  order: 0,
};

const toCsv = (arr) => (Array.isArray(arr) ? arr.join(", ") : "");
const fromCsv = (str) =>
  str
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

export default function ProjectsTab() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: "", text: "" });

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState("details"); // "details" | "media"
  const [editingSlug, setEditingSlug] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [imageLabel, setImageLabel] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);

  const flash = (type, text) => {
    setStatusMsg({ type, text });
    setTimeout(() => setStatusMsg({ type: "", text: "" }), 4000);
  };

  const loadProjects = async () => {
    setLoading(true);
    try {
      const data = await api.getProjects();
      setProjects(Array.isArray(data) ? data : []);
    } catch (err) {
      flash("error", err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const openNewDrawer = () => {
    const nextNum = String(projects.length + 1).padStart(2, "0");
    setEditingSlug(null);
    setForm({ ...EMPTY_FORM, number: nextNum, order: projects.length + 1 });
    setSelectedFile(null);
    setImageLabel("");
    setDrawerTab("details");
    setDrawerOpen(true);
  };

  const openEditDrawer = (project, initialTab = "details") => {
    setEditingSlug(project.slug);
    setForm({
      number: project.number || "",
      title: project.title || "",
      slug: project.slug || "",
      category: project.category || "",
      year: project.year || "2026",
      type: project.type || "GENERIC",
      description: project.description || "",
      intro: project.intro || "",
      overview: project.overview || "",
      stack: toCsv(project.stack),
      features: toCsv(project.features),
      liveUrl: project.liveUrl || "",
      repoUrl: project.repoUrl || "",
      order: project.order ?? 0,
    });
    setSelectedFile(null);
    setImageLabel("");
    setDrawerTab(initialTab);
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setSelectedFile(null);
    setImageLabel("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      ...form,
      order: Number(form.order) || 0,
      stack: fromCsv(form.stack),
      features: fromCsv(form.features),
    };

    try {
      if (editingSlug) {
        await api.updateProject(editingSlug, payload);
        setEditingSlug(payload.slug || editingSlug);
        flash("success", "Project updated.");
      } else {
        await api.createProject(payload);
        setEditingSlug(payload.slug);
        setDrawerTab("media");
        flash("success", "Project created! You can now upload screenshots.");
      }
      await loadProjects();
    } catch (err) {
      flash("error", err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (slug) => {
    if (!window.confirm(`Delete project "${slug}"? This cannot be undone.`)) {
      return;
    }
    try {
      await api.deleteProject(slug);
      flash("success", "Project deleted.");
      if (editingSlug === slug) closeDrawer();
      await loadProjects();
    } catch (err) {
      flash("error", err.message);
    }
  };

  const handleUploadImage = async (e) => {
    e.preventDefault();
    if (!editingSlug || !selectedFile) return;

    setUploading(true);
    try {
      await api.uploadProjectImage(
        editingSlug,
        selectedFile,
        imageLabel.trim() || selectedFile.name
      );
      flash("success", "Screenshot uploaded to Cloudinary.");
      setSelectedFile(null);
      setImageLabel("");
      await loadProjects();
    } catch (err) {
      flash("error", err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteImage = async (publicId) => {
    if (!editingSlug || !publicId) return;
    if (!window.confirm("Remove this screenshot from Cloudinary and the project?")) {
      return;
    }
    try {
      await api.deleteProjectImage(editingSlug, publicId);
      flash("success", "Screenshot removed.");
      await loadProjects();
    } catch (err) {
      flash("error", err.message);
    }
  };

  const activeProject = projects.find((p) => p.slug === editingSlug);

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#f3f1e8]/[0.08] pb-5">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#facc15]">
            Projects CMS
          </p>
          <h2 className="mt-1 text-2xl font-medium tracking-[-0.03em] text-[#f3f1e8]">
            Work Archive
            <span className="ml-2.5 text-sm font-normal text-[#f3f1e8]/35">
              {projects.length} {projects.length === 1 ? "project" : "projects"}
            </span>
          </h2>
        </div>

        <button
          type="button"
          onClick={openNewDrawer}
          className="rounded-xl bg-[#facc15] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#080808] shadow-lg shadow-[#facc15]/15 transition-all hover:brightness-105 active:scale-[0.99]"
        >
          + New Project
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

      {/* Visual Card Grid */}
      {loading ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-72 animate-pulse rounded-2xl border border-[#f3f1e8]/[0.06] bg-[#111111]/60"
            />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#f3f1e8]/15 bg-[#111111]/40 px-6 py-20 text-center">
          <p className="text-sm font-medium text-[#f3f1e8]/80">
            Your portfolio archive is empty
          </p>
          <p className="mt-1.5 max-w-sm text-xs text-[#f3f1e8]/45">
            Create your first case study and upload screenshots directly to
            Cloudinary.
          </p>
          <button
            type="button"
            onClick={openNewDrawer}
            className="mt-6 rounded-xl bg-[#facc15] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#080808]"
          >
            + Create First Project
          </button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => {
            const cover = project.images?.[0]?.src;
            return (
              <div
                key={project.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#f3f1e8]/[0.09] bg-[#111111]/80 transition-all hover:border-[#facc15]/35"
              >
                {/* Cover Thumbnail */}
                <div
                  onClick={() => openEditDrawer(project, "media")}
                  className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-[#f3f1e8]/[0.07] bg-[#080808]"
                >
                  {cover ? (
                    <img
                      src={cover}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-2 text-[#f3f1e8]/25 transition-colors group-hover:text-[#facc15]/70">
                      <span className="text-xs uppercase tracking-[0.2em]">
                        + Add Screenshot
                      </span>
                    </div>
                  )}

                  <span className="absolute left-3 top-3 rounded-lg border border-white/10 bg-black/70 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#facc15] backdrop-blur">
                    {project.number} · {project.year}
                  </span>

                  <span className="absolute right-3 top-3 rounded-lg border border-white/10 bg-black/70 px-2 py-1 text-[10px] text-[#f3f1e8]/80 backdrop-blur">
                    {project.images?.length || 0} img
                  </span>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#f3f1e8]/45">
                    {project.category}
                  </p>
                  <h3 className="mt-1 text-lg font-medium tracking-tight text-[#f3f1e8]">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#f3f1e8]/50">
                    {project.description}
                  </p>

                  {/* Stack Pills */}
                  {project.stack?.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#f3f1e8]/[0.08] bg-[#080808] px-2 py-0.5 text-[10px] text-[#f3f1e8]/65"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.stack.length > 3 && (
                        <span className="rounded-md px-1.5 py-0.5 text-[10px] text-[#f3f1e8]/35">
                          +{project.stack.length - 3}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="mt-5 flex items-center gap-2 border-t border-[#f3f1e8]/[0.07] pt-4">
                    <button
                      type="button"
                      onClick={() => openEditDrawer(project, "details")}
                      className="flex-1 rounded-lg border border-[#f3f1e8]/15 bg-[#161616] py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-[#f3f1e8]/85 transition-colors hover:border-[#facc15]/50 hover:text-[#facc15]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditDrawer(project, "media")}
                      className="rounded-lg border border-[#f3f1e8]/15 bg-[#161616] px-3 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-[#f3f1e8]/70 transition-colors hover:border-[#facc15]/50 hover:text-[#facc15]"
                    >
                      Media
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(project.slug)}
                      className="rounded-lg border border-red-500/20 bg-red-500/5 px-3 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-red-300/85 transition-colors hover:bg-red-500/15"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Slide-Over Editor Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <div
            onClick={closeDrawer}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <div className="relative z-10 flex h-full w-full max-w-[600px] flex-col border-l border-[#f3f1e8]/12 bg-[#0c0c0c] shadow-2xl">
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-[#f3f1e8]/[0.08] px-6 py-5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#facc15]">
                  {editingSlug ? `Editing · ${editingSlug}` : "New Case Study"}
                </p>
                <h3 className="mt-0.5 text-lg font-medium tracking-tight text-[#f3f1e8]">
                  {form.title || "Untitled Project"}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#f3f1e8]/12 bg-[#141414] text-sm text-[#f3f1e8]/70 hover:text-[#f3f1e8]"
              >
                ✕
              </button>
            </div>

            {/* Drawer Sub-Tabs */}
            <div className="flex gap-2 border-b border-[#f3f1e8]/[0.08] px-6 py-3">
              <button
                type="button"
                onClick={() => setDrawerTab("details")}
                className={`rounded-lg px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] transition-colors ${
                  drawerTab === "details"
                    ? "bg-[#facc15] text-[#080808]"
                    : "text-[#f3f1e8]/55 hover:bg-[#f3f1e8]/5 hover:text-[#f3f1e8]"
                }`}
              >
                01 · Details
              </button>
              <button
                type="button"
                disabled={!editingSlug}
                onClick={() => setDrawerTab("media")}
                className={`rounded-lg px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${
                  drawerTab === "media"
                    ? "bg-[#facc15] text-[#080808]"
                    : "text-[#f3f1e8]/55 hover:bg-[#f3f1e8]/5 hover:text-[#f3f1e8]"
                }`}
              >
                02 · Screenshots ({activeProject?.images?.length || 0})
              </button>
            </div>

            {/* Drawer Content */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {drawerTab === "details" ? (
                <form id="project-form" onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-3">
                    <input
                      required
                      placeholder="Number (01)"
                      value={form.number}
                      onChange={(e) => setForm({ ...form, number: e.target.value })}
                      className="rounded-xl border border-[#f3f1e8]/12 bg-[#080808] px-3.5 py-2.5 text-sm outline-none focus:border-[#facc15]"
                    />
                    <input
                      required
                      placeholder="Year (2026)"
                      value={form.year}
                      onChange={(e) => setForm({ ...form, year: e.target.value })}
                      className="rounded-xl border border-[#f3f1e8]/12 bg-[#080808] px-3.5 py-2.5 text-sm outline-none focus:border-[#facc15]"
                    />
                    <select
                      value={form.type}
                      onChange={(e) => setForm({ ...form, type: e.target.value })}
                      className="rounded-xl border border-[#f3f1e8]/12 bg-[#080808] px-3.5 py-2.5 text-sm outline-none focus:border-[#facc15]"
                    >
                      <option value="GENERIC">GENERIC</option>
                      <option value="OURSPACE">OURSPACE</option>
                      <option value="DEMS">DEMS</option>
                      <option value="AURA">AURA</option>
                    </select>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      required
                      placeholder="Project Title"
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      className="rounded-xl border border-[#f3f1e8]/12 bg-[#080808] px-3.5 py-2.5 text-sm outline-none focus:border-[#facc15]"
                    />
                    <input
                      required
                      placeholder="Slug (e.g. ourspace)"
                      value={form.slug}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          slug: e.target.value.toLowerCase().replace(/\s+/g, "-"),
                        })
                      }
                      className="rounded-xl border border-[#f3f1e8]/12 bg-[#080808] px-3.5 py-2.5 text-sm outline-none focus:border-[#facc15]"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      required
                      placeholder="Category (Full-Stack Web App)"
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="rounded-xl border border-[#f3f1e8]/12 bg-[#080808] px-3.5 py-2.5 text-sm outline-none focus:border-[#facc15]"
                    />
                    <input
                      type="number"
                      placeholder="Sort Order"
                      value={form.order}
                      onChange={(e) => setForm({ ...form, order: e.target.value })}
                      className="rounded-xl border border-[#f3f1e8]/12 bg-[#080808] px-3.5 py-2.5 text-sm outline-none focus:border-[#facc15]"
                    />
                  </div>

                  <textarea
                    required
                    rows={2}
                    placeholder="Short description (shown on Work card)"
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full rounded-xl border border-[#f3f1e8]/12 bg-[#080808] px-3.5 py-2.5 text-sm outline-none focus:border-[#facc15]"
                  />

                  <textarea
                    rows={2}
                    placeholder="Case Study Intro"
                    value={form.intro}
                    onChange={(e) => setForm({ ...form, intro: e.target.value })}
                    className="w-full rounded-xl border border-[#f3f1e8]/12 bg-[#080808] px-3.5 py-2.5 text-sm outline-none focus:border-[#facc15]"
                  />

                  <textarea
                    rows={3}
                    placeholder="Case Study Overview"
                    value={form.overview}
                    onChange={(e) => setForm({ ...form, overview: e.target.value })}
                    className="w-full rounded-xl border border-[#f3f1e8]/12 bg-[#080808] px-3.5 py-2.5 text-sm outline-none focus:border-[#facc15]"
                  />

                  <input
                    placeholder="Tech Stack (comma-separated: React, Node.js, MongoDB)"
                    value={form.stack}
                    onChange={(e) => setForm({ ...form, stack: e.target.value })}
                    className="w-full rounded-xl border border-[#f3f1e8]/12 bg-[#080808] px-3.5 py-2.5 text-sm outline-none focus:border-[#facc15]"
                  />

                  <input
                    placeholder="Key Features (comma-separated)"
                    value={form.features}
                    onChange={(e) => setForm({ ...form, features: e.target.value })}
                    className="w-full rounded-xl border border-[#f3f1e8]/12 bg-[#080808] px-3.5 py-2.5 text-sm outline-none focus:border-[#facc15]"
                  />

                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      placeholder="Live URL (https://...)"
                      value={form.liveUrl}
                      onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                      className="rounded-xl border border-[#f3f1e8]/12 bg-[#080808] px-3.5 py-2.5 text-sm outline-none focus:border-[#facc15]"
                    />
                    <input
                      placeholder="GitHub Repo URL (https://...)"
                      value={form.repoUrl}
                      onChange={(e) => setForm({ ...form, repoUrl: e.target.value })}
                      className="rounded-xl border border-[#f3f1e8]/12 bg-[#080808] px-3.5 py-2.5 text-sm outline-none focus:border-[#facc15]"
                    />
                  </div>
                </form>
              ) : (
                <div className="space-y-6">
                  {/* Upload Box */}
                  <form
                    onSubmit={handleUploadImage}
                    className="space-y-4 rounded-2xl border border-dashed border-[#f3f1e8]/20 bg-[#111111]/60 p-5"
                  >
                    <div>
                      <label className="mb-1.5 block text-[10px] font-medium uppercase tracking-[0.2em] text-[#f3f1e8]/50">
                        Select Image File
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        required
                        onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                        className="w-full rounded-xl border border-[#f3f1e8]/12 bg-[#080808] px-3 py-2.5 text-xs text-[#f3f1e8]/80"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-[10px] font-medium uppercase tracking-[0.2em] text-[#f3f1e8]/50">
                        Caption / Label
                      </label>
                      <input
                        placeholder="e.g. Hero View, Dashboard, Mobile UI"
                        value={imageLabel}
                        onChange={(e) => setImageLabel(e.target.value)}
                        className="w-full rounded-xl border border-[#f3f1e8]/12 bg-[#080808] px-3.5 py-2.5 text-xs outline-none focus:border-[#facc15]"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={uploading || !selectedFile}
                      className="w-full rounded-xl bg-[#f3f1e8] py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#080808] transition-opacity disabled:opacity-40"
                    >
                      {uploading ? "Uploading to Cloudinary..." : "Upload Screenshot"}
                    </button>
                  </form>

                  {/* Existing Gallery */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    {activeProject?.images?.map((img, i) => (
                      <div
                        key={img.publicId || i}
                        className="overflow-hidden rounded-xl border border-[#f3f1e8]/12 bg-[#111111]"
                      >
                        <img
                          src={img.src}
                          alt={img.label}
                          className="h-36 w-full object-cover"
                        />
                        <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                          <span className="truncate text-[10px] uppercase tracking-[0.15em] text-[#f3f1e8]/75">
                            {img.label}
                          </span>
                          {img.publicId && (
                            <button
                              type="button"
                              onClick={() => handleDeleteImage(img.publicId)}
                              className="text-[10px] uppercase tracking-[0.15em] text-red-400 hover:text-red-300"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Footer */}
            {drawerTab === "details" && (
              <div className="flex items-center justify-end gap-3 border-t border-[#f3f1e8]/[0.08] bg-[#0a0a0a] px-6 py-4">
                <button
                  type="button"
                  onClick={closeDrawer}
                  className="rounded-xl border border-[#f3f1e8]/15 px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#f3f1e8]/70 hover:text-[#f3f1e8]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  form="project-form"
                  disabled={saving}
                  className="rounded-xl bg-[#facc15] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#080808] disabled:opacity-50"
                >
                  {saving
                    ? "Saving..."
                    : editingSlug
                    ? "Save Changes"
                    : "Create Project"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}