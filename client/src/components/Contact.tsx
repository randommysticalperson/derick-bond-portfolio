/* ============================================================
   CONTACT — Warm section with contact form and info
   Design: Mombasa Meridian
   ============================================================ */

import { useState } from "react";

const ABOUT_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663332318761/GkQGpLiVFp2jWpaDDZDJbL/about-bg-iKX625cZtxAZJ93ncUew2i.webp";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject || `Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.open(`mailto:derickbond@obondium.com?subject=${subject}&body=${body}`);
    setSent(true);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden"
      style={{ backgroundColor: "var(--color-sand)" }}
    >
      {/* Section number decorative */}
      <div className="absolute top-0 right-4 md:right-12 section-number select-none pointer-events-none" aria-hidden>
        05
      </div>

      {/* Background image */}
      <div className="absolute inset-0 opacity-8">
        <img src={ABOUT_BG} alt="" className="w-full h-full object-cover" />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, oklch(0.93 0.04 80 / 0.85), oklch(0.93 0.04 80 / 0.95))" }}
        />
      </div>

      <div className="relative z-10 container py-24 md:py-32">
        {/* Section header */}
        <div className="reveal mb-16">
          <span className="accent-line mb-4" />
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-2"
            style={{ fontFamily: "var(--font-ui)", color: "var(--color-terracotta)" }}
          >
            Get In Touch
          </p>
          <h2
            className="font-display font-bold"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "var(--color-charcoal)", lineHeight: 1.1 }}
          >
            Let's Build{" "}
            <span style={{ fontStyle: "italic", color: "var(--color-terracotta)" }}>Something</span>
          </h2>
          <p
            className="mt-4 text-base max-w-xl"
            style={{ fontFamily: "var(--font-body)", color: "oklch(0.42 0.005 285)" }}
          >
            Whether you need a web application, engineering consultation, mentorship, or digital marketing — I'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact info — left 2/5 */}
          <div className="lg:col-span-2 space-y-8">
            {/* Info cards */}
            {[
              {
                icon: "📍",
                label: "Location",
                value: "Mombasa, Kenya",
                sub: "East Africa",
              },
              {
                icon: "💼",
                label: "Open To",
                value: "Web Projects, Engineering Consulting",
                sub: "Mentorship & Digital Marketing",
              },
              {
                icon: "⚡",
                label: "Response Time",
                value: "Within 24 hours",
                sub: "Typically faster",
              },
              {
                icon: "🔗",
                label: "LinkedIn",
                value: "linkedin.com/in/derickbond",
                sub: "Connect professionally",
                href: "https://www.linkedin.com/in/derickbond/",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="reveal flex gap-4 p-4 border"
                style={{
                  backgroundColor: "oklch(0.97 0.02 90 / 0.7)",
                  borderColor: "oklch(0.82 0.04 75)",
                  borderRadius: "2px",
                }}
              >
                <span className="text-2xl shrink-0">{item.icon}</span>
                <div>
                  <p
                    className="text-xs font-semibold tracking-widest uppercase mb-0.5"
                    style={{ fontFamily: "var(--font-ui)", color: "var(--color-terracotta)" }}
                  >
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-medium hover:underline"
                      style={{ fontFamily: "var(--font-ui)", color: "var(--color-ocean)" }}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p
                      className="text-sm font-medium"
                      style={{ fontFamily: "var(--font-ui)", color: "var(--color-charcoal)" }}
                    >
                      {item.value}
                    </p>
                  )}
                  <p
                    className="text-xs mt-0.5"
                    style={{ fontFamily: "var(--font-ui)", color: "oklch(0.55 0.01 285)" }}
                  >
                    {item.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Contact form — right 3/5 */}
          <div className="lg:col-span-3 reveal reveal-delay-2">
            {sent ? (
              <div
                className="p-8 text-center border"
                style={{
                  backgroundColor: "oklch(0.97 0.02 90 / 0.8)",
                  borderColor: "oklch(0.82 0.04 75)",
                  borderRadius: "2px",
                }}
              >
                <p className="text-4xl mb-4">✅</p>
                <h3
                  className="font-display font-bold text-xl mb-2"
                  style={{ color: "var(--color-charcoal)" }}
                >
                  Message Sent!
                </h3>
                <p
                  className="text-sm"
                  style={{ fontFamily: "var(--font-body)", color: "oklch(0.42 0.005 285)" }}
                >
                  Your email client should have opened. I look forward to connecting with you soon.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-6 px-5 py-2 text-sm font-medium"
                  style={{
                    fontFamily: "var(--font-ui)",
                    backgroundColor: "var(--color-terracotta)",
                    color: "oklch(0.97 0.02 90)",
                    borderRadius: "2px",
                  }}
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-6 md:p-8 border space-y-5"
                style={{
                  backgroundColor: "oklch(0.97 0.02 90 / 0.8)",
                  borderColor: "oklch(0.82 0.04 75)",
                  borderRadius: "2px",
                }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      className="block text-xs font-semibold tracking-widest uppercase mb-1.5"
                      style={{ fontFamily: "var(--font-ui)", color: "oklch(0.42 0.005 285)" }}
                    >
                      Name
                    </label>
                    <input
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      value={form.name}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 text-sm border outline-none transition-colors"
                      style={{
                        fontFamily: "var(--font-ui)",
                        backgroundColor: "oklch(0.93 0.04 80)",
                        borderColor: "oklch(0.82 0.04 75)",
                        color: "var(--color-charcoal)",
                        borderRadius: "2px",
                      }}
                    />
                  </div>
                  <div>
                    <label
                      className="block text-xs font-semibold tracking-widest uppercase mb-1.5"
                      style={{ fontFamily: "var(--font-ui)", color: "oklch(0.42 0.005 285)" }}
                    >
                      Email
                    </label>
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 text-sm border outline-none transition-colors"
                      style={{
                        fontFamily: "var(--font-ui)",
                        backgroundColor: "oklch(0.93 0.04 80)",
                        borderColor: "oklch(0.82 0.04 75)",
                        color: "var(--color-charcoal)",
                        borderRadius: "2px",
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label
                    className="block text-xs font-semibold tracking-widest uppercase mb-1.5"
                    style={{ fontFamily: "var(--font-ui)", color: "oklch(0.42 0.005 285)" }}
                  >
                    Subject
                  </label>
                  <select
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 text-sm border outline-none"
                    style={{
                      fontFamily: "var(--font-ui)",
                      backgroundColor: "oklch(0.93 0.04 80)",
                      borderColor: "oklch(0.82 0.04 75)",
                      color: form.subject ? "var(--color-charcoal)" : "oklch(0.55 0.01 285)",
                      borderRadius: "2px",
                    }}
                  >
                    <option value="">Select a topic...</option>
                    <option value="Web Development Project">Web Development Project</option>
                    <option value="Marine Engineering Consultation">Marine Engineering Consultation</option>
                    <option value="Mentorship & Coaching">Mentorship & Coaching</option>
                    <option value="Digital Marketing">Digital Marketing</option>
                    <option value="Graphic Design">Graphic Design</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label
                    className="block text-xs font-semibold tracking-widest uppercase mb-1.5"
                    style={{ fontFamily: "var(--font-ui)", color: "oklch(0.42 0.005 285)" }}
                  >
                    Message
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me about your project or inquiry..."
                    value={form.message}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 text-sm border outline-none resize-none"
                    style={{
                      fontFamily: "var(--font-ui)",
                      backgroundColor: "oklch(0.93 0.04 80)",
                      borderColor: "oklch(0.82 0.04 75)",
                      color: "var(--color-charcoal)",
                      borderRadius: "2px",
                    }}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 text-sm font-semibold tracking-wide transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5"
                  style={{
                    fontFamily: "var(--font-ui)",
                    backgroundColor: "var(--color-terracotta)",
                    color: "oklch(0.97 0.02 90)",
                    borderRadius: "2px",
                  }}
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
