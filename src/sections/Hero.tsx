import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { profile } from "../data/profile";
import { goTo, Tilt } from "../components/ui";
import QuickView from "../components/QuickView";
import Sphere from "../components/Sphere";

export default function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 90]);
  const scale = useTransform(scrollY, [0, 600], [1, 0.9]);
  const fade = useTransform(scrollY, [100, 600], [1, 0.15]);
  const stats = [
    [`${profile.daysBefore}→${profile.daysAfter}`, "Days to recruit, now faster"],
    ["150+", "Positions closed"],
    ["90%", "Offer-to-joining ratio"],
  ];
  return (
    <section id="top" tabIndex={-1} className="mx-auto max-w-6xl px-5 pt-14 pb-10 text-center outline-none sm:px-8 md:pt-24">
      <motion.div style={reduce ? undefined : { y, scale, opacity: fade }}>
        {profile.openToWork && (
          <p className="panel mb-7 inline-flex items-center gap-2 !rounded-full px-4 py-1.5 text-sm">
            <span className="size-2 rounded-full bg-tal shadow-[0_0_10px_var(--tal)]" /> Open to opportunities
          </p>
        )}
        <h1 className="shine mx-auto max-w-5xl text-[clamp(3rem,10vw,7.5rem)] leading-[.95] font-bold">Building Teams That Build the Future.</h1>
        <p className="mt-7 font-display text-lg font-medium text-tal md:text-2xl">{profile.title}</p>
        <p className="mx-auto mt-4 max-w-2xl text-muted md:text-lg">With a background in software engineering and a passion for connecting people with opportunities, I bring a unique perspective to talent acquisition — understanding both the technology behind a role and the people behind the potential.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a className="btn btn-primary shadow-[0_14px_34px_-10px_var(--btn)]" href="#cases" onClick={(e) => goTo(e, "cases")}>Explore My Work</a>
          <a className="btn" href="#contact" onClick={(e) => goTo(e, "contact")}>Let's Connect</a>
          <QuickView />
        </div>
      </motion.div>
      <dl className="mt-12 grid grid-cols-3 gap-3 sm:gap-5">
        {stats.map(([v, l]) => (
          <Tilt key={l} className="flex flex-col-reverse justify-end p-3 sm:p-7">
            <dt className="text-xs text-muted sm:text-base">{l}</dt>
            <dd className="font-display text-2xl font-bold sm:text-5xl">{v}</dd>
          </Tilt>
        ))}
      </dl>
      <div className="mt-10"><Sphere /></div>
    </section>
  );
}
