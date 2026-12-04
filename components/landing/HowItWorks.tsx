"use client";

import { AnimatePresence, animate, motion, useInView, useMotionValue } from "motion/react";
import { useReducedMotionSafe } from "./useReducedMotionSafe";
import { useEffect, useRef, useState } from "react";
import { Section } from "./Section";
import { SectionHeader } from "./UseCases";

/* Content / white section — Figma 1045:42848 (bg #f8f7ff, padding 72 / 64 / 96)
   How it works — 1045:42849: header (63) + gap 28 + three cards 336 × 380, gap 20.
   Card = border 1 · visual 260 (clipped, absolute-positioned mini UI) · text block 118 (pad 20 / 26 / 22). */

const EASE = [0.32, 0.72, 0, 1] as const;

/* eslint-disable @next/next/no-img-element */

/** Soft glow blob. Figma layer blur 70 → CSS blur 35. */
function Glow({ x, y, w, h, color, opacity }: { x: number; y: number; w: number; h: number; color: string; opacity: number }) {
  return <div aria-hidden className="absolute rounded-full" style={{ left: x, top: y, width: w, height: h, background: color, opacity, filter: "blur(35px)" }} />;
}

/** Fades to white over `height`, then stays white to the bottom, so nothing re-appears underneath. */
function Fade({ top, height }: { top: number; height: number }) {
  return <div aria-hidden className="absolute bottom-0 left-0 w-full" style={{ top, background: `linear-gradient(180deg, rgba(255,255,255,0) 0px, #ffffff ${height}px)` }} />;
}

const STAGE_W = 333;
const SHOW_W = 316; // everything inside the visuals sits within this width

