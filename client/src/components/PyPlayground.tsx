/* ============================================================
   PY PLAYGROUND TEASER — Section on main page linking to playground
   Design: Mombasa Meridian
   ============================================================ */

import { Link } from "wouter";

const codePreview = `# Marine Buoyancy Calculator
def buoyancy_force(rho, volume, g=9.81):
    return rho * g * volume

force = buoyancy_force(1025, 500)
print(f"Buoyancy: {force:,.0f} N")
# → Buoyancy: 5,027,625 N`;

export default function PyPlayground() {
  return (
    <section
      id="playground"
      className="relative overflow-hidden"
      style={{ backgroundColor: "oklch(0.15 0.005 285)" }}
    >
      {/* Decorative section number */}
      <div
        className="absolute top-0 right-4 md:right-12 section-number select-none pointer-events-none"
        aria-hidden
        style={{ color: "oklch(0.20 0.005 285)" }}
      >
        06
      </div>

      <div className="container py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: text */}
          <div>
            <div className="reveal mb-6">
              <span className="accent-line mb-4" />
              <p
                className="text-xs font-semibold tracking-widest uppercase mb-2"
                style={{ fontFamily: "var(--font-ui)", color: "var(--color-terracotta)" }}
              >
                Interactive
              </p>
              <h2
                className="font-display font-bold"
                style={{
                  fontSize: "clamp(2rem, 5vw, 3.5rem)",
                  color: "oklch(0.93 0.04 80)",
                  lineHeight: 1.1,
                }}
              >
                Python{" "}
                <span style={{ fontStyle: "italic", color: "oklch(0.75 0.10 42)" }}>Playground</span>
              </h2>
            </div>

            <div className="reveal reveal-delay-1">
              <p
                className="text-base leading-relaxed mb-4"
                style={{ fontFamily: "var(--font-body)", color: "oklch(0.65 0.01 285)" }}
              >
                Run Python code directly in your browser — no installation, no server. Powered by{" "}
                <a
                  href="https://pyscript.net"
                  target="_blank"
                  rel="noreferrer"
                  className="underline"
                  style={{ color: "var(--color-terracotta)" }}
                >
                  PyScript
                </a>{" "}
                and WebAssembly.
              </p>
              <p
                className="text-base leading-relaxed mb-8"
                style={{ fontFamily: "var(--font-body)", color: "oklch(0.55 0.01 285)" }}
              >
                Explore starter examples — from Fibonacci sequences to marine engineering calculators — or write your own Python code and run it instantly.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link href="/playground">
                  <span
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5 cursor-pointer"
                    style={{
                      fontFamily: "var(--font-ui)",
                      backgroundColor: "var(--color-terracotta)",
                      color: "oklch(0.97 0.02 90)",
                      borderRadius: "2px",
                    }}
                  >
                    ▶ Open Playground
                  </span>
                </Link>
                <a
                  href="https://pyscript.net"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium border transition-all duration-200 hover:-translate-y-0.5"
                  style={{
                    fontFamily: "var(--font-ui)",
                    backgroundColor: "transparent",
                    color: "oklch(0.65 0.01 285)",
                    border: "1px solid oklch(0.30 0.005 285)",
                    borderRadius: "2px",
                  }}
                >
                  PyScript Docs ↗
                </a>
              </div>
            </div>
          </div>

          {/* Right: code preview card */}
          <div className="reveal reveal-delay-2">
            <div
              className="border overflow-hidden shadow-2xl"
              style={{
                borderColor: "oklch(0.28 0.005 285)",
                borderRadius: "4px",
                transform: "perspective(800px) rotateY(-4deg) rotateX(2deg)",
              }}
            >
              {/* Window chrome */}
              <div
                className="flex items-center gap-2 px-4 py-3 border-b"
                style={{
                  backgroundColor: "oklch(0.18 0.005 285)",
                  borderColor: "oklch(0.25 0.005 285)",
                }}
              >
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "oklch(0.65 0.20 25)" }} />
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "oklch(0.75 0.18 80)" }} />
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "oklch(0.65 0.18 145)" }} />
                <span
                  className="ml-3 text-xs"
                  style={{ fontFamily: "var(--font-ui)", color: "oklch(0.40 0.01 285)" }}
                >
                  main.py
                </span>
                <span
                  className="ml-auto text-xs px-2 py-0.5"
                  style={{
                    fontFamily: "var(--font-ui)",
                    backgroundColor: "oklch(0.55 0.13 42 / 0.2)",
                    color: "oklch(0.75 0.10 42)",
                    borderRadius: "2px",
                  }}
                >
                  ▶ Running
                </span>
              </div>

              {/* Code */}
              <pre
                className="p-5 text-sm font-mono overflow-x-auto"
                style={{
                  backgroundColor: "oklch(0.13 0.005 285)",
                  color: "oklch(0.80 0.02 80)",
                  lineHeight: "1.8",
                  margin: 0,
                }}
              >
                {codePreview.split("\n").map((line, i) => {
                  // Simple syntax highlighting
                  const isComment = line.trim().startsWith("#");
                  const isKeyword = /^(def |return |print\()/.test(line.trim());
                  const isOutput = line.startsWith("# →");
                  return (
                    <div key={i}>
                      <span
                        style={{
                          color: isOutput
                            ? "oklch(0.70 0.15 145)"
                            : isComment
                            ? "oklch(0.50 0.01 285)"
                            : isKeyword
                            ? "oklch(0.75 0.10 42)"
                            : "oklch(0.80 0.02 80)",
                        }}
                      >
                        {line || " "}
                      </span>
                    </div>
                  );
                })}
              </pre>

              {/* Output strip */}
              <div
                className="px-5 py-3 border-t font-mono text-sm"
                style={{
                  backgroundColor: "oklch(0.11 0.005 285)",
                  borderColor: "oklch(0.20 0.005 285)",
                  color: "oklch(0.70 0.15 145)",
                }}
              >
                → Buoyancy: 5,027,625 N
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
