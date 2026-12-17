import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Code2, Target, Users } from "lucide-react";
import { profile } from "../data/profile";
import { goTo, Tilt } from "../components/ui";
import QuickView from "../components/QuickView";
import Sphere from "../components/Sphere";

const path = [
  { t: "Former Software Engineer", Icon: Code2, c: "var(--eng)" },
  { t: "Talent Acquisition", Icon: Users, c: "var(--tal)" },
  { t: "Technical Recruiter", Icon: Target, c: "var(--tal)" },
];

const drop = (n: number) => ({
  initial: { opacity: 0, y: "0.5em", rotateX: -80 }, animate: { opacity: 1, y: 0, rotateX: 0 },
  transition: { delay: 0.1 + n * 0.09, type: "spring" as const, stiffness: 160, damping: 17 },
});

function Piece({ n, shine, children }: { n: number; shine?: boolean; children: string }) {
  return <motion.span {...drop(n)} className={`inline-block ${shine ? "shine" : ""}`}>{children}</motion.span>;
}

function Tile({ n, Icon, c, tilt }: { n: number; Icon: typeof Code2; c: string; tilt: number }) {
  return (
    <motion.span {...drop(n)} className="inline-block">
      <span className="grid size-[.82em] place-items-center rounded-[.22em] border border-white/30" style={{ rotate: `${tilt}deg`, background: `linear-gradient(145deg, ${c}, color-mix(in srgb, ${c} 45%, var(--bg)))`, boxShadow: `inset 0 .03em 0 rgba(255,255,255,.55), 0 .2em .4em -.12em ${c}` }}>
        <Icon className="size-[55%] text-white" strokeWidth={2.2} />
      </span>
    </motion.span>
  );
}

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
          <p className="panel mb-8 inline-flex items-center gap-2 !rounded-full px-4 py-1.5 text-sm">
            <span className="size-2 rounded-full bg-tal shadow-[0_0_10px_var(--tal)]" /> Open to opportunities
          </p>
        )}

        {/* Words and tiles drop into place one by one: a team being assembled */}
        <h1 aria-label="Building Teams That Build the Future." className="mx-auto text-[clamp(2.6rem,10.5vw,8rem)] leading-[1.04] font-bold" style={{ perspective: 800 }}>
          <span aria-hidden="true" className="flex justify-center gap-x-[.22em]"><Piece n={0}>Building</Piece><Piece n={1}>Teams</Piece></span>
          <span aria-hidden="true" className="flex items-center justify-center gap-x-[.22em]">
            <Tile n={2} Icon={Users} c="var(--tal)" tilt={-9} /><Piece n={3}>That</Piece><Piece n={4}>Build</Piece><Tile n={5} Icon={Code2} c="var(--eng)" tilt={9} />
          </span>
          <span aria-hidden="true" className="flex justify-center"><Piece n={6} shine>the Future.</Piece></span>
        </h1>

        {/* The three titles, shown as the path she took */}
        <ol aria-label={profile.title} className="relative mx-auto mt-10 flex max-w-3xl flex-col items-center gap-3 sm:flex-row sm:justify-between">
          <span aria-hidden="true" className="absolute top-1/2 right-10 left-10 hidden h-px overflow-hidden bg-line sm:block">
            {!reduce && <motion.span className="block h-full w-1/4 bg-linear-to-r from-transparent via-tal to-transparent" animate={{ x: ["-100%", "400%"] }} transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }} />}
          </span>
          {path.map(({ t, Icon, c }, i) => (
            <motion.li key={t} className="panel flex items-center gap-3 !rounded-full py-2 pr-5 pl-2 font-display font-bold !bg-surface/90"
              initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 + i * 0.2 }}>
              <span className="grid size-9 place-items-center rounded-full text-bg" style={{ background: c }}><Icon size={17} aria-hidden="true" /></span>{t}
            </motion.li>
          ))}
        </ol>

        <p className="mx-auto mt-10 max-w-2xl text-muted md:text-lg">With a background in software engineering and a passion for connecting people with opportunities, I bring a unique perspective to talent acquisition, understanding both:</p>
        <div className="relative mx-auto mt-5 grid max-w-3xl gap-3 sm:grid-cols-2 sm:gap-10">
          {[["The technology", "behind a role", "var(--eng)", Code2], ["The people", "behind the potential", "var(--tal)", Users]].map(([big, small, c, Icon], i) => {
            const I = Icon as typeof Code2;
            return (
              <Tilt key={big as string} className="overflow-hidden p-6" style={{ background: `linear-gradient(${i ? 225 : 135}deg, color-mix(in srgb, ${c} 30%, transparent), transparent 70%)` }}>
                <I aria-hidden="true" size={96} strokeWidth={1} className="absolute -right-3 -bottom-4 opacity-20" style={{ color: c as string }} />
                <p className="font-display text-3xl font-bold md:text-4xl" style={{ color: c as string }}>{big as string}</p>
                <p className="mt-1 text-lg">{small as string}</p>
              </Tilt>
            );
          })}
          <span aria-hidden="true" className="absolute top-1/2 left-1/2 hidden size-14 -translate-1/2 place-items-center rounded-full bg-linear-to-br from-eng to-tal font-display text-2xl font-bold text-bg shadow-[0_0_40px_var(--btn)] sm:grid">+</span>
        </div>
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
