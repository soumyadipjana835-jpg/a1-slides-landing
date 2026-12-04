"use client";

/* The four "Edit PPTX" scenes, drawn on a 460-wide stage (carried over from the earlier build). */

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

/* eslint-disable @next/next/no-img-element */

const EASE = [0.32, 0.72, 0, 1] as const;
// ms each step stays: its scene finishes (~4.4s / 4.8s / 2.1s+counter / 3s) then holds ~1.5-2s so the result is readable
const DWELLS = [8200, 9500, 11500, 7800];

const STEPS = [
  { title: "Open PPTX files online straight from your computer", desc: "Upload a .pptx from your computer and start editing right away." },
  { title: "Fix a typo, update the numbers or swap an image minutes before a meeting", desc: "Click any text, number or image on the slide and change it." },
  { title: "Add, delete or reorder slides", desc: "Drag to reorder, or use AI to delete in a click." },
  { title: "Download it as a PowerPoint file again, or present it straight from your browser", activeTitle: "Download or present your deck", desc: "Get your .pptx back, or present straight from the browser." },
] as const;

/* ------------------------------------------------------------------ helpers */

function Img({ src, w, h, style, className = "" }: { src: string; w: number; h: number; style?: CSSProperties; className?: string }) {
  return <img src={`/edit/${src}`} alt="" width={w} height={h} className={`block max-w-none ${className}`} style={style} />;
}

/** Abs-positioned box in scene coordinates. */
function P({ x, y, w, h, className = "", style, children }: { x: number; y: number; w?: number | string; h?: number | string; className?: string; style?: CSSProperties; children?: ReactNode }) {
  return (
    <div className={`absolute ${className}`} style={{ left: x, top: y, width: w, height: h, ...style }}>
      {children}
    </div>
  );
}

/** Returns the current stage (0..times.length) as timeouts elapse; -1 = reduced motion → show the static Figma state. */
function useStage(times: number[]) {
  const reduce = useReducedMotion();
  const [stage, setStage] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const ts = times.map((t, i) => setTimeout(() => setStage(i + 1), t));
    return () => ts.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);
  return reduce ? -1 : stage;
}
const at = (stage: number, n: number) => stage === -1 || stage >= n;

const rise = (show: boolean, delay = 0) => ({ initial: false as const, animate: { opacity: show ? 1 : 0, y: show ? 0 : 12 }, transition: { duration: 0.5, ease: EASE, delay } });

/* ================================================================ Scene 1 */
const PROMPT = "Update the Q3 numbers and shorten slide 2";

