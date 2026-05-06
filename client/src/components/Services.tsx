/* ============================================================
   SERVICES — Warm sand section with service cards
   Design: Mombasa Meridian
   ============================================================ */

const OBONDIUM_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663332318761/GkQGpLiVFp2jWpaDDZDJbL/obondium-banner-W7UmfWQ5uxEhqvMYq2YPCe.webp";

const services = [
  {
    icon: "⚓",
    title: "Marine Engineering",
    desc: "Applying deep maritime knowledge and engineering expertise to tackle industry-specific challenges and drive advancements in marine technology.",
    tags: ["Naval Architecture", "Thermodynamics", "Marine Systems"],
  },
  {
    icon: "💻",
    title: "Python & Django Development",
    desc: "Building robust, scalable web applications using Python and Django. High-performance solutions that meet complex needs and drive efficiency.",
    tags: ["Python", "Django", "REST APIs", "Backend"],
  },
  {
    icon: "🌐",
    title: "Full-Stack Web Development",
    desc: "Crafting dynamic, responsive web applications managing both front-end and back-end to deliver seamless, engaging user experiences.",
    tags: ["React", "HTML/CSS", "JavaScript", "WordPress"],
  },
  {
    icon: "📊",
    title: "Data Analysis",
    desc: "Leveraging data to provide actionable insights that support strategic decision-making and process optimization across various sectors.",
    tags: ["Data Visualization", "Analytics", "Reporting"],
  },
  {
    icon: "🎨",
    title: "Graphic Design",
    desc: "Designing eye-catching visuals and branding materials that enhance digital presence and engage audiences through creative, impactful design.",
    tags: ["Canva", "Branding", "Visual Identity", "Social Media"],
  },
  {
    icon: "🎓",
    title: "Mentorship & Education",
    desc: "Coaching and tutoring in web development, marine engineering, and graphic design — empowering individuals to achieve their professional goals.",
    tags: ["Web Dev Coaching", "Engineering Tutoring", "Career Guidance"],
  },
  {
    icon: "📣",
    title: "Digital Marketing",
    desc: "Comprehensive digital marketing strategies including SEO, social media marketing, content marketing, and business consulting.",
    tags: ["SEO", "Social Media", "Content Marketing", "Business Consulting"],
  },
  {
    icon: "🔍",
    title: "Online Research",
    desc: "Thorough online research and virtual assistance services, providing accurate, well-organized information to support your projects and decisions.",
    tags: ["Research", "Virtual Assistant", "Customer Service"],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden"
      style={{ backgroundColor: "var(--color-sand)" }}
    >
      {/* Section number decorative */}
      <div className="absolute top-0 right-4 md:right-12 section-number select-none pointer-events-none" aria-hidden>
        03
      </div>

      <div className="container py-24 md:py-32">
        {/* Section header */}
        <div className="reveal mb-4">
          <span className="accent-line mb-4" />
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-2"
            style={{ fontFamily: "var(--font-ui)", color: "var(--color-terracotta)" }}
          >
            What I Do
          </p>
          <h2
            className="font-display font-bold"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "var(--color-charcoal)", lineHeight: 1.1 }}
          >
            Services &{" "}
            <span style={{ fontStyle: "italic", color: "var(--color-terracotta)" }}>Offerings</span>
          </h2>
        </div>

        {/* Obondium banner */}
        <div className="reveal mb-16 relative overflow-hidden" style={{ borderRadius: "2px" }}>
          <img
            src={OBONDIUM_IMG}
            alt="Obondium — Technology Innovation"
            className="w-full h-48 md:h-64 object-cover"
          />
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ backgroundColor: "oklch(0.18 0.005 285 / 0.55)" }}
          >
            <div className="text-center">
              <p
                className="font-display font-bold text-2xl md:text-4xl mb-2"
                style={{ color: "oklch(0.97 0.02 90)" }}
              >
                Obondium
              </p>
              <p
                className="text-sm md:text-base"
                style={{ fontFamily: "var(--font-ui)", color: "oklch(0.80 0.02 80)" }}
              >
                Pushing the boundaries of technology and design
              </p>
              <a
                href="https://www.linkedin.com/company/obondium"
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-4 px-5 py-2 text-xs font-semibold tracking-widest uppercase transition-opacity hover:opacity-80"
                style={{
                  fontFamily: "var(--font-ui)",
                  backgroundColor: "var(--color-terracotta)",
                  color: "oklch(0.97 0.02 90)",
                  borderRadius: "2px",
                }}
              >
                Visit Obondium
              </a>
            </div>
          </div>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`reveal reveal-delay-${(i % 4) + 1} group p-6 border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
              style={{
                backgroundColor: "oklch(0.97 0.02 90 / 0.7)",
                borderColor: "oklch(0.82 0.04 75)",
                borderRadius: "2px",
              }}
            >
              <span className="block text-2xl mb-3">{service.icon}</span>
              <h3
                className="font-display font-semibold text-base mb-2 leading-snug"
                style={{ color: "var(--color-charcoal)" }}
              >
                {service.title}
              </h3>
              <p
                className="text-sm leading-relaxed mb-4"
                style={{ fontFamily: "var(--font-body)", color: "oklch(0.42 0.005 285)" }}
              >
                {service.desc}
              </p>
              <div className="flex flex-wrap gap-1">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-0.5"
                    style={{
                      fontFamily: "var(--font-ui)",
                      backgroundColor: "oklch(0.87 0.05 78)",
                      color: "oklch(0.38 0.005 285)",
                      borderRadius: "2px",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
