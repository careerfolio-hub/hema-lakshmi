import { useEffect, useRef, useState } from "react";

const E = "var(--eng)", T = "var(--tal)";
const items: [string, string, string][] = [
  ["Java", E, "Backend language from her engineering years at IBS Software."],
  ["Sourcing", T, "40–50 candidate profiles sourced every week."],
  ["Spring Boot", E, "Java services framework she worked with."],
  ["Screening", T, "300+ candidates screened."],
  ["JavaScript", E, "Used to build responsive web interfaces."],
  ["Interviews", T, "25–30 interviews coordinated every month."],
  ["HTML5", E, "Built English and Japanese web interfaces."],
  ["LinkedIn", T, "A sourcing channel in her toolkit."],
  ["CSS3", E, "Part of her frontend toolkit."],
  ["Naukri", T, "A sourcing channel in her toolkit."],
  ["Agile", E, "Sprint planning and reviews with client feedback."],
  ["Darwinbox", T, "Used to maintain applicant records."],
  ["Bootstrap", E, "Used for responsive layouts."],
  ["Stakeholders", T, "Collaboration across teams and with international clients."],
];
// Even spread of points on a unit sphere (Fibonacci lattice)
const pts = items.map((_, i) => {
  const y = 1 - ((i + 0.5) / items.length) * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996;
  return [Math.cos(a) * r, y, Math.sin(a) * r];
});
const links = pts.flatMap((p, i) => pts.map((q, j) => [i, j, Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2])]).filter(([a, b, d]) => b > a && d < 1.05));

export default function Sphere() {
  const box = useRef<HTMLDivElement>(null);
  const chips = useRef<(HTMLButtonElement | null)[]>([]);
  const lines = useRef<(SVGLineElement | null)[]>([]);
  const rot = useRef({ x: -0.25, y: 0, vx: 0, vy: 0.0025 });
  const drag = useRef<{ x: number; y: number } | null>(null);
  const [sel, setSel] = useState(-1);
  const paused = useRef(false);
  paused.current = sel >= 0;

  useEffect(() => {
    const el = box.current!;
    const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
    let raf = 0, visible = true;
    const draw = () => {
      const r = rot.current, w = el.clientWidth, h = el.clientHeight;
      if (!drag.current) {
        r.x += r.vx; r.y += r.vy;
        r.vx *= 0.94;
        r.vy += ((reduce || paused.current ? 0 : 0.0025) - r.vy) * 0.04;
      }
      const R = Math.min(w * 0.39, h * 0.42);
      const pos = pts.map(([x, y, z]) => {
        const x1 = x * Math.cos(r.y) + z * Math.sin(r.y), z1 = z * Math.cos(r.y) - x * Math.sin(r.y);
        const y2 = y * Math.cos(r.x) - z1 * Math.sin(r.x), z2 = y * Math.sin(r.x) + z1 * Math.cos(r.x);
        const k = 1 + z2 * 0.22;
        return [w / 2 + x1 * R * k, h / 2 + y2 * R * k, z2];
      });
      pos.forEach(([x, y, z], i) => {
        const c = chips.current[i];
        if (!c) return;
        c.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) scale(${0.82 + (z + 1) * 0.16})`;
        c.style.opacity = String(0.4 + (z + 1) * 0.3);
        c.style.zIndex = String(Math.round((z + 1) * 50));
      });
      links.forEach(([a, b], i) => {
        const l = lines.current[i];
        if (!l) return;
        l.setAttribute("x1", String(pos[a][0])); l.setAttribute("y1", String(pos[a][1]));
        l.setAttribute("x2", String(pos[b][0])); l.setAttribute("y2", String(pos[b][1]));
        l.setAttribute("opacity", String(0.12 + (pos[a][2] + pos[b][2] + 2) * 0.12));
      });
      if (visible) raf = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); visible = e.isIntersecting; if (visible) draw(); });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div>
      <div ref={box} className="relative mx-auto h-[360px] max-w-3xl touch-pan-y select-none sm:h-[520px]"
        role="group" aria-label="Interactive sphere of engineering and recruitment skills. Drag to rotate."
        onPointerDown={(e) => (drag.current = { x: e.clientX, y: e.clientY })}
        onPointerMove={(e) => {
          if (!drag.current) return;
          const dx = e.clientX - drag.current.x, dy = e.clientY - drag.current.y, r = rot.current;
          r.vy = dx * 0.006; r.vx = -dy * 0.004; r.y += r.vy; r.x += r.vx;
          drag.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerUp={() => (drag.current = null)} onPointerLeave={() => (drag.current = null)} onPointerCancel={() => (drag.current = null)}>
        <svg aria-hidden="true" className="absolute inset-0 size-full">
          {links.map((_, i) => <line key={i} ref={(n) => void (lines.current[i] = n)} stroke="var(--eng)" />)}
        </svg>
        <div aria-hidden="true" className="absolute top-1/2 left-1/2 grid size-32 -translate-1/2 place-items-center rounded-full text-center font-display text-lg leading-tight font-bold text-white sm:size-44 sm:text-2xl"
          style={{ background: "radial-gradient(circle at 32% 28%,#d9ceff,#7452f5 48%,#10766d 100%)", boxShadow: "0 0 90px var(--btn), inset -14px -18px 36px rgba(0,0,0,.35)", textShadow: "0 1px 8px rgba(0,0,0,.6)" }}>
          The right<br />fit
        </div>
        {items.map(([label, c], i) => (
          <button key={label} ref={(n) => void (chips.current[i] = n)} onClick={() => setSel(sel === i ? -1 : i)} aria-pressed={sel === i}
            className="absolute top-0 left-0 flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold whitespace-nowrap backdrop-blur-md sm:px-4 sm:py-2 sm:text-sm"
            style={{ borderColor: sel === i ? c : "var(--line)", background: "color-mix(in srgb,var(--surface) 72%,transparent)", boxShadow: "inset 0 1px 0 var(--edge)" }}>
            <span className="size-2 rounded-full" style={{ background: c }} />{label}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mx-auto min-h-12 max-w-md text-center text-sm text-muted">
        {sel >= 0 ? items[sel][2] : <>Drag to spin, tap to explore. <span className="text-eng">Violet is engineering</span>, <span className="text-tal">cyan is talent</span>.</>}
      </p>
    </div>
  );
}
