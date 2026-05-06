/* ============================================================
   PYTHON PLAYGROUND — Interactive REPL using PyScript CDN
   Design: Mombasa Meridian
   PyScript loads via <script> tag injected into the DOM.
   ============================================================ */

import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";

const STARTER_SNIPPETS = [
  {
    label: "Hello, World!",
    code: `# Welcome to Derick's Python Playground!
# Powered by PyScript — Python running in your browser.

print("Hello from Mombasa, Kenya! 🇰🇪")
print("Python version:", __import__('sys').version)
`,
  },
  {
    label: "Fibonacci",
    code: `# Fibonacci sequence
def fibonacci(n):
    a, b = 0, 1
    result = []
    for _ in range(n):
        result.append(a)
        a, b = b, a + b
    return result

print("First 10 Fibonacci numbers:")
print(fibonacci(10))
`,
  },
  {
    label: "Marine Calculator",
    code: `# Marine Engineering: Buoyancy Calculator
# Archimedes' principle: F_b = ρ × g × V

def buoyancy_force(density_fluid, volume_submerged, g=9.81):
    """Calculate buoyancy force in Newtons."""
    return density_fluid * g * volume_submerged

# Sea water density ≈ 1025 kg/m³
rho_seawater = 1025  # kg/m³
volume = 500         # m³ (e.g., ship hull submerged volume)

force = buoyancy_force(rho_seawater, volume)
print(f"Buoyancy Force: {force:,.1f} N")
print(f"Equivalent to: {force/9.81:,.1f} kg")
print(f"Or about: {force/9810:.1f} tonnes")
`,
  },
  {
    label: "Data Analysis",
    code: `# Simple data analysis without external libraries
scores = [85, 92, 78, 95, 88, 73, 91, 84, 96, 79]

mean = sum(scores) / len(scores)
sorted_scores = sorted(scores)
n = len(sorted_scores)
median = (sorted_scores[n//2 - 1] + sorted_scores[n//2]) / 2 if n % 2 == 0 else sorted_scores[n//2]
variance = sum((x - mean) ** 2 for x in scores) / n
std_dev = variance ** 0.5

print(f"Scores: {scores}")
print(f"Mean:   {mean:.2f}")
print(f"Median: {median:.2f}")
print(f"Std Dev:{std_dev:.2f}")
print(f"Min:    {min(scores)}")
print(f"Max:    {max(scores)}")
`,
  },
];

