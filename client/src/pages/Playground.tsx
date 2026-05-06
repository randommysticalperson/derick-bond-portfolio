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
    category: "Basics",
    code: `# Welcome to Derick's Python Playground!
# Powered by PyScript — Python running in your browser.

print("Hello from Mombasa, Kenya! 🇰🇪")
print("Python version:", __import__('sys').version)

# String formatting
name = "Derick Bond"
role = "Marine Engineer & Developer"
print(f"Name: {name}")
print(f"Role: {role}")
print("-" * 30)
print("Karibu! (Welcome in Swahili)")
`,
  },
  {
    label: "Fibonacci",
    category: "Algorithms",
    code: `# Fibonacci sequence — two approaches

# Iterative
def fibonacci_iter(n):
    a, b = 0, 1
    result = []
    for _ in range(n):
        result.append(a)
        a, b = b, a + b
    return result

# Recursive with memoization
from functools import lru_cache

@lru_cache(maxsize=None)
def fibonacci_rec(n):
    if n < 2:
        return n
    return fibonacci_rec(n - 1) + fibonacci_rec(n - 2)

print("Iterative (first 12):", fibonacci_iter(12))
print("Recursive fib(20):  ", fibonacci_rec(20))
print("Recursive fib(50):  ", fibonacci_rec(50))
`,
  },
  {
    label: "Buoyancy",
    category: "Marine Engineering",
    code: `# Marine Engineering: Buoyancy & Displacement
# Archimedes' principle: F_b = ρ × g × V

def buoyancy_force(density_fluid, volume_submerged, g=9.81):
    """Buoyancy force in Newtons."""
    return density_fluid * g * volume_submerged

def displacement_tonnes(density_fluid, volume_submerged):
    """Displacement in metric tonnes."""
    return (density_fluid * volume_submerged) / 1000

# Sea water density ≈ 1025 kg/m³
rho_sw = 1025
rho_fw = 1000  # fresh water

volumes = [100, 500, 2000, 10000]  # m³

print(f"{'Volume (m³)':<14} {'Force SW (kN)':<16} {'Disp SW (t)':<14} {'Disp FW (t)'}")
print("-" * 60)
for v in volumes:
    f_sw = buoyancy_force(rho_sw, v) / 1000
    d_sw = displacement_tonnes(rho_sw, v)
    d_fw = displacement_tonnes(rho_fw, v)
    print(f"{v:<14,} {f_sw:<16,.1f} {d_sw:<14,.1f} {d_fw:,.1f}")
`,
  },
  {
    label: "Ship Stability",
    category: "Marine Engineering",
    code: `# Ship Stability: Metacentric Height (GM)
# GM = KB + BM - KG
# Positive GM → stable vessel

def metacentric_height(KB, BM, KG):
    """Calculate GM. Positive = stable."""
    return KB + BM - KG

def BM_box_barge(beam, draft):
    """BM for a box-shaped barge: BM = B²/(12·T)"""
    return (beam ** 2) / (12 * draft)

# Example: Container vessel
beam   = 32.0   # m (breadth)
draft  = 10.5   # m
KB     = draft / 2  # approx for box barge
KG     = 9.8    # m (centre of gravity above keel)
BM     = BM_box_barge(beam, draft)
GM     = metacentric_height(KB, BM, KG)

print("=== Ship Stability Report ===")
print(f"Beam (B):          {beam:.1f} m")
print(f"Draft (T):         {draft:.1f} m")
print(f"KB (keel→buoyancy):{KB:.2f} m")
print(f"BM (buoyancy→meta):{BM:.2f} m")
print(f"KG (keel→gravity): {KG:.2f} m")
print(f"GM (metacentric):  {GM:.2f} m")
print()
if GM > 0.15:
    print("✅ Vessel is STABLE (GM > 0.15 m)")
elif GM > 0:
    print("⚠️  Marginally stable (GM > 0)")
else:
    print("❌ UNSTABLE — vessel will capsize!")
`,
  },
  {
    label: "Fuel Consumption",
    category: "Marine Engineering",
    code: `# Marine Fuel Consumption & Range Calculator
# Admiralty Coefficient method: C = Δ^(2/3) × V³ / P

def fuel_range(tank_capacity_t, consumption_t_per_day, speed_knots):
    """Calculate range in nautical miles."""
    days = tank_capacity_t / consumption_t_per_day
    nm   = days * 24 * speed_knots
    return days, nm

def admiralty_coefficient(displacement_t, speed_knots, power_kw):
    """Admiralty Coefficient — higher is more efficient."""
    return (displacement_t ** (2/3) * speed_knots ** 3) / power_kw

# Vessel data
vessels = [
    {"name": "Coastal Ferry",   "disp": 1200,  "speed": 14, "power": 2200,  "tank": 80,  "cons": 4.5},
    {"name": "Cargo Ship",      "disp": 18000, "speed": 12, "power": 8500,  "tank": 600, "cons": 22},
    {"name": "Container Vessel","disp": 55000, "speed": 18, "power": 35000, "tank": 2000,"cons": 85},
]

print(f"{'Vessel':<20} {'AC':>8} {'Days':>6} {'Range (nm)':>12}")
print("-" * 50)
for v in vessels:
    ac = admiralty_coefficient(v["disp"], v["speed"], v["power"])
    days, nm = fuel_range(v["tank"], v["cons"], v["speed"])
    print(f"{v['name']:<20} {ac:>8.0f} {days:>6.1f} {nm:>12,.0f}")
`,
  },
  {
    label: "Data Analysis",
    category: "Data Science",
    code: `# Statistical analysis — no external libraries needed
from math import sqrt

def stats(data):
    n = len(data)
    mean = sum(data) / n
    sorted_d = sorted(data)
    median = (sorted_d[n//2-1] + sorted_d[n//2]) / 2 if n % 2 == 0 else sorted_d[n//2]
    variance = sum((x - mean)**2 for x in data) / n
    std = sqrt(variance)
    return {"n": n, "mean": mean, "median": median, "std": std,
            "min": min(data), "max": max(data), "range": max(data)-min(data)}

# Monthly port traffic (vessel calls)
traffic = [142, 158, 134, 167, 189, 201, 178, 195, 163, 172, 145, 188]
months  = ["Jan","Feb","Mar","Apr","May","Jun",
           "Jul","Aug","Sep","Oct","Nov","Dec"]

s = stats(traffic)
print("=== Mombasa Port — Annual Traffic Analysis ===")
print(f"Total vessel calls: {sum(traffic):,}")
print(f"Mean per month:     {s['mean']:.1f}")
print(f"Median:             {s['median']:.1f}")
print(f"Std deviation:      {s['std']:.1f}")
print(f"Range:              {s['min']} – {s['max']}")
print()
print("Monthly breakdown:")
for m, v in zip(months, traffic):
    bar = "█" * (v // 10)
    print(f"  {m}: {bar} {v}")
`,
  },
  {
    label: "Sorting Algorithms",
    category: "Algorithms",
    code: `# Classic sorting algorithms compared
import time

def bubble_sort(arr):
    a = arr[:]
    n = len(a)
    for i in range(n):
        for j in range(n - i - 1):
            if a[j] > a[j+1]:
                a[j], a[j+1] = a[j+1], a[j]
    return a

def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left  = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i]); i += 1
        else:
            result.append(right[j]); j += 1
    return result + left[i:] + right[j:]

import random
data = [random.randint(1, 1000) for _ in range(300)]

for name, fn in [("Bubble Sort", bubble_sort), ("Merge Sort", merge_sort), ("Built-in sort", sorted)]:
    t0 = time.time()
    result = fn(data)
    elapsed = (time.time() - t0) * 1000
    print(f"{name:<16}: {elapsed:.2f} ms  |  first 5: {result[:5]}")
`,
  },
  {
    label: "OOP — Vessel",
    category: "OOP",
    code: `# Object-Oriented Python: Vessel class hierarchy

class Vessel:
    def __init__(self, name, imo, length, beam, draft):
        self.name   = name
        self.imo    = imo
        self.length = length  # m
        self.beam   = beam    # m
        self.draft  = draft   # m

    @property
    def block_coefficient(self):
        """Cb = Δ / (L × B × T × ρ) — approx 0.65–0.85 for cargo"""
        return round(0.72, 3)  # typical value

    def __repr__(self):
        return f"<{self.__class__.__name__} '{self.name}' IMO:{self.imo}>"

    def summary(self):
        print(f"  Vessel : {self.name}  (IMO {self.imo})")
        print(f"  L×B×T  : {self.length}m × {self.beam}m × {self.draft}m")
        print(f"  Cb     : {self.block_coefficient}")

class CargoShip(Vessel):
    def __init__(self, *args, cargo_capacity_t, **kwargs):
        super().__init__(*args, **kwargs)
        self.cargo_capacity = cargo_capacity_t

    def summary(self):
        super().summary()
        print(f"  Cargo  : {self.cargo_capacity:,} tonnes")

class Ferry(Vessel):
    def __init__(self, *args, pax_capacity, **kwargs):
        super().__init__(*args, **kwargs)
        self.pax = pax_capacity

    def summary(self):
        super().summary()
        print(f"  PAX    : {self.pax} passengers")

fleet = [
    CargoShip("MV Mombasa Star", 9876543, 185, 28, 9.5, cargo_capacity_t=18000),
    Ferry("MV Likoni",           1234567,  72, 16, 3.2, pax_capacity=400),
]

for vessel in fleet:
    print(vessel)
    vessel.summary()
    print()
`,
  },
  {
    label: "ASCII Chart",
    category: "Visualization",
    code: `# ASCII bar chart — visualize data in the terminal

def ascii_bar_chart(data: dict, width=40, title="Chart"):
    max_val = max(data.values())
    print(title)
    print("\u2500" * (width + 20))
    for label, value in data.items():
        bar_len = int((value / max_val) * width)
        bar = "\u2593" * bar_len
        print(f"{label:<18} \u2502{bar:<{width}} {value}")
    print("\u2500" * (width + 20))

# Kenyan port traffic by year
ascii_bar_chart(
    {
        "2018": 1240,
        "2019": 1380,
        "2020": 1105,  # COVID dip
        "2021": 1290,
        "2022": 1510,
        "2023": 1680,
        "2024": 1820,
    },
    title="Mombasa Port \u2014 Annual Vessel Calls"
)

# Programming language popularity
print()
ascii_bar_chart(
    {"Python": 95, "JavaScript": 88, "TypeScript": 72,
     "Django": 68, "React": 80, "HTML/CSS": 90},
    title="Derick's Skill Levels"
)
`,
  },
  {
    label: "Matplotlib — Charts",
    category: "micropip (3rd-party)",
    code: `# Matplotlib charts rendered directly in the browser!
# First run installs Matplotlib via micropip (~15s). Subsequent runs are instant.

import micropip
await micropip.install('matplotlib')
import matplotlib
matplotlib.use('Agg')  # non-interactive backend for browser
import matplotlib.pyplot as plt
import numpy as np

# --- Chart 1: Skill Proficiency Radar-style Bar Chart ---
skills = ['Marine Eng.', 'Python/Django', 'Web Dev', 'WordPress', 'SEO', 'Data Analysis']
levels = [95, 90, 88, 85, 82, 80]
colors = ['#C4622D' if v >= 88 else '#1B5E8A' for v in levels]

fig, axes = plt.subplots(1, 2, figsize=(12, 5))
fig.patch.set_facecolor('#1a1a2e')

# Horizontal bar chart
ax1 = axes[0]
ax1.set_facecolor('#1e1e35')
bars = ax1.barh(skills, levels, color=colors, edgecolor='none', height=0.6)
ax1.set_xlim(0, 110)
ax1.set_xlabel('Proficiency (%)', color='#ccb89a', fontsize=10)
ax1.set_title('Derick Bond — Skill Levels', color='#f0e6d3', fontsize=12, fontweight='bold', pad=12)
ax1.tick_params(colors='#ccb89a', labelsize=9)
ax1.spines[:].set_color('#2a2a45')
for bar, val in zip(bars, levels):
    ax1.text(val + 1, bar.get_y() + bar.get_height()/2, f'{val}%',
             va='center', color='#ccb89a', fontsize=9)

# --- Chart 2: Ship Speed vs Tonnage Scatter ---
ax2 = axes[1]
ax2.set_facecolor('#1e1e35')
vessels = ['MV Pwani', 'MV Bahari', 'MV Jua', 'MV Upepo', 'MV Mawimbi']
tonnage = [15200, 28400, 4500, 12800, 35600]
speeds  = [14.5,  12.0,  18.5,  15.2,  13.8]
vcolors = ['#C4622D', '#1B5E8A', '#C4622D', '#1B5E8A', '#C4622D']
sc = ax2.scatter(tonnage, speeds, c=vcolors, s=180, zorder=5, edgecolors='white', linewidths=0.5)
for name, t, s in zip(vessels, tonnage, speeds):
    ax2.annotate(name, (t, s), textcoords='offset points', xytext=(6, 4),
                 color='#ccb89a', fontsize=8)
ax2.set_xlabel('Gross Tonnage (GT)', color='#ccb89a', fontsize=10)
ax2.set_ylabel('Speed (knots)', color='#ccb89a', fontsize=10)
ax2.set_title('Fleet: Speed vs Tonnage', color='#f0e6d3', fontsize=12, fontweight='bold', pad=12)
ax2.tick_params(colors='#ccb89a', labelsize=9)
ax2.spines[:].set_color('#2a2a45')
ax2.grid(True, color='#2a2a45', linestyle='--', alpha=0.5)

plt.tight_layout(pad=2.0)
print("Charts rendered below! Two figures:")
print("  Left:  Skill proficiency bar chart")
print("  Right: Ship fleet speed vs tonnage scatter plot")
`,
  },
  {
    label: "NumPy — Array Math",
    category: "micropip (3rd-party)",
    code: `# Install NumPy via micropip, then use it for array math
# Note: first run takes ~10s to download the package

import micropip
await micropip.install('numpy')
import numpy as np

print("NumPy version:", np.__version__)
print()

# Create arrays
a = np.array([1, 2, 3, 4, 5], dtype=float)
b = np.linspace(0, 10, 5)

print("Array a:", a)
print("Array b:", b)
print()

# Element-wise operations
print("a + b:", a + b)
print("a * b:", a * b)
print("a squared:", a ** 2)
print()

# Statistics
data = np.random.seed(42) or np.random.normal(loc=50, scale=10, size=20)
data = np.random.normal(loc=50, scale=10, size=20)
print("Random sample (n=20):")
print(np.round(data, 2))
print()
print(f"Mean:   {data.mean():.2f}")
print(f"Std:    {data.std():.2f}")
print(f"Min:    {data.min():.2f}")
print(f"Max:    {data.max():.2f}")
print()

# Matrix multiplication
A = np.array([[1, 2], [3, 4]])
B = np.array([[5, 6], [7, 8]])
print("Matrix A @ B:")
print(A @ B)
`,
  },
  {
    label: "Pandas — Data Analysis",
    category: "micropip (3rd-party)",
    code: `# Install Pandas via micropip
# Note: first run takes ~15s to download the package

import micropip
await micropip.install('pandas')
import pandas as pd

print("Pandas version:", pd.__version__)
print()

# Create a sample dataset — ship fleet data
data = {
    "Vessel": ["MV Pwani", "MV Bahari", "MV Jua", "MV Upepo", "MV Mawimbi"],
    "Type": ["Cargo", "Tanker", "Ferry", "Cargo", "Container"],
    "Tonnage_GT": [15200, 28400, 4500, 12800, 35600],
    "Speed_kn": [14.5, 12.0, 18.5, 15.2, 13.8],
    "Year_Built": [2010, 2005, 2018, 2012, 2008],
}

df = pd.DataFrame(data)
print("Fleet Overview:")
print(df.to_string(index=False))
print()

# Basic stats
print("Summary Statistics:")
print(df[["Tonnage_GT", "Speed_kn"]].describe().round(1).to_string())
print()

# Grouping
print("Average Tonnage by Type:")
group = df.groupby("Type")["Tonnage_GT"].mean().sort_values(ascending=False)
for vtype, avg in group.items():
    bar = "#" * int(avg / 2000)
    print(f"  {vtype:<12} {avg:>8,.0f} GT  {bar}")
print()

# Filter
fast = df[df["Speed_kn"] > 14]
print(f"Vessels faster than 14 kn ({len(fast)} found):")
for _, row in fast.iterrows():
    print(f"  {row.Vessel} — {row.Speed_kn} kn")
`,
  },
  {
    label: "Cipher",
    category: "Fun",
    code: `# Classic ciphers: Caesar & Vigenère

def caesar(text, shift, decrypt=False):
    if decrypt: shift = -shift
    result = []
    for ch in text:
        if ch.isalpha():
            base = ord('A') if ch.isupper() else ord('a')
            result.append(chr((ord(ch) - base + shift) % 26 + base))
        else:
            result.append(ch)
    return ''.join(result)

def vigenere(text, key, decrypt=False):
    key = key.upper()
    result = []
    ki = 0
    for ch in text:
        if ch.isalpha():
            shift = ord(key[ki % len(key)]) - ord('A')
            result.append(caesar(ch, shift, decrypt))
            ki += 1
        else:
            result.append(ch)
    return ''.join(result)

msg = "Hello from Mombasa Kenya"
key = "DERICK"

print("Original:          ", msg)
print()
print("Caesar +13 (ROT13):", caesar(msg, 13))
print("Caesar decrypt:    ", caesar(caesar(msg, 13), 13, decrypt=True))
print()
print(f"Vigenère key={key}: ", vigenere(msg, key))
print("Vigenère decrypt:  ", vigenere(vigenere(msg, key), key, decrypt=True))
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
  const [outputImages, setOutputImages] = useState<string[]>([]);
  const pyodideRef = useRef<any>(null);
  const loadStarted = useRef(false);

  // Load Pyodide directly from CDN — gives us runPythonAsync with stdout capture
  useEffect(() => {
    if (loadStarted.current) return;
    loadStarted.current = true;

    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/pyodide/v0.26.2/full/pyodide.js";
    script.onload = async () => {
      try {
        const pyodide = await (window as any).loadPyodide({
          indexURL: "https://cdn.jsdelivr.net/pyodide/v0.26.2/full/",
        });
        // Pre-load micropip so `import micropip` works in all snippets
        await pyodide.loadPackage("micropip");
        pyodideRef.current = pyodide;
        setLoading(false);
        setPyReady(true);
      } catch (e) {
        setLoading(false);
        setError("Failed to load Python runtime. Please check your internet connection.");
      }
    };
    script.onerror = () => {
      setLoading(false);
      setError("Failed to load Python runtime. Please check your internet connection.");
    };
    document.head.appendChild(script);
  }, []);

  const runCode = async () => {
    if (!pyReady || !pyodideRef.current) return;
    setRunning(true);
    setOutput("");
    setError("");
    setOutputImages([]);

    try {
      const pyodide = pyodideRef.current;

      // Encode user code as base64 to avoid the Pyodide bug where \n inside
      // JS strings passed to runPython() are treated as literal newlines by
      // the Python parser, breaking f-strings and multi-line strings.
      // See: https://github.com/pyodide/pyodide/issues/5993
      const encoded = btoa(unescape(encodeURIComponent(code)));

      // Store encoded code in a pyodide global so we can reference it safely
      pyodide.globals.set("_encoded_code", encoded);

      // All Python calls below use only safe single-line strings with no \n
      // Step 1: set up stdout capture
      pyodide.runPython("import sys, base64; from io import StringIO; _buf = StringIO(); sys.stdout = _buf");

      // Step 2: decode the user code into a Python string global, then pass
      // that string directly to runPythonAsync — Pyodide's runPythonAsync
      // compiles with PyCF_ALLOW_TOP_LEVEL_AWAIT internally, so top-level
      // `await micropip.install(...)` works without any extra wrapping.
      pyodide.runPython("import base64 as _b64; _src = _b64.b64decode(_encoded_code).decode('utf-8')");
      const src: string = pyodide.globals.get("_src");
      await pyodide.runPythonAsync(src);

      // Step 3: restore stdout and read output
      pyodide.runPython("sys.stdout = sys.__stdout__");
      const result: string = pyodide.globals.get("_buf").getvalue();
      setOutput(result || "(no output)");

      // Step 4: capture any Matplotlib figures as base64 PNG
      try {
        const hasMpl = pyodide.runPython("'matplotlib' in sys.modules");
        if (hasMpl) {
          // Encode the figure-capture script as base64 to avoid the Pyodide newline bug
          const captureScript = [
            "import matplotlib.pyplot as _plt",
            "import base64 as _b64",
            "from io import BytesIO as _BytesIO",
            "_mpl_images = []",
            "for _fig_num in _plt.get_fignums():",
            "    _fig = _plt.figure(_fig_num)",
            "    _buf2 = _BytesIO()",
            "    _fig.savefig(_buf2, format='png', bbox_inches='tight', dpi=120, facecolor='#1a1a2e')",
            "    _buf2.seek(0)",
            "    _mpl_images.append('data:image/png;base64,' + _b64.b64encode(_buf2.read()).decode())",
            "_plt.close('all')",
          ].join("\n");
          const captureEncoded = btoa(unescape(encodeURIComponent(captureScript)));
          pyodide.globals.set("_capture_code", captureEncoded);
          pyodide.runPython("exec(compile(base64.b64decode(_capture_code).decode('utf-8'), '<capture>', 'exec'))");
          const imgs = pyodide.globals.get("_mpl_images").toJs();
          if (imgs && imgs.length > 0) setOutputImages(imgs);
        }
      } catch {}
    } catch (e: any) {
      // Restore stdout on error
      try { pyodideRef.current.runPython("sys.stdout = sys.__stdout__"); } catch {}
      // Strip the PythonError prefix for a cleaner display
      const msg = String(e).replace(/^PythonError:\s*/, "");
      setOutput("\u274c " + msg);
    } finally {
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
              Starter Examples <span style={{ color: "oklch(0.40 0.01 285)", fontWeight: 400 }}>({STARTER_SNIPPETS.length})</span>
            </p>
            <div className="flex flex-col gap-1">
              {STARTER_SNIPPETS.map((s, i) => {
                const prevCategory = i > 0 ? STARTER_SNIPPETS[i - 1].category : null;
                const showCategory = s.category !== prevCategory;
                return (
                  <div key={s.label}>
                    {showCategory && (
                      <p
                        className="text-xs font-semibold tracking-wider uppercase mt-3 mb-1 px-1"
                        style={{ color: "oklch(0.38 0.01 285)", fontFamily: "var(--font-ui)" }}
                      >
                        {s.category}
                      </p>
                    )}
                    <button
                      onClick={() => loadSnippet(i)}
                      className="w-full text-left px-3 py-2.5 text-sm font-medium border transition-all duration-200"
                      style={{
                        backgroundColor: activeSnippet === i ? "oklch(0.55 0.13 42 / 0.15)" : "oklch(0.20 0.005 285)",
                        borderColor: activeSnippet === i ? "var(--color-terracotta)" : "oklch(0.28 0.005 285)",
                        color: activeSnippet === i ? "oklch(0.75 0.10 42)" : "oklch(0.65 0.01 285)",
                        borderRadius: "2px",
                      }}
                    >
                      {s.label}
                    </button>
                  </div>
                );
              })}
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
              <p className="font-semibold mb-2" style={{ color: "oklch(0.60 0.01 285)" }}>
                ℹ️ About this Playground
              </p>
              <p className="mb-2">Python runs in your browser via WebAssembly — no server needed. All standard library modules work instantly.</p>
              <p className="mb-2">Install third-party packages with <code className="px-1" style={{ backgroundColor: "oklch(0.22 0.005 285)", borderRadius: "2px", color: "oklch(0.75 0.10 42)" }}>micropip</code>:</p>
              <pre
                className="text-xs p-2 mb-2 overflow-x-auto"
                style={{ backgroundColor: "oklch(0.14 0.005 285)", borderRadius: "2px", color: "oklch(0.75 0.10 42)", fontFamily: "monospace" }}
              >{`import micropip
await micropip.install('numpy')
import numpy as np`}</pre>
              <p>See the <span style={{ color: "oklch(0.75 0.10 42)" }}>micropip (3rd-party)</span> examples in the list for live demos with NumPy &amp; Pandas.</p>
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
                {(output || error || outputImages.length > 0) && (
                  <button
                    onClick={() => { setOutput(""); setError(""); setOutputImages([]); }}
                    className="text-xs"
                    style={{ color: "oklch(0.45 0.01 285)" }}
                  >
                    Clear
                  </button>
                )}
              </div>
              {/* Loading spinner — shown while Pyodide is initializing */}
              {loading && !error && !output && (
                <div
                  className="flex flex-col items-center justify-center gap-4 py-10"
                  style={{ backgroundColor: "oklch(0.14 0.005 285)", minHeight: "120px" }}
                >
                  {/* Animated ring */}
                  <div className="relative w-12 h-12">
                    <div
                      className="absolute inset-0 rounded-full border-2 animate-spin"
                      style={{
                        borderColor: "oklch(0.28 0.005 285)",
                        borderTopColor: "var(--color-terracotta)",
                        animationDuration: "0.9s",
                      }}
                    />
                    <div
                      className="absolute inset-2 rounded-full border-2 animate-spin"
                      style={{
                        borderColor: "oklch(0.22 0.005 285)",
                        borderBottomColor: "oklch(0.55 0.12 220)",
                        animationDuration: "1.4s",
                        animationDirection: "reverse",
                      }}
                    />
                    {/* Python logo dot */}
                    <div
                      className="absolute inset-0 flex items-center justify-center text-xs font-bold"
                      style={{ color: "var(--color-terracotta)", fontFamily: "var(--font-ui)" }}
                    >
                      Py
                    </div>
                  </div>
                  {/* Status text with pulsing dots */}
                  <div className="text-xs flex items-center gap-1" style={{ fontFamily: "var(--font-ui)", color: "oklch(0.45 0.01 285)" }}>
                    <span>Loading Python runtime</span>
                    <span className="flex gap-0.5">
                      <span className="inline-block w-1 h-1 rounded-full animate-bounce" style={{ backgroundColor: "var(--color-terracotta)", animationDelay: "0ms" }} />
                      <span className="inline-block w-1 h-1 rounded-full animate-bounce" style={{ backgroundColor: "var(--color-terracotta)", animationDelay: "150ms" }} />
                      <span className="inline-block w-1 h-1 rounded-full animate-bounce" style={{ backgroundColor: "var(--color-terracotta)", animationDelay: "300ms" }} />
                    </span>
                  </div>
                  <p className="text-xs" style={{ color: "oklch(0.32 0.005 285)", fontFamily: "var(--font-ui)" }}>First load ~10–20s · subsequent runs are instant</p>
                </div>
              )}
              {/* Normal output / idle state */}
              {!loading && (
                <div
                  className="p-4 min-h-24 font-mono text-sm whitespace-pre-wrap"
                  style={{
                    backgroundColor: "oklch(0.14 0.005 285)",
                    color: error ? "oklch(0.70 0.18 25)" : output ? "oklch(0.82 0.05 145)" : "oklch(0.35 0.005 285)",
                    lineHeight: "1.7",
                    minHeight: "120px",
                  }}
                >
                  {error || output || "Run your code to see output here."}
                </div>
              )}
              {/* Matplotlib image output */}
              {outputImages.length > 0 && (
                <div className="p-4 border-t flex flex-col gap-4" style={{ borderColor: "oklch(0.25 0.005 285)" }}>
                  {outputImages.map((src, i) => (
                    <div key={i}>
                      <p className="text-xs mb-2" style={{ fontFamily: "var(--font-ui)", color: "oklch(0.45 0.01 285)" }}>Figure {i + 1}</p>
                      <img
                        src={src}
                        alt={`Matplotlib figure ${i + 1}`}
                        className="w-full rounded"
                        style={{ border: "1px solid oklch(0.28 0.005 285)", borderRadius: "2px" }}
                      />
                    </div>
                  ))}
                </div>
              )}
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