function SceneOne() {
  const stage = useStage([2000, 3200, 4100, 4250, 4400]); // 1 file arrives from outside, 2 dragged into the chat, 3 dropped, 4-5 attachment chips
  const reduce = stage === -1;
  const [typed, setTyped] = useState(reduce ? PROMPT : "");
  useEffect(() => {
    if (reduce) {
      setTyped(PROMPT);
      return;
    }
    let i = 0;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      i++;
      setTyped(PROMPT.slice(0, i));
      if (i < PROMPT.length) t = setTimeout(tick, 28 + Math.random() * 22);
    };
    t = setTimeout(tick, 350);
    return () => clearTimeout(t);
  }, [reduce]);

  const entered = stage === -1 || stage >= 1;
  const dropped = stage >= 3;
  const flying = stage === 2 || stage === 3;
  const grown = dropped ? 188 : 150; // the composer makes room for the attached files
  return (
    <>
      <P x={44} y={361} w={720} h={158} className="rounded-[32px]" style={{ background: "linear-gradient(180deg,#6f68f2,#ff7ab8)", opacity: 0.25, filter: "blur(23px)" }} />
      <motion.div className="absolute rounded-[34px]" style={{ left: 42.5, top: 346, width: 723, background: "linear-gradient(180deg,#b8b2ff 0%,#6f68f2 55%,#ff7ab8 100%)" }} initial={false} animate={{ height: grown + 3 }} transition={{ duration: 0.45, ease: EASE }} />
      <motion.div
        initial={false}
        animate={{ height: grown }}
        transition={{ duration: 0.45, ease: EASE }}
        className="absolute rounded-[32px] border border-[#e4e4ee] bg-white"
        style={{ left: 44, top: 347.5, width: 720, filter: "drop-shadow(0 2px 3px rgba(31,26,77,0.05)) drop-shadow(0 10px 15px rgba(31,26,77,0.1))" }}
      >
        <motion.p initial={false} className="absolute text-[18px] leading-[normal] text-[#111]" style={{ left: 29, top: 22, width: 640 }} animate={{ y: dropped ? 48 : 0 }} transition={{ duration: 0.45, ease: EASE }}>
          {typed}
          <motion.span aria-hidden className="ml-px inline-block rounded-[1px] bg-[#0a5bd6] align-[-5px]" style={{ width: 2, height: 22 }} animate={{ opacity: [1, 1, 0, 0] }} transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1], ease: "linear" }} />
        </motion.p>
        <div className="absolute flex items-center gap-1" style={{ left: 29, bottom: 18 }}>
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e6e6ee] bg-[#fafafc]">
            <img src="/hero/plus.svg" alt="" width={20} height={20} />
          </span>
          <span className="w-[6px]" />
          <span className="flex h-[38px] w-[38px] items-center justify-center">
            <img src="/hero/sliders.svg" alt="" width={20} height={20} />
          </span>
          <span className="flex h-[38px] w-[38px] items-center justify-center">
            <img src="/hero/palette.svg" alt="" width={20} height={20} />
          </span>
        </div>
      </motion.div>
      {/* attached files */}
      <div className="absolute" style={{ left: 73, top: 363.5, width: 384, height: 44 }}>
        {[
          { x: 0, w: 236, name: "Marketing_plan_2027.pptx", kind: "PPT", show: at(stage, 4) },
          { x: 246, w: 190, name: "Sales_deck.pptx", kind: "PPT", show: at(stage, 5) },
        ].map((c) => (
          <motion.div key={c.name} className="absolute top-0 h-[44px] overflow-hidden rounded-[14px] bg-[#ebebed]" style={{ left: c.x, width: c.w }} initial={false} animate={{ opacity: c.show ? 1 : 0, scale: c.show ? 1 : 0.85 }} transition={{ type: "spring", stiffness: 420, damping: 24 }}>
            <span className="absolute flex items-center justify-center rounded-[9px] border border-[#cfcfd4] bg-[#dcdcdf]" style={{ left: 7, top: 7, width: 30, height: 30 }}>
              <img src="/edit/pdf-doc.svg" alt="" width={15} height={15} />
            </span>
            <span className="absolute whitespace-nowrap text-[13px] font-medium leading-[normal] text-ink" style={{ left: 46, top: 6 }}>{c.name}</span>
            <span className="absolute whitespace-nowrap text-[11.5px] leading-[normal] text-grey-500" style={{ left: 46, top: 24 }}>{c.kind}</span>
          </motion.div>
        ))}
      </div>
      {/* dragged file + name tag + cursor travel into the composer */}
      <motion.div
        className="absolute left-0 top-0"
        initial={false}
        animate={{ x: !entered ? 250 : flying ? -70 : 0, y: !entered ? -66 : flying ? 252 : 84, opacity: !entered || dropped ? 0 : 1, scale: dropped ? 0.7 : 1 }}
        transition={{ x: { duration: 1, ease: [0.3, 0.1, 0.2, 1] }, y: { duration: 1, ease: [0.3, 0.1, 0.2, 1] }, opacity: { duration: dropped ? 0.25 : 0.35 }, scale: { duration: 0.25 } }}
        style={{ transformOrigin: "300px 250px" }} // the group is drawn 84px higher than its resting place
      >
        <div className="absolute flex items-center justify-center" style={{ left: 249.33, top: 76, width: 96.048, height: 113.462 }}>
          <div className="relative rotate-[7deg]" style={{ width: 84, height: 104, filter: "drop-shadow(0 18px 15px rgba(0,0,0,0.45))" }}>
            <Img src="drag-file.svg" w={84} h={104} className="absolute left-0 top-0" />
            <div className="absolute rounded-[7px]" style={{ left: 25, top: 52, width: 34, height: 24, background: "linear-gradient(180deg,#f5714a,#d9411e)" }} />
            <span className="absolute whitespace-nowrap text-[13px] font-semibold leading-[normal] text-white" style={{ left: 30.5, top: 56 }}>PPT</span>
            <div className="absolute rounded-[2px]" style={{ left: 25, top: 18, width: 34, height: 4, background: "rgba(29,29,35,0.12)" }} />
          </div>
        </div>
        <div className="absolute whitespace-nowrap rounded-[6px] bg-[#0a5bd6] px-[10px] py-[6px] text-[12px] font-medium text-white" style={{ left: 279, top: 195, lineHeight: 1.2, boxShadow: "0 6px 16px -2px rgba(10,91,214,0.5)" }}>
          <p>Marketing plan</p>
          <p>2027.pptx</p>
        </div>
        <Img src="cursor.svg" w={28} h={32} className="absolute" style={{ left: 275, top: 171 }} />
      </motion.div>
    </>
  );
}

/* ================================================================ Scene 2 */
/** Pointing-hand cursor (same as the "How it works" cards): the fingertip sits on the container's origin. */
function HandCursor({ down }: { down: boolean }) {
  return (
    <motion.svg
      aria-hidden
      width="19"
      height="25"
      viewBox="110 60 300 390"
      style={{ position: "absolute", left: -7.5, top: -1.5, overflow: "visible", filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.35))", transformOrigin: "7px 1px" }}
      animate={{ scale: down ? 0.86 : 1, y: down ? 1.5 : 0 }}
      transition={{ duration: 0.12 }}
    >
      <path d="M193 296 V100 Q193 72 218 72 Q243 72 243 100 V160 Q250 152 268 152 Q290 152 292 178 Q300 168 318 168 Q340 170 342 195 Q352 188 362 190 Q392 195 392 230 L388 330 Q385 380 360 420 V435 H225 V415 L165 358 L125 262 Q115 240 130 232 Q150 224 165 240 Z" fill="#fff" stroke="#1d1d23" strokeWidth="24" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M243 165 V222 M292 182 V218 M342 198 V232" stroke="#1d1d23" strokeWidth="24" strokeLinecap="round" fill="none" />
    </motion.svg>
  );
}

