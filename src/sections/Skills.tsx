import { Code2, MessagesSquare, Users, Wrench } from "lucide-react";
import { Reveal, Section, Tilt } from "../components/ui";

const groups = [
  { t: "Talent Acquisition", Icon: Users, c: "var(--tal)", s: ["Technical Recruitment", "Non-Technical Recruitment", "Candidate Sourcing", "Candidate Engagement", "Screening and Shortlisting", "Job Description Development", "Interview Scheduling", "Recruitment Coordination", "Hiring Compliance"] },
  { t: "Recruitment Technology", Icon: Wrench, c: "var(--tal)", s: ["LinkedIn", "Naukri", "Darwinbox", "HRMS", "Applicant Tracking Systems", "Microsoft Excel"] },
  { t: "Technical Knowledge", Icon: Code2, c: "var(--eng)", s: ["Java", "Spring Boot", "JavaScript", "HTML5", "CSS3", "Bootstrap", "Thymeleaf", "Responsive Web Development", "Agile Methodology"] },
  { t: "Communication and Collaboration", Icon: MessagesSquare, c: "var(--eng)", s: ["Stakeholder Management", "Client Communication", "Analytical Thinking", "Documentation", "Cross-Cultural Collaboration"] },
];

export default function Skills() {
  return (
    <Section id="skills" title="Tools and skills">
      <div className="grid gap-5 md:grid-cols-2">
        {groups.map(({ t, Icon, c, s }) => (
          <Reveal key={t}>
            <Tilt className="h-full p-7" style={{ "--c": c } as React.CSSProperties}>
              <h3 className="flex items-center gap-4 text-2xl font-bold"><span className="grid size-12 shrink-0 place-items-center rounded-2xl" style={{ background: c, boxShadow: `0 14px 28px -10px ${c}` }}><Icon className="text-bg" aria-hidden="true" /></span>{t}</h3>
              <ul className="mt-6 flex flex-wrap gap-2">{s.map((x) => <li key={x} className="tag">{x}</li>)}</ul>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
