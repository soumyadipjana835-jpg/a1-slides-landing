"use client";

import { useEffect, useState } from "react";

/**
 * Mobile and tablet only (Figma 2494:3119). Slides up once the hero's own button has
 * scrolled away, and leaves again when the closing "Create new deck" section arrives.
 */
export function StickyCta() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const check = () => {
      const hero = document.getElementById("hero-cta");
      const closing = document.querySelector(".closing");
      if (!hero || !closing) return;
      // 60 = nav height, 86 = this bar
      setOn(hero.getBoundingClientRect().bottom < 60 && closing.getBoundingClientRect().top > innerHeight - 86);
    };
    check();
    addEventListener("scroll", check, { passive: true });
    addEventListener("resize", check);
    return () => {
      removeEventListener("scroll", check);
      removeEventListener("resize", check);
    };
  }, []);

  return (
    <div
      id="sticky-cta"
      inert={!on}
      className={`fixed inset-x-0 bottom-0 z-40 h-[86px] border-t border-(--grid-line) bg-[#fbfbfc] transition-[transform,opacity,visibility] duration-[550ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none lg:hidden ${on ? "visible translate-y-0 opacity-100" : "invisible translate-y-[calc(100%+4px)] opacity-0"}`}
    >
      <div aria-hidden className="absolute inset-y-0 left-(--gutter) right-(--gutter) border-x border-(--grid-line)" />
      <span aria-hidden className="absolute -top-[3px] left-[calc(var(--gutter)-2px)] size-[5px] bg-(--mark)" />
      <span aria-hidden className="absolute -top-[3px] right-[calc(var(--gutter)-2px)] size-[5px] bg-(--mark)" />
      <div
        className={`absolute left-[calc(var(--gutter)+10px)] right-[calc(var(--gutter)+10px)] top-[17px] transition-transform delay-75 duration-[600ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${on ? "translate-y-0" : "translate-y-3"}`}
      >
        <button
          type="button"
          className={`${on ? "shimmer " : ""}relative block h-[50px] w-full overflow-hidden rounded-[18px] bg-[linear-gradient(171.8deg,#4467f7_0%,#2a52f6_35.7%,#0f3cf5_71.4%)] text-[17px] font-semibold text-white transition-[transform,filter] duration-150 hover:brightness-110 active:scale-[0.97]`}
        >
          Try for free
        </button>
      </div>
    </div>
  );
}