/** Figma "Loader dots" (846:28419): 6×6 grid, three shades. The dots physically shuffle between cells while it works. */
const DOT_SHADES = ["#D3D2CE", "#85858B", "#1E1E24"];
const DOT_PATTERN = [0, 0, 0, 1, 0, 0, 0, 2, 1, 2, 2, 0, 2, 1, 0, 2, 1, 2, 0, 2, 2, 1, 2, 0, 0, 0, 1, 2, 0, 0, 0, 0, 0, 2, 0, 0];
function DotLoader() {
  const reduce = useReducedMotion();
  const [dots, setDots] = useState(() => DOT_PATTERN.map((shade, id) => ({ id, shade })));
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => {
      setDots((d) => {
        const a = [...d];
        for (let i = a.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
      });
    }, 780);
    return () => clearInterval(id);
  }, [reduce]);
  return (
    <div className="absolute grid grid-cols-6" style={{ left: 22, top: 15.25, width: 28.5, height: 28.5, gridTemplateRows: "repeat(6, 1fr)" }} aria-hidden>
      {dots.map((d) => (
        <motion.span
          key={d.id}
          layout
          className="m-auto block rounded-full"
          style={{ width: 2.5, height: 2.5, background: DOT_SHADES[d.shade] }}
          transition={{ type: "spring", stiffness: 170, damping: 20, mass: 0.7 }}
        />
      ))}
    </div>
  );
}

