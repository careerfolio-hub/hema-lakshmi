import { motion, useScroll } from "framer-motion";
import { useRef } from "react";
import { Reveal, Section } from "../components/ui";

const E = "var(--eng)", T = "var(--tal)", N = "var(--muted)";
const items = [
  { when: "2012 – 2016", t: "B.Tech, Electronics and Communication", at: "KITS, Coimbatore", c: E },
  { when: "2016 – 2018", t: "MBA, Human Resource Management", at: "Bharathiar University", c: T },
  { when: "Jul 2017 – Feb 2020", t: "Senior Software Engineer", at: "IBS Software, travel domain", c: E, d: "Web development with Java, Spring Boot and frontend technologies." },
  { when: "Jun – Aug 2021", t: "Recruitment and Training Intern", c: T, d: "Full-cycle recruitment support, job descriptions, shortlisting, scheduling and career fairs." },
  { when: "Sep 2021 – Oct 2025", t: "Banking examination preparation", at: "IBPS, SBI, RRB and RBI Grade B", c: N, d: "Career break for competitive exams; cleared preliminary examinations with strong scores." },
  { when: "Nov – Dec 2025", t: "Recruitment Intern, Talent Acquisition", c: T, d: "Helped develop an applicant tracking system, kept records in Darwinbox and Excel, and learned sourcing and ethical hiring." },
  { when: "Dec 2025 – Present", t: "Talent Acquisition Executive", at: "K12 Techno Services", c: T, d: "Technical and non-technical hiring across teaching, sales, operations and project roles." },
];

export default function Journey() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  return (
    <Section id="journey" title="Career journey" intro="From engineering to talent acquisition. Violet marks technology, cyan marks people.">
      <ol ref={ref} className="relative mx-auto max-w-3xl space-y-5 pl-9">
        <span aria-hidden="true" className="absolute inset-y-2 left-[9px] w-0.5 bg-line" />
        <motion.span aria-hidden="true" style={{ scaleY: scrollYProgress }} className="absolute inset-y-2 left-[9px] w-0.5 origin-top bg-linear-to-b from-eng to-tal" />
        {items.map((x) => (
          <li key={x.t} className="relative">
            <span aria-hidden="true" className="absolute top-6 -left-9 size-5 rounded-full border-4 bg-bg" style={{ borderColor: x.c }} />
            <Reveal>
              <div className={x.c === N ? "rounded-[28px] border border-dashed border-line p-6" : "panel p-6 transition-transform duration-300 hover:translate-x-2 hover:scale-[1.02]"}>
                <p className="text-sm font-semibold" style={{ color: x.c }}>{x.when}</p>
                <h3 className="mt-1 text-xl font-bold">{x.t}</h3>
                {x.at && <p className="text-sm">{x.at}</p>}
                {x.d && <p className="mt-2 text-sm text-muted">{x.d}</p>}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
