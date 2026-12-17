import { BarChart3, Code2, Heart, Network } from "lucide-react";
import { Reveal, Section, Tilt } from "../components/ui";

const why = [
  { Icon: Code2, t: "Technical Understanding", d: "I can understand software technologies and technical job requirements because of my software engineering background.", proof: "Senior Software Engineer at IBS Software" },
  { Icon: BarChart3, t: "Data-Driven Recruitment", d: "I track hiring progress and focus on measurable outcomes.", proof: "95% of hiring targets achieved" },
  { Icon: Heart, t: "Candidate-Centric Mindset", d: "I understand that recruitment is not just about filling positions; it is about creating a positive candidate experience.", proof: "90% offer-to-joining ratio" },
  { Icon: Network, t: "Stakeholder Collaboration", d: "I have experience working with cross-functional teams and international clients.", proof: "Worked directly with Japanese clients" },
];

export default function Why() {
  return (
    <Section id="why" title="What Makes My Approach Different?" intro="For product companies hiring people who build.">
      <div className="grid gap-5 md:grid-cols-6">
        {why.map(({ Icon, t, d, proof }, i) => (
          <Reveal key={t} delay={(i % 2) * 0.1} className={i === 0 || i === 3 ? "md:col-span-4" : "md:col-span-2"}>
            <Tilt className="flex h-full min-h-72 flex-col overflow-hidden p-8">
              <Icon aria-hidden="true" size={150} strokeWidth={0.7} className={`absolute -top-6 -right-6 opacity-25 ${i % 2 ? "text-tal" : "text-eng"}`} />
              <h3 className="relative mt-auto max-w-sm pt-20 text-3xl font-bold">{t}</h3>
              <p className="relative mt-3 text-muted">{d}</p>
              <p className="relative mt-4 font-semibold text-tal">{proof}</p>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