const B_XY = { x: 275, y: 280 };
const I_XY = { x: 302, y: 280 };
function SceneTwo() {
  const stage = useStage([600, 1300, 1900, 2700, 3400, 4200, 4900, 5600]); // 1 highlight, 2 toolbar, 3 squiggle, 4 cursor→B, 5 tap B (bold), 6 cursor→I, 7 tap I (italic), 8 cursor leaves
  const bold = at(stage, 5);
  const ital = at(stage, 7);
  const toolbar: ReactNode = (
    <>
      <div className="flex shrink-0 items-center gap-[5px] rounded-[8px] px-2 py-[5px]">
        <Img src="improve.svg" w={14} h={14} />
        <span className="whitespace-nowrap text-[12px] font-medium leading-[normal] text-[#c9a4ff]">Improve</span>
      </div>
      <div className="flex shrink-0 items-center gap-[5px] rounded-[8px] px-2 py-[3px]">
        <Img src="wand.svg" w={18} h={18} />
        <span className="whitespace-nowrap text-[12px] font-medium leading-[normal] text-[#c9a4ff]">Edit</span>
      </div>
      <div className="h-4 w-px shrink-0 bg-white/[0.14]" />
      <div className="flex shrink-0 items-center gap-[5px] rounded-[8px] px-2 py-[5px]">
        <span className="whitespace-nowrap text-[12px] leading-[normal] text-white/80">Text</span>
        <Img src="chev-sm.svg" w={12} h={12} />
      </div>
      <div className="h-4 w-px shrink-0 bg-white/[0.14]" />
      <div className={`flex shrink-0 items-center rounded-[8px] px-[9px] py-[5px] text-[13px] font-semibold leading-[normal] text-white transition-colors duration-200 ${bold ? "bg-white/[0.14]" : ""}`}>B</div>
      <div className={`flex shrink-0 items-center rounded-[8px] px-[9px] py-[5px] text-[13px] italic leading-[normal] text-white transition-colors duration-200 ${ital ? "bg-white/[0.14]" : ""}`}>I</div>
      <div className="flex shrink-0 items-center rounded-[8px] px-[9px] py-[5px] text-[13px] font-medium leading-[normal] text-white underline">U</div>
      <div className="flex shrink-0 items-center rounded-[8px] px-[9px] py-[5px] text-[13px] font-medium leading-[normal] text-white line-through">S</div>
      <div className="h-4 w-px shrink-0 bg-white/[0.14]" />
      <div className="flex shrink-0 items-center rounded-[8px] px-[9px] py-[5px]">
        <Img src="link.svg" w={14} h={14} />
      </div>
    </>
  );
  const body = "absolute whitespace-nowrap text-[14px] leading-[normal] text-[#33333d]";
  return (
    <>
      <motion.div className="absolute" style={{ left: 26, top: 146 }} {...rise(true)}>
        <div className="flex items-center gap-[2px] rounded-[12px] bg-white/[0.94] p-1" style={{ boxShadow: "0 8px 20px -6px rgba(0,0,0,0.35)" }}>
          <div className="flex items-center gap-[6px] rounded-[9px] border border-[rgba(79,70,229,0.6)] bg-[#f3f2ff] px-3 py-[5px]">
            <Img src="pencil.svg" w={14} h={14} />
            <span className="text-[13px] font-medium leading-[normal] text-brand">Edit</span>
          </div>
          <div className="flex items-center gap-[6px] rounded-[8px] px-3 py-[5px]">
            <Img src="sparkle.svg" w={14} h={14} />
            <span className="text-[13px] font-medium leading-[normal] text-ink">Ask AI</span>
          </div>
        </div>
      </motion.div>
      <P x={26} y={214} w={408} h={232} className="rounded-[28px]" style={{ background: "linear-gradient(180deg,#6f68f2,#ff7ab8)", opacity: 0.14, filter: "blur(25px)" }} />
      <motion.div className="absolute overflow-hidden rounded-[18px] bg-white" style={{ left: 26, top: 196, width: 408, height: 232, boxShadow: "0 24px 46px -10px rgba(0,0,0,0.5)" }} {...rise(true, 0.1)}>
        <p className="absolute whitespace-nowrap text-[22px] font-semibold leading-[normal] text-ink" style={{ left: 28, top: 26, letterSpacing: "-0.44px" }}>Q3 results at a glance</p>
        <p className={`${body} text-[14px]`} style={{ left: 28, top: 108 }}>
          Revenue{" "}
          <motion.span
            className={`rounded-[4px] ${bold ? "font-bold" : ""} ${ital ? "italic" : ""}`}
            style={{ backgroundImage: "linear-gradient(#d9d6ff,#d9d6ff)", backgroundRepeat: "no-repeat", backgroundPosition: "left center", boxDecorationBreak: "clone" }}
            initial={false}
            animate={{ backgroundSize: at(stage, 1) ? "100% 100%" : "0% 100%" }}
            transition={{ duration: 0.7, ease: [0.45, 0, 0.25, 1] }}
          >
            grew 21% in Q3 to $5.1M
          </motion.span>
          , driven by
        </p>
        <p className={body} style={{ left: 28, top: 135 }}>repeat orders in every region. We need to</p>
        <p className={body} style={{ left: 28, top: 162 }}>understnd</p>
        <motion.div className="absolute overflow-hidden" style={{ left: 28, top: 181, height: 4 }} initial={false} animate={{ width: at(stage, 3) ? 64 : 0 }} transition={{ duration: 0.45, ease: "easeOut" }}>
          <Img src="squiggle.svg" w={64} h={3} className="max-w-none" style={{ marginTop: -1.3 }} />
        </motion.div>
        <p className={body} style={{ left: 99, top: 162 }}>what keeps customers coming back.</p>
      </motion.div>
      <motion.div
        className="absolute flex items-center gap-[2px] rounded-[14px] border border-white/[0.14] bg-[#15141e] px-2 py-[6px]"
        style={{ left: 46, top: 252, boxShadow: "0 12px 28px -6px rgba(142,134,255,0.45)", transformOrigin: "50% 0%" }}
        initial={false}
        animate={{ opacity: at(stage, 2) ? 1 : 0, scale: at(stage, 2) ? 1 : 0.92, y: at(stage, 2) ? 0 : 8 }}
        transition={{ duration: 0.4, ease: EASE }}
      >
        {toolbar}
      </motion.div>
      <motion.div className="pointer-events-none absolute left-0 top-0" style={{ zIndex: 5 }} initial={false} animate={{ x: stage === -1 ? I_XY.x : stage >= 8 ? 440 : stage >= 6 ? I_XY.x : stage >= 4 ? B_XY.x : 330, y: stage >= 8 ? 470 : stage >= 4 || stage === -1 ? B_XY.y : 380, opacity: stage === -1 || (stage >= 4 && stage <= 7) ? 1 : 0, scale: 1 }} transition={{ x: { duration: 0.8, ease: [0.45, 0, 0.25, 1] }, y: { duration: 0.8, ease: [0.45, 0, 0.25, 1] }, opacity: { duration: stage >= 8 ? 0.45 : 0.3, delay: stage >= 8 ? 0.3 : 0 } }}>
        <HandCursor down={stage === 5 || stage === 7} />
      </motion.div>
    </>
  );
}

