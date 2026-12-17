import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";

export function goTo(e: MouseEvent, id: string) {
  e.preventDefault();
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ block: "start" });
  el.focus({ preventScroll: true });
}

export function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={`${id}-h`} className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24 outline-none sm:px-8 md:py-36">
      <Reveal className="text-center">
        <h2 id={`${id}-h`} className="mx-auto max-w-4xl text-5xl font-bold md:text-7xl">{title}</h2>
        {intro && <p className="mx-auto mt-5 max-w-2xl text-lg text-muted md:text-xl">{intro}</p>}
      </Reveal>
      <div className="mt-14 md:mt-20">{children}</div>
    </section>
  );
}

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 50, rotateX: 14, scale: 0.95 }} whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      style={{ transformPerspective: 1000 }}
      viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  );
}

export function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) { setN(to); return; }
    const c = animate(0, to, { duration: 1.4, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, reduce, to]);
  // Screen readers get the final value, not the ticking one.
  return <span ref={ref}><span aria-hidden="true">{n}</span><span className="sr-only">{to}</span></span>;
}

/** Card that leans toward the mouse and catches light. Uses CSS variables, so no re-renders. */
export function Tilt({ children, className = "", style }: { children: ReactNode; className?: string; style?: React.CSSProperties }) {
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const el = e.currentTarget, r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - y) * 7}deg`); el.style.setProperty("--ry", `${(x - 0.5) * 7}deg`);
    el.style.setProperty("--mx", `${x * 100}%`); el.style.setProperty("--my", `${y * 100}%`);
  };
  const leave = (e: React.PointerEvent<HTMLDivElement>) => { e.currentTarget.style.setProperty("--rx", "0deg"); e.currentTarget.style.setProperty("--ry", "0deg"); };
  return <div onPointerMove={move} onPointerLeave={leave} className={`panel tilt ${className}`} style={style}>{children}</div>;
}
