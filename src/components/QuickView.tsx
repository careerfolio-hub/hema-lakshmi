import { Check, Copy, X, Zap } from "lucide-react";
import { useRef, useState } from "react";
import { profile } from "../data/profile";

/** One-screen summary in a native dialog (focus trap and Escape come free). */
export default function QuickView({ className = "", label = "30-second view" }: { className?: string; label?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);
  const stats = [[`${profile.daysBefore}→${profile.daysAfter}`, "days to recruit"], ["150+", "positions closed"], ["95%", "of hiring targets"], ["90%", "offer-to-joining"]];
  const facts = [
    ["Now", "Talent Acquisition Executive, K12 Techno Services, since Dec 2025"],
    ["Before", "Senior Software Engineer, IBS Software, 2017–2020"],
    ["Hires for", "Technical and non-technical roles"],
    ["Tech", "Java, Spring Boot, JavaScript, HTML5, CSS3"],
    ["Tools", "LinkedIn, Naukri, Darwinbox, HRMS, ATS, Excel"],
    ["Education", "MBA in HR; B.Tech in Electronics and Communication"],
  ];
  return (
    <>
      <button className={`btn ${className}`} onClick={() => ref.current?.showModal()}><Zap size={16} aria-hidden="true" />{label}</button>
      <dialog ref={ref} aria-label="30-second summary" onClick={(e) => e.target === ref.current && ref.current.close()}
        className="panel m-auto max-h-[92svh] w-[min(94vw,640px)] overflow-y-auto !bg-surface text-left text-base font-normal text-text backdrop:bg-black/60 backdrop:backdrop-blur-md" style={{ position: "fixed" }}>
        <div className="p-5 sm:p-8">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-display text-2xl font-bold sm:text-3xl">{profile.name}</p>
              <p className="text-sm text-tal">{profile.title}</p>
            </div>
            <button onClick={() => ref.current?.close()} aria-label="Close" className="grid size-11 shrink-0 place-items-center rounded-full border border-line"><X size={18} /></button>
          </div>
          <ul className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {stats.map(([v, l]) => <li key={l} className="rounded-2xl border border-line p-3"><span className="block font-display text-2xl font-bold">{v}</span><span className="text-xs text-muted">{l}</span></li>)}
          </ul>
          <dl className="mt-5 text-sm">
            {facts.map(([k, v]) => <div key={k} className="grid grid-cols-[84px_1fr] gap-3 border-t border-line py-2.5"><dt className="text-muted">{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <div className="mt-4 border-t border-line pt-4">
            <p className="font-semibold break-all">{profile.email}</p>
            <p className="font-semibold">{profile.phone}</p>
            <button className="btn btn-primary mt-3 w-full" onClick={() => navigator.clipboard?.writeText(profile.email).then(() => setCopied(true), () => {})}>
              {copied ? <Check size={16} /> : <Copy size={16} />}{copied ? "Email copied" : "Copy email"}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