/* ================================================================ Scene 3 */
function SceneThree() {
  // chat flow: 1 thinking → 2 step 1 running → 3 step 1 done / step 2 running → 4 step 2 done / step 3 running + panel → 5 counter ticks → done
  const stage = useStage([800, 2000, 3300, 4600, 5200]);
  const reduce = stage === -1;
  const [n, setN] = useState(reduce ? 12 : 1);
  useEffect(() => {
    if (reduce || stage < 5) return;
    const id = setInterval(() => setN((v) => Math.min(12, v + 1)), 300);
    return () => clearInterval(id);
  }, [stage, reduce]);
  const done = reduce || n >= 12;
  const lines = ["Moved “Pricing” to slide 1", "Deleted “Draft notes”", "Updated 12 slide numbers"];
  const chevX = [255, 228, 262];
  // status per line: 0 hidden, 1 running, 2 done
  const status = (i: number) => (reduce ? 2 : i === 2 ? (stage < 4 ? 0 : done ? 2 : 1) : stage < i + 2 ? 0 : stage < i + 3 ? 1 : 2);
  const thinking = !reduce && stage >= 1 && stage < 2;
  const rays = ["ray1.svg", "ray2.svg", "ray3.svg", "ray4.svg"];
  const glass = (x: number, label: string, title: string, bullets: string[]) => (
    <div className="absolute overflow-hidden rounded-[10px] border-[0.7px] border-white/[0.22] bg-white/[0.03]" style={{ left: x, top: 44, width: 176, height: 138 }}>
      <span className="absolute whitespace-nowrap font-semibold leading-[normal] text-white" style={{ left: 11.3, top: 11.3, fontSize: 6.5, letterSpacing: "0.26px" }}>{label}</span>
      <span className="absolute leading-[normal] text-white" style={{ left: 11.3, top: 25.3, fontSize: 9.5, width: 120 }}>{title}</span>
      {bullets.map((b, i) => (
        <span key={b} className="absolute whitespace-pre leading-[normal] text-white/70" style={{ left: 11.3, top: 63.3 + i * 15, fontSize: 6.5 }}>{`•  ${b}`}</span>
      ))}
      <Img src="block-icon.svg" w={26} h={26} className="absolute" style={{ left: 137.3, top: 9.3 }} />
    </div>
  );
  return (
    <>
      <motion.div className="absolute rounded-[22px] bg-white" style={{ left: 120, top: 28, width: 316, height: 80, boxShadow: "0 12px 28px -8px rgba(0,0,0,0.35)" }} {...rise(true)}>
        <p className="absolute text-[16px] leading-[1.4] text-ink" style={{ left: 22, top: 18, width: 272 }}>Move pricing to the start and delete the old draft slide.</p>
      </motion.div>
      <motion.div className="absolute flex items-center gap-[10px]" style={{ left: 44, top: 145 }} initial={false} animate={{ opacity: thinking ? 1 : 0, y: thinking ? 0 : -4 }} transition={{ duration: 0.3 }}>
        <span className="flex gap-[4px]">
          {[0, 1, 2].map((d) => (
            <motion.span key={d} className="block h-[6px] w-[6px] rounded-full bg-white" animate={{ opacity: [0.25, 1, 0.25] }} transition={{ duration: 1, repeat: Infinity, delay: d * 0.18 }} />
          ))}
        </span>
        <span className="text-[15px] leading-[normal] text-white/60">Thinking…</span>
      </motion.div>
      {lines.map((l, i) => {
        const y = 138 + i * 40;
        const st = status(i);
        return (
          <motion.div key={l} className="absolute left-0 top-0 w-full" initial={false} animate={{ opacity: st ? 1 : 0, x: st ? 0 : -10 }} transition={{ duration: 0.45, ease: EASE }}>
            {st === 2 ? (
              <motion.span initial={{ scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 18 }} className="absolute block" style={{ left: 44, top: y + 7, width: 9, height: 9 }}>
                <Img src="step-dot.svg" w={9} h={9} />
              </motion.span>
            ) : (
              <motion.span className="absolute block rounded-full border-[1.5px] border-white/25 border-t-white" style={{ left: 43, top: y + 6, width: 11, height: 11 }} animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }} />
            )}
            <motion.span className="absolute whitespace-nowrap text-[16px] leading-[normal] text-white/[0.88]" style={{ left: 68, top: y }} animate={{ opacity: st === 1 ? [0.45, 1, 0.45] : 1 }} transition={st === 1 ? { duration: 1.2, repeat: Infinity, ease: "easeInOut" } : { duration: 0.3 }}>
              {st === 1 ? ["Moving “Pricing” to slide 1…", "Deleting “Draft notes”…", "Updating slide numbers…"][i] : l}
            </motion.span>
            {st === 2 && <Img src="step-chev.svg" w={12} h={12} className="absolute" style={{ left: chevX[i], top: y + 4 }} />}
            {i < 2 && <div className="absolute w-px bg-white/[0.28]" style={{ left: 48, top: y + 23, height: 14 }} />}
          </motion.div>
        );
      })}
      <motion.div
        className="absolute overflow-hidden rounded-[28px] bg-[#f4f4f5]"
        style={{ left: 24, top: 256, width: 412, height: 460, boxShadow: "0 20px 40px -10px rgba(0,0,0,0.45)" }}
        initial={false}
        animate={{ y: at(stage, 4) ? 0 : 130, opacity: at(stage, 4) ? 1 : 0 }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <p className="absolute whitespace-nowrap text-[16px] leading-[normal]" style={{ left: 63.5, top: 20 }}>
          <span className="text-[#2b2b33]">{done ? "Moved all 12" : `Moving ${n}`}</span>
          <span className="text-[#8a8a94]">{done ? " slides" : " of 12 slides…"}</span>
        </p>
        {done && (
          <motion.span initial={{ scale: 0.3, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 420, damping: 20 }} className="absolute flex items-center justify-center rounded-full bg-[#16a34a]" style={{ left: 24, top: 18, width: 24, height: 24 }}>
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M2.5 6.8l2.7 2.6 5.3-5.8" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </motion.span>
        )}
        {!done && <DotLoader />}
        {/* slide 1 — cover */}
        <div
          className="absolute overflow-hidden rounded-[14px]"
          style={{
            left: 16, top: 62, width: 380, height: 210,
            background: "radial-gradient(ellipse 285px 199.5px at 326.8px 88.2px, rgba(219,235,219,.85) 0%, rgba(153,184,168,.9) 25%, rgba(108,137,129,.875) 40%, rgba(63,90,90,.85) 55%, rgba(35,56,58,.425) 77.5%, rgba(7,21,26,0) 100%), #07151a",
          }}
        >
          {rays.map((r) => (
            <Img key={r} src={r} w={380} h={210} className="absolute left-0 top-0" />
          ))}
          <div className="absolute" style={{ left: 256.8, top: 52, width: 64, height: 64 }}>
            <Img src="flare-glow.svg" w={90} h={90} className="absolute" style={{ left: -18, top: -18 }} />
          </div>
          <Img src="star-flare.svg" w={90} h={90} className="absolute" style={{ left: 243.8, top: 39 }} />
          <div className="absolute rounded-[1px] border-[0.7px] border-white/70" style={{ left: 16, top: 14, width: 78, height: 17 }} />
          <span className="absolute whitespace-nowrap font-medium leading-[normal] text-white" style={{ left: 23, top: 17, fontSize: 7.5, letterSpacing: "0.15px" }}>GREEN_BOWL</span>
          <span className="absolute whitespace-nowrap leading-[normal] text-white/60" style={{ left: 16, top: 140, fontSize: 8 }}>program overview</span>
          <div className="absolute bg-white/30" style={{ left: 16, top: 156, width: 364, height: 0.6 }} />
          <div className="absolute whitespace-nowrap font-semibold text-white" style={{ left: 16, top: 164, fontSize: 15, letterSpacing: "0.3px", lineHeight: 1 }}>
            <p>PLANS THAT GROW</p>
            <p>WITH YOUR TEAM</p>
          </div>
        </div>
        {/* slide 2 — problem */}
        <div
          className="absolute overflow-hidden rounded-[14px]"
          style={{
            left: 16, top: 288, width: 380, height: 210,
            background: "radial-gradient(ellipse 266px 147px at 361px 210px, rgba(232,237,230,.9) 0%, rgba(178,189,184,.675) 17.5%, rgba(124,140,138,.45) 35%, rgba(66,76,78,.225) 67.5%, rgba(8,12,17,0) 100%), #080c11",
          }}
        >
          <span className="absolute whitespace-nowrap font-semibold leading-[normal] text-white" style={{ left: 16, top: 14, fontSize: 9, letterSpacing: "0.36px" }}>KEY BLOCKS OF THE PLAN</span>
          {glass(16, "BLOCK 1", "Reorder slides", ["Drag slides into order", "Move one to the start", "Numbers update itself"])}
          {glass(204, "BLOCK 2", "Add and delete", ["Add a blank slide", "Delete old drafts", "Undo any change"])}
        </div>
        {/* slide 3 — loading */}
        <div className="absolute overflow-hidden rounded-[14px] bg-[#eaeaec]" style={{ left: 16, top: 514, width: 380, height: 120 }}>
          <div className="absolute rounded-[5px] bg-[#dedee2]" style={{ left: 24, top: 28, width: 120, height: 10 }} />
          <div className="absolute rounded-[5px] bg-[#dedee2]" style={{ left: 24, top: 46, width: 160, height: 10 }} />
        </div>
      </motion.div>
    </>
  );
}

