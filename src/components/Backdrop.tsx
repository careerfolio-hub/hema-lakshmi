import { motion, useScroll, useTransform } from "framer-motion";

/** Slow-moving light behind the page, so the glass has something to refract. */
export default function Backdrop() {
  const { scrollYProgress: p } = useScroll();
  const a = useTransform(p, [0, 0.5, 1], ["0vh", "60vh", "10vh"]);
  const b = useTransform(p, [0, 0.5, 1], ["0vh", "-50vh", "20vh"]);
  const x = useTransform(p, [0, 0.33, 0.66, 1], ["0vw", "45vw", "5vw", "40vw"]);
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div style={{ y: a, x }} className="orb -top-[10vh] -left-[15vw] size-[55vmax] bg-btn" />
      <motion.div style={{ y: b }} className="orb top-[55vh] -right-[20vw] size-[45vmax] bg-tal !opacity-30" />
    </div>
  );
}
