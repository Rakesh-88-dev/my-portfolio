import { useEffect, useState } from "react";
import { api } from "./api/client";
import AdminLogin from "./AdminLogin";
import DashboardTab from "./DashboardTab";
import ProjectsTab from "./ProjectsTab";
import ConfigTab from "./ConfigTab";
import MessagesTab from "./MessagesTab";
import SiteStatusTab from "./SiteStatusTab";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", desc: "Overview & metrics", code: "00" },
  { id: "projects", label: "Projects", desc: "Case studies & media", code: "01" },
  { id: "config", label: "Site Config", desc: "Theme, hero & links", code: "02" },
  { id: "messages", label: "Inbox", desc: "Leads & inquiries", code: "03" },
  { id: "status", label: "Site Status", desc: "Live / Offline control", code: "04" },
];

export default function Admin() {
  const [admin, setAdmin] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const token = localStorage.getItem("portfolio_admin_token");
    if (!token) {
      setCheckingAuth(false);
      return;
    }

    api
      .getMe()
      .then((data) => {
        setAdmin(data.admin || data);
      })
      .catch(() => {
        localStorage.removeItem("portfolio_admin_token");
        setAdmin(null);
      })
      .finally(() => setCheckingAuth(false));
  }, []);

  // Refresh unread message badge when logged in or switching tabs
  useEffect(() => {
    if (!admin) return;
    api
      .getMessages("status=unread")
      .then((data) => {
        if (Array.isArray(data)) setUnreadCount(data.length);
      })
      .catch(() => {});
  }, [admin, activeTab]);

  const handleLogout = () => {
    localStorage.removeItem("portfolio_admin_token");
    setAdmin(null);
  };

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0c0c0c] text-[#f3f1e8]">
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.26em] text-[#f3f1e8]/50">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#facc15]" />
          Verifying session...
        </div>
      </div>
    );
  }

  if (!admin) {
    return <AdminLogin onLogin={(adminData) => setAdmin(adminData)} />;
  }

  const currentNav = NAV_ITEMS.find((item) => item.id === activeTab) || NAV_ITEMS[0];

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between p-5">
      <div>
        {/* Brand Mark */}
        <div className="mb-8 flex items-center gap-3 border-b border-[#f3f1e8]/[0.08] pb-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#facc15] text-sm font-bold tracking-[-0.06em] text-[#0c0c0c]">
            RR
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-[#f3f1e8]">Studio CMS</p>
            <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Live Vault
            </p>
          </div>
        </div>

        {/* Navigation */}
        <p className="mb-3 px-2 text-[10px] font-medium uppercase tracking-[0.24em] text-[#f3f1e8]/35">
          Workspace
        </p>
        <nav className="space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileNavOpen(false);
                }}
                className={`group flex w-full items-center justify-between rounded-xl border px-3.5 py-3 text-left transition-all ${
                  active
                    ? "border-[#facc15]/35 bg-[#facc15]/10 text-[#f3f1e8]"
                    : "border-transparent text-[#f3f1e8]/60 hover:border-[#f3f1e8]/[0.08] hover:bg-[#141414] hover:text-[#f3f1e8]"
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-mono text-[10px] ${
                        active ? "text-[#facc15]" : "text-[#f3f1e8]/30"
                      }`}
                    >
                      {item.code}
                    </span>
                    <span className="text-sm font-medium">{item.label}</span>
                  </div>
                  <p className="mt-0.5 pl-6 text-[11px] text-[#f3f1e8]/40">{item.desc}</p>
                </div>

                {item.id === "messages" && unreadCount > 0 && (
                  <span className="ml-2 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#facc15] px-1.5 text-[10px] font-bold text-[#0c0c0c]">
                    {unreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Profile Card */}
      <div className="rounded-2xl border border-[#f3f1e8]/[0.08] bg-[#111111] p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#f3f1e8]/12 bg-[#080808] text-xs font-semibold text-[#facc15]">
            {(admin?.email?.[0] || "A").toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-medium text-[#f3f1e8]">Administrator</p>
            <p className="truncate text-[10px] text-[#f3f1e8]/45">
              {admin?.email || "admin@portfolio.local"}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="mt-3.5 w-full rounded-xl border border-red-500/20 bg-red-500/5 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-red-300 transition-colors hover:bg-red-500/15"
        >
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#0c0c0c] text-[#f3f1e8]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-[272px] shrink-0 border-r border-[#f3f1e8]/[0.08] bg-[#0a0a0a] lg:block">
        <div className="sticky top-0 h-screen">{SidebarContent}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            onClick={() => setMobileNavOpen(false)}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />
          <aside className="relative z-10 h-full w-[272px] border-r border-[#f3f1e8]/12 bg-[#0a0a0a]">
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#f3f1e8]/[0.08] bg-[#0c0c0c]/90 px-5 py-4 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#f3f1e8]/12 bg-[#141414] text-sm text-[#f3f1e8]/80 lg:hidden"
              aria-label="Open menu"
            >
              ☰
            </button>
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#facc15]">
                Console / {currentNav.label}
              </p>
              <h1 className="text-base font-medium tracking-tight text-[#f3f1e8] sm:text-lg">
                {currentNav.desc}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden items-center gap-1.5 rounded-full border border-[#f3f1e8]/[0.08] bg-[#111111] px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-[#f3f1e8]/60 sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              API :5000
            </span>
            <a
              href="https://my-portfolio-silk-chi-37.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-[#f3f1e8]/15 bg-[#141414] px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-[#f3f1e8]/85 transition-colors hover:border-[#facc15]/50 hover:text-[#facc15]"
            >
              Live Site ↗
            </a>
          </div>
        </header>

        {/* Active Tab View */}
        <main className="mx-auto w-full max-w-[1280px] flex-1 px-5 py-7 sm:px-8 sm:py-9">
          {activeTab === "dashboard" && <DashboardTab onNavigate={setActiveTab} />}
          {activeTab === "projects" && <ProjectsTab />}
          {activeTab === "config" && <ConfigTab />}
          {activeTab === "messages" && <MessagesTab />}
          {activeTab === "status" && <SiteStatusTab />}
        </main>
      </div>
    </div>
  );
}