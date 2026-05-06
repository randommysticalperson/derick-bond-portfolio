/* ============================================================
   EXPERIENCE — Timeline layout with editorial numbering
   Design: Mombasa Meridian
   ============================================================ */

import { useLang } from "@/contexts/LanguageContext";

const experiences = [
  {
    type: "work",
    title: "Founder & CEO",
    org: "Obondium",
    period: "May 2023 — Present",
    duration: "3+ years",
    desc: "Leading Obondium as a visionary technology company, spearheading strategic projects, fostering a culture of creativity, and delivering innovative digital solutions. Launched the Python Power-Up Program to empower developers across Africa.",
    highlights: ["Strategic Leadership", "Product Development", "Team Building", "AfricaTech"],
  },
  {
    type: "work",
    title: "Full-Stack Developer & Mentor",
    org: "Freelance / Obondium",
    period: "2022 — Present",
    duration: "3+ years",
    desc: "Building robust web applications using Python, Django, React, and modern JavaScript frameworks. Mentoring aspiring developers in web development, guiding them from fundamentals to production-ready skills.",
    highlights: ["Python/Django", "React", "Mentorship", "Web Architecture"],
  },
  {
    type: "work",
    title: "Digital Marketing & Social Media Manager",
    org: "Freelance",
    period: "2021 — Present",
    duration: "4+ years",
    desc: "Providing comprehensive digital marketing services including SEO optimization, social media strategy, content marketing, and business consulting for clients across various industries.",
    highlights: ["SEO", "Social Media Strategy", "Content Marketing", "Business Consulting"],
  },
  {
    type: "education",
    title: "Bachelor of Technology — Marine Engineering",
    org: "Technical University of Mombasa",
    period: "2020 — 2024",
    duration: "4 years",
    desc: "Graduated with a B.Tech in Marine Engineering, combining deep maritime knowledge with engineering expertise. Studied naval architecture, thermodynamics, fluid mechanics, and marine systems engineering.",
    highlights: ["Naval Architecture", "Thermodynamics", "Marine Systems", "Engineering Design"],
  },
];

const certifications = [
  { name: "Google I/O 2025 — Registered", org: "Google Developer Program", year: "2025" },
  { name: "Python Power-Up Program", org: "Obondium", year: "2024" },
  { name: "Big 5 Construct Kenya", org: "Industry Event", year: "2024" },
];

