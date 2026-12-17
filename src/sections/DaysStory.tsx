import { useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { useRef, useState } from "react";
import { profile } from "../data/profile";

/** Pinned scene: scrolling removes days from the recruitment calendar. */
export default function DaysStory() {
  const { daysBefore, daysAfter } = profile;
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [t, setT] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setT(Math.min(1, Math.max(0, (v - 0.1) / 0.7))));
  const days = reduce ? daysAfter : Math.round(daysBefore - (daysBefore - daysAfter) * t);
  return (
    <div ref={ref} className={reduce ? "" : "h-[230vh]"}>
      <div className={`flex flex-col items-center justify-center px-5 text-center ${reduce ? "py-20" : "sticky top-16 h-[calc(100svh-4rem)]"}`}>
        <p className="font-display text-2xl font-bold md:text-4xl">Time to recruit</p>
        <p className="shine font-display text-[clamp(5rem,22svh,13rem)] leading-none font-bold tabular-nums">{days}<span className="sr-only"> days, down from {daysBefore}</span></p>
        <p className="text-lg text-muted">days, down from {daysBefore}</p>
        <div aria-hidden="true" className="mt-8 grid w-full max-w-2xl grid-cols-6 gap-2 sm:grid-cols-10" style={{ transform: "perspective(900px) rotateX(24deg)" }}>
          {Array.from({ length: daysBefore }, (_, i) => {
            const on = i < days;
            return (
              <span key={i} className="grid aspect-square place-items-center rounded-xl border text-sm font-semibold transition-all duration-500"
                style={on
                  ? { borderColor: "var(--edge)", background: "linear-gradient(150deg,var(--eng),var(--tal))", color: "var(--bg)", boxShadow: "0 12px 22px -10px var(--eng)" }
                  : { borderColor: "var(--line)", color: "var(--muted)", opacity: 0.3, transform: "translateY(10px) scale(.85)" }}>
                {i + 1}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
