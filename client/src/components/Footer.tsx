/* ============================================================
   FOOTER — Dark editorial footer
   Design: Mombasa Meridian
   ============================================================ */

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/derickbond/",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com/randommysticalperson",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      </svg>
    ),
  },
];

export default function Footer() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="relative"
      style={{ backgroundColor: "oklch(0.12 0.005 285)" }}
    >
      {/* Top border accent */}
      <div
        className="h-0.5 w-full"
        style={{ backgroundColor: "var(--color-terracotta)" }}
      />

      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className="inline-block mb-4"
            >
              <span
                className="font-display font-bold text-3xl"
                style={{ color: "oklch(0.93 0.04 80)" }}
              >
                Derick
                <span style={{ color: "var(--color-terracotta)" }}>.</span>
              </span>
            </a>
            <p
              className="text-sm leading-relaxed mb-4"
              style={{ fontFamily: "var(--font-body)", color: "oklch(0.55 0.01 285)" }}
            >
              Founder of Obondium · Marine Engineer · Software Developer · Mentor & Educator
            </p>
            <p
              className="text-xs"
              style={{ fontFamily: "var(--font-ui)", color: "oklch(0.45 0.01 285)" }}
            >
              📍 Mombasa, Kenya
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4
              className="text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ fontFamily: "var(--font-ui)", color: "var(--color-terracotta)" }}
            >
              Navigation
            </h4>
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-sm transition-colors duration-200 hover:text-terracotta"
                  style={{
                    fontFamily: "var(--font-ui)",
                    color: "oklch(0.60 0.01 285)",
                  }}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Connect */}
          <div>
            <h4
              className="text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ fontFamily: "var(--font-ui)", color: "var(--color-terracotta)" }}
            >
              Connect
            </h4>
            <div className="flex gap-3 mb-6">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="p-2.5 border transition-all duration-200 hover:border-terracotta hover:-translate-y-0.5"
                  style={{
                    backgroundColor: "oklch(0.18 0.005 285)",
                    borderColor: "oklch(0.25 0.005 285)",
                    color: "oklch(0.65 0.01 285)",
                    borderRadius: "2px",
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="inline-block px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-90"
              style={{
                fontFamily: "var(--font-ui)",
                backgroundColor: "var(--color-terracotta)",
                color: "oklch(0.97 0.02 90)",
                borderRadius: "2px",
              }}
            >
              Hire Me
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-6 border-t flex flex-wrap items-center justify-between gap-4"
          style={{ borderColor: "oklch(0.20 0.005 285)" }}
        >
          <p
            className="text-xs"
            style={{ fontFamily: "var(--font-ui)", color: "oklch(0.40 0.01 285)" }}
          >
            © {new Date().getFullYear()} Derick Bond. All rights reserved.
          </p>
          <p
            className="text-xs"
            style={{ fontFamily: "var(--font-ui)", color: "oklch(0.35 0.01 285)" }}
          >
            Built with purpose from Mombasa, Kenya.
          </p>
        </div>
      </div>
    </footer>
  );
}