/* ================================================================ Scene 4 */
type FileCfg = {
  key: string; x: number; y: number; w: number; h: number; inset: string; body: string; icon: string;
  label: { x: number; y: number; w: number; h: number; bg: string; r: number }; text: { x: number; y: number; fs: number; c: string; v: string };
  iconBox: { x: number; y: number; w: number; h: number };
};
const FILES: FileCfg[] = [
  { key: "GIF", x: 35, y: 121, w: 63, h: 77, inset: "-4.38% -21.22% -30.35% -21.22%", body: "f-gif-body.svg", icon: "f-gif-icon.svg", label: { x: 9.45, y: 53.13, w: 44.1, h: 14.63, bg: "#8d8d92", r: 2.926 }, text: { x: 24, y: 54.94, fs: 9.071, c: "rgba(255,255,255,.9)", v: "GIF" }, iconBox: { x: 8.82, y: 10.01, w: 21.42, h: 21.42 } },
  { key: "PDF", x: 132, y: 114, w: 73, h: 91, inset: "-3.58% -18.18% -25.55% -18.18%", body: "f-pdf-body.svg", icon: "f-pdf-icon.svg", label: { x: 10.95, y: 62.79, w: 51.1, h: 17.29, bg: "#2b2b2e", r: 3.458 }, text: { x: 26.5, y: 64.93, fs: 10.72, c: "#fff", v: "PDF" }, iconBox: { x: 8.76, y: 10.92, w: 28.543, h: 28.543 } },
  { key: "PPTX", x: 240, y: 105, w: 90, h: 109, inset: "-6.52% -27.89% -39.55% -27.89%", body: "f-ppt-body.svg", icon: "f-ppt-icon.svg", label: { x: 10.8, y: 75.21, w: 68.4, h: 20.71, bg: "#d9482b", r: 4.142 }, text: { x: 29.5, y: 78.07, fs: 12.84, c: "#fff", v: "PPTX" }, iconBox: { x: 12.6, y: 13.08, w: 35.19, h: 35.19 } },
  { key: "JPG", x: 364, y: 114, w: 75, h: 91, inset: "-3.58% -17.67% -25.55% -17.67%", body: "f-jpg-body.svg", icon: "f-jpg-icon.svg", label: { x: 11.25, y: 62.79, w: 52.5, h: 17.29, bg: "#8d8d92", r: 3.458 }, text: { x: 27, y: 64.93, fs: 10.72, c: "rgba(255,255,255,.9)", v: "JPG" }, iconBox: { x: 10.5, y: 11.83, w: 31.875, h: 27.54 } },
];