export default function Experience() {
  const { t } = useLang();
  return (
    <section
      id="experience"
      className="relative overflow-hidden"
      style={{ backgroundColor: "oklch(0.20 0.005 285)" }}
    >
      {/* Section number decorative */}
      <div
        className="absolute top-0 left-4 md:left-12 section-number select-none pointer-events-none"
        aria-hidden
        style={{ color: "oklch(0.25 0.005 285)" }}
      >
        04
      </div>

      <div className="container py-24 md:py-32">
        {/* Section header */}
        <div className="reveal mb-16">
          <span className="accent-line mb-4" />
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-2"
            style={{ fontFamily: "var(--font-ui)", color: "var(--color-terracotta)" }}
          >
            {t.experience.sectionLabel}
          </p>
          <h2
            className="font-display font-bold"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              color: "oklch(0.93 0.04 80)",
              lineHeight: 1.1,
            }}
          >
            {t.experience.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Timeline — left 2/3 */}
          <div className="lg:col-span-2">
            <div className="relative">
              {/* Vertical line */}
              <div
                className="absolute left-4 top-0 bottom-0 w-px"
                style={{ backgroundColor: "oklch(0.30 0.005 285)" }}
              />

              <div className="space-y-10">
                {experiences.map((exp, i) => (
                  <div
                    key={exp.title}
                    className={`reveal reveal-delay-${i + 1} relative pl-12`}
                  >
                    {/* Timeline dot */}
                    <div
                      className="absolute left-0 top-1 w-8 h-8 flex items-center justify-center text-xs font-bold"
                      style={{
                        backgroundColor: exp.type === "education"
                          ? "var(--color-ocean)"
                          : "var(--color-terracotta)",
                        color: "oklch(0.97 0.02 90)",
                        borderRadius: "2px",
                        fontFamily: "var(--font-ui)",
                      }}
                    >
                      {exp.type === "education" ? "🎓" : "💼"}
                    </div>

                    {/* Content */}
                    <div
                      className="p-5 border transition-all duration-300 hover:border-terracotta"
                      style={{
                        backgroundColor: "oklch(0.24 0.005 285)",
                        borderColor: "oklch(0.30 0.005 285)",
                        borderRadius: "2px",
                      }}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                        <h3
                          className="font-display font-semibold text-base leading-snug"
                          style={{ color: "oklch(0.93 0.04 80)" }}
                        >
                          {exp.title}
                        </h3>
                        <span
                          className="text-xs font-medium px-2 py-0.5 shrink-0"
                          style={{
                            fontFamily: "var(--font-ui)",
                            backgroundColor: "oklch(0.30 0.005 285)",
                            color: "oklch(0.65 0.01 285)",
                            borderRadius: "2px",
                          }}
                        >
                          {exp.duration}
                        </span>
                      </div>
                      <p
                        className="text-sm font-semibold mb-1"
                        style={{
                          fontFamily: "var(--font-ui)",
                          color: "var(--color-terracotta)",
                        }}
                      >
                        {exp.org}
                      </p>
                      <p
                        className="text-xs mb-3"
                        style={{ fontFamily: "var(--font-ui)", color: "oklch(0.55 0.01 285)" }}
                      >
                        {exp.period}
                      </p>
                      <p
                        className="text-sm leading-relaxed mb-3"
                        style={{ fontFamily: "var(--font-body)", color: "oklch(0.70 0.01 285)" }}
                      >
                        {exp.desc}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {exp.highlights.map((h) => (
                          <span
                            key={h}
                            className="text-xs px-2 py-0.5"
                            style={{
                              fontFamily: "var(--font-ui)",
                              backgroundColor: "oklch(0.28 0.005 285)",
                              color: "oklch(0.75 0.02 80)",
                              border: "1px solid oklch(0.33 0.005 285)",
                              borderRadius: "2px",
                            }}
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Certifications & Achievements — right 1/3 */}
          <div className="reveal reveal-delay-2">
            <h3
              className="font-display font-semibold text-lg mb-6 pb-3 border-b"
              style={{
                color: "oklch(0.93 0.04 80)",
                borderColor: "oklch(0.30 0.005 285)",
              }}
            >
              Certifications & Events
            </h3>
            <div className="space-y-4">
              {certifications.map((cert) => (
                <div
                  key={cert.name}
                  className="p-4 border"
                  style={{
                    backgroundColor: "oklch(0.24 0.005 285)",
                    borderColor: "oklch(0.30 0.005 285)",
                    borderRadius: "2px",
                  }}
                >
                  <p
                    className="font-display font-semibold text-sm mb-1"
                    style={{ color: "oklch(0.88 0.02 80)" }}
                  >
                    {cert.name}
                  </p>
                  <p
                    className="text-xs"
                    style={{ fontFamily: "var(--font-ui)", color: "var(--color-terracotta)" }}
                  >
                    {cert.org}
                  </p>
                  <p
                    className="text-xs mt-1"
                    style={{ fontFamily: "var(--font-ui)", color: "oklch(0.50 0.01 285)" }}
                  >
                    {cert.year}
                  </p>
                </div>
              ))}
            </div>

            {/* Community */}
            <div className="mt-8">
              <h3
                className="font-display font-semibold text-lg mb-4 pb-3 border-b"
                style={{
                  color: "oklch(0.93 0.04 80)",
                  borderColor: "oklch(0.30 0.005 285)",
                }}
              >
                Communities
              </h3>
              <div className="space-y-2">
                {[
                  "Python Developers Community",
                  "AI & Machine Learning Community",
                  "Google Developer Program",
                ].map((c) => (
                  <div
                    key={c}
                    className="flex items-center gap-2 text-sm"
                    style={{ fontFamily: "var(--font-ui)", color: "oklch(0.70 0.01 285)" }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: "var(--color-terracotta)" }}
                    />
                    {c}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