function Card({ number, label, visualBg, visual, title, text }: { number: string; label: string; visualBg: string; visual: React.ReactNode; title: string; text: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [{ k, h }, setStage] = useState({ k: 1.15, h: 237 });
  useEffect(() => {
    const el = box.current!;
    const ro = new ResizeObserver(() => {
      const k = Math.max(el.clientWidth / STAGE_W, Math.min(1.15, el.clientWidth / SHOW_W)); // crop only the empty edge, never the content
      setStage({ k, h: (el.clientHeight + 2) / k }); // end the drawing (and its fade) at the box edge, plus 2px so no seam shows
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <article className="flex size-full min-w-0 flex-col overflow-hidden rounded-[20px] border border-[#e6e7ec] bg-white">
      <div ref={box} className="relative h-[272px] w-full shrink-0 overflow-hidden lg:aspect-[383/272] lg:h-auto" style={{ background: visualBg }}>
        {/* demo only: the visitor cannot click, hover or tab into it */}
        <div inert aria-hidden className="pointer-events-none absolute left-0 top-0 select-none" style={{ width: STAGE_W, height: h, transform: `scale(${k})`, transformOrigin: "0 0" }}>
          {visual}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[48px] bg-[linear-gradient(180deg,rgb(255_255_255/0)_0%,rgb(255_255_255/.75)_55%,#fff_100%)]" />
        </div>
      </div>
      <div className="px-[22px] pb-7 pt-6 lg:px-7">
        <p className="kicker !text-[12px] !text-[#0f3cf5]">
          [{number}]&nbsp;&nbsp;{label}
        </p>
        <h3 className="mt-[23px] lg:mt-[21px] text-[22px] font-semibold leading-[26px] tracking-[-0.015em] text-[#1d1d23]">{title}</h3>
        <p className="mt-2 text-[16px] leading-6 text-[#6b6b76]">{text}</p>
      </div>
    </article>
  );
}

/* ---------- shared: only run loops while the card is on screen, and respect reduced motion ---------- */
function useLoopActive(ref: React.RefObject<HTMLElement | null>) {
  const inView = useInView(ref, { margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotionSafe();
  return inView && !reduce;
}

function Caret() {
  return (
    <motion.span
      aria-hidden
      className="inline-block bg-ink align-[-4px]"
      style={{ width: 1.5, height: 24 }}
      animate={{ opacity: [1, 1, 0, 0] }}
      transition={{ duration: 1.05, repeat: Infinity, times: [0, 0.5, 0.5, 1], ease: "linear" }}
    />
  );
}

/* ---------- Card 1: Start with an idea — someone typing prompts in a loop ---------- */
const PROMPTS = [
  "Create a 10-slide pitch for a meal-kit startup",
  "Turn my Q3 report into a board update",
  "Make a product launch deck for a new app",
  "Summarise this PDF as 8 clear slides",
];

function IdeaVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const active = useLoopActive(ref);
  const [text, setText] = useState("");

  useEffect(() => {
    if (!active) return;
    let alive = true;
    let timer: ReturnType<typeof setTimeout>;
    let i = 0;
    const wait = (ms: number, fn: () => void) => {
      timer = setTimeout(() => alive && fn(), ms);
    };
    const type = (n: number) => {
      const full = PROMPTS[i % PROMPTS.length];
      setText(full.slice(0, n));
      if (n < full.length) wait(32 + Math.random() * 28, () => type(n + 1));
      else wait(1700, () => erase(full.length));
    };
    const erase = (n: number) => {
      setText(PROMPTS[i % PROMPTS.length].slice(0, n));
      if (n > 0) wait(10, () => erase(n - 2 < 0 ? 0 : n - 2));
      else {
        i++;
        wait(500, () => type(1));
      }
    };
    wait(700, () => type(1));
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [active]);

  return (
    <div ref={ref} className="absolute inset-0">
      <Glow x={-60} y={52} w={130} h={126} color="#6f68f2" opacity={0.45} />
      <Glow x={140} y={-40} w={220} h={110} color="#ffb5d8" opacity={0.4} />
      <div
        className="absolute overflow-hidden rounded-[26px] border border-[#e4e4ee] bg-white"
        style={{ left: 34, top: 50, width: 360, height: 132, boxShadow: "-8px 0 28px -10px rgba(77,64,229,0.18)" }}
      >
        <p className="absolute w-[222px] text-[19px] leading-[26px] lg:w-[252px]" style={{ left: 19, top: 22 }}>
          {text === "" ? (
            <>
              <Caret />
              <span className="ml-[6px] text-[#a8a8b3]">Create a 10-slide pitch for…</span>
            </>
          ) : (
            <>
              <span className="text-ink">{text}</span>
              <Caret />
            </>
          )}
        </p>
      </div>
    </div>
  );
}

/* ---------- Card 2: Make it yours — tabs auto-cycle, the slide changes with them ---------- */
const TABS = ["Slides", "Outline", "Theme"] as const;
// index 0 is the slide's default text colour (ink); the rest are the colours the title is recoloured to
const ACCENTS = ["#1d1d23", "#4f46e5", "#0ea5e9", "#10b981"];

function EditVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const active = useLoopActive(ref);
  const [tab, setTab] = useState<(typeof TABS)[number]>("Slides");
  const [accent, setAccent] = useState(0);
  const [palette, setPalette] = useState(false);
  const [held, setHeld] = useState(false); // user picked a tab or is hovering → pause the loop

  useEffect(() => {
    if (!active || held) return;
    // Slides stays longer so the "select the title" gesture can play out
    const id = setTimeout(() => setTab((t) => TABS[(TABS.indexOf(t) + 1) % TABS.length]), tab === "Slides" ? 3900 : tab === "Theme" ? 6000 : 2500);
    return () => clearTimeout(id);
  }, [active, held, tab]);

  /* Marquee-select gesture: 0 idle → 1 cursor arrives → 2 drag → 3 selected (the default design) */
  const [phase, setPhase] = useState(3);
  useEffect(() => {
    if (tab === "Outline" || !active) {
      setPhase(3);
      return;
    }
    setPhase(0);
    setAccent(0);
    const ts = [setTimeout(() => setPhase(1), 300), setTimeout(() => setPhase(2), 850), setTimeout(() => setPhase(3), 1550)];
    return () => ts.forEach(clearTimeout);
  }, [tab, active]);

  useEffect(() => {
    // Theme: select the title → the palette pops in → the title recolours
    if (tab !== "Theme" || phase !== 3 || !active) {
      setPalette(false);
      return;
    }
    let id: ReturnType<typeof setInterval>;
    const show = setTimeout(() => setPalette(true), 300);
    const start = setTimeout(() => {
      id = setInterval(() => setAccent((a) => (a + 1) % ACCENTS.length), 950);
    }, 900);
    return () => {
      clearTimeout(show);
      clearTimeout(start);
      clearInterval(id);
    };
  }, [tab, active, phase]);

  const color = tab === "Theme" && phase === 3 && accent > 0 ? ACCENTS[accent] : "#4f46e5";

  return (
    <div ref={ref} className="absolute inset-0" onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)}>
      <Glow x={200} y={150} w={170} h={120} color="#b79cff" opacity={0.4} />
      <Glow x={-50} y={40} w={190} h={200} color="#8fc0ff" opacity={0.55} />
      <div role="tablist" className="absolute z-10 flex items-center gap-[2px] rounded-[16px] border border-[#e4e4ee] bg-white p-1" style={{ left: 34, top: 22 }}>
        {TABS.map((t) => {
          const on = t === tab;
          return (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setTab(t)}
              className={`relative flex h-7 items-center justify-center rounded-[14px] px-[14px] text-[13px] leading-[normal] transition-colors duration-300 ${
                on ? "font-semibold text-brand" : "font-medium text-grey-500 hover:bg-[#f4f4f8]"
              }`}
            >
              {on && <motion.span layoutId="how-tab" className="absolute inset-0 bg-[#eeedfd]" style={{ borderRadius: 14 }} transition={{ duration: 0.35, ease: EASE }} />}
              {/* semibold copy reserves the width, so the row never resizes when the active tab changes */}
              <span className="relative inline-grid">
                <span aria-hidden className="invisible col-start-1 row-start-1 font-semibold">{t}</span>
                <span className="col-start-1 row-start-1 text-center">{t}</span>
              </span>
            </button>
          );
        })}
      </div>
      <div className="absolute overflow-hidden rounded-[14px] border border-[#e4e4ee] bg-white" style={{ left: 34, top: 68, width: 330, height: 200, boxShadow: "0 8px 20px -6px rgba(51,51,128,0.08)" }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab === "Outline" ? "outline" : "slide"}
            className="absolute inset-0"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: EASE }}
          >
            {tab === "Outline" ? (
              <div className="absolute flex flex-col gap-[14px]" style={{ left: 26, top: 30 }}>
                {["Q3 results, at a glance", "Revenue and growth", "Key wins", "Next steps"].map((l, i) => (
                  <motion.div key={l} className="flex items-center gap-3 text-[13px] font-semibold leading-[normal] text-ink" initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 + i * 0.07, duration: 0.3, ease: EASE }}>
                    <span className="flex h-[20px] w-[20px] items-center justify-center rounded-[6px] bg-[#eeedfd] text-[11px] text-brand">{i + 1}</span>
                    {l}
                  </motion.div>
                ))}
              </div>
            ) : (
              <>
                <div className="absolute font-bold transition-colors duration-500" style={{ left: 33, top: 39, fontSize: 24, lineHeight: 1.05, color: tab === "Theme" && phase === 3 && accent > 0 ? ACCENTS[accent] : "#1d1d23" }}>
                  <p>Q3 results,</p>
                  <p>at a glance</p>
                </div>
                <div aria-hidden className="absolute border-[1.2px] border-dashed transition-[border-color,opacity] duration-300" style={{ left: 25, top: 31, width: 176, height: 70, borderColor: color, opacity: phase === 3 ? 1 : 0 }} />
                {/* Ask AI chip — built on the Title badge component (Figma 900:3949: brand fill, radius 10, px 8 / py 2, 10px semibold)
                    with the wand icon from 846:28086; appears once the title is selected */}
                <div
                  className="absolute flex origin-bottom-left items-center gap-[5px] rounded-[12px] bg-brand py-[4px] pl-[8px] pr-[11px] text-[10.5px] font-semibold leading-[normal] text-white transition-[opacity,transform] duration-300"
                  style={{
                    left: 207,
                    top: 21,
                    opacity: phase === 3 && tab !== "Theme" ? 1 : 0,
                    transform: phase === 3 && tab !== "Theme" ? "scale(1)" : "scale(0.7)",
                    transitionTimingFunction: "cubic-bezier(0.32,0.72,0,1)",
                  }}
                >
                  <img src="/how/wand.svg" alt="" width={13} height={13} className="block shrink-0 brightness-0 invert" />
                  Ask AI
                </div>
                {/* drag-select marquee */}
                <motion.div
                  aria-hidden
                  className="absolute"
                  style={{ left: 25, top: 31, border: "1px solid #3a8fe6", background: "rgba(58,143,230,0.2)" }}
                  initial={false}
                  animate={{ width: phase >= 2 ? 176 : 0, height: phase >= 2 ? 70 : 0, opacity: phase === 2 ? 1 : 0 }}
                  transition={{ width: { duration: phase === 2 ? 0.65 : 0, ease: [0.45, 0, 0.25, 1] }, height: { duration: phase === 2 ? 0.65 : 0, ease: [0.45, 0, 0.25, 1] }, opacity: { duration: phase === 3 ? 0.18 : 0.12 } }}
                />
                {/* cursor */}
                <motion.svg
                  aria-hidden
                  width="16"
                  height="20"
                  viewBox="0 0 16 20"
                  className="pointer-events-none absolute z-10"
                  style={{ left: 0, top: 0, filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.25))" }}
                  initial={false}
                  animate={{
                    x: phase === 0 ? 70 : phase === 1 ? 25 : phase === 2 ? 201 : 218,
                    y: phase === 0 ? 120 : phase === 1 ? 31 : phase === 2 ? 101 : 118,
                    opacity: phase === 0 || phase === 3 ? 0 : 1,
                  }}
                  transition={{
                    x: { duration: phase === 1 ? 0.5 : phase === 2 ? 0.65 : 0.3, ease: [0.45, 0, 0.25, 1] },
                    y: { duration: phase === 1 ? 0.5 : phase === 2 ? 0.65 : 0.3, ease: [0.45, 0, 0.25, 1] },
                    opacity: { duration: 0.25 },
                  }}
                >
                  <path d="M1 1 L1 15.5 L4.8 12.2 L7.4 18.2 L9.9 17.1 L7.3 11.3 L12.3 11.3 Z" fill="#1d1d23" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
                </motion.svg>
                {tab === "Theme" ? (
                  <div className="absolute flex gap-2" style={{ left: 33, top: 121 }}>
                    {ACCENTS.map((c, i) => (
                      <motion.span
                        key={c}
                        className="h-[16px] w-[16px] rounded-full"
                        style={{ background: c, boxShadow: i === accent && palette ? `0 0 0 2px #fff, 0 0 0 3.5px ${c}` : "none" }}
                        initial={false}
                        animate={{ opacity: palette ? 1 : 0, scale: palette ? (i === accent ? 1.1 : 1) : 0.4, y: palette ? 0 : 6 }}
                        transition={{ duration: 0.35, ease: EASE, delay: palette ? i * 0.06 : 0 }}
                      />
                    ))}
                  </div>
                ) : (
                  <>
                    <div aria-hidden className="absolute rounded-[4px] bg-[#e8e8ef]" style={{ left: 33, top: 123, width: 220, height: 7 }} />
                    <div aria-hidden className="absolute rounded-[4px] bg-[#e8e8ef]" style={{ left: 33, top: 141, width: 170, height: 7 }} />
                  </>
                )}
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      <Fade top={180} height={80} />
    </div>
  );
}

/* ---------- Card 3: Present or export — Export is pressed, the menu opens, rows highlight, PPTX is chosen ---------- */
const MENU = [
  { label: "Present", icon: "play" },
  { label: "Share link", icon: "link" },
  { label: "Download PPTX", icon: "dl-pptx" },
  { label: "Download PDF", icon: "dl-pdf" },
  { label: "Export images", icon: "img" },
] as const;

function ExportVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const active = useLoopActive(ref);
  const [hover, setHover] = useState<string | null>(null); // a real pointer hovering a row wins over the scripted cursor
  const [open, setOpen] = useState(true);
  const [row, setRow] = useState<string | null>("Download PPTX"); // row under the scripted cursor
  const [pressed, setPressed] = useState(false);
  const [done, setDone] = useState(false);
  const [show, setShow] = useState(false);
  const [down, setDown] = useState(false);
  const [clicks, setClicks] = useState(0);
  const cx = useMotionValue(290);
  const cy = useMotionValue(150);
  useEffect(() => {
    if (!active) return;
    let alive = true;
    const stops: (() => void)[] = [];
    const wait = (ms: number) =>
      new Promise<void>((res) => {
        const t = setTimeout(res, ms);
        stops.push(() => clearTimeout(t));
      });
    const box = () => ref.current!.getBoundingClientRect();
    const spot = (sel: string, dx: number) => {
      const el = ref.current!.querySelector(sel)!;
      const r = el.getBoundingClientRect();
      const o = box();
      const k = o.width / ref.current!.offsetWidth || 1; // the stage is scaled; the cursor lives in stage units
      return { x: (r.left - o.left) / k + dx, y: (r.top - o.top + r.height / 2) / k - 2 };
    };
    /** One clean eased move: same curve on both axes, so the cursor travels in a straight, smooth line. */
    const glide = (t: { x: number; y: number }, dur: number) => {
      const ease = [0.45, 0, 0.25, 1] as const;
      const ax = animate(cx, t.x, { duration: dur, ease });
      const ay = animate(cy, t.y, { duration: dur, ease });
      stops.push(() => { ax.stop(); ay.stop(); });
      return Promise.all([ax, ay]);
    };
    const tap = async () => {
      setDown(true);
      setClicks((n) => n + 1);
      await wait(150);
      setDown(false);
    };
    (async () => {
      while (alive) {
        setOpen(false); setPressed(false); setDone(false); setRow(null); setShow(false); setDown(false);
        cx.set(292); cy.set(150);
        await wait(350);
        if (!alive) return;
        // 1. travel to Export and tap it → menu opens
        setShow(true);
        await glide(spot("[data-export]", 24), 1);
        await wait(260);
        await tap();
        setOpen(true);
        await wait(400);
        // 2. hover each row in turn (the highlight lands as the cursor arrives), stopping on Download PPTX
        await glide(spot('[data-row="Present"]', 40), 0.55);
        setRow("Present");
        await wait(380);
        await glide(spot('[data-row="Share link"]', 40), 0.5);
        setRow("Share link");
        await wait(380);
        await glide(spot('[data-row="Download PPTX"]', 40), 0.5);
        setRow("Download PPTX");
        await wait(650);
        // 3. click it
        setPressed(true);
        await tap();
        await wait(260);
        setOpen(false); setPressed(false); setShow(false); setRow(null);
        await wait(320); // let the menu finish fading before the chip arrives
        // 4. success chip
        setDone(true);
        await wait(2700);
        setDone(false);
        await wait(600);
      }
    })();
    return () => { alive = false; stops.forEach((f) => f()); };
  }, [active, cx, cy]);

  const lit = hover ?? row;
  return (
    <div ref={ref} className="absolute inset-0">
      <Glow x={-60} y={20} w={140} h={220} color="#ffb68a" opacity={0.75 * 0.55} />
      <Glow x={160} y={-40} w={200} h={100} color="#ffb5d8" opacity={0.45 * 0.55} />
      <div className="absolute overflow-hidden rounded-[14px] border border-[#e4e4ee] bg-white opacity-45" style={{ left: 34, top: 68, width: 330, height: 200, boxShadow: "0 8px 20px -6px rgba(77,51,102,0.08)" }}>
        <span className="absolute whitespace-nowrap text-[8px] font-semibold leading-[normal] tracking-[0.06em] text-brand" style={{ left: 21, top: 19 }}>
          PITCH DECK · 10 SLIDES
        </span>
        <div className="absolute font-bold text-ink" style={{ left: 21, top: 39, fontSize: 26, lineHeight: 1.02 }}>
          <p>Investor</p>
          <p>pitch</p>
        </div>
        <div aria-hidden className="absolute rounded-[3px] bg-[#e8e8ef]" style={{ left: 21, top: 107, width: 96, height: 5 }} />
        <div aria-hidden className="absolute rounded-[3px] bg-[#e8e8ef]" style={{ left: 21, top: 121, width: 70, height: 5 }} />
        <img src="/how/deco-circle.svg" alt="" width={40} height={40} className="absolute block" style={{ left: 249, top: 23 }} />
      </div>
      <Fade top={160} height={100} />
      <div className="absolute flex items-center gap-[2px] rounded-[16px] border border-[#e4e4ee] bg-white p-1" style={{ left: 34, top: 22 }}>
        <span className="flex h-7 items-center justify-center rounded-[14px] px-[14px] text-[13px] font-medium leading-[normal] text-grey-500">Share</span>
        <motion.span
          data-export
          className="flex h-7 items-center justify-center gap-1 rounded-[14px] bg-[#eeedfd] px-[14px] text-[13px] font-semibold leading-[normal] text-brand"
          animate={{ backgroundColor: open ? "#e4e2fb" : "#eeedfd" }}
          transition={{ duration: 0.25 }}
        >
          Export
          <motion.img src="/how/export-chev.svg" alt="" width={11} height={11} className="block" animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3, ease: EASE }} />
        </motion.span>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            key="menu"
            onPointerLeave={() => setHover(null)}
            className="absolute flex origin-top-left flex-col rounded-[13.76px] border-[0.86px] border-[#e4e4ee] bg-white"
            style={{ left: 164, top: 66, padding: 6.88, gap: 1.72, boxShadow: "0 12px 28px -8px rgba(38,31,102,0.18)" }}
            initial={{ opacity: 0, scale: 0.94, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -4 }}
            transition={{ duration: 0.24, ease: EASE }}
          >
            {MENU.map((m) => {
              const on = m.label === lit;
              const picked = pressed && m.label === "Download PPTX";
              return (
                <button
                  key={m.label}
                  data-row={m.label}
                  type="button"
                  role="menuitem"
                  onPointerEnter={() => setHover(m.label)}
                  className={`flex items-center rounded-[8.6px] text-left text-[11.18px] leading-[normal] text-[#3a3a44] transition-[background-color,transform] duration-150 ${on ? (picked ? "scale-[0.97] bg-[#e3e3ee]" : "bg-[#f1f1f6]") : ""} ${on ? "font-semibold" : "font-medium"}`}
                  style={{ gap: 8.6, padding: "6.02px 30.96px 6.02px 8.6px" }}
                >
                  <img src={`/how/${m.icon}.svg`} alt="" width={13.76} height={13.76} className="block shrink-0" />
                  <span className="whitespace-nowrap">{m.label}</span>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
      {/* success chip — centred in the empty lower part of the visual */}
      <div className="pointer-events-none absolute left-0 z-10 flex w-full justify-center" style={{ top: 176 }}>
        <AnimatePresence>
          {done && (
            <motion.div
              key="toast"
              className="flex items-center gap-[10px] whitespace-nowrap rounded-full border border-[#e4e4ee] bg-white py-[9px] pl-[10px] pr-[18px] text-[13px] font-semibold leading-[normal] text-ink"
              style={{ boxShadow: "0 4px 10px -5px rgba(38,31,102,0.16)" }}
              initial={{ opacity: 0, y: 14, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <motion.span
                className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[#10b981]"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.15, type: "spring", stiffness: 480, damping: 16 }}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <motion.path d="M2.5 6.4 L5 8.8 L9.5 3.6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.3, duration: 0.3, ease: "easeOut" }} />
                </svg>
              </motion.span>
              Deck.pptx downloaded
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {/* scripted mouse cursor + click ripple */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute z-20"
        style={{ left: 0, top: 0, x: cx, y: cy }}
        initial={false}
        animate={{ opacity: show ? 1 : 0 }}
        transition={{ opacity: { duration: 0.25 } }}
      >
        <motion.span
          key={clicks}
          className="absolute rounded-full border border-brand"
          style={{ left: -8, top: -8, width: 16, height: 16 }}
          initial={{ opacity: clicks ? 0.7 : 0, scale: 0.3 }}
          animate={{ opacity: 0, scale: 1.4 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        />
        {/* pointing-hand cursor: the fingertip sits on the cursor position */}
        <motion.svg
          width="15"
          height="20"
          viewBox="110 60 300 390"
          style={{ position: "absolute", left: -6, top: -1, overflow: "visible", filter: "drop-shadow(0 1px 1.5px rgba(0,0,0,0.2))", transformOrigin: "6px 1px" }}
          animate={{ scale: down ? 0.86 : 1, y: down ? 1.5 : 0 }}
          transition={{ duration: 0.12 }}
        >
          <path
            d="M193 296 V100 Q193 72 218 72 Q243 72 243 100 V160 Q250 152 268 152 Q290 152 292 178 Q300 168 318 168 Q340 170 342 195 Q352 188 362 190 Q392 195 392 230 L388 330 Q385 380 360 420 V435 H225 V415 L165 358 L125 262 Q115 240 130 232 Q150 224 165 240 Z"
            fill="#fff"
            stroke="#1d1d23"
            strokeWidth="24"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path d="M243 165 V222 M292 182 V218 M342 198 V232" stroke="#1d1d23" strokeWidth="24" strokeLinecap="round" fill="none" />
        </motion.svg>
      </motion.div>
    </div>
  );
}

/* 03 · How it works — Figma 2119:55004 */
export function HowItWorks() {
  return (
    <Section id="how-it-works" className="bg-[#fbfbfc]">
      <SectionHeader
        number="03"
        label="How it works"
        title={
          <>
            How to make a slideshow or PowerPoint <br className="hidden lg:block" />
            presentation online in 3 steps
          </>
        }
        text="You don’t need PowerPoint installed to build a deck. Here’s how it works on A1 Office."
        className="px-4 pb-8 pt-10 lg:px-10 lg:pb-14 lg:pt-[62px]"
      />
      <div className="split grid gap-3 border-t border-(--grid-line) px-[9px] py-4 lg:grid-cols-3 lg:gap-0 lg:p-0">
        <div className="lg:p-6">
          <Card number="01" label="Start" visualBg="linear-gradient(180deg,#fbfaff 0%,#fff 100%)" visual={<IdeaVisual />} title="Choose how to start" text="Open A1 Office and choose how to begin: write a short prompt describing your topic, open a blank slide, choose from multiple templates, or open an existing PowerPoint file (.pptx) from your computer." />
        </div>
        <div className="lg:border-l lg:border-(--grid-line) lg:p-6">
          <Card number="02" label="Build" visualBg="linear-gradient(180deg,#fafbff 0%,#fff 100%)" visual={<EditVisual />} title="Build your slides" text="Describe what you need in your prompt (topic, number of slides, images or charts), or build the slides yourself. Edit text, images and layouts, drag slides to reorder them, duplicate a slide to save time, or delete the ones you don’t need. Your work is saved to your account as you go." />
        </div>
        <div className="lg:border-l lg:border-(--grid-line) lg:p-6">
          <Card number="03" label="Share" visualBg="linear-gradient(180deg,#fffcfa 0%,#fff 100%)" visual={<ExportVisual />} title="Present or download" text="Present your slideshow full screen straight from your browser, or download the finished slide deck as a PowerPoint (.pptx) file to keep working in PowerPoint, or as a PDF to share and print." />
        </div>
      </div>
    </Section>
  );
}
