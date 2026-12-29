import { useEffect, useRef, useState } from "react";
import { api } from "./api/client";

const TOTAL_LEDS = 16;
const STEP_DELAY_MS = 65; // Speed of the one-by-one light sequence

export default function SiteStatusTab() {
  const [isLive, setIsLive] = useState(true);
  const [activeLeds, setActiveLeds] = useState(TOTAL_LEDS);
  const [sequenceMode, setSequenceMode] = useState("idle"); // "idle" | "booting" | "shutting-down"
  const [updatedAt, setUpdatedAt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: "", text: "" });
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  const flash = (type, text) => {
    setStatusMsg({ type, text });
    setTimeout(() => setStatusMsg({ type: "", text: "" }), 4000);
  };

  useEffect(() => {
    setLoading(true);
    api
      .getStatus()
      .then((data) => {
        const live = data?.isLive !== false;
        setIsLive(live);
        setActiveLeds(live ? TOTAL_LEDS : 0);
        setUpdatedAt(data?.updatedAt || null);
      })
      .catch((err) =>
        flash("error", err.message || "Failed to load site status.")
      )
      .finally(() => setLoading(false));

    return () => clearTimers();
  }, []);

  const runLedSequence = (turningOn) =>
    new Promise((resolve) => {
      clearTimers();
      setSequenceMode(turningOn ? "booting" : "shutting-down");

      for (let i = 1; i <= TOTAL_LEDS; i++) {
        const timerId = setTimeout(() => {
          setActiveLeds(turningOn ? i : TOTAL_LEDS - i);
          if (i === TOTAL_LEDS) {
            setSequenceMode("idle");
            resolve();
          }
        }, i * STEP_DELAY_MS);
        timersRef.current.push(timerId);
      }
    });

  const handleToggle = async () => {
    if (saving || sequenceMode !== "idle") return;

    const nextState = !isLive;
    setSaving(true);

    try {
      // Run the visual LED sequence and API update in parallel
      const [updated] = await Promise.all([
        api.updateStatus(nextState),
        runLedSequence(nextState),
      ]);

      setIsLive(updated.isLive);
      setActiveLeds(updated.isLive ? TOTAL_LEDS : 0);
      setUpdatedAt(updated.updatedAt || new Date().toISOString());

      flash(
        "success",
        updated.isLive
          ? "Reactor online — Portfolio is now LIVE."
          : "Reactor shutdown — Portfolio is now OFFLINE (Not Found)."
      );
    } catch (err) {
      // Revert LEDs back to previous actual state if API fails
      setActiveLeds(isLive ? TOTAL_LEDS : 0);
      setSequenceMode("idle");
      flash("error", err.message || "Could not update site status.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 text-xs uppercase tracking-[0.26em] text-[#f3f1e8]/40">
        Initializing control core...
      </div>
    );
  }

  const isBusy = saving || sequenceMode !== "idle";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#f3f1e8]/[0.08] pb-5">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#facc15]">
            System Control
          </p>
          <h2 className="mt-1 text-2xl font-medium tracking-[-0.03em] text-[#f3f1e8]">
            Site Status Console
          </h2>
        </div>

        <span
          className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] ${
            isLive
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
              : "border-red-500/30 bg-red-500/10 text-red-400"
          }`}
        >
          <span className="relative flex h-2 w-2">
            {isLive && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            )}
            <span
              className={`relative inline-flex h-2 w-2 rounded-full ${
                isLive ? "bg-emerald-400" : "bg-red-400"
              }`}
            />
          </span>
          {sequenceMode === "booting"
            ? "Booting..."
            : sequenceMode === "shutting-down"
            ? "Shutting Down..."
            : isLive
            ? "Core Online"
            : "Core Offline"}
        </span>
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

      {/* Main Reactor Console Card */}
      <section className="relative overflow-hidden rounded-3xl border border-[#f3f1e8]/[0.08] bg-[#0a0a0a] p-8 shadow-2xl sm:p-12">
        {/* Subtle ambient radial glow behind button */}
        <div
          className={`pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px] transition-colors duration-700 ${
            sequenceMode === "booting"
              ? "bg-emerald-500/25"
              : sequenceMode === "shutting-down"
              ? "bg-red-500/25"
              : isLive
              ? "bg-emerald-500/15"
              : "bg-red-500/15"
          }`}
        />

        <div className="relative flex flex-col items-center">
          {/* Top console metadata */}
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#f3f1e8]/35">
            {sequenceMode === "booting"
              ? `Powering up · ${String(activeLeds).padStart(2, "0")} / ${TOTAL_LEDS} nodes`
              : sequenceMode === "shutting-down"
              ? `Powering down · ${String(activeLeds).padStart(2, "0")} / ${TOTAL_LEDS} nodes`
              : isLive
              ? `All ${TOTAL_LEDS} nodes active · Public traffic enabled`
              : `00 / ${TOTAL_LEDS} nodes active · Not Found mode`}
          </p>

          {/* Circular LED Ring + Big Reactor Button */}
          <div className="relative mt-10 flex h-[300px] w-[300px] items-center justify-center sm:h-[340px] sm:w-[340px]">
            {/* Outer dark bezel ring */}
            <div className="absolute inset-0 rounded-full border border-[#f3f1e8]/10 bg-gradient-to-b from-[#1a1a1a] to-[#080808] shadow-[inset_0_2px_20px_rgba(0,0,0,0.9),0_20px_60px_rgba(0,0,0,0.65)]" />

            {/* 16 Sequential Radial LEDs */}
            {Array.from({ length: TOTAL_LEDS }).map((_, index) => {
              const angle = (index * 360) / TOTAL_LEDS - 90;
              const isLit = index < activeLeds;

              const ledColorClass =
                sequenceMode === "booting"
                  ? isLit
                    ? "bg-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.95)]"
                    : "bg-[#222222]"
                  : sequenceMode === "shutting-down"
                  ? isLit
                    ? "bg-amber-400 shadow-[0_0_14px_rgba(251,191,36,0.85)]"
                    : "bg-red-500/35"
                  : isLive
                  ? "bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.85)]"
                  : "bg-red-500/40 shadow-[0_0_8px_rgba(239,68,68,0.3)]";

              return (
                <div
                  key={index}
                  className="pointer-events-none absolute left-1/2 top-1/2"
                  style={{
                    transform: `translate(-50%, -50%) rotate(${angle}deg) translateX(132px)`,
                  }}
                >
                  <span
                    className={`block h-3 w-3 rounded-full border border-black/60 transition-all duration-150 sm:h-3.5 sm:w-3.5 ${ledColorClass}`}
                  />
                </div>
              );
            })}

            {/* Inner recessed socket */}
            <div className="absolute h-[204px] w-[204px] rounded-full border border-white/[0.06] bg-[#050505] shadow-[inset_0_10px_28px_rgba(0,0,0,0.95)] sm:h-[224px] sm:w-[224px]" />

            {/* Big Round Tactile Button */}
            <button
              type="button"
              onClick={handleToggle}
              disabled={isBusy}
              aria-label={isLive ? "Take site offline" : "Turn site live"}
              className={`group relative flex h-[176px] w-[176px] flex-col items-center justify-center rounded-full border-2 transition-all duration-300 active:scale-[0.95] disabled:cursor-wait sm:h-[192px] sm:w-[192px] ${
                isLive
                  ? "border-emerald-400/50 bg-gradient-to-b from-[#173026] via-[#0e1f19] to-[#08120e] shadow-[0_0_45px_rgba(16,185,129,0.28),inset_0_2px_6px_rgba(255,255,255,0.12),inset_0_-8px_20px_rgba(0,0,0,0.75)] hover:border-emerald-300 hover:shadow-[0_0_65px_rgba(16,185,129,0.45)]"
                  : "border-red-500/45 bg-gradient-to-b from-[#2f1515] via-[#1c0c0c] to-[#110707] shadow-[0_0_45px_rgba(239,68,68,0.22),inset_0_2px_6px_rgba(255,255,255,0.1),inset_0_-8px_20px_rgba(0,0,0,0.8)] hover:border-red-400 hover:shadow-[0_0_65px_rgba(239,68,68,0.4)]"
              }`}
            >
              {/* Subtle inner glass highlight */}
              <div className="pointer-events-none absolute inset-3 rounded-full border border-white/[0.06]" />

              {/* Power icon */}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`h-9 w-9 transition-all duration-300 group-hover:scale-105 ${
                  sequenceMode === "booting"
                    ? "text-emerald-300"
                    : sequenceMode === "shutting-down"
                    ? "text-amber-300"
                    : isLive
                    ? "text-emerald-400 drop-shadow-[0_0_10px_rgba(52,211,153,0.7)]"
                    : "text-red-400 drop-shadow-[0_0_10px_rgba(248,113,113,0.6)]"
                }`}
              >
                <path d="M12 2v10" />
                <path d="M18.4 6.6a9 9 0 1 1-12.77.04" />
              </svg>

              <span className="mt-3 text-sm font-bold uppercase tracking-[0.26em] text-[#f3f1e8]">
                {isLive ? "LIVE" : "OFF"}
              </span>

              <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.22em] text-[#f3f1e8]/40">
                {isBusy
                  ? "Processing..."
                  : isLive
                  ? "Click to shutdown"
                  : "Click to launch"}
              </span>
            </button>
          </div>

          {/* Bottom Console Readout */}
          <div className="mt-10 grid w-full max-w-xl grid-cols-3 divide-x divide-[#f3f1e8]/[0.08] rounded-2xl border border-[#f3f1e8]/[0.08] bg-[#111111]/60 py-4 text-center">
            <div className="px-3">
              <p className="text-[9px] uppercase tracking-[0.2em] text-[#f3f1e8]/35">
                State
              </p>
              <p
                className={`mt-1 text-xs font-semibold uppercase tracking-wider ${
                  isLive ? "text-emerald-400" : "text-red-400"
                }`}
              >
                {isLive ? "Online" : "Offline"}
              </p>
            </div>
            <div className="px-3">
              <p className="text-[9px] uppercase tracking-[0.2em] text-[#f3f1e8]/35">
                Active Nodes
              </p>
              <p className="mt-1 font-mono text-xs font-semibold text-[#f3f1e8]">
                {String(activeLeds).padStart(2, "0")} / {TOTAL_LEDS}
              </p>
            </div>
            <div className="px-3">
              <p className="text-[9px] uppercase tracking-[0.2em] text-[#f3f1e8]/35">
                Sync
              </p>
              <p className="mt-1 text-xs font-semibold text-[#facc15]">
                Socket.io
              </p>
            </div>
          </div>

          {updatedAt && (
            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#f3f1e8]/30">
              Last toggled: {new Date(updatedAt).toLocaleString()}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}