"use client";

import { motion, useInView } from "motion/react";
import { useReducedMotionSafe } from "./useReducedMotionSafe";
import { useEffect, useRef, useState } from "react";
import { Section } from "./Section";
import { PANEL_BG } from "./Templates";

/* eslint-disable @next/next/no-img-element */

const EASE = [0.32, 0.72, 0, 1] as const;
const CHIPS = [
  { label: "Windows", w: 103, bg: "linear-gradient(180deg,#ffebdd,#ffd3b8)" },
  { label: "Mac", w: 70, bg: "linear-gradient(180deg,#ffe3ec,#fbc7d9)" },
  { label: "Chromebook", w: 128, bg: "linear-gradient(180deg,#fff3cf,#fbe29a)" },
];
// avatar art includes its shadow, so each sits a little up and left of the drawn circle
const AVATARS = [
  { src: "top", x: 306, y: 432.5, size: 70, delay: 0.7 },
  { src: "left", x: 81, y: 510.5, size: 74, delay: 0.85 },
  { src: "right", x: 472, y: 533.5, size: 67.5, delay: 1 },
];
const BUBBLES = [
  [307, 541, 10], [173, 531, 7], [531, 541, 11], [501, 505, 14], [455, 427, 10], [387, 547, 18],
  [343, 415, 14], [265, 553, 8], [197, 405, 9], [131, 547, 12], [39, 547, 10], [5, 409, 16],
];

