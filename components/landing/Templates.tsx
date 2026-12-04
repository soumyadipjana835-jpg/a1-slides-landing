"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useReducedMotionSafe } from "./useReducedMotionSafe";
import { useCallback, useEffect, useRef, useState } from "react";
import { Section } from "./Section";

/* eslint-disable @next/next/no-img-element */

const EASE = [0.32, 0.72, 0, 1] as const;
/** Soft three-colour wash shared by the showcase panels. */
export const PANEL_BG =
  "radial-gradient(75% 75% at 4% 8%, #c9cdea 0%, rgba(201,205,234,0) 100%), radial-gradient(65% 65% at 100% 40%, #cbe4ee 0%, rgba(203,228,238,0) 100%), radial-gradient(70% 70% at 50% 110%, #f7f3ef 0%, rgba(247,243,239,0) 100%), #f2f0f0";
const CATEGORIES = ["All", "Pitch", "Business", "Education", "Report"] as const;
type Category = (typeof CATEGORIES)[number];
// chip boxes inside the 448 x 46 bar, as drawn
const CHIPS = [
  { x: 6, w: 58 },
  { x: 66, w: 75 },
  { x: 143, w: 99 },
  { x: 244, w: 109 },
  { x: 355, w: 87 },
];
// six card slots on the 648 x 608 panel
const SLOTS = [
  [28, 88], [332, 128], [28, 266], [332, 306], [28, 444], [332, 484],
];

const POOL: { src: string; tags: Category[] }[] = [
  { src: "t1", tags: ["Pitch"] },
  { src: "t2", tags: ["Business"] },
  { src: "t3", tags: ["Report"] },
  { src: "t4", tags: ["Education"] },
  { src: "t5", tags: ["Business"] },
  { src: "t6", tags: ["Report"] },
  { src: "conference-talk", tags: ["Pitch", "Education"] },
  { src: "why-now", tags: ["Pitch"] },
  { src: "market-size", tags: ["Business"] },
  { src: "project-timeline", tags: ["Business", "Education"] },
  { src: "kpis-roi", tags: ["Report"] },
  { src: "cost-of-extortion", tags: ["Report", "Education"] },
];
const DESIGNED = ["t1", "t2", "t3", "t4", "t5", "t6"]; // "All", exactly as in Figma

function shuffle<T>(list: T[]) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Six random templates, the chosen category's first. */
function pick(category: Category) {
  if (category === "All") return DESIGNED;
  const mine = shuffle(POOL.filter((t) => t.tags.includes(category)));
  const rest = shuffle(POOL.filter((t) => !t.tags.includes(category)));
  const six = shuffle([...mine, ...rest].slice(0, 6).map((t) => t.src));
  // t6 is only drawn down to where the panel cuts it off, so it always takes the last slot
  const i = six.indexOf("t6");
  if (i >= 0) [six[i], six[5]] = [six[5], six[i]];
  return six;
}

