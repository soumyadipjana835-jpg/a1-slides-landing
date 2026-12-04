"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useReducedMotionSafe } from "./useReducedMotionSafe";
import { useEffect, useRef, useState } from "react";
import { Section } from "./Section";
import { DWELLS, STEPS, SceneFour, SceneOne, SceneThree, SceneTwo } from "./editScenes";

/* eslint-disable @next/next/no-img-element */

const EASE = [0.32, 0.72, 0, 1] as const;
// background of each scene, and the height its artwork was drawn at
const SCENES = [
  { Scene: SceneOne, bg: "/edit/galaxy.jpg", h: 724 },
  { Scene: SceneTwo, bg: "/edit/bg2.jpg", h: 555 },
  { Scene: SceneThree, bg: "/edit/bg3.jpg", h: 555 },
  { Scene: SceneFour, bg: "/edit/bg4.jpg", h: 555 },
];

export function EditPptx() {
  const card = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ k: 1.2, h: 724 });
  const inView = useInView(card, { margin: "0px 0px -15% 0px" });
  const stageInView = useInView(slot, { amount: 0.35 });
  const reduce = useReducedMotionSafe();
  const [step, setStep] = useState(0);
  const [run, setRun] = useState(0); // restarts the scene and progress bar when a row is picked
  const play = inView && !reduce;
  const { Scene, bg, h } = SCENES[step];

  useEffect(() => {
    const el = slot.current!;
    const ro = new ResizeObserver(() => {
      const k = el.clientWidth / 460;
      setSize({ k, h: el.clientHeight / k });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // centre the artwork in whatever shape the slot is; scene 1 sits a touch lower in the short mobile slot
  const top = (size.h - h) / 2 + (step === 0 && size.h < 600 ? 9 : 0);

  return (
    <Section id="edit-pptx">
      <div className="px-[10px] py-4 lg:px-[23px] lg:py-6">
        <div ref={card} className="grid grid-cols-1 rounded-[28px] bg-[#16151f] p-5 lg:grid-cols-[minmax(0,504fr)_minmax(0,552fr)] lg:grid-rows-[auto_1fr] lg:gap-x-[clamp(32px,4.7vw,68px)] lg:rounded-[34px] lg:p-[clamp(32px,4.65vw,67px)]">
          <div>
            <h2 className="text-[28px] font-semibold leading-[33px] tracking-[-0.02em] text-white lg:text-[48px] lg:leading-[52px]">Edit PowerPoint files online</h2>
            <p className="mt-3 text-[15px] leading-[22px] text-white/[0.78] lg:mt-[17px] lg:text-[19.2px] lg:leading-8 lg:text-white/60">
              Got a .pptx file but no PowerPoint on this device? Open PowerPoint files in A1 Office and edit them online, right in your browser. Your text, layouts, images and slide order come through, so you can pick up exactly where you or a colleague left off.
            </p>
            <a href="#" className="mt-3 inline-flex h-10 items-center rounded-[12px] bg-white px-[18px] text-[15px] font-medium text-[#16151f] transition-[transform,background-color] duration-150 hover:bg-[#ececf3] active:scale-[0.97] lg:mt-[17px] lg:h-[51px] lg:px-6 lg:text-[18px]">
              Try for free now
            </a>
          </div>

          <div
            ref={slot}
            className="relative mx-auto mt-6 aspect-[306/355] w-full max-w-[460px] self-start overflow-hidden rounded-[16px] border border-white/[0.14] bg-[#0d1120] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:aspect-[552/869] lg:max-w-none lg:rounded-[10px]"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div key={`${step}-${run}`} className="absolute inset-0 overflow-hidden" initial={{ opacity: 0, scale: 1.015 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: EASE }}>
                <img src={bg} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
                <div className="absolute left-0 top-0 w-[460px]" style={{ height: h, transformOrigin: "0 0", transform: `scale(${size.k}) translateY(${top}px)` }}>
                  {/* scenes only start once they can be seen */}
                  {(stageInView || reduce) && <Scene />}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 lg:col-start-1 lg:row-start-2 lg:mt-[86px]">
            <div role="tablist" aria-orientation="vertical" className="flex flex-col border-t border-white/[0.14]">
              {STEPS.map((s, i) => {
                const on = i === step;
                return (
                  <button
                    key={s.title}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => {
                      setStep(i);
                      setRun((r) => r + 1);
                    }}
                    className="group relative flex flex-col items-start border-b border-white/[0.14] py-4 text-left lg:py-[22px]"
                  >
                    <span className={`text-[15px] font-medium leading-[21px] transition-colors duration-300 lg:text-[18px] lg:leading-[25px] ${on ? "text-white" : "text-white/[0.72] group-hover:text-white"}`}>{s.title}</span>
                    <motion.span initial={false} animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0 }} transition={{ duration: 0.4, ease: EASE }} className="block overflow-hidden">
                      <span className="block pt-[6px] text-[13px] leading-[19px] text-white/55 lg:pt-[7px] lg:text-[15.6px] lg:leading-6">{s.desc}</span>
                    </motion.span>
                    {on && (
                      <motion.span
                        key={`${step}-${run}`}
                        aria-hidden
                        className="absolute -bottom-px left-0 h-[2px] rounded-[1px] bg-[linear-gradient(90deg,#8e86ff,#4f46e5)]"
                        initial={{ width: play ? "0%" : "21%" }}
                        animate={{ width: play ? "100%" : "21%" }}
                        transition={{ duration: play ? DWELLS[step] / 1000 : 0, ease: "linear" }}
                        onAnimationComplete={() => {
                          if (play) setStep((v) => (v + 1) % STEPS.length);
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
            <p className="mt-[18px] text-[14px] font-medium leading-[21px] text-white/[0.72] lg:mt-6 lg:text-[18px] lg:leading-[25px]">It&apos;s the quickest way to work on online PowerPoint files from any computer, with nothing to install.</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
