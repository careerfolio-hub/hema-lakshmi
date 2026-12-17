import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Count, Section, Tilt } from "../components/ui";
import DaysStory from "./DaysStory";
import { profile } from "../data/profile";

const grow = { initial: { scaleX: 0 }, whileInView: { scaleX: 1 }, viewport: { once: true }, transition: { duration: 1 } };

function Card({ value, label, note, className = "", children }: { value: ReactNode; label: string; note: string; className?: string; children?: ReactNode }) {
  return (
    <Tilt className={`flex flex-col p-7 ${className}`}>
      <p className="font-display text-5xl font-bold tabular-nums md:text-6xl">{value}</p>
      <h3 className="mt-3 text-lg font-bold">{label}</h3>
      <p className="mt-1 text-sm text-muted">{note}</p>
      {children && <div className="mt-auto pt-5">{children}</div>}
    </Tilt>
  );
}

function Ring({ pct }: { pct: number }) {
  return (
    <svg viewBox="0 0 100 100" className="size-28 -rotate-90" role="img" aria-label={`${pct} percent`}>
      <circle cx="50" cy="50" r="42" fill="none" stroke="var(--line)" strokeWidth="10" />
      <motion.circle cx="50" cy="50" r="42" fill="none" stroke="var(--tal)" strokeWidth="10" strokeLinecap="round"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: pct / 100 }} viewport={{ once: true }} transition={{ duration: 1.3 }} />
    </svg>
  );
}

/** Shows a min–max range on a zero-based scale. */
function Range({ lo, hi, max, unit }: { lo: number; hi: number; max: number; unit: string }) {
  return (
    <div>
      <div className="relative h-3 overflow-hidden rounded-full bg-line">
        <motion.div {...grow} className="h-full origin-left bg-eng" style={{ width: `${(lo / max) * 100}%` }} />
        <div className="absolute inset-y-0 bg-eng/45" style={{ left: `${(lo / max) * 100}%`, width: `${((hi - lo) / max) * 100}%` }} />
      </div>
      <p className="mt-2 flex justify-between text-xs text-muted"><span>0</span><span>Typical range {lo}–{hi} {unit}</span><span>{max}</span></p>
    </div>
  );
}

export default function Impact() {
  const { daysBefore, daysAfter } = profile;
  return (
    <div id="impact" tabIndex={-1} className="scroll-mt-16 outline-none">
    <DaysStory />
    <Section id="numbers" title="Numbers That Matter" intro="Results from my talent acquisition work at K12 Techno Services.">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        <Card className="lg:col-span-3" value={<><Count to={daysBefore} /> → <Count to={daysAfter} /></>} label="Days of recruitment time" note="Turnaround shortened through faster coordination and pipeline tracking.">
          {[["Before", daysBefore, "bg-muted/50"], ["Now", daysAfter, "bg-tal"]].map(([l, d, c]) => (
            <div key={l} className="mt-2 flex items-center gap-3 text-sm">
              <span className="w-12 text-muted">{l}</span>
              <div className="h-4 flex-1"><motion.div {...grow} className={`h-full origin-left rounded-md ${c}`} style={{ width: `${(Number(d) / daysBefore) * 100}%` }} /></div>
              <span className="w-16 text-right">{d} days</span>
            </div>
          ))}
        </Card>
        <Card className="lg:col-span-3" value={<><Count to={150} />+</>} label="Positions closed" note="Across teaching, sales, operations, project engineering, project management, recruiter and intern roles.">
          <div className="flex h-4 gap-1" role="img" aria-label="Role mix: 55 technical and 100 non-technical">
            <motion.div {...grow} className="origin-left rounded-l-md bg-eng" style={{ flex: 55 }} />
            <motion.div {...grow} className="origin-left rounded-r-md bg-tal" style={{ flex: 100 }} />
          </div>
          <p className="mt-2 flex justify-between text-sm"><span className="text-eng">55 technical</span><span className="text-tal">100 non-technical</span></p>
        </Card>
        <Card className="lg:col-span-2" value={<><Count to={40} />–<Count to={50} /></>} label="Profiles sourced weekly" note="A steady top of funnel for open roles."><Range lo={40} hi={50} max={60} unit="a week" /></Card>
        <Card className="lg:col-span-2" value={<><Count to={25} />–<Count to={30} /></>} label="Interviews coordinated monthly" note="Scheduling between candidates and interview panels."><Range lo={25} hi={30} max={40} unit="a month" /></Card>
        <Card className="lg:col-span-2" value={<><Count to={300} />+</>} label="Candidates screened" note="Profiles checked for role fit before moving forward.">
          <div className="grid grid-cols-10 gap-1.5" aria-hidden="true">
            {Array.from({ length: 30 }, (_, i) => (
              <motion.span key={i} className="aspect-square rounded-full bg-eng" initial={{ opacity: 0.15 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.03 }} />
            ))}
          </div>
          <p className="mt-2 text-xs text-muted">One dot is 10 candidates.</p>
        </Card>
        {[[95, "Hiring target achievement", "Share of hiring targets met."], [90, "Offer-to-joining ratio", "Offers that turned into people actually joining."]].map(([p, l, n]) => (
          <Tilt key={l as string} className="flex items-center justify-between gap-4 p-7 lg:col-span-3">
            <div>
              <p className="font-display text-5xl font-bold md:text-6xl"><Count to={p as number} />%</p>
              <h3 className="mt-3 text-lg font-bold">{l}</h3>
              <p className="mt-1 text-sm text-muted">{n}</p>
            </div>
            <Ring pct={p as number} />
          </Tilt>
        ))}
      </div>
    </Section>
    </div>
  );
}