function Showcase() {
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { amount: 0.4 });
  const reduce = useReducedMotionSafe();
  const [k, setK] = useState(1);
  const [state, setState] = useState({ chip: 0, cards: DESIGNED, round: 0 });
  const [finger, setFinger] = useState({ chip: 0, down: false, shown: false }); // the demo pointer
  const chipRef = useRef(0);

  const choose = useCallback((chip: number) => {
    chipRef.current = chip;
    setState((s) => ({ chip, cards: pick(CATEGORIES[chip]), round: s.round + 1 }));
  }, []);

  useEffect(() => {
    const el = box.current!;
    const ro = new ResizeObserver(() => setK(el.clientWidth / 648));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    POOL.forEach((t) => (new Image().src = `/templates/${t.src}.webp`));
  }, [inView]);

  // the loop: a touch glides to the next category, taps it, and new templates appear
  useEffect(() => {
    if (!inView || reduce) return;
    let timers: ReturnType<typeof setTimeout>[] = [];
    const after = (ms: number, fn: () => void) => timers.push(setTimeout(fn, ms));
    const cycle = () => {
      timers = [];
      const next = (chipRef.current + 1) % CATEGORIES.length;
      setFinger({ chip: next, down: false, shown: true }); // glide over
      after(600, () => setFinger((f) => ({ ...f, down: true }))); // press
      after(740, () => choose(next));
      after(840, () => setFinger((f) => ({ ...f, down: false }))); // release
      after(2900, cycle);
    };
    after(1400, cycle);
    return () => {
      timers.forEach(clearTimeout);
      setFinger((f) => ({ ...f, down: false, shown: false }));
    };
  }, [inView, reduce, choose]);

  return (
    <div ref={box} className="relative aspect-[648/608] w-full overflow-hidden rounded-[13px] lg:rounded-[24px]">
      <div
        className="absolute left-0 top-0 h-[608px] w-[648px]"
        style={{ transformOrigin: "0 0", transform: `scale(${k})`, background: PANEL_BG
        }}
      >
        {SLOTS.map(([x, y], i) => (
          <div key={i} className="absolute h-[162px] w-[288px]" style={{ left: x, top: y }}>
            <AnimatePresence initial={false}>
              <motion.img
                key={`${state.round}-${state.cards[i]}`}
                src={`/templates/${state.cards[i]}.webp`}
                alt=""
                loading="lazy"
                draggable={false}
                className="absolute inset-0 size-full rounded-[10px] bg-white object-cover shadow-[0_8px_20px_rgba(15,26,77,0.12)]"
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: EASE, delay: 0.08 + i * 0.05 } }}
                exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.25, delay: i * 0.03 } }}
              />
            </AnimatePresence>
          </div>
        ))}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(180deg,rgb(244_241_240/0)_0%,rgb(244_241_240/.85)_60%,#f4f1f0_100%)]" />

        {/* a demo only: nothing here responds to the visitor */}
        <div aria-hidden className="pointer-events-none absolute select-none h-[46px] w-[448px] rounded-full border border-[#e2e4ee] bg-white/[0.92] shadow-[0_3px_10px_rgba(15,26,77,0.06)]" style={{ left: 28, top: 24 }}>
          <motion.span aria-hidden className="absolute top-[5px] h-[34px] rounded-full bg-[#e6eafe]" initial={false} animate={{ left: CHIPS[state.chip].x - 1, width: CHIPS[state.chip].w }} transition={{ type: "spring", stiffness: 380, damping: 32 }} />
          {CATEGORIES.map((c, i) => (
            <motion.span
              key={c}
              data-chip={c}
              data-on={i === state.chip}
              animate={{ scale: finger.down && finger.chip === i ? 0.92 : 1 }}
              transition={{ duration: 0.14 }}
              className={`absolute top-[5px] flex h-[34px] items-center justify-center rounded-full text-[15px] font-medium transition-colors duration-200 ${i === state.chip ? "text-[#2a52f6]" : "text-[#3a3a44]"}`}
              style={{ left: CHIPS[i].x - 1, width: CHIPS[i].w }}
            >
              {c}
            </motion.span>
          ))}
          {/* the pointer that does the tapping; its tip sits on the container's origin */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute left-0 top-0"
            initial={false}
            animate={{ x: CHIPS[finger.chip].x + CHIPS[finger.chip].w / 2 + 6, y: 25, opacity: finger.shown ? 1 : 0 }}
            transition={{ x: { duration: 0.65, ease: EASE }, y: { duration: 0 }, opacity: { duration: 0.25 } }}
          >
            <motion.svg
              width="30"
              height="30"
              viewBox="0 0 512 512"
              className="absolute overflow-visible drop-shadow-[0_3px_5px_rgba(15,20,50,0.28)]"
              style={{ left: -9, top: -5, transformOrigin: "9px 5px" }}
              animate={{ scale: finger.down ? 0.84 : 1 }}
              transition={{ duration: 0.14 }}
            >
              <path
                d="M128 108C126 71 169 51 201 74L434 267C461 291 445 335 409 335H325C301 335 278 346 263 365L213 432C189 462 144 447 143 411Z"
                fill="#0b0b0f"
                stroke="#fff"
                strokeWidth="34"
                strokeLinejoin="round"
                paintOrder="stroke"
              />
            </motion.svg>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export function Templates() {
  return (
    <Section id="templates">
      <div className="grid grid-cols-1 pt-10 lg:grid-cols-[minmax(0,648fr)_minmax(0,516fr)] lg:items-center lg:gap-x-[clamp(32px,4.2vw,60px)] lg:px-[clamp(24px,2.8vw,40px)] lg:py-6">
        <div className="px-4 lg:order-2 lg:px-0">
          <p className="kicker">[04]&nbsp;&nbsp;Never start from scratch</p>
          <h2 className="h2 mt-[14px] lg:mt-5">Make PowerPoint slides from free templates</h2>
          <p className="mt-3 text-[15px] leading-[23px] text-[#6b6b76] lg:mt-5 lg:text-[17px] lg:leading-[26px]">
            Don&apos;t want to design from scratch? Every A1 Office template is a complete presentation deck, with matching title, content, chart and closing slides, so your PowerPoint slides look consistent from the first slide to the last. Pick a template, replace the sample text with your own, and change the colours and fonts to suit your style. It&apos;s a simple slide creator for anyone who wants a polished deck without design skills.
          </p>
          <Quote className="mt-7 hidden lg:block" />
        </div>
        <div className="px-[10px] pb-6 pt-6 lg:order-1 lg:p-0">
          <Showcase />
          <Quote className="mt-3 lg:hidden" />
        </div>
      </div>
    </Section>
  );
}

function Quote({ className }: { className: string }) {
  return (
    <figure className={`rounded-[16px] border border-[#dde1f3] bg-[linear-gradient(165deg,#eef1fd_0%,#fff_55%)] px-[19px] py-[17px] shadow-[0_8px_20px_rgba(15,26,102,0.08)] lg:px-[22px] lg:py-[18px] ${className}`}>
      <blockquote className="text-[14px] leading-[21px] text-[#16161c] lg:text-[17px] lg:leading-[26px]">
        I picked a template, swapped in my own words and <strong className="font-semibold">had a polished deck ready in minutes</strong>, with no design skills needed.
      </blockquote>
      <figcaption className="mt-[13px] flex items-center gap-3 border-t border-[#e3e6f2] pt-[13px] lg:mt-3 lg:pt-3">
        <span className="flex size-11 items-center justify-center rounded-full border border-[#dde1f3] bg-white shadow-[0_4px_10px_rgba(15,26,102,0.12)]">
          <img src="/templates/avatar.png" alt="" width={38} height={38} loading="lazy" className="rounded-full" />
        </span>
        <span>
          <span className="block text-[15px] font-semibold leading-[18px] text-[#16161c]">Soumyadip Jana</span>
          <span className="mt-0.5 block text-[14px] leading-[17px] text-[#6b6b76]">Product Designer at Atlasion</span>
        </span>
      </figcaption>
    </figure>
  );
}
