import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

/** A soft ring that trails the native cursor. Mouse only; off for reduced motion. */
export default function Cursor() {
  const [on, setOn] = useState(false);
  const [hot, setHot] = useState(false);
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 36 }), sy = useSpring(y, { stiffness: 500, damping: 36 });
  useEffect(() => {
    if (!matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)").matches) return;
    const move = (e: PointerEvent) => {
      setOn(true); x.set(e.clientX); y.set(e.clientY);
      setHot(!!(e.target as Element).closest?.("a,button,[role=button]"));
    };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  }, [x, y]);
  if (!on) return null;
  return (
    <motion.div aria-hidden="true" style={{ x: sx, y: sy }} className="pointer-events-none fixed top-0 left-0 z-50">
      <div className={`-translate-1/2 rounded-full border border-tal transition-all ${hot ? "size-11 bg-tal/10" : "size-6 opacity-60"}`} />
    </motion.div>
  );
}
