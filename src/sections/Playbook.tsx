import { motion } from "framer-motion";
import { CalendarCheck, ChevronLeft, ChevronRight, ClipboardList, FileText, Handshake, MessageCircle, MessagesSquare, ScanSearch, Search } from "lucide-react";
import { useRef, useState } from "react";
import { Section } from "../components/ui";

const steps = [
  { t: "Requirement Understanding", Icon: ClipboardList, d: "Agree with the hiring manager on the role, the must-have skills and the timeline.", out: "A clear brief" },
  { t: "Job Description Development", Icon: FileText, d: "Turn the brief into a description candidates can read and judge themselves against.", out: "A published opening" },
  { t: "Candidate Sourcing", Icon: Search, d: "Search job portals and professional networks, and invite referrals.", out: "A pool of profiles" },
  { t: "Resume Screening", Icon: ScanSearch, d: "Compare experience and skills with the requirement and shortlist.", out: "A shortlist" },
  { t: "Candidate Engagement", Icon: MessageCircle, d: "Explain the role, check interest and availability, and answer questions.", out: "Informed, interested candidates" },
  { t: "Interview Coordination", Icon: CalendarCheck, d: "Line up panels and candidates and share what to expect.", out: "Interviews on the calendar" },
  { t: "Feedback and Follow-up", Icon: MessagesSquare, d: "Collect panel feedback quickly and keep candidates updated either way.", out: "Decisions, communicated" },
  { t: "Offer and Joining", Icon: Handshake, d: "Support the offer and stay in touch until the first day.", out: "A new team member" },
];

export default function Playbook() {
  const [i, setI] = useState(0);
  const go = (k: number) => setI(Math.max(0, Math.min(steps.length - 1, k)));
  const touch = useRef(0);
  return (
    <Section id="playbook" title="From Requirement to Right Fit." intro="Swipe or select a stage to explore the hiring lifecycle. This is an illustrative workflow.">
      {/* 3D card deck */}
      <div className="relative h-[380px] touch-pan-y overflow-x-clip select-none" style={{ perspective: 1200 }}
        onPointerDown={(e) => (touch.current = e.clientX)}
        onPointerUp={(e) => { const dx = e.clientX - touch.current; if (Math.abs(dx) > 40) go(i - Math.sign(dx)); }}>
        {steps.map((s, k) => {
          const o = k - i, far = Math.abs(o);
          return (
            <motion.article key={s.t} aria-hidden={o !== 0} onClick={() => go(k)}
              className="panel absolute inset-y-0 left-1/2 flex w-[min(78vw,340px)] flex-col p-8"
              initial={false} style={{ background: "linear-gradient(145deg,var(--sheen),transparent 55%),var(--surface)", marginLeft: "calc(min(78vw, 340px) / -2)", zIndex: 10 - far, cursor: o ? "pointer" : "default", pointerEvents: far > 2 ? "none" : "auto" }}
              animate={{ x: `${o * 84}%`, rotateY: Math.sign(o) * -38, scale: 1 - Math.min(far, 3) * 0.11, opacity: far > 2 ? 0 : 1 - far * 0.3 }}
              transition={{ type: "spring", stiffness: 210, damping: 28 }}>
              <span className="grid size-16 place-items-center rounded-2xl bg-linear-to-br from-eng to-tal text-bg"><s.Icon size={30} aria-hidden="true" /></span>
              <span aria-hidden="true" className="absolute top-5 right-7 font-display text-7xl font-bold opacity-15">{String(k + 1).padStart(2, "0")}</span>
              <h3 className="mt-7 text-3xl font-bold">{s.t}</h3>
              <p className="mt-3 text-muted">{s.d}</p>
              <p className="mt-auto text-sm font-semibold text-tal">Result: {s.out}</p>
            </motion.article>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">Stage {i + 1} of 8: {steps[i].t}. {steps[i].d}</p>
      <div className="mt-8 flex items-center justify-center gap-3">
        <button className="btn !px-3" disabled={i === 0} onClick={() => go(i - 1)} aria-label="Previous stage"><ChevronLeft /></button>
        <ol className="panel flex !rounded-full px-2">
          {steps.map((s, k) => (
            <li key={s.t}>
              <button onClick={() => go(k)} aria-label={s.t} aria-current={i === k ? "step" : undefined} className="grid h-11 w-6 place-items-center sm:w-9">
                <span className={`h-2 rounded-full transition-all ${i === k ? "w-5 bg-tal sm:w-7" : k < i ? "w-2 bg-eng" : "w-2 bg-line"}`} />
              </button>
            </li>
          ))}
        </ol>
        <button className="btn !px-3" disabled={i === 7} onClick={() => go(i + 1)} aria-label="Next stage"><ChevronRight /></button>
      </div>
    </Section>
  );
}
