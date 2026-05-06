/* ============================================================
   ABOUT — Asymmetric editorial layout with full-bleed image
   Design: Mombasa Meridian
   ============================================================ */

const ABOUT_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663332318761/GkQGpLiVFp2jWpaDDZDJbL/marine-engineering-SmqtHCKNGaUctnWjkKN8pQ.webp";

const stats = [
  { value: "3+", label: "Years Building Obondium" },
  { value: "B.Tech", label: "Marine Engineering" },
  { value: "5+", label: "Disciplines Mastered" },
  { value: "476+", label: "LinkedIn Followers" },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden" style={{ backgroundColor: "var(--color-sand)" }}>
      {/* Section number decorative */}
      <div className="absolute top-0 right-4 md:right-12 section-number select-none pointer-events-none" aria-hidden>
        01
      </div>

      <div className="container py-24 md:py-32">
        {/* Section header */}
        <div className="reveal mb-16">
          <span className="accent-line mb-4" />
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-2"
            style={{ fontFamily: "var(--font-ui)", color: "var(--color-terracotta)" }}
          >
            About
          </p>
          <h2
            className="font-display font-bold"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "var(--color-charcoal)", lineHeight: 1.1 }}
          >
            Engineer by training.
            <br />
            <span style={{ fontStyle: "italic", color: "var(--color-terracotta)" }}>Builder by nature.</span>
          </h2>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Image */}
          <div className="reveal relative">
            <div
              className="relative overflow-hidden"
              style={{ borderRadius: "2px" }}
            >
              <img
                src={ABOUT_IMG}
                alt="Marine engineering at Mombasa port"
                className="w-full h-80 md:h-[480px] object-cover transition-transform duration-700 hover:scale-105"
              />
              {/* Terracotta overlay accent */}
              <div
                className="absolute bottom-0 left-0 right-0 h-1"
                style={{ backgroundColor: "var(--color-terracotta)" }}
              />
            </div>
            {/* Floating credential card */}
            <div
              className="absolute -bottom-6 -right-4 md:-right-8 p-4 md:p-6 shadow-xl"
              style={{
                backgroundColor: "var(--color-charcoal)",
                color: "var(--color-cream)",
                borderRadius: "2px",
                maxWidth: "220px",
              }}
            >
              <p
                className="text-xs font-semibold tracking-widest uppercase mb-1"
                style={{ fontFamily: "var(--font-ui)", color: "var(--color-terracotta)" }}
              >
                Education
              </p>
              <p
                className="font-display font-bold text-sm leading-snug"
                style={{ color: "var(--color-cream)" }}
              >
                B.Tech Marine Engineering
              </p>
              <p
                className="text-xs mt-1"
                style={{ fontFamily: "var(--font-ui)", color: "oklch(0.65 0.01 285)" }}
              >
                Technical University of Mombasa
              </p>
            </div>
          </div>

          {/* Right: Text */}
          <div className="pt-4 lg:pt-0">
            <div className="reveal reveal-delay-1 mb-6">
              <p
                className="text-lg leading-relaxed mb-4"
                style={{ fontFamily: "var(--font-body)", color: "oklch(0.28 0.005 285)" }}
              >
                I am Derick Bond — a Marine Engineer, Full-Stack Developer, and the Founder of{" "}
                <strong style={{ color: "var(--color-terracotta)" }}>Obondium</strong>, a technology company pushing the boundaries of digital innovation from Mombasa, Kenya.
              </p>
              <p
                className="text-base leading-relaxed mb-4"
                style={{ fontFamily: "var(--font-body)", color: "oklch(0.38 0.005 285)" }}
              >
                My journey began with a childhood fascination for machines — building tractors from clay and plastic near the ruins of an old cemented floor. That curiosity never left me. It carried me through a Bachelor of Technology in Marine Engineering and into the world of software, data, and design.
              </p>
              <p
                className="text-base leading-relaxed"
                style={{ fontFamily: "var(--font-body)", color: "oklch(0.38 0.005 285)" }}
              >
                Today, I combine deep maritime knowledge with modern software expertise to build solutions that matter — and I mentor the next generation of engineers and developers along the way.
              </p>
            </div>

            {/* Pull quote */}
            <div
              className="reveal reveal-delay-2 border-l-4 pl-5 py-2 mb-8"
              style={{ borderColor: "var(--color-terracotta)" }}
            >
              <p
                className="text-base italic leading-relaxed"
                style={{ fontFamily: "var(--font-body)", color: "oklch(0.35 0.005 285)" }}
              >
                "God made the curiosity, guided the steps, and carried me through every challenge."
              </p>
            </div>

            {/* Stats grid */}
            <div className="reveal reveal-delay-3 grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 border"
                  style={{
                    borderColor: "oklch(0.82 0.04 75)",
                    backgroundColor: "oklch(0.97 0.02 90 / 0.6)",
                    borderRadius: "2px",
                  }}
                >
                  <p
                    className="font-display font-bold text-2xl mb-1"
                    style={{ color: "var(--color-terracotta)" }}
                  >
                    {stat.value}
                  </p>
                  <p
                    className="text-xs font-medium"
                    style={{ fontFamily: "var(--font-ui)", color: "oklch(0.45 0.01 285)" }}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* LinkedIn link */}
            <div className="reveal reveal-delay-4 mt-8">
              <a
                href="https://www.linkedin.com/in/derickbond/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium transition-all duration-200 hover:gap-3"
                style={{
                  fontFamily: "var(--font-ui)",
                  color: "var(--color-ocean)",
                }}
              >
                View LinkedIn Profile
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
