# AGENTS.md — FlowSankey Project Rules

## 1. Project Overview
FlowSankey is a client-side, dual-mode interactive Sankey Diagram web app built for a global English-speaking audience:
1. **Budget Flow Mode:** Personal income → total pool → Needs / Wants / Savings → individual line items.
2. **Job Search Funnel Mode:** Total applications → responses/rejections/ghosted → interview stages → offers.

All user copy, labels, placeholders, and presets must be in clear, natural **English**.

---

## 2. Strict Tech Stack & Zero-Bloat Policy
- **Allowed dependencies ONLY:** React, Tailwind CSS, and `lucide-react`.
- **Forbidden libraries:** NEVER install or import `d3`, `d3-sankey`, `recharts`, `chart.js`, `echarts`, `html2canvas`, `dom-to-image`, or heavy animation packages unless explicitly approved by the user.
- **Zero backend:** No databases, no authentication, no external API calls, and no external image URLs.
- **State persistence:** Store all user inputs and preferences in `localStorage` under versioned keys (e.g., `flowsankey_v1_budget`, `flowsankey_v1_jobs`). Handle malformed or empty storage gracefully without crashing.

---

## 3. Custom SVG Sankey Engine Rules
- Render the entire Sankey diagram using deterministic, pure React `<svg>` elements with smooth cubic Bézier `<path>` ribbons.
- **No overlapping labels:** Enforce minimum vertical node padding and generous left/right SVG margins so labels never clip or collide, even when a category has 10+ small items.
- **Math safety:**
  - Never allow negative numbers, `NaN`, or division-by-zero in KPI cards or flow widths.
  - In Budget Mode, automatically route unallocated surplus or display a clear deficit warning without breaking the diagram.
  - In Job Search Mode, clamp child stage counts so they never exceed their parent stage count; auto-calculate "Ghosted / No Response" safely (`>= 0`).
- **Privacy Mode:** When toggled on in Budget Mode, replace all currency values on the SVG chart with clean percentages (`%`) while keeping proportions identical.

---

## 4. High-Resolution PNG Export Rules
- Implement PNG export natively by serializing the SVG into an offscreen HTML5 `<canvas>` at **2x resolution** (`scale = 2`).
- **Inline SVG styles:** Because Tailwind utility classes do not carry over when an SVG is drawn onto Canvas, explicitly set inline `fill`, `stroke`, `font-family`, `font-size`, and `font-weight` attributes on all SVG text and shape elements.
- Always render a solid Light or Dark background rectangle inside the exported SVG (never transparent) and include the subtle bottom-right watermark: `Made with FlowSankey.app`.

---

## 5. UI / UX & Visual Quality Standards
- **Aesthetic:** Clean, modern fintech/analytics feel (inspired by Linear and Stripe). Avoid generic "AI template" gradients, neon glow effects, excessive drop shadows, or cluttered borders.
- **Typography & Numbers:** Use crisp sans-serif typography and apply `tabular-nums` on all KPI numbers, currency amounts, and percentages so digits never jitter while editing.
- **Theme parity:** Light and Dark modes must update both the application UI and the SVG chart palette cleanly with strong contrast (WCAG AA readability).
- **Responsive layout:**
  - Desktop (`lg:` and up): 2-column layout with a scrollable left editor panel (`~380px–420px`) and a sticky, spacious right chart canvas.
  - Mobile: Clean stacked layout where the live chart remains easy to inspect without horizontal page overflow.

---

## 6. Agent Workflow & Editing Discipline
- **Do not rewrite working code unnecessarily:** Make minimal, targeted edits when fixing a bug or adding a feature. Preserve working features (especially PNG export, `localStorage`, and presets).
- **Verify after edits:** After modifying rendering, math, or layout code, run the build (`npm run build`) to confirm zero TypeScript/Vite errors before finishing.
- **Keep code modular:** Separate static presets/data, Sankey layout math, SVG renderer, PNG exporter, and editor panels into clean files under `src/` so individual parts are easy to debug.
- **Concise communication:** Explain changes briefly and clearly for a non-coder. Ask before installing any new package or altering core architecture.
