import { motion, useScroll } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import QuickView from "./QuickView";
import { goTo } from "./ui";

const links = [["about", "About"], ["impact", "Impact"], ["cases", "Case studies"], ["playbook", "Playbook"], ["technical", "Technical DNA"], ["journey", "Journey"], ["contact", "Contact"]];

function initialTheme() {
  try { const t = localStorage.getItem("theme"); if (t === "light" || t === "dark") return t; } catch { /* storage unavailable */ }
  return "dark";
}

export default function Nav() {
  const [theme, setTheme] = useState(initialTheme);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch { /* ignore */ }
  }, [theme]);

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-35% 0px -60% 0px" });
    document.querySelectorAll("section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const item = ([id, label]: string[]) => (
    <li key={id}>
      <a href={`#${id}`} onClick={(e) => { goTo(e, id); setOpen(false); }} aria-current={active === id ? "true" : undefined}
        className={`block rounded-full px-2.5 py-2 text-sm whitespace-nowrap xl:px-3 font-medium ${active === id ? "bg-btn text-white" : "text-muted hover:text-text"}`}>{label}</a>
    </li>
  );

  return (
    <header className="sticky top-0 z-40 px-3 pt-3" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <nav aria-label="Main" className="panel mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 !rounded-full !bg-surface/80 pr-2 pl-5">
        <a href="#top" onClick={(e) => goTo(e, "top")} className="font-display text-base font-bold whitespace-nowrap sm:text-lg">Hema Lakshmi R</a>
        <ul className="hidden items-center lg:flex">{links.map(item)}</ul>
        <div className="flex items-center gap-1">
          <QuickView label="30s view" className="!min-h-9 !px-3 !py-1 !text-sm whitespace-nowrap" />
          <button className="grid size-11 place-items-center rounded-full" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
            {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <button className="grid size-11 place-items-center rounded-full lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      {open && <ul className="panel mx-auto mt-2 grid max-w-5xl gap-1 !bg-surface/95 p-3 lg:hidden">{links.map(item)}</ul>}
      <motion.div aria-hidden="true" style={{ scaleX: scrollYProgress }} className="absolute top-0 left-0 h-0.5 w-full origin-left bg-linear-to-r from-eng to-tal" />
    </header>
  );
}
