import { useState } from "react";
import { Reveal, Section } from "../components/ui";

const rows = [
  ["We need a Java developer.", "Which Java work? Services, APIs or legacy upkeep changes who fits."],
  ["Spring Boot experience required.", "Look for backend services they built, not just the keyword."],
  ["Should be comfortable with the frontend.", "Ask what they shipped in JavaScript, HTML and CSS."],
  ["Performance mindset preferred.", "Ask for a page or service they made faster, and how."],
  ["Works in an Agile team.", "Check how they handle sprints, reviews and changing feedback."],
];

export default function Lens() {
  const [row, setRow] = useState(1);
  const [all, setAll] = useState(false);
  // Rows are equal height, so the lens can snap to exactly one of them
  const h = 100 / rows.length;
  const clip = all ? "inset(0% 0% 0% 0% round 0px)" : `inset(${row * h}% 1.5% ${100 - (row + 1) * h}% 1.5% round 18px)`;
  return (
    <Section id="lens" title="See what an engineer sees." intro="Point at or tap a job requirement to reveal the question behind it.">
      <Reveal className="mx-auto max-w-3xl">
        <div className="panel overflow-hidden !p-0">
          <div className="relative cursor-pointer">
            {[false, true].map((decoded) => (
              <ul key={String(decoded)} aria-label={decoded ? "Recruiter's reading" : "Job requirement"}
                className={decoded ? "absolute inset-0 grid auto-rows-fr text-white pointer-events-none transition-[clip-path] duration-500" : "grid auto-rows-fr"}
                style={decoded ? { clipPath: clip, background: "linear-gradient(135deg,#4a2fc4,#0b665e)" } : undefined}>
                {rows.map((r, k) => (
                  <li key={r[0]} tabIndex={decoded ? undefined : 0} onPointerEnter={() => setRow(k)} onClick={() => setRow(k)} onFocus={() => setRow(k)}
                    className="grid items-center border-b border-line/60 px-5 py-4 font-display text-lg font-medium sm:px-10 sm:text-2xl">
                    {/* Both strings share one cell so the two layers always match in height */}
                    <span className={`[grid-area:1/1] ${decoded ? "invisible" : ""}`}>{r[0]}</span>
                    <span className={`[grid-area:1/1] ${decoded ? "" : "invisible"}`} >{r[1]}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 p-4">
            <p className="text-xs text-muted">Illustrative example, not a real job opening.</p>
            <button className="btn" aria-pressed={all} onClick={() => setAll(!all)}>{all ? "Back to the lens" : "Reveal all"}</button>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
