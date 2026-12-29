import { motion } from "framer-motion";

const defaultCertifications = [
  {
    year: "2026",
    title: "Generative AI Fundamentals",
    issuer: "Google Cloud / TCS Xplore",
    credentialId: "CERT-2026-01",
    credentialUrl: "",
    skills: ["LLMs", "Prompt Engineering", "AI Workflows"],
  },
  {
    year: "2025",
    title: "AWS Academy Cloud Foundations",
    issuer: "Amazon Web Services",
    credentialId: "CERT-2025-02",
    credentialUrl: "",
    skills: ["AWS Lambda", "S3", "API Gateway", "DynamoDB"],
  },
];

const reveal = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

function Certifications({ config }) {
  const sectionLabel = config?.certificationsLabel || "Certifications / 04";
  const headline = config?.certificationsHeadline || "CERTIFIED\n& VERIFIED.";
  const items =
    Array.isArray(config?.certifications) && config.certifications.length > 0
      ? config.certifications
      : defaultCertifications;

  const accentColor = config?.theme?.accentColor || "#facc15";
  const fontHeading = config?.theme?.fontHeading || undefined;

  return (
    <section
      id="certifications"
      style={{ "--cert-accent": accentColor }}
      className="relative overflow-hidden bg-[#111111] px-5 py-24 text-[#f3f1e8] sm:px-8 md:px-12 md:py-36 lg:px-16"
    >
      <div className="mx-auto max-w-[1500px]">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={reveal}
          className="grid gap-10 border-b border-[#f3f1e8]/15 pb-12 md:grid-cols-12"
        >
          <div className="md:col-span-3">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#f3f1e8]/25" />
              <p className="text-[9px] uppercase tracking-[0.25em] text-[#f3f1e8]/40">
                {sectionLabel}
              </p>
            </div>
          </div>

          <div className="md:col-span-9">
            <h2
              style={{ fontFamily: fontHeading }}
              className="whitespace-pre-line text-[13vw] font-semibold leading-[0.8] tracking-[-0.07em] sm:text-[11vw] md:text-[8vw] lg:text-[7vw]"
            >
              {headline}
            </h2>
          </div>
        </motion.div>

        {/* Certifications List */}
        <div className="mt-16 md:mt-24">
          {items.map((item, idx) => (
            <motion.article
              key={`${item.title}-${idx}`}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={reveal}
              className="group border-t border-[#f3f1e8]/15 py-10 last:border-b md:py-12"
            >
              <div className="grid gap-6 md:grid-cols-12 md:items-center">
                {/* Year */}
                <div className="md:col-span-2">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-[#f3f1e8]/80">
                      {item.year}
                    </span>
                    <span className="h-px w-8 bg-[#f3f1e8]/20 transition-all duration-500 group-hover:w-14 group-hover:bg-[var(--cert-accent)]" />
                  </div>
                </div>

                {/* Title & Issuer */}
                <div className="md:col-span-5">
                  <h3
                    style={{ fontFamily: fontHeading }}
                    className="text-2xl font-medium tracking-[-0.035em] text-[#f3f1e8] transition-transform duration-500 group-hover:translate-x-2 sm:text-3xl"
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{ color: accentColor }}
                    className="mt-2 text-sm font-medium"
                  >
                    {item.issuer}
                  </p>
                  {item.credentialId && (
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#f3f1e8]/35">
                      ID: {item.credentialId}
                    </p>
                  )}
                </div>

                {/* Skills */}
                <div className="md:col-span-3">
                  <div className="flex flex-wrap gap-2">
                    {(item.skills || []).map((skill) => (
                      <span
                        key={skill}
                        className="border border-[#f3f1e8]/15 px-2.5 py-1 text-[9px] uppercase tracking-[0.12em] text-[#f3f1e8]/50 transition-colors group-hover:border-[#f3f1e8]/30 group-hover:text-[#f3f1e8]/80"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Verify Link */}
                <div className="md:col-span-2 md:text-right">
                  {item.credentialUrl ? (
                    <a
                      href={item.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor
                      className="inline-flex items-center gap-2 border-b border-[#f3f1e8]/30 pb-1 text-xs uppercase tracking-[0.18em] text-[#f3f1e8]/80 transition-colors hover:border-[var(--cert-accent)] hover:text-[var(--cert-accent)]"
                    >
                      Verify ↗
                    </a>
                  ) : (
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#f3f1e8]/25">
                      Verified
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;