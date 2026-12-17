import { motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { Code2, Mail, Phone, RotateCw, Users } from "lucide-react";
import { useState } from "react";
import { profile } from "../data/profile";

// Drop src/assets/profile.(jpg|jpeg|png|webp) in and it appears on the badge. No code change needed.
const photo = Object.values(import.meta.glob("../assets/profile.{jpg,jpeg,png,webp}", { eager: true, query: "?url", import: "default" }))[0] as string | undefined;

const face = "absolute inset-0 flex flex-col overflow-hidden rounded-[32px] border border-white/25 bg-[#111735] text-white [backface-visibility:hidden]";

/** A recruiter's ID badge on a lanyard: drag to swing it, tap to flip it. */
export default function Badge() {
  const [back, setBack] = useState(false);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const swing = useTransform(x, [-160, 160], [16, -16]);
  return (
    <div className="relative mx-auto flex w-[300px] flex-col items-center">
      <motion.div className="flex origin-top flex-col items-center" animate={reduce ? undefined : { rotate: [1.8, -1.8, 1.8] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
        <motion.div drag={!reduce} dragSnapToOrigin dragElastic={0.4} dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
          style={{ x, rotate: swing, transformOrigin: "50% -90px" }} className="flex cursor-grab touch-pan-y flex-col items-center active:cursor-grabbing">
          {/* Lanyard and clip */}
          <svg aria-hidden="true" width="150" height="92" viewBox="0 0 150 92" className="overflow-visible">
            <path d="M8 -30 L75 72" stroke="var(--eng)" strokeWidth="14" />
            <path d="M142 -30 L75 72" stroke="var(--tal)" strokeWidth="14" />
            <rect x="60" y="66" width="30" height="30" rx="8" fill="#c9cde0" />
            <rect x="66" y="78" width="18" height="5" rx="2.5" fill="#4b5275" />
          </svg>
          <motion.div onTap={() => setBack((b) => !b)} className="relative -mt-1 h-[420px] w-[300px] [transform-style:preserve-3d]"
            style={{ transformPerspective: 1100 }} animate={{ rotateY: back ? 180 : 0 }} transition={{ type: "spring", stiffness: 120, damping: 15 }}>
            {/* Front */}
            <div aria-hidden={back} className={face} style={{ boxShadow: "0 40px 70px -30px var(--btn), inset 0 1px 0 rgba(255,255,255,.3)" }}>
              <div className="relative h-[290px] shrink-0 bg-linear-to-br from-[#7452f5] to-[#10766d]">
                {photo
                  ? <img src={photo} alt={profile.name} draggable={false} className="size-full object-cover object-top" />
                  : <span aria-hidden="true" className="grid size-full place-items-center font-display text-8xl font-bold">HL</span>}
                <span aria-hidden="true" className="absolute inset-x-0 top-3 mx-auto h-2.5 w-16 rounded-full bg-black/35" />
              </div>
              <div className="flex flex-1 flex-col justify-center px-6 text-left">
                <p className="font-display text-2xl font-bold">{profile.name}</p>
                <p className="text-sm text-[#7fe8da]">Technical Recruiter</p>
                <p className="mt-1 text-xs text-white/65">Talent Acquisition. Former Software Engineer.</p>
              </div>
            </div>
            {/* Back */}
            <div aria-hidden={!back} className={`${face} justify-between p-7 text-left [transform:rotateY(180deg)]`}>
              <p className="mt-4 font-display text-3xl leading-tight font-bold">I read the role like an engineer and the candidate like a partner.</p>
              <ul className="space-y-3 text-sm">
                <li className="flex gap-3"><Code2 size={18} className="shrink-0 text-[#b9a5ff]" />Java, Spring Boot, frontend</li>
                <li className="flex gap-3"><Users size={18} className="shrink-0 text-[#7fe8da]" />Sourcing to joining</li>
                <li className="flex gap-3 break-all"><Mail size={18} className="shrink-0" />{profile.email}</li>
                <li className="flex gap-3"><Phone size={18} className="shrink-0" />{profile.phone}</li>
              </ul>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
      <button className="btn mt-5 !min-h-10 !text-sm" onClick={() => setBack(!back)}><RotateCw size={15} aria-hidden="true" />Flip badge</button>
    </div>
  );
}
