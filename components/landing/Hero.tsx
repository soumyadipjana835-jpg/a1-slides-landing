import { HeroVideo } from "./HeroVideo";
import { PRIMARY } from "./Nav";
import { Section } from "./Section";

/* Hero — Figma 2119:56350 (copy) + 2119:56368 (video, 640 x 400) */
export function Hero() {
  return (
    <Section band="bg-[linear-gradient(180deg,#edf2ff_0%,#fbfbfc_100%)]" halo={["#fbfbfc", "#edf2ff"]}>
      <div className="flex flex-col gap-7 px-4 py-9 lg:grid lg:min-h-[627px] lg:grid-cols-[minmax(0,548fr)_minmax(0,640fr)] lg:items-center lg:gap-[clamp(24px,2.5vw,36px)] lg:px-[clamp(20px,2.4vw,35px)] lg:py-14">
        <div>
          <h1 className="text-[35px] font-bold leading-[1.1] tracking-[-0.02em] text-[#121217] lg:text-[clamp(32px,3.06vw,44px)] lg:leading-[1.12]">
            Free Online Slide Maker:
            <br className="hidden lg:block" /> <span className="text-[#6a6a6f]">Create</span> and <span className="text-[#6a6a6f]">Edit PowerPoint</span> Presentations
          </h1>
          <p className="mt-4 text-[16px] leading-[1.5] text-[#5b5b66] lg:mt-6 lg:text-[18px] lg:leading-[1.55]">
            Built the way the right expert would. Describe your topic or upload a PDF, and get a fully designed deck you can edit and download as PowerPoint.
          </p>
          <button id="hero-cta" type="button" className={`${PRIMARY} mt-6 flex h-[52px] w-full items-center justify-center gap-[10px] rounded-[14px] text-[17px] shadow-[0_1px_2px_rgba(15,60,245,0.18),0_10px_22px_rgba(15,60,245,0.32)] lg:mt-9 lg:h-[54px] lg:w-[163px]`}>
            Try for free
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3.5 9h11M10 4.5 14.5 9 10 13.5" /></svg>
          </button>
        </div>
        <HeroVideo />
      </div>
    </Section>
  );
}
