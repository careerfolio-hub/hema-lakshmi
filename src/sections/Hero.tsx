import { motion, useReducedMotion } from "framer-motion";
import { profile } from "../data/profile";
import { goTo } from "../components/ui";
import Badge from "../components/Badge";
import QuickView from "../components/QuickView";
import Sphere from "../components/Sphere";

export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (i: number) => ({ initial: reduce ? false : { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 }, transition: { delay: i * 0.12, duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } });
  const stats = [
    [`${profile.daysBefore}→${profile.daysAfter}`, "Days to recruit, now faster"],
    ["150+", "Positions closed"],
    ["90%", "Offer-to-joining ratio"],
  ];
  return (
    <section id="top" tabIndex={-1} className="mx-auto max-w-6xl px-5 pt-10 pb-10 outline-none sm:px-8">
      <div className="grid items-start gap-14 lg:grid-cols-[1.35fr_.85fr] lg:gap-8">
        <div className="lg:pt-14">
          <motion.p {...rise(0)} className="flex flex-wrap items-center gap-3 font-display text-xl font-bold md:text-2xl">
            Hi, I'm Hema.
            {profile.openToWork && (
              <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-0.5 font-sans text-sm font-medium tracking-normal">
                <span className="size-2 rounded-full bg-tal shadow-[0_0_10px_var(--tal)]" /> Open to opportunities
              </span>
            )}
          </motion.p>
          <motion.h1 {...rise(1)} className="mt-4 text-[clamp(3rem,6.8vw,5.4rem)] leading-[.95] font-bold">
            Building Teams That Build <span className="shine inline-block">the Future.</span>
          </motion.h1>
          <motion.p {...rise(2)} className="mt-6 font-display text-base font-medium text-tal md:text-xl">{profile.title}</motion.p>
          <motion.p {...rise(3)} className="mt-5 max-w-xl border-l-4 border-eng pl-5 text-muted md:text-lg">
            With a background in software engineering and a passion for connecting people with opportunities, I bring a unique perspective to talent acquisition — understanding both <strong className="text-eng">the technology behind a role</strong> and <strong className="text-tal">the people behind the potential</strong>.
          </motion.p>
          <motion.div {...rise(4)} className="mt-8 flex flex-wrap gap-3">
            <a className="btn btn-primary shadow-[0_14px_34px_-10px_var(--btn)]" href="#cases" onClick={(e) => goTo(e, "cases")}>Explore My Work</a>
            <a className="btn" href="#contact" onClick={(e) => goTo(e, "contact")}>Let's Connect</a>
            <QuickView />
          </motion.div>
        </div>
        <Badge />
      </div>
      <dl className="panel mt-16 grid grid-cols-3 divide-x divide-line py-5 text-center sm:py-8">
        {stats.map(([v, l]) => (
          <div key={l} className="flex flex-col-reverse justify-end px-2">
            <dt className="text-xs text-muted sm:text-base">{l}</dt>
            <dd className="font-display text-2xl font-bold sm:text-5xl">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-10"><Sphere /></div>
    </section>
  );
}
