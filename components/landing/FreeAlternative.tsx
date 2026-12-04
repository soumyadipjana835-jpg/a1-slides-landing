"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useReducedMotionSafe } from "./useReducedMotionSafe";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Section } from "./Section";

/* eslint-disable @next/next/no-img-element */

const EASE = [0.32, 0.72, 0, 1] as const;
const STAGE_W = 294; // card art is drawn at 294 x 200 and scaled to the card

/** The three soft colour pools behind each card. */
const wash = (a: string, b: string, c: string) =>
  `radial-gradient(50% 50% at 8% 20%, ${a}bf 0%, ${a}00 100%), radial-gradient(45% 45% at 97% 30%, ${b}a6 0%, ${b}00 100%), radial-gradient(45% 45% at 50% 102%, ${c}66 0%, ${c}00 100%), #f5f4f3`;

function Float({ on, dy, dur, children }: { on: boolean; dy: number; dur: number; children: ReactNode }) {
  return (
    <motion.div className="absolute inset-0" animate={on ? { y: [0, -dy, 0] } : { y: 0 }} transition={{ duration: dur, repeat: Infinity, ease: "easeInOut" }}>
      {children}
    </motion.div>
  );
}

function Coin({ on }: { on: boolean }) {
  return (
    <Float on={on} dy={5} dur={4.6}>
      <div className="absolute size-[174px]" style={{ left: 60, top: 23 }}>
        <img src="/alt/coin.webp" alt="" width={174} height={174} loading="lazy" className="block size-full" />
        {/* a glint that crosses the coin now and then */}
        {on && (
          <div aria-hidden className="absolute inset-0 overflow-hidden" style={{ WebkitMaskImage: "url(/alt/coin.webp)", maskImage: "url(/alt/coin.webp)", WebkitMaskSize: "100% 100%", maskSize: "100% 100%" }}>
            <motion.div className="absolute -top-8 h-[240px] w-[46px] rotate-[24deg] bg-[linear-gradient(90deg,transparent,rgb(255_255_255/.85),transparent)]" initial={{ x: -90 }} animate={{ x: 250 }} transition={{ duration: 1.3, ease: "easeInOut", repeat: Infinity, repeatDelay: 2.8 }} />
          </div>
        )}
      </div>
    </Float>
  );
}

function Files({ on }: { on: boolean }) {
  const layer = "absolute h-[58px] rounded-[13px] border border-[#e6e6ee]";
  const lift = (dy: number, delay: number) => ({ animate: on ? { y: [0, -dy, 0] } : { y: 0 }, transition: { duration: 4.4, repeat: Infinity, ease: "easeInOut" as const, delay } });
  return (
    <>
      <motion.div className={`${layer} bg-[#eeedf3]`} style={{ left: 39, top: 60, width: 215 }} {...lift(7, 0)} />
      <motion.div className={`${layer} bg-[#f8f7fb]`} style={{ left: 25.5, top: 77, width: 243 }} {...lift(4, 0.12)} />
      <motion.div className={`${layer} bg-white shadow-[0_10px_22px_-6px_rgba(40,35,80,0.16)]`} style={{ left: 12, top: 94, width: 271 }} {...lift(2, 0.24)}>
        <img src="/alt/ppt.png" alt="" width={33} height={40} loading="lazy" className="absolute" style={{ left: 18.5, top: 8 }} />
        <p className="absolute whitespace-nowrap text-[14px] font-semibold leading-[18px] text-[#1d1d23]" style={{ left: 62, top: 11 }}>Q3-board-update.pptx</p>
        <p className="absolute whitespace-nowrap text-[13px] leading-[16px] text-[#7d7d86]" style={{ left: 62, top: 29 }}>Presentation · 4.2 MB</p>
        <svg className="absolute" style={{ left: 236, top: 23 }} width="11" height="11" viewBox="0 0 11 11" stroke="#7d7d86" strokeWidth="1.3" strokeLinecap="round" aria-hidden>
          <path d="M1.5 1.5l8 8M9.5 1.5l-8 8" />
        </svg>
      </motion.div>
    </>
  );
}

function Devices({ on }: { on: boolean }) {
  return (
    <Float on={on} dy={4} dur={5.4}>
      <img src="/alt/devices.webp" alt="" width={294} height={218} loading="lazy" className="absolute left-0 top-0" />
    </Float>
  );
}

const PROMPTS = ["Make a 10-slide pitch deck", "Add a market size slide", "Summarise my Q3 report", "Turn notes into slides"];

