import { useEffect, useState } from "react";
import { api } from "./api/client";

export default function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [shakeKey, setShakeKey] = useState(0);
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [mouse, setMouse] = useState({ x: 50, y: 50 });
  const [time, setTime] = useState("");

  // Live Studio Clock (IST)
  useEffect(() => {
    const updateClock = () => {
      setTime(
        new Date().toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  const handleMouseMove = (e) => {
    const x = (e.clientX / window.innerWidth) * 100;
    const y = (e.clientY / window.innerHeight) * 100;
    setMouse({ x, y });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await api.login(email, password);
      localStorage.setItem("portfolio_admin_token", data.token);
      onLogin(data.admin);
    } catch (err) {
      setError(err.message || "Invalid email or password.");
      setShakeKey((k) => k + 1);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#0c0c0c] px-6 py-8 text-[#f3f1e8] sm:px-10 sm:py-10"
    >
      {/* Interactive Cursor Spotlight */}
      <div
        className="pointer-events-none fixed inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(520px circle at ${mouse.x}% ${mouse.y}%, rgba(250, 204, 21, 0.085), transparent 60%)`,
        }}
      />

      {/* Subtle Editorial Vertical Hairlines */}
      <div className="pointer-events-none fixed inset-0 mx-auto flex max-w-[1440px] justify-between px-6 sm:px-10">
        <span className="h-full w-px bg-[#f3f1e8]/[0.04]" />
        <span className="hidden h-full w-px bg-[#f3f1e8]/[0.04] md:block" />
        <span className="hidden h-full w-px bg-[#f3f1e8]/[0.04] md:block" />
        <span className="h-full w-px bg-[#f3f1e8]/[0.04]" />
      </div>

      {/* Top Hairline Header */}
      <header
        className="anim-fade-up relative z-10 flex items-center justify-between border-b border-[#f3f1e8]/15 pb-5"
        style={{ animationDelay: "0.05s" }}
      >
        <div className="flex items-center gap-3">
          <span className="text-lg font-bold tracking-[-0.06em] text-[#f3f1e8]">
            RR
          </span>
          <span className="h-3 w-px bg-[#f3f1e8]/25" />
          <span className="text-[10px] uppercase tracking-[0.26em] text-[#f3f1e8]/55">
            Admin Console
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden text-[10px] font-mono uppercase tracking-[0.2em] text-[#f3f1e8]/45 sm:inline">
            {time} IST
          </span>
          <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#facc15]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#facc15] opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#facc15]" />
            </span>
            Private
          </span>
        </div>
      </header>

      {/* Center Editorial Form */}
      <main className="relative z-10 mx-auto my-12 w-full max-w-[460px]">
        <div className="mb-10">
          <p
            className="anim-fade-up text-[10px] font-medium uppercase tracking-[0.28em] text-[#facc15]"
            style={{ animationDelay: "0.12s" }}
          >
            Authorization Required
          </p>

          <h1
            className="anim-fade-up mt-3 text-5xl font-semibold leading-[0.94] tracking-[-0.055em] text-[#f3f1e8] sm:text-7xl"
            style={{ animationDelay: "0.2s" }}
          >
            SIGN IN
          </h1>

          {/* Animated Yellow Rule */}
          <div className="anim-draw-line mt-5 h-[3px] w-20 bg-[#facc15]" />
        </div>

        {error && (
          <div
            key={shakeKey}
            className="anim-shake mb-7 border-l-2 border-red-500 bg-red-500/10 px-4 py-3 text-xs text-red-300"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-9">
          {/* Email Field with Animated Underline Sweep */}
          <div
            className="anim-fade-up relative"
            style={{ animationDelay: "0.3s" }}
          >
            <label
              className={`block text-[10px] font-medium uppercase tracking-[0.24em] transition-colors duration-300 ${
                focusedField === "email"
                  ? "text-[#facc15]"
                  : "text-[#f3f1e8]/50"
              }`}
            >
              01 / Email Address
            </label>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onFocus={() => setFocusedField("email")}
              onBlur={() => setFocusedField(null)}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="rakeshrath2003@gmail.com"
              className="mt-2 w-full border-0 border-b border-[#f3f1e8]/20 bg-transparent px-0 py-3 text-base text-[#f3f1e8] placeholder-[#f3f1e8]/20 outline-none focus:shadow-none"
            />
            <span
              className={`pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left bg-[#facc15] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                focusedField === "email" ? "scale-x-100" : "scale-x-0"
              }`}
            />
          </div>

          {/* Password Field with Animated Underline Sweep */}
          <div
            className="anim-fade-up relative"
            style={{ animationDelay: "0.38s" }}
          >
            <div className="flex items-center justify-between">
              <label
                className={`block text-[10px] font-medium uppercase tracking-[0.24em] transition-colors duration-300 ${
                  focusedField === "password"
                    ? "text-[#facc15]"
                    : "text-[#f3f1e8]/50"
                }`}
              >
                02 / Password
              </label>
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="text-[10px] uppercase tracking-[0.2em] text-[#f3f1e8]/45 transition-colors hover:text-[#facc15]"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            <input
              type={showPassword ? "text" : "password"}
              required
              autoComplete="current-password"
              value={password}
              onFocus={() => setFocusedField("password")}
              onBlur={() => setFocusedField(null)}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="mt-2 w-full border-0 border-b border-[#f3f1e8]/20 bg-transparent px-0 py-3 text-base text-[#f3f1e8] placeholder-[#f3f1e8]/20 outline-none focus:shadow-none"
            />
            <span
              className={`pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left bg-[#facc15] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                focusedField === "password" ? "scale-x-100" : "scale-x-0"
              }`}
            />
          </div>

          {/* Liquid-Sweep Editorial CTA */}
          <div className="anim-fade-up" style={{ animationDelay: "0.46s" }}>
            <button
              type="submit"
              disabled={loading}
              className="group relative flex w-full items-center justify-between overflow-hidden bg-[#facc15] px-6 py-4 text-xs font-bold uppercase tracking-[0.22em] text-[#0c0c0c] transition-transform active:scale-[0.99] disabled:opacity-50"
            >
              {/* Sliding cream fill on hover */}
              <span className="absolute inset-0 origin-left scale-x-0 bg-[#f3f1e8] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />

              <span className="relative z-10 flex items-center gap-2.5">
                {loading && (
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-[#0c0c0c]/30 border-t-[#0c0c0c]" />
                )}
                {loading ? "Verifying Access..." : "Enter Workspace"}
              </span>

              <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1.5">
                →
              </span>
            </button>
          </div>
        </form>
      </main>

      {/* Bottom Hairline Footer */}
      <footer
        className="anim-fade-up relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-[#f3f1e8]/15 pt-5 text-[10px] uppercase tracking-[0.22em] text-[#f3f1e8]/35"
        style={{ animationDelay: "0.52s" }}
      >
        <span>Rakesh Rath · Studio</span>
        <span>Encrypted JWT Session · Port 5174</span>
      </footer>
    </div>
  );
}