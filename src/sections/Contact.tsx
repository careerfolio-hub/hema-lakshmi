import { Check, Copy, Download, ExternalLink, Mail, Phone } from "lucide-react";
import { useState } from "react";
import { profile } from "../data/profile";

function CopyLine({ href, value, Icon }: { href: string; value: string; Icon: typeof Mail }) {
  const [msg, setMsg] = useState("");
  const copy = () => navigator.clipboard?.writeText(value).then(() => setMsg("Copied"), () => setMsg("Select the text to copy"));
  return (
    <p className="flex flex-wrap items-center justify-center gap-2">
      <Icon size={18} className="text-tal" aria-hidden="true" />
      <a href={href} className="font-semibold break-all underline-offset-4 hover:underline">{value}</a>
      <button onClick={copy} className="grid size-11 place-items-center rounded-full border border-line" aria-label={`Copy ${value}`}>{msg === "Copied" ? <Check size={16} /> : <Copy size={16} />}</button>
      <span role="status" className="text-sm text-muted">{msg}</span>
    </p>
  );
}

export default function Contact() {
  const { email, phone, linkedinUrl, resumeUrl } = profile;
  return (
    <section id="contact" tabIndex={-1} className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-10 outline-none sm:px-8">
      <div className="panel overflow-hidden !rounded-[40px] px-5 py-20 text-center md:py-32">
        <div aria-hidden="true" className="orb -top-40 left-1/4 size-96 bg-eng" /><div aria-hidden="true" className="orb -bottom-48 right-1/5 size-96 bg-tal" />
        <div className="relative">
        <h2 className="shine mx-auto max-w-4xl text-5xl font-bold md:text-8xl">Let's Build Better Teams Together.</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-muted">Looking forward to connecting with people, teams, and organizations that believe great talent creates great products.</p>
        <div className="mt-8 space-y-3">
          <CopyLine href={`mailto:${email}`} value={email} Icon={Mail} />
          <CopyLine href={`tel:${phone.replace(/\s/g, "")}`} value={phone} Icon={Phone} />
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a className="btn btn-primary" href={`mailto:${email}`}><Mail size={18} />Email Me</a>
          {linkedinUrl
            ? <a className="btn" href={linkedinUrl} target="_blank" rel="noreferrer"><ExternalLink size={18} />Connect on LinkedIn</a>
            : <button className="btn" disabled><ExternalLink size={18} />LinkedIn link to be added</button>}
          {resumeUrl
            ? <a className="btn" href={resumeUrl} download><Download size={18} />Download resume</a>
            : <button className="btn" disabled><Download size={18} />Resume to be added</button>}
        </div>
        </div>
      </div>
      <footer className="pt-8 text-center text-sm text-muted">{profile.name}. Technical Recruiter and Talent Acquisition Professional.</footer>
    </section>
  );
}
