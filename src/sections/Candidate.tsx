import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Section, Tilt } from "../components/ui";
import { chat } from "../data/candidateChat";

export default function Candidate() {
  const [picks, setPicks] = useState<number[]>([]);
  const step = picks.length;
  const done = step === chat.length;
  const log = useRef<HTMLDivElement>(null);
  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" }); }, [step]);

  const Bubble = ({ mine, children }: { mine?: boolean; children: string }) => (
    <motion.p initial={{ opacity: 0, y: 12, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }}
      className={`max-w-[85%] rounded-3xl px-4 py-2.5 text-sm ${mine ? "ml-auto rounded-br-md bg-btn text-white" : "rounded-bl-md border border-line bg-surface"}`}>
      <span className="sr-only">{mine ? "You: " : "Hema: "}</span>{children}
    </motion.p>
  );

  return (
    <Section id="candidate" title="Be the candidate." intro="Reply as an applicant and see how I'd keep you informed, from first message to joining.">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_380px]">
        <Tilt className="order-2 p-7 lg:order-1">
          <ol className="space-y-4">
            {chat.map((c, i) => (
              <li key={c.stage} aria-current={i === step ? "step" : undefined} className={`flex items-center gap-4 ${i > step ? "text-muted" : ""}`}>
                <span className={`grid size-10 shrink-0 place-items-center rounded-full border font-semibold ${i < step ? "border-tal bg-tal text-bg" : i === step ? "border-btn bg-btn text-white" : "border-line"}`}>{i + 1}</span>
                <span className="font-display text-xl font-bold md:text-2xl">{c.stage}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-xs text-muted">A simulation with sample messages. No real candidates or roles, and nothing you tap is sent or saved.</p>
        </Tilt>
        {/* Phone */}
        <div className="order-1 mx-auto w-full max-w-[380px] rounded-[52px] border border-line bg-[#05060d] p-2.5 shadow-[0_50px_90px_-30px_var(--btn)] lg:order-2">
          <div className="flex h-[600px] flex-col overflow-hidden rounded-[42px] bg-bg">
            <div className="border-b border-line px-5 pt-3 pb-3 text-center">
              <div aria-hidden="true" className="mx-auto mb-3 h-6 w-24 rounded-full bg-[#05060d]" />
              <p className="font-display font-bold">Hema Lakshmi R</p>
              <p className="text-xs text-muted">Talent Acquisition</p>
            </div>
            <div ref={log} role="log" aria-label="Sample conversation" className="flex-1 space-y-3 overflow-y-auto p-4">
              {chat.slice(0, step + 1).map((c, i) => (
                <div key={c.stage} className="space-y-3">
                  <p className="text-center text-xs text-muted">{c.stage}</p>
                  <Bubble>{c.from}</Bubble>
                  {i < step && <><Bubble mine>{c.replies[picks[i]]}</Bubble><Bubble>{c.answers[picks[i]]}</Bubble></>}
                </div>
              ))}
            </div>
            <div className="min-h-32 space-y-2 border-t border-line p-4">
              <AnimatePresence mode="wait">
                <motion.div key={step} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
                  {done
                    ? <button className="btn w-full" onClick={() => setPicks([])}><RotateCcw size={16} />Start again</button>
                    : chat[step].replies.map((r, k) => <button key={r} className="btn w-full !text-sm" onClick={() => setPicks([...picks, k])}>{r}</button>)}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
