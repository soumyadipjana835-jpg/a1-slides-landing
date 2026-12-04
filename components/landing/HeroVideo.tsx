"use client";

import { useEffect, useRef, useState } from "react";

const SMALL = "/video/slides-demo.mp4";
const LARGE = "/video/slides-demo-hd.mp4"; // only downloaded when the viewer opens it

/** The hero clip, with a corner button that opens it large over a blurred page. */
export function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const big = useRef<HTMLVideoElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  // play only while on screen; stay on the poster for people who ask for less motion
  useEffect(() => {
    const v = video.current;
    if (!v || open || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.muted = true;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const d = dialog.current!;
    d.showModal(); // gives focus trapping and Escape for free
    const from = video.current?.currentTime ?? 0;
    video.current?.pause();
    const v = big.current!;
    v.muted = true;
    const start = () => {
      v.currentTime = from; // carry on from where the small one was
      v.play().catch(() => {});
    };
    v.addEventListener("loadedmetadata", start, { once: true });
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = overflow;
      v.removeEventListener("loadedmetadata", start);
    };
  }, [open]);

  const close = () => {
    if (video.current && big.current?.currentTime) video.current.currentTime = big.current.currentTime;
    setOpen(false);
  };

  return (
    <>
      <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-[8px] border border-[#0e1f5c]/10 bg-white shadow-[0_1px_3px_rgba(14,31,92,0.08),0_11px_22px_rgba(14,31,92,0.1),0_29px_58px_rgba(27,47,122,0.22)] lg:rounded-[16px]">
        <video ref={video} className="block size-full object-cover" src={SMALL} poster="/video/slides-demo-poster.jpg" muted loop playsInline preload="metadata" aria-label="A1 Office building and editing a slide deck" />
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Watch full screen"
          className="absolute bottom-2 right-2 flex size-8 items-center justify-center rounded-full bg-[#121216]/60 text-white transition-[background-color,transform] duration-150 hover:bg-[#121216]/75 active:scale-[0.94] lg:bottom-3 lg:right-3 lg:size-10"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M2.5 6V3.5a1 1 0 0 1 1-1H6M10 2.5h2.5a1 1 0 0 1 1 1V6M13.5 10v2.5a1 1 0 0 1-1 1H10M6 13.5H3.5a1 1 0 0 1-1-1V10" />
          </svg>
        </button>
      </div>

      {open && (
        <dialog ref={dialog} className="video-modal" aria-label="A1 Office demo video" onClose={close} onClick={(e) => e.target === e.currentTarget && close()}>
          <div className="video-modal__box">
            <button type="button" onClick={close} aria-label="Close video" className="absolute -top-12 right-0 flex size-10 items-center justify-center rounded-full border border-white/20 bg-white/15 text-white transition-[background-color,transform] duration-150 hover:bg-white/30 active:scale-[0.94]">
              <svg width="14" height="14" viewBox="0 0 14 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
                <path d="M2 2l10 10M12 2 2 12" />
              </svg>
            </button>
            <video ref={big} className="block size-full rounded-[10px] bg-white object-contain shadow-[0_30px_80px_rgba(5,8,30,0.45)] lg:rounded-[16px]" src={LARGE} muted loop playsInline controls autoPlay />
          </div>
        </dialog>
      )}
    </>
  );
}
