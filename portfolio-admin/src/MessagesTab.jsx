import { useEffect, useState } from "react";
import { api } from "./api/client";

const STATUS_BADGES = {
  unread: "border-[#facc15]/30 bg-[#facc15]/10 text-[#facc15]",
  read: "border-[#f3f1e8]/15 bg-[#f3f1e8]/5 text-[#f3f1e8]/70",
  replied: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  archived: "border-[#f3f1e8]/10 bg-[#f3f1e8]/5 text-[#f3f1e8]/40",
  spam: "border-red-500/30 bg-red-500/10 text-red-400",
};

const FILTERS = ["all", "unread", "replied", "starred", "spam"];

export default function MessagesTab() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [notesDraft, setNotesDraft] = useState("");
  const [statusMsg, setStatusMsg] = useState({ type: "", text: "" });

  const flash = (type, text) => {
    setStatusMsg({ type, text });
    setTimeout(() => setStatusMsg({ type: "", text: "" }), 3500);
  };

  const loadMessages = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filter === "starred") {
        params.set("starred", "true");
      } else if (filter !== "all") {
        params.set("status", filter);
      }
      if (search.trim()) params.set("search", search.trim());

      const data = await api.getMessages(params.toString());
      setMessages(Array.isArray(data) ? data : []);
    } catch (err) {
      flash("error", err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, [filter]);

  const activeMsg = messages.find((m) => m._id === selectedId) || null;

  useEffect(() => {
    setNotesDraft(activeMsg?.adminNotes || "");
  }, [selectedId]);

  const handleUpdate = async (id, payload, notice) => {
    try {
      const updated = await api.updateMessage(id, payload);
      setMessages((prev) =>
        prev.map((m) => (m._id === id ? { ...m, ...updated } : m))
      );
      if (notice) flash("success", notice);
    } catch (err) {
      flash("error", err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this message permanently?")) return;
    try {
      await api.deleteMessage(id);
      setMessages((prev) => prev.filter((m) => m._id !== id));
      if (selectedId === id) setSelectedId(null);
      flash("success", "Message deleted.");
    } catch (err) {
      flash("error", err.message);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#f3f1e8]/[0.08] pb-5">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#facc15]">
            Client Inbox
          </p>
          <h2 className="mt-1 text-2xl font-medium tracking-[-0.03em] text-[#f3f1e8]">
            Messages &amp; Inquiries
          </h2>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            loadMessages();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            placeholder="Search sender, subject..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-56 rounded-xl border border-[#f3f1e8]/12 bg-[#080808] px-3.5 py-2 text-xs text-[#f3f1e8] placeholder-[#f3f1e8]/30 outline-none focus:border-[#facc15]"
          />
          <button
            type="submit"
            className="rounded-xl border border-[#f3f1e8]/15 bg-[#161616] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-[#f3f1e8]/80 hover:border-[#facc15]/40 hover:text-[#facc15]"
          >
            Search
          </button>
        </form>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {FILTERS.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full border px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] transition-all ${
                active
                  ? "border-[#facc15] bg-[#facc15] text-[#080808]"
                  : "border-[#f3f1e8]/12 bg-[#111111] text-[#f3f1e8]/60 hover:border-[#f3f1e8]/30 hover:text-[#f3f1e8]"
              }`}
            >
              {f}
            </button>
          );
        })}
      </div>

      {statusMsg.text && (
        <div
          className={`rounded-xl border px-4 py-3 text-xs ${
            statusMsg.type === "error"
              ? "border-red-500/25 bg-red-500/10 text-red-300"
              : "border-[#facc15]/30 bg-[#facc15]/10 text-[#facc15]"
          }`}
        >
          {statusMsg.text}
        </div>
      )}

      {/* List & Detail View */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Message List */}
        <div className="space-y-2.5 lg:col-span-5">
          {loading ? (
            <p className="py-10 text-center text-xs uppercase tracking-[0.2em] text-[#f3f1e8]/40">
              Loading inbox...
            </p>
          ) : messages.length === 0 ? (
            <div className="rounded-2xl border border-[#f3f1e8]/[0.08] bg-[#111111]/60 p-8 text-center text-xs text-[#f3f1e8]/45">
              No messages found for this filter.
            </div>
          ) : (
            messages.map((msg) => {
              const selected = msg._id === selectedId;
              return (
                <button
                  key={msg._id}
                  type="button"
                  onClick={() => {
                    setSelectedId(msg._id);
                    if (msg.status === "unread") {
                      handleUpdate(msg._id, { status: "read" });
                    }
                  }}
                  className={`w-full rounded-2xl border p-4 text-left transition-all ${
                    selected
                      ? "border-[#facc15]/40 bg-[#161616]"
                      : "border-[#f3f1e8]/[0.08] bg-[#111111]/70 hover:border-[#f3f1e8]/20"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[#f3f1e8]">
                        {msg.isStarred ? "★ " : ""}
                        {msg.name}
                      </p>
                      <p className="truncate text-[11px] text-[#f3f1e8]/45">
                        {msg.email}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[9px] font-medium uppercase tracking-[0.15em] ${
                        STATUS_BADGES[msg.status] || STATUS_BADGES.read
                      }`}
                    >
                      {msg.status}
                    </span>
                  </div>
                  <p className="mt-2 truncate text-xs font-medium text-[#f3f1e8]/80">
                    {msg.subject || "Portfolio Inquiry"}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs text-[#f3f1e8]/45">
                    {msg.body}
                  </p>
                </button>
              );
            })
          )}
        </div>

        {/* Right: Active Message Detail */}
        <div className="lg:col-span-7">
          {!activeMsg ? (
            <div className="flex min-h-[260px] items-center justify-center rounded-2xl border border-[#f3f1e8]/[0.08] bg-[#111111]/50 p-8 text-xs uppercase tracking-[0.2em] text-[#f3f1e8]/35">
              Select a message to inspect
            </div>
          ) : (
            <div className="space-y-5 rounded-2xl border border-[#f3f1e8]/[0.1] bg-[#111111]/85 p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#f3f1e8]/[0.08] pb-4">
                <div>
                  <h3 className="text-lg font-medium tracking-tight text-[#f3f1e8]">
                    {activeMsg.subject || "Portfolio Inquiry"}
                  </h3>
                  <p className="mt-1 text-xs text-[#f3f1e8]/55">
                    From <span className="text-[#f3f1e8]">{activeMsg.name}</span>{" "}
                    &lt;{activeMsg.email}&gt;
                    {activeMsg.company ? ` · ${activeMsg.company}` : ""}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[#f3f1e8]/35">
                    Category: {activeMsg.category || "general"} · Spam Score:{" "}
                    {activeMsg.spamScore ?? 0}/100
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      handleUpdate(
                        activeMsg._id,
                        { isStarred: !activeMsg.isStarred },
                        activeMsg.isStarred ? "Unstarred." : "Starred."
                      )
                    }
                    className="rounded-lg border border-[#f3f1e8]/15 px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-[#f3f1e8]/75 hover:border-[#facc15] hover:text-[#facc15]"
                  >
                    {activeMsg.isStarred ? "★ Starred" : "☆ Star"}
                  </button>
                  <a
                    href={`mailto:${activeMsg.email}?subject=Re: ${encodeURIComponent(
                      activeMsg.subject || "Portfolio Inquiry"
                    )}`}
                    onClick={() =>
                      handleUpdate(activeMsg._id, { status: "replied" })
                    }
                    className="rounded-lg bg-[#facc15] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#080808]"
                  >
                    Reply ↗
                  </a>
                  <button
                    type="button"
                    onClick={() => handleDelete(activeMsg._id)}
                    className="rounded-lg border border-red-500/25 bg-red-500/5 px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-red-300 hover:bg-red-500/15"
                  >
                    Delete
                  </button>
                </div>
              </div>

              <div className="whitespace-pre-wrap rounded-xl border border-[#f3f1e8]/[0.07] bg-[#080808] p-4 text-sm leading-relaxed text-[#f3f1e8]/85">
                {activeMsg.body}
              </div>

              {/* Admin Notes */}
              <div>
                <label className="mb-1.5 block text-[10px] font-medium uppercase tracking-[0.2em] text-[#f3f1e8]/45">
                  Private Admin Notes
                </label>
                <textarea
                  rows={3}
                  value={notesDraft}
                  onChange={(e) => setNotesDraft(e.target.value)}
                  placeholder="Add follow-up notes, quotes, or context..."
                  className="w-full rounded-xl border border-[#f3f1e8]/12 bg-[#080808] px-4 py-3 text-xs text-[#f3f1e8] outline-none focus:border-[#facc15]"
                />
                <div className="mt-2.5 flex justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      handleUpdate(
                        activeMsg._id,
                        { adminNotes: notesDraft },
                        "Notes saved."
                      )
                    }
                    className="rounded-lg border border-[#f3f1e8]/15 bg-[#161616] px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#f3f1e8]/85 hover:border-[#facc15]/40 hover:text-[#facc15]"
                  >
                    Save Notes
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}