function Generating({ on }: { on: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => setN((v) => v + 1), 2400);
    return () => clearInterval(id);
  }, [on]);
  // two prompts waiting above the box; each tick the lower one goes in and a new one arrives on top
  const queue = [n + 1, n].map((i) => ({ i, text: PROMPTS[i % PROMPTS.length] }));
  return (
    <>
      <AnimatePresence initial={false}>
        {queue.map((q, row) => (
          <motion.p
            key={q.i}
            className="absolute h-8 whitespace-nowrap rounded-full bg-white/60 px-4 text-[13px] leading-8 text-[#aca7c6] shadow-[0_4px_14px_rgba(80,70,160,0.08)]"
            style={{ width: 330 }}
            initial={{ opacity: 0, left: 150, top: -8 }}
            animate={{ opacity: row ? 1 : 0.85, left: row ? 84 : 118, top: row ? 60 : 22 }}
            exit={{ opacity: 0, top: 104, left: 66, transition: { duration: 0.35 } }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            {q.text}
          </motion.p>
        ))}
      </AnimatePresence>
      <div className="absolute rounded-full border border-white/80" style={{ left: 45, top: 98, width: 336, height: 60 }} />
      <div className="absolute rounded-full bg-[linear-gradient(180deg,#fff,#eef0ff)] shadow-[0_12px_26px_-8px_rgba(70,80,220,0.28)] ring-1 ring-inset ring-[#a9b4f5]" style={{ left: 48, top: 101, width: 330, height: 54 }}>
        <motion.img src="/alt/sparkle.png" alt="" width={32} height={32} loading="lazy" className="absolute" style={{ left: 15, top: 11 }} animate={on ? { scale: [1, 1.14, 1], rotate: [0, 8, 0] } : undefined} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }} />
        <span className="absolute h-[26px] w-px bg-[#c9d0f5]" style={{ left: 56, top: 14 }} />
        <p className="absolute whitespace-nowrap text-[15px] leading-5 text-[#9e9cbd]" style={{ left: 70, top: 17 }}>
          <motion.span animate={on ? { opacity: [1, 0.45, 1] } : undefined} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}>
            Generating slides…
          </motion.span>
        </p>
      </div>
      <motion.img src="/alt/cursor.png" alt="" width={30} height={33} loading="lazy" className="absolute" style={{ left: 54, top: 170 }} animate={on ? { x: [0, 7, 0], y: [0, -5, 0] } : undefined} transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }} />
    </>
  );
}

/** Figma's dot grid: 2px squares every 20px, fading out row by row. */
function Dots() {
  return (
    <svg width="294" height="200" viewBox="0 0 294 200" fill="rgb(142 146 156)" className="absolute left-0 top-0">
      {Array.from({ length: 8 }, (_, row) => (
        <g key={row} fillOpacity={0.3 * (1 - row / 7.5)}>
          {Array.from({ length: 14 }, (_, col) => (
            <rect key={col} x={17 + col * 20} y={10 + row * 20} width="2" height="2" />
          ))}
        </g>
      ))}
    </svg>
  );
}

const CARDS = [
  { title: "Free to start, with no PowerPoint license needed", Art: Coin, bg: wash("#e9a9bc", "#ebcb9c", "#f2c9b0"), dots: true },
  { title: "Opens and saves real .pptx files", Art: Files, bg: wash("#ebcf91", "#edb9a0", "#f0d9b0"), dots: true },
  { title: "Works in any browser, on any device", Art: Devices, bg: wash("#a8d8c0", "#c4e3d3", "#b9dce6"), dots: true },
  { title: "A free slide deck maker for presentations and slideshows alike", Art: Generating, bg: wash("#bdaeea", "#c9b8f0", "#abc4ee"), dots: false },
];

function Card({ title, Art, bg, dots }: (typeof CARDS)[number]) {
  const ref = useRef<HTMLLIElement>(null);
  const live = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotionSafe();
  const [k, setK] = useState(1);
  useEffect(() => {
    const el = ref.current!;
    const ro = new ResizeObserver(() => setK(el.clientWidth / STAGE_W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <li ref={ref} className="relative min-h-[190px] overflow-hidden rounded-[11px] lg:aspect-[294/320] lg:rounded-[20px]" style={{ background: bg }}>
      <div aria-hidden className="absolute left-0 top-0 h-[200px] w-[294px]" style={{ transformOrigin: "0 0", transform: `scale(${k})` }}>
        {dots && <Dots />}
        <Art on={live && !reduce} />
      </div>
      <h3 className="relative px-3 pb-4 pt-[124px] text-[13px] font-medium leading-[18px] text-[#0b0b14] lg:absolute lg:inset-x-0 lg:top-[66.2%] lg:max-w-none lg:px-[8.2%] lg:pb-0 lg:pt-0 lg:text-[clamp(13px,1.39vw,20px)] lg:leading-[1.3]">{title}</h3>
    </li>
  );
}

export function FreeAlternative() {
  return (
    <Section id="free-alternative">
      <header className="px-4 pb-8 pt-10 lg:px-10 lg:pb-0 lg:pt-16">
        <p className="kicker">[05]&nbsp;&nbsp;Free PowerPoint alternative</p>
        <h2 className="h2 mt-[14px] lg:mt-9 lg:max-w-[720px]">A free alternative to PowerPoint and Google Slides</h2>
        <p className="mt-3 text-[15px] leading-[23px] text-[#6b6b76] lg:mt-4 lg:max-w-[860px] lg:text-[18px] lg:leading-[27px]">
          Looking for presentation software that&apos;s free, works in your browser and still gives you real PowerPoint files? Compared with other presentation websites, A1 Office gives you a standard .pptx file you can download at any time, so it works as a free PowerPoint alternative and a Google Slides alternative at the same time
        </p>
      </header>
      <ul className="grid grid-cols-2 gap-[10px] split split-mob border-t border-(--grid-line) px-[10px] py-4 lg:grid-cols-4 lg:gap-4 lg:border-0 lg:px-10 lg:pb-16 lg:pt-10">
        {CARDS.map((c) => (
          <Card key={c.title} {...c} />
        ))}
      </ul>
    </Section>
  );
}
