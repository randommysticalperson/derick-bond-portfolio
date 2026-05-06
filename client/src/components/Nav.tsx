/* ============================================================
   NAV — Sticky top navigation with editorial underline style
   Design: Mombasa Meridian
   ============================================================ */

import { useState, useEffect } from "react";
import { Link } from "wouter";
import { useLang } from "@/contexts/LanguageContext";

export default function Nav() {
  const { t, lang, toggleLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  const navLinks = [
    { label: t.nav.about, href: "#about" },
    { label: t.nav.skills, href: "#skills" },
    { label: t.nav.services, href: "#services" },
    { label: t.nav.experience, href: "#experience" },
    { label: t.nav.contact, href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      const sections = ["about", "skills", "services", "experience", "contact"];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? "oklch(0.93 0.04 80 / 0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid oklch(0.82 0.04 75)" : "none",
      }}
    >
      <div className="container">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className="flex items-center gap-2 group"
          >
            <span className="font-display font-bold text-xl tracking-tight" style={{ color: "var(--color-charcoal)" }}>
              Derick<span style={{ color: "var(--color-terracotta)" }}>.</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = active === id;
              return (
                <a
                  key={id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="relative font-ui text-sm font-medium transition-colors duration-200 group"
                  style={{
                    color: isActive ? "var(--color-terracotta)" : "oklch(0.35 0.01 285)",
                    fontFamily: "var(--font-ui)",
                  }}
                >
                  {link.label}
                  <span
                    className="absolute -bottom-1 left-0 h-px transition-all duration-300"
                    style={{ width: isActive ? "100%" : "0%", backgroundColor: "var(--color-terracotta)" }}
                  />
                  <span
                    className="absolute -bottom-1 left-0 h-px transition-all duration-300 group-hover:w-full"
                    style={{ width: "0%", backgroundColor: "oklch(0.55 0.13 42 / 0.4)" }}
                  />
                </a>
              );
            })}

            {/* Hire Me */}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="px-5 py-2 text-sm font-medium transition-all duration-200 hover:opacity-90"
              style={{
                fontFamily: "var(--font-ui)",
                backgroundColor: "var(--color-terracotta)",
                color: "var(--color-cream)",
                borderRadius: "2px",
              }}
            >
              {t.nav.hireMe}
            </a>

            {/* Python Playground */}
            <Link href="/playground">
              <span
                className="px-4 py-2 text-sm font-medium border transition-all duration-200 hover:opacity-90 cursor-pointer flex items-center gap-1.5"
                style={{
                  fontFamily: "var(--font-ui)",
                  backgroundColor: "transparent",
                  color: "oklch(0.75 0.10 42)",
                  border: "1px solid oklch(0.55 0.13 42 / 0.5)",
                  borderRadius: "2px",
                }}
              >
                <span>▶</span> {t.nav.python}
              </span>
            </Link>

            {/* Language Toggle */}
            <button
              onClick={toggleLang}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border transition-all duration-200 hover:opacity-90"
              style={{
                fontFamily: "var(--font-ui)",
                backgroundColor: lang === "sw" ? "var(--color-ocean)" : "transparent",
                color: lang === "sw" ? "var(--color-cream)" : "oklch(0.35 0.01 285)",
                border: "1px solid oklch(0.55 0.08 220 / 0.5)",
                borderRadius: "2px",
                letterSpacing: "0.05em",
              }}
              title={lang === "en" ? "Switch to Swahili" : "Switch to English"}
            >
              <span>{lang === "en" ? "🇰🇪" : "🌐"}</span>
              <span>{lang === "en" ? "SW" : "EN"}</span>
            </button>
          </nav>

          {/* Mobile hamburger */}
          <div className="md:hidden flex items-center gap-3">
            {/* Mobile language toggle */}
            <button
              onClick={toggleLang}
              className="flex items-center gap-1 px-2 py-1 text-xs font-semibold border"
              style={{
                fontFamily: "var(--font-ui)",
                backgroundColor: lang === "sw" ? "var(--color-ocean)" : "transparent",
                color: lang === "sw" ? "var(--color-cream)" : "var(--color-charcoal)",
                border: "1px solid oklch(0.55 0.08 220 / 0.5)",
                borderRadius: "2px",
              }}
            >
              <span>{lang === "en" ? "🇰🇪" : "🌐"}</span>
              <span>{lang === "en" ? "SW" : "EN"}</span>
            </button>
            <button
              className="flex flex-col gap-1.5 p-2"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span className="block w-6 h-0.5 transition-all duration-300" style={{ backgroundColor: "var(--color-charcoal)", transform: menuOpen ? "translateY(8px) rotate(45deg)" : "none" }} />
              <span className="block w-6 h-0.5 transition-all duration-300" style={{ backgroundColor: "var(--color-charcoal)", opacity: menuOpen ? 0 : 1 }} />
              <span className="block w-6 h-0.5 transition-all duration-300" style={{ backgroundColor: "var(--color-charcoal)", transform: menuOpen ? "translateY(-8px) rotate(-45deg)" : "none" }} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t" style={{ backgroundColor: "oklch(0.93 0.04 80 / 0.98)", borderColor: "oklch(0.82 0.04 75)" }}>
          <div className="container py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="font-ui text-base font-medium py-2 border-b"
                style={{ fontFamily: "var(--font-ui)", color: "var(--color-charcoal)", borderColor: "oklch(0.82 0.04 75)" }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="text-center py-3 font-medium"
              style={{ fontFamily: "var(--font-ui)", backgroundColor: "var(--color-terracotta)", color: "var(--color-cream)" }}
            >
              {t.nav.hireMe}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
