/* ============================================================
   HERO — Full-bleed editorial hero with Ken Burns background
   Design: Mombasa Meridian
   ============================================================ */

import { User } from "lucide-react";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663332318761/GkQGpLiVFp2jWpaDDZDJbL/hero-bg-gpq3Hx9Rr3pcSp8bs7e3EE.webp";

const roles = [
  "Marine Engineer",
  "Software Developer",
  "Founder of Obondium",
  "Mentor & Educator",
];

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-end overflow-hidden"
      style={{ paddingTop: "80px" }}
    >
      {/* Background image with Ken Burns */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={HERO_BG}
          alt=""
          className="w-full h-full object-cover animate-ken-burns"
          style={{ transformOrigin: "center center" }}
        />
        {/* Dark overlay gradient — bottom-heavy for text legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, oklch(0.18 0.005 285 / 0.15) 0%, oklch(0.18 0.005 285 / 0.55) 60%, oklch(0.18 0.005 285 / 0.85) 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container pb-20 md:pb-28 w-full">
        <div className="flex flex-col md:flex-row items-end md:items-center justify-between gap-10">

          {/* Left: text content */}
          <div className="max-w-2xl">
            {/* Location pill */}
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 text-xs font-medium tracking-widest uppercase"
              style={{
                fontFamily: "var(--font-ui)",
                backgroundColor: "oklch(0.55 0.13 42 / 0.85)",
                color: "oklch(0.97 0.02 90)",
                borderRadius: "2px",
              }}
            >
              <span>📍</span>
              <span>Mombasa, Kenya</span>
            </div>

            {/* Name */}
            <h1
              className="font-display font-bold leading-none mb-4"
              style={{
                fontSize: "clamp(3rem, 8vw, 6rem)",
                color: "oklch(0.97 0.02 90)",
                letterSpacing: "-0.02em",
              }}
            >
              Derick
              <br />
              <span style={{ color: "oklch(0.75 0.10 42)" }}>Bond.</span>
            </h1>

            {/* Role tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {roles.map((role) => (
                <span
                  key={role}
                  className="px-3 py-1 text-sm font-medium"
                  style={{
                    fontFamily: "var(--font-ui)",
                    backgroundColor: "oklch(0.97 0.02 90 / 0.12)",
                    color: "oklch(0.93 0.04 80)",
                    border: "1px solid oklch(0.97 0.02 90 / 0.25)",
                    borderRadius: "2px",
                  }}
                >
                  {role}
                </span>
              ))}
            </div>

            {/* Tagline */}
            <p
              className="text-lg md:text-xl leading-relaxed mb-10 max-w-xl"
              style={{
                fontFamily: "var(--font-body)",
                color: "oklch(0.88 0.02 80)",
                fontStyle: "italic",
              }}
            >
              "The boy who built tractors from clay has grown into someone who builds with knowledge."
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-7 py-3.5 font-medium text-sm transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5"
                style={{
                  fontFamily: "var(--font-ui)",
                  backgroundColor: "var(--color-terracotta)",
                  color: "oklch(0.97 0.02 90)",
                  borderRadius: "2px",
                }}
              >
                Discover My Story
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-7 py-3.5 font-medium text-sm transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  fontFamily: "var(--font-ui)",
                  backgroundColor: "transparent",
                  color: "oklch(0.97 0.02 90)",
                  border: "1px solid oklch(0.97 0.02 90 / 0.5)",
                  borderRadius: "2px",
                }}
              >
                Get In Touch
              </a>
            </div>
          </div>

          {/* Right: headshot placeholder */}
          <div className="hidden md:flex flex-col items-center gap-3 flex-shrink-0">
            <div
              className="relative flex items-center justify-center overflow-hidden"
              style={{
                width: "220px",
                height: "280px",
                borderRadius: "4px",
                border: "2px dashed oklch(0.75 0.10 42 / 0.6)",
                backgroundColor: "oklch(0.18 0.005 285 / 0.6)",
                backdropFilter: "blur(8px)",
              }}
            >
              {/* Decorative corner accents */}
              <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2" style={{ borderColor: "var(--color-terracotta)" }} />
              <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2" style={{ borderColor: "var(--color-terracotta)" }} />
              <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2" style={{ borderColor: "var(--color-terracotta)" }} />
              <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2" style={{ borderColor: "var(--color-terracotta)" }} />

              {/* Icon + label */}
              <div className="flex flex-col items-center gap-3 px-6 text-center">
                <div
                  className="flex items-center justify-center rounded-full"
                  style={{
                    width: "72px",
                    height: "72px",
                    backgroundColor: "oklch(0.55 0.13 42 / 0.25)",
                    border: "1px solid oklch(0.75 0.10 42 / 0.4)",
                  }}
                >
                  <User
                    size={36}
                    style={{ color: "oklch(0.75 0.10 42)" }}
                  />
                </div>
                <p
                  className="text-xs font-medium leading-snug"
                  style={{
                    fontFamily: "var(--font-ui)",
                    color: "oklch(0.70 0.05 60)",
                  }}
                >
                  Your photo here
                </p>
                <p
                  className="text-xs leading-snug"
                  style={{
                    fontFamily: "var(--font-body)",
                    color: "oklch(0.50 0.01 285)",
                  }}
                >
                  Upload a headshot to personalise this section
                </p>
              </div>
            </div>

            {/* Name badge below photo */}
            <div
              className="px-4 py-2 text-center"
              style={{
                backgroundColor: "oklch(0.55 0.13 42 / 0.85)",
                borderRadius: "2px",
              }}
            >
              <p
                className="text-xs font-semibold tracking-widest uppercase"
                style={{ fontFamily: "var(--font-ui)", color: "oklch(0.97 0.02 90)" }}
              >
                Derick Bond
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-8 hidden md:flex flex-col items-center gap-2 z-10">
        <span
          className="text-xs tracking-widest uppercase"
          style={{
            fontFamily: "var(--font-ui)",
            color: "oklch(0.75 0.02 80)",
            writingMode: "vertical-rl",
          }}
        >
          Scroll
        </span>
        <div
          className="w-px h-12"
          style={{ backgroundColor: "oklch(0.75 0.02 80 / 0.5)" }}
        />
      </div>
    </section>
  );
}
