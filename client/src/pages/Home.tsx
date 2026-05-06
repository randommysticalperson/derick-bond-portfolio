/* ============================================================
   HOME PAGE — Derick Bond Portfolio
   Design: Mombasa Meridian — Editorial Modernism
   ============================================================ */

import { useEffect, useRef, useState } from "react";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Services from "@/components/Services";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import PyPlayground from "@/components/PyPlayground";
import Footer from "@/components/Footer";

export default function Home() {
  // Scroll reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--color-sand)" }}>
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Services />
      <Experience />
      <PyPlayground />
      <Contact />
      <Footer />
    </div>
  );
}
