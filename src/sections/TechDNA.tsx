import { useState } from "react";
import { Reveal, Section, Tilt } from "../components/ui";

const stack = [
  ["Java", "The backend language behind many product teams. Knowing it helps in reading Java role requirements."],
  ["Spring Boot", "A framework for Java services. Useful context when a role asks for APIs and backend work."],
  ["JavaScript", "The language of the browser. Helps in understanding frontend and full-stack openings."],
  ["HTML5", "The structure of web pages, a baseline for any frontend role."],
  ["CSS3", "Layout and responsive design, part of judging what UI experience involves."],
  ["Bootstrap", "A toolkit for responsive interfaces."],
  ["Thymeleaf", "Server-side templating used with Java and Spring."],
  ["Agile", "How teams plan and review work. Helps in discussing process fit with candidates and managers."],
];

const past = [
  "Developed responsive English and Japanese web interfaces.",
  "Integrated frontend components with backend services.",
  "Collaborated with Japanese clients and turned business needs into development plans.",
  "Presented prototypes and worked client feedback into Agile sprints.",
];

export default function TechDNA() {
  const [i, setI] = useState(0);
  return (
    <Section id="technical" title="An Engineer's Perspective. A Recruiter's Approach." intro="My software background is previous experience that now strengthens how I recruit for technology roles.">
      <div className="grid gap-4 lg:grid-cols-2">
        <Reveal>
          <div className="panel h-full overflow-hidden p-6">
            <h3 className="text-2xl font-bold">Technology I have worked with</h3>
            {/* Exploded isometric stack: each layer is one technology */}
            <div className="relative mx-auto mt-4 h-[430px] max-w-sm">
              {stack.map(([n], k) => (
                <button key={n} onClick={() => setI(k)} onPointerEnter={(e) => e.pointerType === "mouse" && setI(k)} aria-pressed={i === k}
                  className="absolute inset-x-0 flex h-11 items-center gap-3 text-left" style={{ top: k * 52 + 10, zIndex: 10 - k }}>
                  <span aria-hidden="true" className="relative block h-20 w-40 shrink-0">
                    <span className="absolute top-0 left-9 block size-20 rounded-xl border transition-all duration-300"
                      style={{ transform: `translateY(${i === k ? -10 : 0}px) scaleY(.5) rotate(45deg)`, borderColor: i === k ? "var(--tal)" : "var(--edge)",
                        background: i === k ? "linear-gradient(135deg,var(--eng),var(--tal))" : "color-mix(in srgb,var(--eng) 28%,var(--surface))",
                        boxShadow: "7px 7px 0 color-mix(in srgb,var(--eng) 45%,transparent)" }} />
                  </span>
                  <span className={`rounded-full px-3 py-1 text-sm font-semibold transition-all ${i === k ? "translate-x-2 bg-btn text-white" : "text-muted"}`}>{n}</span>
                </button>
              ))}
            </div>
            <p aria-live="polite" className="mt-3 min-h-20 border-t border-line pt-4"><strong className="text-eng">{stack[i][0]}. </strong>{stack[i][1]}</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <Tilt className="flex h-full flex-col p-7">
            <h3 className="text-xl font-bold">Senior Software Engineer, IBS Software</h3>
            <p className="text-sm text-muted">Travel domain, July 2017 – February 2020</p>
            <ul className="mt-5 list-disc space-y-2 pl-5">{past.map((p) => <li key={p}>{p}</li>)}</ul>
            <div className="mt-auto flex items-center gap-4 rounded-xl border border-eng/50 bg-eng/10 p-4 max-sm:mt-6">
              <p className="font-display text-4xl font-bold text-eng">35%</p>
              <p className="text-sm">faster website load times, through code optimisation and asset management.</p>
            </div>
          </Tilt>
        </Reveal>
      </div>
    </Section>
  );
}
