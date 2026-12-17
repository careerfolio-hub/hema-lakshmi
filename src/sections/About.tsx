import { Code2, Users } from "lucide-react";
import { Reveal, Section, Tilt } from "../components/ui";

const cards = [
  { title: "The Engineer", Icon: Code2, c: "var(--eng)", when: "Senior Software Engineer, IBS Software, 2017–2020",
    story: "I built travel-domain web interfaces and worked through requirements with Japanese clients. I learned what it takes to turn a need into working software.",
    items: ["Software development", "Java and Spring Boot", "Frontend development", "Agile collaboration", "Technical problem-solving"] },
  { title: "The Talent Partner", Icon: Users, c: "var(--tal)", when: "Talent Acquisition Executive, K12 Techno Services, 2025–present",
    story: "Today I work on the people side of the same problem: understanding what a team needs, finding who fits, and keeping everyone informed until joining.",
    items: ["Technical and non-technical hiring", "Candidate sourcing", "Stakeholder collaboration", "Hiring pipeline management", "Candidate engagement"] },
];

export default function About() {
  return (
    <Section id="about" title="Where Technology Meets Talent.">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <Reveal className="space-y-4 text-muted">
          <p className="font-display text-2xl leading-snug text-text">I started out writing software. Now I help find the people who build it.</p>
          <p>After a B.Tech in Electronics and Communication and an MBA in Human Resource Management, I spent time as a software engineer before moving fully into talent acquisition.</p>
          <p>That experience changes how I hire for technical roles. I can read a requirement knowing what Java, Spring Boot or frontend work involves, ask hiring managers sharper questions, and describe the role to candidates in terms they recognise.</p>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {cards.map(({ title, Icon, c, when, story, items }, i) => (
            <Reveal key={title} delay={i * 0.1}>
              <Tilt className="h-full p-6" style={{ "--c": c } as React.CSSProperties}>
                <span className="grid size-14 place-items-center rounded-2xl" style={{ background: `linear-gradient(145deg,${c},transparent 160%)`, transform: "translateZ(40px)", boxShadow: `0 14px 30px -10px ${c}` }}><Icon className="text-bg" aria-hidden="true" /></span>
                <h3 className="mt-4 text-2xl font-bold">{title}</h3>
                <p className="mt-1 text-sm text-muted">{when}</p>
                <p className="mt-4">{story}</p>
                <ul className="mt-5 flex flex-wrap gap-2">{items.map((t) => <li key={t} className="tag">{t}</li>)}</ul>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