function FileIcon({ f, lift, delay, shown }: { f: FileCfg; lift: boolean; delay: number; shown: boolean }) {
  return (
    <motion.div
      className="absolute"
      style={{ left: f.x, top: f.y, width: f.w, height: f.h }}
      initial={false}
      animate={{ opacity: shown ? 1 : 0, y: shown ? (lift ? -5 : 0) : 18, scale: shown ? (lift ? 1.04 : 1) : 0.9 }}
      transition={{ duration: shown ? 0.45 : 0.3, ease: EASE, delay: shown && !lift ? delay : 0 }}
    >
      <div className="absolute inset-0">
        <div className="absolute" style={{ inset: f.inset }}>
          <img src={`/edit/${f.body}`} alt="" className="block size-full max-w-none" />
        </div>
      </div>
      <div className="absolute" style={{ left: f.label.x, top: f.label.y, width: f.label.w, height: f.label.h, background: f.label.bg, borderRadius: f.label.r }} />
      <span className="absolute whitespace-nowrap font-medium leading-[normal]" style={{ left: f.text.x, top: f.text.y, fontSize: f.text.fs, color: f.text.c }}>{f.text.v}</span>
      <img src={`/edit/${f.icon}`} alt="" className="absolute block max-w-none" style={{ left: f.iconBox.x, top: f.iconBox.y, width: f.iconBox.w, height: f.iconBox.h }} />
    </motion.div>
  );
}

