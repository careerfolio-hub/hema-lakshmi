import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Section } from "../components/ui";
import { profile } from "../data/profile";

const Note = ({ children }: { children: ReactNode }) => <p className="mt-3 text-xs text-muted">{children}</p>;

function Timeline() {
  const { daysBefore, daysAfter } = profile;
  return (
    <div className="space-y-5">
      {[["Before", daysBefore, "var(--muted)"], ["After", daysAfter, "var(--tal)"]].map(([l, d, c]) => (
        <div key={l}>
          <p className="mb-2 text-sm font-semibold">{l}: {d} days</p>
          <div className="relative h-3 rounded-full" style={{ width: `${(Number(d) / daysBefore) * 100}%`, background: c as string }}>
            {["left-0", "right-0"].map((p) => <span key={p} className={`absolute -top-1 size-5 rounded-full border-4 bg-surface ${p}`} style={{ borderColor: c as string }} />)}
          </div>
          <p className="mt-2 flex justify-between text-xs text-muted" style={{ width: `${(Number(d) / daysBefore) * 100}%` }}><span>Day 0</span><span>Day {d}</span></p>
        </div>
      ))}
      <Note>Bar lengths are to scale. Start and end points are the reported turnaround times.</Note>
    </div>
  );
}

const funnel = [
  ["Sourced", "40–50 profiles a week", "Through LinkedIn, Naukri and employee referrals."],
  ["Screened", "300+ candidates", "Shortlisting against role requirements."],
  ["Interviewed", "25–30 a month", "Scheduling and coordinating with panels."],
  ["Hired", "10–12 a month", "150+ positions closed, tracked in HRMS and Excel."],
];

function Funnel() {
  const [i, setI] = useState(0);
  return (
    <div>
      <div className="space-y-2">
        {funnel.map(([name], k) => (
          <button key={name} onClick={() => setI(k)} aria-pressed={i === k} style={{ width: `${100 - k * 16}%` }}
            className={`mx-auto block rounded-lg border py-3 font-semibold transition-colors ${i === k ? "border-btn bg-btn text-white" : "border-line hover:border-eng"}`}>{name}</button>
        ))}
      </div>
      <div aria-live="polite" className="mt-4 text-center"><p className="font-display text-2xl font-bold">{funnel[i][1]}</p><p className="text-sm text-muted">{funnel[i][2]}</p></div>
      <Note>Conceptual funnel. Figures cover different time periods, so widths are not conversion rates.</Note>
    </div>
  );
}

const bridge = [
  ["Java and Spring Boot", "Reading backend requirements and telling core needs from nice-to-haves."],
  ["Frontend work", "Understanding what a candidate means when they describe interface and web projects."],
  ["Integration and performance", "Following conversations about how systems connect and where they slow down."],
  ["Agile and client work", "Speaking the team's language on sprints, reviews and stakeholder expectations."],
];

function Bridge() {
  const [i, setI] = useState(0);
  return (
    <div>
      <div className="grid grid-cols-2 items-center gap-6">
        <div className="space-y-2">
          {bridge.map(([t], k) => (
            <button key={t} onClick={() => setI(k)} aria-pressed={i === k}
              className={`block min-h-14 w-full rounded-lg border px-3 py-2 text-left text-sm font-semibold ${i === k ? "border-eng bg-eng/15" : "border-line"}`}>{t}</button>
          ))}
        </div>
        <p aria-live="polite" className="rounded-xl border-2 border-tal p-4 text-sm"><span className="mb-1 block font-display text-base font-bold text-tal">In recruiting</span>{bridge[i][1]}</p>
      </div>
      <Note>Illustrative diagram of how engineering knowledge can support technical recruiting.</Note>
    </div>
  );
}

const cases = [
  { title: "Accelerating the hiring process", headline: `${profile.daysBefore} → ${profile.daysAfter} days`,
    challenge: `Recruitment turnaround time was ${profile.daysBefore} days.`,
    approach: ["Recruitment coordination across each stage.", "Candidate sourcing to keep the pipeline supplied.", "Screening and shortlisting before interviews.", "Interview scheduling and pipeline tracking."],
    impact: `Recruitment time came down to ${profile.daysAfter} days.`, visual: <Timeline /> },
  { title: "Managing high-volume recruitment", headline: "150+ positions closed",
    challenge: "Many technical and non-technical hiring requirements to handle at once.",
    approach: ["Sourced through LinkedIn, Naukri and employee referrals.", "Screened and shortlisted applicants.", "Coordinated interviews.", "Tracked the pipeline in HRMS and Excel."],
    impact: "150+ positions closed, with an average of 10–12 hires a month.", visual: <Funnel /> },
  { title: "Bridging technology and talent", headline: "Engineer to recruiter",
    challenge: "Technical roles need to be understood, and discussed credibly with technical stakeholders.",
    approach: ["Draw on software engineering experience at IBS Software.", "Apply it to job descriptions, screening and conversations with hiring teams."],
    impact: "A recruiter who understands software development concepts, technical requirements and the context in which candidates are evaluated.", visual: <Bridge /> },
];

export default function CaseStudies() {
  const [open, setOpen] = useState(0);
  return (
    <Section id="cases" title="Recruitment case studies" intro="Portfolio narratives based on documented experience. Diagrams are labelled where they are conceptual.">
      <div className="space-y-4">
        {cases.map((c, k) => (
          <article key={c.title} className="panel overflow-hidden">
            <div aria-hidden="true" className={`orb -top-24 -right-16 size-64 ${k === 1 ? "bg-tal" : "bg-eng"}`} />
            <h3 className="relative">
              <button id={`case-b${k}`} aria-expanded={open === k} aria-controls={`case-p${k}`} onClick={() => setOpen(open === k ? -1 : k)} className="flex w-full items-center gap-4 p-6 text-left md:p-9">
                <span className="flex-1"><span className="block text-2xl font-bold md:text-4xl">{c.title}</span><span className="mt-1 block font-sans text-base font-medium tracking-normal text-tal">{c.headline}</span></span>
                <Plus aria-hidden="true" className={`shrink-0 transition-transform ${open === k ? "rotate-45" : ""}`} />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {open === k && (
                <motion.div id={`case-p${k}`} role="region" aria-labelledby={`case-b${k}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="relative overflow-hidden">
                  <div className="grid gap-8 border-t border-line p-6 lg:grid-cols-2">
                    <div className="space-y-5">
                      <div><h4 className="font-bold text-eng">Challenge</h4><p>{c.challenge}</p></div>
                      <div><h4 className="font-bold text-eng">Approach</h4><ul className="list-disc space-y-1 pl-5 text-muted">{c.approach.map((a) => <li key={a}>{a}</li>)}</ul></div>
                      <div><h4 className="font-bold text-tal">Impact</h4><p>{c.impact}</p></div>
                    </div>
                    <div className="self-center">{c.visual}</div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </article>
        ))}
      </div>
    </Section>
  );
}