export default function Playground() {
  const [code, setCode] = useState(STARTER_SNIPPETS[0].code);
  const [activeSnippet, setActiveSnippet] = useState(0);
  const [pyReady, setPyReady] = useState(false);
  const [loading, setLoading] = useState(true);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [running, setRunning] = useState(false);
  const pyScriptLoaded = useRef(false);

  // Inject PyScript into the page once
  useEffect(() => {
    if (pyScriptLoaded.current) return;
    pyScriptLoaded.current = true;

    // Load PyScript CSS
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://pyscript.net/releases/2024.11.1/core.css";
    document.head.appendChild(link);

    // Load PyScript JS
    const script = document.createElement("script");
    script.type = "module";
    script.src = "https://pyscript.net/releases/2024.11.1/core.js";
    script.onload = () => {
      // Give PyScript time to initialise
      setTimeout(() => {
        setLoading(false);
        setPyReady(true);
      }, 3000);
    };
    script.onerror = () => {
      setLoading(false);
      setError("Failed to load PyScript. Please check your internet connection.");
    };
    document.head.appendChild(script);
  }, []);

  const runCode = async () => {
    if (!pyReady) return;
    setRunning(true);
    setOutput("");
    setError("");

    try {
      // Use a hidden py-script element to execute code
      const existing = document.getElementById("pyscript-runner");
      if (existing) existing.remove();

      // Capture stdout by overriding print
      const wrappedCode = `
import sys
from io import StringIO

_stdout_capture = StringIO()
sys.stdout = _stdout_capture

try:
${code.split("\n").map(l => "    " + l).join("\n")}
except Exception as _e:
    print(f"Error: {_e}")
finally:
    sys.stdout = sys.__stdout__
    _result = _stdout_capture.getvalue()

from pyscript import display
display(_result, target="py-output", append=False)
`;

      const el = document.createElement("script");
      el.id = "pyscript-runner";
      el.type = "py";
      el.textContent = wrappedCode;

      // Create output target
      let outputEl = document.getElementById("py-output");
      if (!outputEl) {
        outputEl = document.createElement("div");
        outputEl.id = "py-output";
        outputEl.style.display = "none";
        document.body.appendChild(outputEl);
      }
      outputEl.textContent = "";

      document.body.appendChild(el);

      // Poll for output
      let attempts = 0;
      const poll = setInterval(() => {
        attempts++;
        const out = document.getElementById("py-output")?.textContent || "";
        if (out || attempts > 30) {
          clearInterval(poll);
          setOutput(out || "(no output)");
          setRunning(false);
        }
      }, 200);
    } catch (e: any) {
      setError(String(e));
      setRunning(false);
    }
  };

  const loadSnippet = (idx: number) => {
    setActiveSnippet(idx);
    setCode(STARTER_SNIPPETS[idx].code);
    setOutput("");
    setError("");
  };

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "var(--color-charcoal)", fontFamily: "var(--font-ui)" }}
    >
      {/* Nav bar */}
      <header
        className="sticky top-0 z-50 border-b"
        style={{
          backgroundColor: "oklch(0.15 0.005 285 / 0.97)",
          borderColor: "oklch(0.25 0.005 285)",
          backdropFilter: "blur(12px)",
        }}
      >
        <div className="container flex items-center justify-between h-16">
          <Link href="/">
            <span
              className="font-display font-bold text-xl cursor-pointer"
              style={{ color: "oklch(0.93 0.04 80)" }}
            >
              Derick<span style={{ color: "var(--color-terracotta)" }}>.</span>
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <span
              className="text-xs font-semibold tracking-widest uppercase px-3 py-1"
              style={{
                color: "var(--color-terracotta)",
                border: "1px solid oklch(0.55 0.13 42 / 0.4)",
                borderRadius: "2px",
              }}
            >
              Python Playground
            </span>
            <Link href="/">
              <span
                className="text-sm font-medium cursor-pointer transition-colors hover:opacity-80"
                style={{ color: "oklch(0.65 0.01 285)" }}
              >
                ← Back to Portfolio
              </span>
            </Link>
          </div>
        </div>
      </header>

      <div className="container py-10">
        {/* Page header */}
        <div className="mb-8">
          <span className="accent-line mb-3" />
          <h1
            className="font-display font-bold mb-2"
            style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", color: "oklch(0.93 0.04 80)", lineHeight: 1.1 }}
          >
            Interactive Python{" "}
            <span style={{ fontStyle: "italic", color: "oklch(0.75 0.10 42)" }}>Playground</span>
          </h1>
          <p
            className="text-sm max-w-xl"
            style={{ color: "oklch(0.60 0.01 285)", fontFamily: "var(--font-body)" }}
          >
            Write and run Python code directly in your browser — no installation needed. Powered by{" "}
            <a
              href="https://pyscript.net"
              target="_blank"
              rel="noreferrer"
              className="underline hover:opacity-80"
              style={{ color: "var(--color-terracotta)" }}
            >
              PyScript
            </a>{" "}
            (WebAssembly).
          </p>
        </div>

        {/* Loading banner */}
        {loading && (
          <div
            className="mb-6 px-5 py-4 flex items-center gap-3 border"
            style={{
              backgroundColor: "oklch(0.22 0.005 285)",
              borderColor: "oklch(0.35 0.005 285)",
              borderRadius: "2px",
            }}
          >
            <div
              className="w-4 h-4 border-2 border-t-transparent rounded-full animate-spin shrink-0"
              style={{ borderColor: "var(--color-terracotta)", borderTopColor: "transparent" }}
            />
            <p className="text-sm" style={{ color: "oklch(0.70 0.01 285)" }}>
              Loading Python runtime (WebAssembly)… this may take 10–20 seconds on first load.
            </p>
          </div>
        )}

        {/* Ready banner */}
        {pyReady && !loading && (
          <div
            className="mb-6 px-5 py-3 flex items-center gap-2 border"
            style={{
              backgroundColor: "oklch(0.20 0.03 145)",
              borderColor: "oklch(0.35 0.08 145)",
              borderRadius: "2px",
            }}
          >
            <span style={{ color: "oklch(0.70 0.15 145)" }}>✓</span>
            <p className="text-sm font-medium" style={{ color: "oklch(0.75 0.10 145)" }}>
              Python runtime ready — click <strong>Run</strong> to execute your code.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar: Snippets */}
          <div className="lg:col-span-1">
            <p
              className="text-xs font-semibold tracking-widest uppercase mb-3"
              style={{ color: "oklch(0.50 0.01 285)" }}
            >
              Starter Examples
            </p>
            <div className="flex flex-col gap-2">
              {STARTER_SNIPPETS.map((s, i) => (
                <button
                  key={s.label}
                  onClick={() => loadSnippet(i)}
                  className="text-left px-4 py-3 text-sm font-medium border transition-all duration-200"
                  style={{
                    backgroundColor: activeSnippet === i ? "oklch(0.55 0.13 42 / 0.15)" : "oklch(0.20 0.005 285)",
                    borderColor: activeSnippet === i ? "var(--color-terracotta)" : "oklch(0.28 0.005 285)",
                    color: activeSnippet === i ? "oklch(0.75 0.10 42)" : "oklch(0.65 0.01 285)",
                    borderRadius: "2px",
                  }}
                >
                  {s.label}
                </button>
              ))}
            </div>

            {/* Info card */}
            <div
              className="mt-6 p-4 border text-xs leading-relaxed"
              style={{
                backgroundColor: "oklch(0.18 0.005 285)",
                borderColor: "oklch(0.25 0.005 285)",
                color: "oklch(0.50 0.01 285)",
                borderRadius: "2px",
                fontFamily: "var(--font-body)",
              }}
            >
              <p className="font-semibold mb-1" style={{ color: "oklch(0.60 0.01 285)" }}>
                ℹ️ About PyScript
              </p>
              Python runs entirely in your browser via WebAssembly — no server required. Standard library modules are supported. Third-party packages (NumPy, Pandas) can be imported with{" "}
              <code
                className="px-1"
                style={{ backgroundColor: "oklch(0.22 0.005 285)", borderRadius: "2px", color: "oklch(0.75 0.10 42)" }}
              >
                micropip
              </code>
              .
            </div>
          </div>

          {/* Main editor + output */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            {/* Editor */}
            <div
              className="border overflow-hidden"
              style={{ borderColor: "oklch(0.28 0.005 285)", borderRadius: "2px" }}
            >
              {/* Editor toolbar */}
              <div
                className="flex items-center justify-between px-4 py-2.5 border-b"
                style={{
                  backgroundColor: "oklch(0.18 0.005 285)",
                  borderColor: "oklch(0.25 0.005 285)",
                }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "oklch(0.65 0.20 25)" }} />
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "oklch(0.75 0.18 80)" }} />
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "oklch(0.65 0.18 145)" }} />
                  <span
                    className="ml-3 text-xs font-medium"
                    style={{ color: "oklch(0.45 0.01 285)" }}
                  >
                    main.py
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => { setCode(""); setOutput(""); setError(""); }}
                    className="text-xs px-3 py-1.5 border transition-colors hover:opacity-80"
                    style={{
                      color: "oklch(0.55 0.01 285)",
                      borderColor: "oklch(0.28 0.005 285)",
                      backgroundColor: "transparent",
                      borderRadius: "2px",
                    }}
                  >
                    Clear
                  </button>
                  <button
                    onClick={runCode}
                    disabled={!pyReady || running}
                    className="text-xs px-4 py-1.5 font-semibold transition-all hover:opacity-90 disabled:opacity-40 flex items-center gap-2"
                    style={{
                      backgroundColor: pyReady ? "var(--color-terracotta)" : "oklch(0.35 0.005 285)",
                      color: "oklch(0.97 0.02 90)",
                      borderRadius: "2px",
                      cursor: pyReady && !running ? "pointer" : "not-allowed",
                    }}
                  >
                    {running ? (
                      <>
                        <div
                          className="w-3 h-3 border-2 border-t-transparent rounded-full animate-spin"
                          style={{ borderColor: "oklch(0.97 0.02 90)", borderTopColor: "transparent" }}
                        />
                        Running…
                      </>
                    ) : (
                      <>▶ Run</>
                    )}
                  </button>
                </div>
              </div>

              {/* Code textarea */}
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                spellCheck={false}
                className="w-full p-4 text-sm font-mono resize-none outline-none"
                rows={18}
                style={{
                  backgroundColor: "oklch(0.16 0.005 285)",
                  color: "oklch(0.88 0.02 80)",
                  caretColor: "var(--color-terracotta)",
                  tabSize: 4,
                  lineHeight: "1.7",
                }}
                onKeyDown={(e) => {
                  // Tab key inserts 4 spaces
                  if (e.key === "Tab") {
                    e.preventDefault();
                    const start = e.currentTarget.selectionStart;
                    const end = e.currentTarget.selectionEnd;
                    const newCode = code.substring(0, start) + "    " + code.substring(end);
                    setCode(newCode);
                    setTimeout(() => {
                      e.currentTarget.selectionStart = e.currentTarget.selectionEnd = start + 4;
                    }, 0);
                  }
                  // Ctrl+Enter / Cmd+Enter runs code
                  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
                    e.preventDefault();
                    runCode();
                  }
                }}
                placeholder="# Write your Python code here..."
              />
            </div>

            {/* Output panel */}
            <div
              className="border overflow-hidden"
              style={{ borderColor: "oklch(0.28 0.005 285)", borderRadius: "2px" }}
            >
              <div
                className="flex items-center justify-between px-4 py-2.5 border-b"
                style={{
                  backgroundColor: "oklch(0.18 0.005 285)",
                  borderColor: "oklch(0.25 0.005 285)",
                }}
              >
                <span className="text-xs font-medium" style={{ color: "oklch(0.45 0.01 285)" }}>
                  Output
                </span>
                {(output || error) && (
                  <button
                    onClick={() => { setOutput(""); setError(""); }}
                    className="text-xs"
                    style={{ color: "oklch(0.45 0.01 285)" }}
                  >
                    Clear
                  </button>
                )}
              </div>
              <div
                className="p-4 min-h-24 font-mono text-sm whitespace-pre-wrap"
                style={{
                  backgroundColor: "oklch(0.14 0.005 285)",
                  color: error ? "oklch(0.70 0.18 25)" : output ? "oklch(0.82 0.05 145)" : "oklch(0.35 0.005 285)",
                  lineHeight: "1.7",
                  minHeight: "120px",
                }}
              >
                {error || output || (loading ? "Waiting for Python runtime…" : pyReady ? "Run your code to see output here." : "Loading…")}
              </div>
            </div>

            {/* Keyboard hint */}
            <p className="text-xs" style={{ color: "oklch(0.35 0.005 285)" }}>
              Tip: Press <kbd className="px-1.5 py-0.5 rounded text-xs" style={{ backgroundColor: "oklch(0.22 0.005 285)", color: "oklch(0.55 0.01 285)" }}>Ctrl+Enter</kbd> to run •{" "}
              <kbd className="px-1.5 py-0.5 rounded text-xs" style={{ backgroundColor: "oklch(0.22 0.005 285)", color: "oklch(0.55 0.01 285)" }}>Tab</kbd> to indent
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