/** The 648 x 608 illustration: browser, phone, share bar and viewers. */
function Scene() {
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { once: true, amount: 0.35 });
  const live = useInView(box, { amount: 0.35 });
  const reduce = useReducedMotionSafe();
  const on = live && !reduce;
  const [k, setK] = useState(1);
  useEffect(() => {
    const el = box.current!;
    const ro = new ResizeObserver(() => setK(el.clientWidth / 648));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const enter = (delay: number, y = 24) => ({
    initial: reduce ? false : { opacity: 0, y },
    animate: seen || reduce ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.7, ease: EASE, delay },
  });
  const drift = (dy: number, duration: number, delay = 0) => ({
    animate: on ? { y: [0, -dy, 0] } : { y: 0 },
    transition: { duration, delay, repeat: Infinity, ease: "easeInOut" as const },
  });

  return (
    <div ref={box} aria-hidden className="relative aspect-[648/608] w-full overflow-hidden rounded-[13px] border border-[#e6e7ec] lg:rounded-[24px]">
      <div className="absolute left-0 top-0 h-[608px] w-[648px]" style={{ transformOrigin: "0 0", transform: `scale(${k})`, background: PANEL_BG }}>
        <motion.div {...enter(0.2, 30)}>
          <motion.div className="absolute h-[88px] w-[458px] rounded-[24px] border border-[#e6e9f2] bg-white/40" style={{ left: 86, top: 73 }} {...drift(5, 5, 0.3)} />
        </motion.div>
        <motion.div {...enter(0.12, 30)}>
          <motion.div className="absolute h-[88px] w-[515px] rounded-[24px] border border-[#e6e9f2] bg-white/70" style={{ left: 58, top: 88 }} {...drift(3, 5)} />
        </motion.div>
        <motion.img src="/present/browser.webp" alt="" width={572} height={431} loading="lazy" className="absolute" style={{ left: 29, top: 103 }} {...enter(0)} />

        <motion.div className="absolute" style={{ left: 488, top: 203 }} {...enter(0.3, 40)}>
          <motion.img src="/present/phone.webp" alt="" width={150} height={301} loading="lazy" className="block max-w-none" {...drift(7, 5.6, 0.4)} />
        </motion.div>

        {on &&
          BUBBLES.map(([x, y, d], i) => (
            <motion.span
              key={i}
              className="absolute rounded-full border border-white bg-white/25"
              style={{ left: x, top: y, width: d, height: d }}
              initial={{ opacity: 0 }}
              animate={{ y: [10, -34], opacity: [0, 0.9, 0] }}
              transition={{ duration: 3.6 + (i % 4) * 0.7, repeat: Infinity, delay: (i * 0.43) % 3, ease: "easeOut" }}
            />
          ))}

        {/* share bar */}
        <motion.div {...enter(0.45)}>
          <div className="absolute h-[74px] w-[434px] rounded-full border border-white bg-white/75 shadow-[0_16px_34px_-12px_rgba(50,50,110,0.22)]" style={{ left: 124, top: 475 }}>
            <span className="absolute flex size-11 items-center justify-center rounded-full border border-[#eaeaf0] bg-white shadow-[0_3px_8px_rgba(40,40,90,0.08)]" style={{ left: 21, top: 14 }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1d1d23" strokeWidth="2" strokeLinecap="round">
                <path d="M10 13a4.5 4.5 0 0 0 6.4.4l3-3A4.5 4.5 0 0 0 13 4l-1.6 1.6M14 11a4.5 4.5 0 0 0-6.400-.4l-3 3A4.500 4.500 0 0 0 11 20l1.600-1.600" />
              </svg>
            </span>
            <span className="absolute h-[25px] w-[209px] rounded-full bg-[linear-gradient(180deg,#e4e5ec,#eef0f5)]" style={{ left: 75, top: 24 }} />
            <motion.span
              className="absolute flex h-[49px] w-[123px] items-center justify-center gap-[10px] rounded-full border border-[#5a52d8] bg-[linear-gradient(180deg,#8a83f6,#5148d2)] text-[18px] font-medium text-white shadow-[0_8px_18px_-6px_rgba(81,72,210,0.6)]"
              style={{ left: 295, top: 12 }}
              animate={on ? { scale: [1, 1, 0.93, 1, 1] } : { scale: 1 }}
              transition={{ duration: 3.4, times: [0, 0.72, 0.77, 0.84, 1], repeat: Infinity }}
            >
              <svg width="10" height="11" viewBox="0 0 10 11" fill="currentColor">
                <path d="M1 1.1c0-.7.7-1 1.3-.7l7 4.3c.5.3.5 1.1 0 1.400l-7 4.300C1.700 10.800 1 10.400 1 9.800z" />
              </svg>
              Present
            </motion.span>
          </div>
        </motion.div>

        {AVATARS.map((a) => (
          <motion.div
            key={a.src}
            className="absolute"
            style={{ left: a.x, top: a.y }}
            initial={reduce ? false : { opacity: 0, scale: 0.4 }}
            animate={seen || reduce ? { opacity: 1, scale: 1 } : undefined}
            transition={{ type: "spring", stiffness: 300, damping: 18, delay: a.delay }}
          >
            <motion.img src={`/present/avatar-${a.src}.png`} alt="" width={a.size} height={a.size} loading="lazy" className="block max-w-none" {...drift(5, 4.2, a.delay)} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function PresentOnline() {
  return (
    <Section id="present-online">
      <div className="grid grid-cols-1 pb-7 pt-10 lg:grid-cols-[minmax(0,516fr)_minmax(0,648fr)] lg:items-center lg:gap-x-[clamp(32px,4.2vw,60px)] lg:px-[clamp(24px,2.8vw,40px)] lg:py-6">
        <div className="px-4 lg:px-0">
          <p className="kicker">[06]&nbsp;&nbsp;Present online</p>
          <h2 className="h2 mt-[14px] lg:mt-9">Present your slides online, from any device</h2>
          <p className="mt-3 text-[15px] leading-[23px] text-[#6b6b76] lg:mt-4 lg:text-[18px] lg:leading-[27px]">
            Present your slide deck or slide show full screen from any browser on Windows, Mac or Chromebook. Because your slides online are saved to your account, you can practice on your laptop, make last-minute changes on your phone, and present from whichever device is in the room. Prefer to present offline? Download a PowerPoint or PDF copy first.
          </p>
          <ul className="mt-[18px] flex gap-3 lg:mt-8">
            {CHIPS.map((c) => (
              <li key={c.label} className="flex h-[41px] items-center justify-center rounded-full border border-white text-[14.5px] font-medium text-[#3a2a22] shadow-[0_3px_8px_rgba(60,40,30,0.07)]" style={{ width: c.w, background: c.bg }}>
                {c.label}
              </li>
            ))}
          </ul>
        </div>
        <div className="px-[10px] pt-6 lg:p-0">
          <Scene />
        </div>
      </div>
    </Section>
  );
}
