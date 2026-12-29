import { useState } from "react";
import { motion } from "framer-motion";
import { sendContactMessage } from "../api";

const reveal = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

function Contact({ config }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", text: "" });

  // Dynamic config with safe fallbacks
  const accentColor = config?.theme?.accentColor || "#facc15";
  const fontHeading = config?.theme?.fontHeading || undefined;
  const availabilityText = config?.availabilityText || "Available for work";
  const contactLabel = config?.contactLabel || "Contact / 06";
  const locationText = config?.locationText || "India";
  const yearText = config?.yearText || "2026";
  const eyebrow = config?.contactEyebrow || "Have a project in mind?";
  const headline = config?.contactHeadline || "LET'S\nBUILD\nSOMETHING.";
  const email = config?.email || "rakeshrath2003@gmail.com";
  const emailNote =
    config?.contactEmailNote ||
    "For freelance projects, development opportunities or conversations around building something useful.";
  const githubUrl = config?.githubUrl || "https://github.com/Rakesh-88-dev";
  const githubHandle = config?.githubHandle || "Rakesh-88-dev";
  const linkedinUrl =
    config?.linkedinUrl || "https://www.linkedin.com/in/rakesh-rath-86153a23b/";
  const linkedinLabel = config?.linkedinLabel || "Rakesh Rath";
  const brandMonogram = config?.brandMonogram || "RR";
  const brandName = config?.brandName || "Rakesh Rath";
  const roleTitle = config?.roleTitle || "Full-Stack Developer";
  const footerFocus = config?.footerFocus || "React / Node / AI";
  const heroSubheadline =
    config?.heroSubheadline || "Built with code & curiosity.";

  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: "", text: "" });

    try {
      await sendContactMessage(form);
      setStatus({
        type: "success",
        text: "Message received. I will get back to you soon.",
      });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatus({
        type: "error",
        text: err.message || "Could not send message. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      style={{ "--contact-accent": accentColor }}
      className="
        relative
        overflow-hidden
        bg-[#111111]
        px-5
        pb-8
        pt-24
        text-[#f3f1e8]
        sm:px-8
        md:px-12
        md:pb-10
        md:pt-36
        lg:px-16
      "
    >
      <div className="mx-auto max-w-[1500px]">
        {/* =================================================
            TOP LABEL
        ================================================= */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={reveal}
          className="grid gap-8 border-t border-[#f3f1e8]/15 pt-6 md:grid-cols-12"
        >
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5">
                <span
                  style={{ backgroundColor: accentColor }}
                  className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
                />
                <span
                  style={{ backgroundColor: accentColor }}
                  className="relative inline-flex h-2.5 w-2.5 rounded-full"
                />
              </span>

              <span className="text-[9px] uppercase tracking-[0.25em] text-[#f3f1e8]/45">
                {availabilityText}
              </span>
            </div>
          </div>

          <div className="md:col-span-4">
            <p className="text-[9px] uppercase tracking-[0.25em] text-[#f3f1e8]/30">
              {contactLabel}
            </p>
          </div>

          <div className="md:col-span-4 md:text-right">
            <p className="text-[9px] uppercase tracking-[0.25em] text-[#f3f1e8]/30">
              {locationText} / {yearText}
            </p>
          </div>
        </motion.div>

        {/* =================================================
            MAIN CTA
        ================================================= */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={reveal}
          className="mt-20 md:mt-32"
        >
          <p className="mb-6 text-[9px] uppercase tracking-[0.25em] text-[#f3f1e8]/30">
            {eyebrow}
          </p>

          <a href={`mailto:${email}`} data-cursor className="group block">
            <h2
              style={{ fontFamily: fontHeading }}
              className="
                whitespace-pre-line
                text-[17vw]
                font-medium
                leading-[0.76]
                tracking-[-0.085em]
                transition-colors
                duration-500
                group-hover:text-[var(--contact-accent)]
                sm:text-[15vw]
                md:text-[11vw]
                lg:text-[10vw]
              "
            >
              {headline}
            </h2>
          </a>
        </motion.div>

        {/* =================================================
            SWISS EDITORIAL CONTACT FORM
        ================================================= */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={reveal}
          className="mt-16 border-t border-[#f3f1e8]/15 pt-10 md:mt-24 md:pt-14"
        >
          <div className="grid gap-12 md:grid-cols-12">
            {/* Left column index / intro */}
            <div className="md:col-span-4">
              <p className="text-[9px] uppercase tracking-[0.25em] text-[#f3f1e8]/30">
                Direct Inquiry
              </p>

              <p className="mt-4 max-w-xs text-sm leading-[1.6] text-[#f3f1e8]/55">
                Send a note directly to my inbox. Share a brief overview of your
                project, timeline, or role.
              </p>

              <div className="mt-8 hidden h-px w-12 bg-[#f3f1e8]/20 md:block" />
            </div>

            {/* Right column editorial hairline form */}
            <form
              onSubmit={handleSubmit}
              className="space-y-10 md:col-span-8"
            >
              <div className="grid gap-10 sm:grid-cols-2">
                {/* 01 Name */}
                <div className="group">
                  <label
                    htmlFor="contact-name"
                    className="flex items-center justify-between text-[9px] uppercase tracking-[0.24em] text-[#f3f1e8]/35 transition-colors group-focus-within:text-[var(--contact-accent)]"
                  >
                    <span>Name *</span>
                    <span className="font-mono">01</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="Your name"
                    className="mt-3 w-full rounded-none border-b border-[#f3f1e8]/20 bg-transparent pb-3 text-base text-[#f3f1e8] placeholder-[#f3f1e8]/20 outline-none transition-colors focus:border-[var(--contact-accent)] md:text-lg"
                  />
                </div>

                {/* 02 Email */}
                <div className="group">
                  <label
                    htmlFor="contact-email"
                    className="flex items-center justify-between text-[9px] uppercase tracking-[0.24em] text-[#f3f1e8]/35 transition-colors group-focus-within:text-[var(--contact-accent)]"
                  >
                    <span>Email *</span>
                    <span className="font-mono">02</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="you@domain.com"
                    className="mt-3 w-full rounded-none border-b border-[#f3f1e8]/20 bg-transparent pb-3 text-base text-[#f3f1e8] placeholder-[#f3f1e8]/20 outline-none transition-colors focus:border-[var(--contact-accent)] md:text-lg"
                  />
                </div>
              </div>

              {/* 03 Subject */}
              <div className="group">
                <label
                  htmlFor="contact-subject"
                  className="flex items-center justify-between text-[9px] uppercase tracking-[0.24em] text-[#f3f1e8]/35 transition-colors group-focus-within:text-[var(--contact-accent)]"
                >
                  <span>Subject</span>
                  <span className="font-mono">03</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => handleChange("subject", e.target.value)}
                  placeholder="Project, collaboration, or opportunity"
                  className="mt-3 w-full rounded-none border-b border-[#f3f1e8]/20 bg-transparent pb-3 text-base text-[#f3f1e8] placeholder-[#f3f1e8]/20 outline-none transition-colors focus:border-[var(--contact-accent)] md:text-lg"
                />
              </div>

              {/* 04 Message */}
              <div className="group">
                <label
                  htmlFor="contact-message"
                  className="flex items-center justify-between text-[9px] uppercase tracking-[0.24em] text-[#f3f1e8]/35 transition-colors group-focus-within:text-[var(--contact-accent)]"
                >
                  <span>Message *</span>
                  <span className="font-mono">04</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  placeholder="Tell me about what you are building..."
                  className="mt-3 w-full resize-none rounded-none border-b border-[#f3f1e8]/20 bg-transparent pb-3 text-base leading-relaxed text-[#f3f1e8] placeholder-[#f3f1e8]/20 outline-none transition-colors focus:border-[var(--contact-accent)] md:text-lg"
                />
              </div>

              {/* Submit Row */}
              <div className="flex flex-col gap-5 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={submitting}
                  data-cursor
                  className="
                    group
                    inline-flex
                    w-full
                    items-center
                    justify-between
                    gap-8
                    border
                    border-[#f3f1e8]/25
                    px-7
                    py-4
                    text-[10px]
                    font-semibold
                    uppercase
                    tracking-[0.24em]
                    text-[#f3f1e8]
                    transition-all
                    duration-300
                    hover:border-[var(--contact-accent)]
                    hover:bg-[var(--contact-accent)]
                    hover:text-[#111111]
                    disabled:opacity-50
                    sm:w-auto
                  "
                >
                  <span>{submitting ? "Sending..." : "Send Message"}</span>
                  <span className="text-base leading-none transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                    ↗
                  </span>
                </button>

                {status.text && (
                  <p
                    className={`text-xs uppercase tracking-[0.16em] ${
                      status.type === "error"
                        ? "text-red-400"
                        : "text-[var(--contact-accent)]"
                    }`}
                  >
                    {status.text}
                  </p>
                )}
              </div>
            </form>
          </div>
        </motion.div>

        {/* =================================================
            EMAIL
        ================================================= */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={reveal}
          className="mt-20 border-t border-[#f3f1e8]/15 pt-8 md:mt-28 md:pt-10"
        >
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-4">
              <p className="text-[9px] uppercase tracking-[0.25em] text-[#f3f1e8]/30">
                Email
              </p>

              <p className="mt-4 max-w-sm text-sm leading-[1.5] text-[#f3f1e8]/50">
                {emailNote}
              </p>
            </div>

            <div className="md:col-span-8">
              <a
                href={`mailto:${email}`}
                data-cursor
                className="group flex items-center justify-between gap-6 border-b border-[#f3f1e8]/20 pb-4 transition-colors duration-300 hover:border-[var(--contact-accent)]"
              >
                <span className="break-all text-xl font-medium tracking-[-0.03em] transition-colors duration-300 group-hover:text-[var(--contact-accent)] sm:text-2xl md:text-3xl">
                  {email}
                </span>

                <span className="shrink-0 text-xl transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                  ↗
                </span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* =================================================
            SOCIAL LINKS
        ================================================= */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={reveal}
          className="mt-16 md:mt-24"
        >
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="text-[9px] uppercase tracking-[0.25em] text-[#f3f1e8]/30">
                Connect
              </p>
            </div>

            <div className="md:col-span-8">
              <div className="grid sm:grid-cols-2">
                {/* GitHub */}
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor
                  className="group flex items-center justify-between border-t border-[#f3f1e8]/15 px-0 py-6 transition-colors duration-300 hover:bg-[var(--contact-accent)] hover:px-5 hover:text-[#111111]"
                >
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.2em] opacity-40">
                      GitHub
                    </p>
                    <p className="mt-2 text-xl font-medium tracking-[-0.03em]">
                      {githubHandle}
                    </p>
                  </div>
                  <span className="text-xl transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                    ↗
                  </span>
                </a>

                {/* LinkedIn */}
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor
                  className="group flex items-center justify-between border-t border-[#f3f1e8]/15 px-0 py-6 transition-colors duration-300 hover:bg-[var(--contact-accent)] hover:px-5 hover:text-[#111111]"
                >
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.2em] opacity-40">
                      LinkedIn
                    </p>
                    <p className="mt-2 text-xl font-medium tracking-[-0.03em]">
                      {linkedinLabel}
                    </p>
                  </div>
                  <span className="text-xl transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                    ↗
                  </span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* =================================================
            FINAL FOOTER
        ================================================= */}
        <motion.footer
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={reveal}
          className="mt-24 border-t border-[#f3f1e8]/15 pt-6 md:mt-36"
        >
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            {/* Logo */}
            <div className="md:col-span-4">
              <p className="text-3xl font-semibold tracking-[-0.08em]">
                {brandMonogram}
              </p>
              <p className="mt-2 text-[9px] uppercase tracking-[0.2em] text-[#f3f1e8]/30">
                {roleTitle}
              </p>
            </div>

            {/* Footer info */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-5">
              <div>
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#f3f1e8]/30">
                  Based in
                </p>
                <p className="mt-2 text-sm">{locationText}</p>
              </div>
              <div>
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#f3f1e8]/30">
                  Focus
                </p>
                <p className="mt-2 text-sm">{footerFocus}</p>
              </div>
              <div>
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#f3f1e8]/30">
                  Year
                </p>
                <p className="mt-2 text-sm">{yearText}</p>
              </div>
            </div>

            {/* Back to top */}
            <div className="md:col-span-3 md:text-right">
              <button
                type="button"
                onClick={scrollToTop}
                data-cursor
                className="group inline-flex items-center gap-3 text-[9px] uppercase tracking-[0.2em] text-[#f3f1e8]/45 transition-colors duration-300 hover:text-[var(--contact-accent)]"
              >
                <span>Back to top</span>
                <span className="text-base transition-transform duration-300 group-hover:-translate-y-1">
                  ↑
                </span>
              </button>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-12 flex flex-col gap-3 border-t border-[#f3f1e8]/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[9px] uppercase tracking-[0.18em] text-[#f3f1e8]/25">
              © {yearText} {brandName}
            </p>
            <p className="text-[9px] uppercase tracking-[0.18em] text-[#f3f1e8]/25">
              {heroSubheadline}
            </p>
          </div>
        </motion.footer>
      </div>
    </section>
  );
}

export default Contact;