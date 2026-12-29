import { useEffect, useState } from "react";
import { api } from "./api/client";

const PUBLIC_SITE_URL =
  import.meta.env.VITE_PUBLIC_SITE_URL || "https://my-portfolio-silk-chi-37.vercel.app";

export default function DashboardTab({ onNavigate }) {
  const [loading, setLoading] = useState(true);
  const [previewDevice, setPreviewDevice] = useState("desktop"); // "desktop" | "mobile"
  const [previewKey, setPreviewKey] = useState(0);
  const [stats, setStats] = useState({
    projects: [],
    messages: [],
    isLive: true,
    updatedAt: null,
    config: null,
  });

  useEffect(() => {
    Promise.all([
      api.getProjects().catch(() => []),
      api.getMessages().catch(() => []),
      api.getStatus().catch(() => ({ isLive: true })),
      api.getConfig().catch(() => null),
    ])
      .then(([projects, messages, status, config]) => {
        setStats({
          projects: Array.isArray(projects) ? projects : [],
          messages: Array.isArray(messages) ? messages : [],
          isLive: status?.isLive !== false,
          updatedAt: status?.updatedAt || null,
          config,
        });
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 text-xs uppercase tracking-[0.24em] text-[#f3f1e8]/40">
        Loading studio overview...
      </div>
    );
  }

  const unreadMessages = stats.messages.filter((m) => m.status === "unread");
  const recentMessages = stats.messages.slice(0, 4);
  const accentColor = stats.config?.theme?.accentColor || "#facc15";

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#f3f1e8]/[0.08] pb-5">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#facc15]">
            Studio Overview
          </p>
          <h2 className="mt-1 text-2xl font-medium tracking-[-0.03em] text-[#f3f1e8] sm:text-3xl">
            Command Center
          </h2>
        </div>

        <button
          type="button"
          onClick={() => onNavigate("status")}
          className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] transition-all hover:brightness-110 ${
            stats.isLive
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
              : "border-red-500/30 bg-red-500/10 text-red-400"
          }`}
        >
          <span className="relative flex h-2 w-2">
            {stats.isLive && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            )}
            <span
              className={`relative inline-flex h-2 w-2 rounded-full ${
                stats.isLive ? "bg-emerald-400" : "bg-red-400"
              }`}
            />
          </span>
          {stats.isLive ? "Site Live" : "Site Offline"}
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <button
          type="button"
          onClick={() => onNavigate("projects")}
          className="group rounded-2xl border border-[#f3f1e8]/[0.08] bg-[#111111] p-5 text-left transition-all hover:border-[#facc15]/40"
        >
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#f3f1e8]/40">
            Total Projects
          </p>
          <p className="mt-3 font-mono text-3xl font-semibold text-[#f3f1e8] group-hover:text-[#facc15]">
            {String(stats.projects.length).padStart(2, "0")}
          </p>
          <p className="mt-2 text-[11px] text-[#f3f1e8]/40">
            Manage case studies ↗
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("messages")}
          className="group rounded-2xl border border-[#f3f1e8]/[0.08] bg-[#111111] p-5 text-left transition-all hover:border-[#facc15]/40"
        >
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#f3f1e8]/40">
            Unread Inquiries
          </p>
          <p
            className={`mt-3 font-mono text-3xl font-semibold ${
              unreadMessages.length > 0 ? "text-[#facc15]" : "text-[#f3f1e8]"
            }`}
          >
            {String(unreadMessages.length).padStart(2, "0")}
          </p>
          <p className="mt-2 text-[11px] text-[#f3f1e8]/40">
            {stats.messages.length} total messages ↗
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("config")}
          className="group rounded-2xl border border-[#f3f1e8]/[0.08] bg-[#111111] p-5 text-left transition-all hover:border-[#facc15]/40"
        >
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#f3f1e8]/40">
            Theme Accent
          </p>
          <div className="mt-3 flex items-center gap-3">
            <span
              className="h-7 w-7 rounded-lg border border-white/15"
              style={{ backgroundColor: accentColor }}
            />
            <span className="font-mono text-sm font-semibold uppercase text-[#f3f1e8]">
              {accentColor}
            </span>
          </div>
          <p className="mt-2.5 text-[11px] text-[#f3f1e8]/40">
            Edit colors & fonts ↗
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("status")}
          className="group rounded-2xl border border-[#f3f1e8]/[0.08] bg-[#111111] p-5 text-left transition-all hover:border-[#facc15]/40"
        >
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#f3f1e8]/40">
            Public Status
          </p>
          <p
            className={`mt-3 font-mono text-2xl font-semibold ${
              stats.isLive ? "text-emerald-400" : "text-red-400"
            }`}
          >
            {stats.isLive ? "ONLINE" : "OFFLINE"}
          </p>
          <p className="mt-2.5 text-[11px] text-[#f3f1e8]/40">
            {stats.updatedAt
              ? `Updated ${new Date(stats.updatedAt).toLocaleDateString()}`
              : "Open control core ↗"}
          </p>
        </button>
      </div>

      {/* Live Site Preview */}
      <section className="overflow-hidden rounded-2xl border border-[#f3f1e8]/[0.08] bg-[#111111]">
        {/* Preview Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f3f1e8]/[0.08] bg-[#141414] px-4 py-3 sm:px-5">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
            </div>
            <div className="hidden items-center gap-2 rounded-lg border border-[#f3f1e8]/[0.08] bg-[#0a0a0a] px-3 py-1 font-mono text-[10px] text-[#f3f1e8]/55 sm:flex">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  stats.isLive ? "bg-emerald-400" : "bg-red-400"
                }`}
              />
              {PUBLIC_SITE_URL}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Device Toggle */}
            <div className="flex rounded-lg border border-[#f3f1e8]/[0.08] bg-[#0a0a0a] p-0.5">
              <button
                type="button"
                onClick={() => setPreviewDevice("desktop")}
                className={`rounded-md px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] transition-colors ${
                  previewDevice === "desktop"
                    ? "bg-[#facc15] text-[#080808]"
                    : "text-[#f3f1e8]/50 hover:text-[#f3f1e8]"
                }`}
              >
                Desktop
              </button>
              <button
                type="button"
                onClick={() => setPreviewDevice("mobile")}
                className={`rounded-md px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] transition-colors ${
                  previewDevice === "mobile"
                    ? "bg-[#facc15] text-[#080808]"
                    : "text-[#f3f1e8]/50 hover:text-[#f3f1e8]"
                }`}
              >
                Mobile
              </button>
            </div>

            <button
              type="button"
              onClick={() => setPreviewKey((k) => k + 1)}
              className="rounded-lg border border-[#f3f1e8]/[0.1] bg-[#0a0a0a] px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#f3f1e8]/70 transition-colors hover:border-[#facc15]/40 hover:text-[#facc15]"
              title="Reload preview"
            >
              ↻ Reload
            </button>

            <a
              href={PUBLIC_SITE_URL}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-[#f3f1e8]/[0.1] bg-[#0a0a0a] px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#f3f1e8]/70 transition-colors hover:border-[#facc15]/40 hover:text-[#facc15]"
            >
              Open ↗
            </a>
          </div>
        </div>

        {/* Iframe Container */}
        <div className="flex justify-center bg-[#080808] p-4 sm:p-6">
          <div
            className={`overflow-hidden rounded-xl border border-[#f3f1e8]/[0.1] bg-[#f3f1e8] shadow-2xl transition-all duration-300 ${
              previewDevice === "mobile" ? "w-[390px] max-w-full" : "w-full"
            }`}
          >
            <iframe
              key={previewKey}
              src={PUBLIC_SITE_URL}
              title="Live Portfolio Preview"
              className="block h-[480px] w-full border-0 bg-[#f3f1e8] sm:h-[560px]"
            />
          </div>
        </div>
      </section>

      {/* Bottom Split: Recent Inquiries + Quick Actions */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-2xl border border-[#f3f1e8]/[0.08] bg-[#111111] p-6 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-[#f3f1e8]/[0.08] pb-4">
            <h3 className="text-sm font-medium text-[#f3f1e8]">
              Recent Inquiries
            </h3>
            <button
              type="button"
              onClick={() => onNavigate("messages")}
              className="text-[10px] uppercase tracking-[0.2em] text-[#facc15] hover:underline"
            >
              View Inbox →
            </button>
          </div>

          {recentMessages.length === 0 ? (
            <p className="py-10 text-center text-xs text-[#f3f1e8]/40">
              No messages yet.
            </p>
          ) : (
            <div className="divide-y divide-[#f3f1e8]/[0.06]">
              {recentMessages.map((msg) => (
                <div
                  key={msg._id}
                  className="flex items-center justify-between gap-4 py-3.5"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      {msg.status === "unread" && (
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#facc15]" />
                      )}
                      <p className="truncate text-sm font-medium text-[#f3f1e8]">
                        {msg.name}
                      </p>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-[#f3f1e8]/45">
                      {msg.subject || msg.body}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] text-[#f3f1e8]/30">
                    {new Date(msg.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-[#f3f1e8]/[0.08] bg-[#111111] p-6 lg:col-span-5">
          <div className="border-b border-[#f3f1e8]/[0.08] pb-4">
            <h3 className="text-sm font-medium text-[#f3f1e8]">
              Quick Actions
            </h3>
          </div>

          <div className="mt-4 space-y-2.5">
            <button
              type="button"
              onClick={() => onNavigate("projects")}
              className="flex w-full items-center justify-between rounded-xl border border-[#f3f1e8]/[0.08] bg-[#0a0a0a] px-4 py-3.5 text-left text-xs font-medium text-[#f3f1e8] transition-colors hover:border-[#facc15]/40 hover:text-[#facc15]"
            >
              <span>Manage Projects & Screenshots</span>
              <span>→</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate("config")}
              className="flex w-full items-center justify-between rounded-xl border border-[#f3f1e8]/[0.08] bg-[#0a0a0a] px-4 py-3.5 text-left text-xs font-medium text-[#f3f1e8] transition-colors hover:border-[#facc15]/40 hover:text-[#facc15]"
            >
              <span>Update Theme, Fonts & Resume</span>
              <span>→</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate("status")}
              className="flex w-full items-center justify-between rounded-xl border border-[#f3f1e8]/[0.08] bg-[#0a0a0a] px-4 py-3.5 text-left text-xs font-medium text-[#f3f1e8] transition-colors hover:border-[#facc15]/40 hover:text-[#facc15]"
            >
              <span>Open Reactor Site Control</span>
              <span>→</span>
            </button>
            <a
              href={PUBLIC_SITE_URL}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-between rounded-xl bg-[#facc15] px-4 py-3.5 text-left text-xs font-semibold uppercase tracking-[0.16em] text-[#080808] transition-all hover:brightness-105"
            >
              <span>Preview Live Portfolio</span>
              <span>↗</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}