function SceneFour() {
  const stage = useStage([700, 1400, 2200, 2900]); // 1 cursor→GIF, 2 → PDF, 3 → PPTX, 4 click/select
  const reduce = stage === -1;
  const hot = reduce ? "PPTX" : stage === 1 ? "GIF" : stage === 2 ? "PDF" : stage >= 3 ? "PPTX" : null;
  const cursor = reduce
    ? { x: 319, y: 203 }
    : stage <= 0 ? { x: 430, y: 270 } : stage === 1 ? { x: 74, y: 178 } : stage === 2 ? { x: 172, y: 190 } : { x: 319, y: 203 };
  const slideShow = at(stage, 0);
  const t = "absolute whitespace-nowrap leading-[normal] text-[#0b4a2e]";
  return (
    <>
      <motion.div className="absolute rounded-[65px]" style={{ left: 220, top: 95, width: 130, height: 130, background: "linear-gradient(180deg,#6f68f2,#ff7ab8)", filter: "blur(23px)" }} initial={false} animate={{ opacity: at(stage, 4) ? 0.28 : 0 }} transition={{ duration: 0.6 }} />
      {FILES.map((f, i) => (
        <FileIcon key={f.key} f={f} lift={hot === f.key} delay={0.1 + i * 0.1} shown={true} />
      ))}
      <motion.div className="absolute" style={{ left: 0, top: 0, zIndex: 5 }} initial={false} animate={{ x: cursor.x - 319, y: cursor.y - 203, opacity: stage === 0 ? 0 : 1, scale: stage === 4 ? [1, 0.84, 1] : 1 }} transition={{ x: { duration: 0.65, ease: [0.45, 0, 0.25, 1] }, y: { duration: 0.65, ease: [0.45, 0, 0.25, 1] }, opacity: { duration: 0.3 }, scale: { duration: 0.3, delay: 0.15 } }}>
        <Img src="cursor4.svg" w={28} h={32} className="absolute" style={{ left: 319, top: 203 }} />
      </motion.div>
      {/* slides */}
      <motion.div className="absolute left-0 top-0 h-full w-full" initial={false} animate={{ opacity: slideShow ? 1 : 0, y: slideShow ? 0 : 26 }} transition={{ duration: 0.7, ease: EASE, delay: 0.25 }}>
        <div className="absolute overflow-hidden rounded-[11.5px] border-[0.821px] border-[#d1d1e5] bg-[#d5e0dd]" style={{ left: 40, top: 272, width: 276, height: 164.286, boxShadow: "0 14px 30px -8px rgba(0,0,0,0.5)" }}>
          <div className="absolute bg-[#0b4a2e]" style={{ left: -0.82, top: -0.82, width: 29.571, height: 164.286 }} />
          <div className="absolute flex items-center justify-center" style={{ left: 6.98, top: 94.5, width: 14, height: 55 }}>
            <span className="-rotate-90 whitespace-nowrap leading-[normal] text-[#e8ff5a]" style={{ fontSize: 11.5 }}>Why now?</span>
          </div>
          <Img src="chart.svg" w={188.929} h={90.357} className="absolute" style={{ left: 56.68, top: 17.25 }} />
          <span className={t} style={{ left: 214.39, top: 79.68, fontSize: 4.107 }}>Growing at a fast rate</span>
          <span className={t} style={{ left: 174.96, top: 87.89, fontSize: 29.571, letterSpacing: "-0.5914px" }}>124%</span>
          <div className="absolute" style={{ left: 45.18, top: 137.18, width: 216.857, height: 0.493, background: "rgba(11,74,46,.5)" }} />
          <span className={t} style={{ left: 45.18, top: 142.11, fontSize: 4.929 }}>ARR 2022 · 5.5M</span>
          <p className="absolute text-[#0b4a2e]" style={{ left: 45.18, top: 150.32, width: 164.286, fontSize: 4.107, lineHeight: 1.4 }}>Our company is growing quickly and making strides.</p>
        </div>
        <div
          className="absolute overflow-hidden rounded-[8.333px] border-[0.595px] border-[#d1d1e5]"
          style={{
            left: -183, top: 287, width: 200, height: 119.048, boxShadow: "0 14px 30px -8px rgba(0,0,0,0.5)",
            background: "repeating-linear-gradient(90deg, transparent 0 14.29px, rgba(46,107,92,.35) 14.29px 14.65px), repeating-linear-gradient(180deg, transparent 0 14.29px, rgba(46,107,92,.35) 14.29px 14.65px), linear-gradient(180deg,#12372f,#0b241f)",
          }}
        >
          <div className="absolute rounded-[5.357px] bg-[#f8ebc9]" style={{ left: 149.41, top: 48.21, width: 42.857, height: 89.286 }} />
        </div>
        <div className="absolute overflow-hidden rounded-[9.083px] border-[0.649px] border-[#d1d1e5] bg-[#e8ff5a]" style={{ left: 339, top: 285, width: 218, height: 129.762, boxShadow: "0 14px 30px -8px rgba(0,0,0,0.5)" }}>
          <span className={t} style={{ left: 11.03, top: 9.73, fontSize: 9.732 }}>Market Size</span>
          <p className="absolute text-[#0b4a2e]" style={{ left: 11.03, top: 24.01, width: 71.369, fontSize: 3.244, lineHeight: 1.4 }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          <Img src="m-circle1.svg" w={114.19} h={114.19} className="absolute" style={{ left: 96.67, top: 9.73 }} />
          <Img src="m-circle2.svg" w={70.071} h={70.071} className="absolute" style={{ left: 118.73, top: 48.66 }} />
          <Img src="m-circle3.svg" w={28.548} h={28.548} className="absolute" style={{ left: 139.49, top: 90.18 }} />
          <span className={t} style={{ left: 133.01, top: 21.41, fontSize: 2.92 }}>2032 ESTIMATION</span>
          <span className={t} style={{ left: 138.2, top: 27.25, fontSize: 5.19 }}>$56.15B</span>
          <span className={t} style={{ left: 147.28, top: 61.64, fontSize: 2.92 }}>2022</span>
          <span className={t} style={{ left: 144.68, top: 66.83, fontSize: 5.19 }}>$21.8B</span>
          <span className="absolute whitespace-nowrap leading-[normal] text-white" style={{ left: 145.98, top: 101.21, fontSize: 5.19 }}>$18B</span>
          <span className={t} style={{ left: 9.73, top: 82.4, fontSize: 29.845, letterSpacing: "-0.5969px" }}>$56B</span>
        </div>
        <div className="absolute bg-[#0a5bd6] px-[5px] py-[2px] text-[10.5px] font-medium leading-[normal] text-white" style={{ left: 40, top: 445.29 }}>sales-proposal-walmart.pptx</div>
        <div className="absolute bg-[#0a5bd6] px-[5px] py-[2px] text-[10.5px] font-medium leading-[normal] text-white" style={{ left: 339, top: 423.76 }}>q3-market-size.png</div>
      </motion.div>
    </>
  );
}

export { DWELLS, STEPS, SceneOne, SceneTwo, SceneThree, SceneFour };
