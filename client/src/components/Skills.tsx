/* ============================================================
   SKILLS — Dark section with skill bars and tech tags
   Design: Mombasa Meridian
   ============================================================ */

import { useEffect, useRef } from "react";

const TECH_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663332318761/GkQGpLiVFp2jWpaDDZDJbL/tech-abstract-QK2kaCWUuPhtACQT5hZ8bk.webp";

const skillGroups = [
  {
    category: "Engineering",
    skills: [
      { name: "Marine Engineering", level: 95 },
      { name: "Naval Architecture Principles", level: 80 },
      { name: "Thermodynamics & Fluid Mechanics", level: 82 },
    ],
  },
  {
    category: "Software Development",
    skills: [
      { name: "Python & Django", level: 90 },
      { name: "Web Design & Development", level: 88 },
      { name: "WordPress Design", level: 85 },
    ],
  },
  {
    category: "Marketing & Business",
    skills: [
      { name: "SEO & Content Marketing", level: 82 },
      { name: "Social Media & Digital Marketing", level: 80 },
      { name: "Business Consulting", level: 78 },
    ],
  },
];

const techTags = [
  "Python", "Django", "React", "JavaScript",
  "HTML5", "CSS3", "WordPress", "Canva",
  "Git", "SEO", "Data Analysis", "Graphic Design",
  "Social Media Marketing", "Content Marketing",
  "Online Research", "Customer Service", "Business Consulting",
];

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && barRef.current) {
            setTimeout(() => {
              if (barRef.current) {
                barRef.current.style.width = `${level}%`;
              }
            }, delay);
          }
        });
      },
      { threshold: 0.3 }
    );
    if (barRef.current) observer.observe(barRef.current.parentElement!);
    return () => observer.disconnect();
  }, [level, delay]);

  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <span
          className="text-sm font-medium"
          style={{ fontFamily: "var(--font-ui)", color: "oklch(0.85 0.02 80)" }}
        >
          {name}
        </span>
        <span
          className="text-xs font-semibold"
          style={{ fontFamily: "var(--font-ui)", color: "oklch(0.75 0.10 42)" }}
        >
          {level}%
        </span>
      </div>
      <div
        className="h-1.5 w-full overflow-hidden"
        style={{ backgroundColor: "oklch(0.30 0.005 285)", borderRadius: "1px" }}
      >
        <div
          ref={barRef}
          className="h-full transition-all duration-1000 ease-out"
          style={{
            width: "0%",
            backgroundColor: "oklch(0.75 0.10 42)",
            borderRadius: "1px",
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden"
      style={{ backgroundColor: "var(--color-charcoal)" }}
    >
      {/* Section number decorative */}
      <div
        className="absolute top-0 left-4 md:left-12 section-number select-none pointer-events-none"
        aria-hidden
        style={{ color: "oklch(0.25 0.005 285)" }}
      >
        02
      </div>

      {/* Background image with overlay */}
      <div className="absolute inset-0 opacity-10">
        <img src={TECH_IMG} alt="" className="w-full h-full object-cover" />
      </div>

      <div className="relative z-10 container py-24 md:py-32">
        {/* Section header */}
        <div className="reveal mb-16">
          <span className="accent-line mb-4" />
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-2"
            style={{ fontFamily: "var(--font-ui)", color: "var(--color-terracotta)" }}
          >
            Expertise
          </p>
          <h2
            className="font-display font-bold"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              color: "oklch(0.93 0.04 80)",
              lineHeight: 1.1,
            }}
          >
            Skills &{" "}
            <span style={{ fontStyle: "italic", color: "oklch(0.75 0.10 42)" }}>Proficiencies</span>
          </h2>
        </div>

        {/* Skill groups grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
          {skillGroups.map((group, gi) => (
            <div key={group.category} className={`reveal reveal-delay-${gi + 1}`}>
              <h3
                className="font-display font-semibold text-lg mb-6 pb-3 border-b"
                style={{
                  color: "oklch(0.93 0.04 80)",
                  borderColor: "oklch(0.30 0.005 285)",
                }}
              >
                {group.category}
              </h3>
              {group.skills.map((skill, si) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={gi * 100 + si * 150}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Languages */}
        <div className="reveal mb-12">
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-4"
            style={{ fontFamily: "var(--font-ui)", color: "oklch(0.55 0.01 285)" }}
          >
            Languages
          </p>
          <div className="flex flex-wrap gap-4">
            {[
              { lang: "Swahili", level: "Native", flag: "🇰🇪" },
              { lang: "English", level: "Fluent", flag: "🌐" },
            ].map(({ lang, level, flag }) => (
              <div
                key={lang}
                className="flex items-center gap-3 px-4 py-3 border"
                style={{
                  backgroundColor: "oklch(0.22 0.005 285)",
                  borderColor: "oklch(0.30 0.005 285)",
                  borderRadius: "2px",
                }}
              >
                <span className="text-xl">{flag}</span>
                <div>
                  <p
                    className="text-sm font-semibold"
                    style={{ fontFamily: "var(--font-ui)", color: "oklch(0.85 0.02 80)" }}
                  >
                    {lang}
                  </p>
                  <p
                    className="text-xs"
                    style={{ fontFamily: "var(--font-ui)", color: "oklch(0.75 0.10 42)" }}
                  >
                    {level}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tech tags */}
        <div className="reveal">
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-4"
            style={{ fontFamily: "var(--font-ui)", color: "oklch(0.55 0.01 285)" }}
          >
            Technologies & Tools
          </p>
          <div className="flex flex-wrap gap-2">
            {techTags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 text-xs font-medium transition-all duration-200 hover:border-terracotta"
                style={{
                  fontFamily: "var(--font-ui)",
                  backgroundColor: "oklch(0.22 0.005 285)",
                  color: "oklch(0.80 0.02 80)",
                  border: "1px solid oklch(0.30 0.005 285)",
                  borderRadius: "2px",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
