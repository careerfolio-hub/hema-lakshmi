import { motion, useMotionValue } from "framer-motion";
import { useEffect, useState } from "react";

/** A ring that replaces the system pointer. Mouse only; off for reduced motion. */
export default function Cursor() {
  const [on, setOn] = useState(false);
  const [hot, setHot] = useState(false);
  const x = useMotionValue(-100), y = useMotionValue(-100);
  useEffect(() => {
    if (!matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)").matches) return;
    const root = document.documentElement;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX); y.set(e.clientY);
      // A modal dialog sits above the ring, so the system pointer comes back there
      const inDialog = !!(e.target as Element).closest?.("dialog");
      root.classList.toggle("ring-cursor", !inDialog);
      setOn(!inDialog);
      setHot(!!(e.target as Element).closest?.("a,button,[role=button],[tabindex='0']"));
    };
    const off = () => { setOn(false); root.classList.remove("ring-cursor"); };
    addEventListener("pointermove", move);
    root.addEventListener("pointerleave", off);
    return () => { removeEventListener("pointermove", move); root.removeEventListener("pointerleave", off); off(); };
  }, [x, y]);
  if (!on) return null;
  return (
    <motion.div aria-hidden="true" style={{ x, y }} className="pointer-events-none fixed top-0 left-0 z-50">
      <div className={`-translate-1/2 rounded-full border-2 border-tal shadow-[0_0_14px_var(--tal)] transition-[width,height,background-color] ${hot ? "size-11 bg-tal/20" : "size-6"}`} />
    </motion.div>
  );
}
