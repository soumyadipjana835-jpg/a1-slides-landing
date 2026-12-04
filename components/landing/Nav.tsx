/* eslint-disable @next/next/no-img-element */
export const PRIMARY = "bg-[linear-gradient(180deg,#4467f7_0%,#2a52f6_50%,#0f3cf5_100%)] text-white font-semibold transition-[transform,filter] duration-150 hover:brightness-110 active:scale-[0.97]";

export function Nav() {
  return (
    <header className="sticky top-0 z-40 flex h-[60px] items-center justify-between bg-[#fbfbfc] px-3 shadow-[0_1px_0_var(--grid-line)] lg:h-[72px] lg:px-12">
      <a href="#" className="flex items-center gap-[10px] whitespace-nowrap text-[18px] font-bold leading-[22px] text-ink max-[359px]:gap-2 max-[359px]:text-[16px]">
        <img src="/brand/logo.png" alt="" width={28} height={28} />
        A1 Office
      </a>
      <div className="flex items-center gap-[8px] whitespace-nowrap max-[359px]:gap-[6px] lg:gap-3">
        <button type="button" className="flex h-[34px] items-center gap-[4px] rounded-[9px] border border-[#0f3cf5]/20 bg-[#eef2ff] px-[10px] text-[13px] font-semibold text-[#0f3cf5] max-[359px]:px-2 max-[359px]:text-[12px] transition-[transform,background-color] duration-150 hover:bg-[#e4eaff] active:scale-[0.97] lg:h-[42px] lg:rounded-[12px] lg:px-[18px] lg:text-[14px]">
          <svg width="15" height="15" viewBox="0 0 15 15" fill="currentColor" aria-hidden><path d="M2 5.2l2.8 2.2L7.5 3l2.7 4.4L13 5.2l-1.1 6.3H3.1z" /></svg>
          Upgrade
        </button>
        <button type="button" className={`${PRIMARY} h-[34px] rounded-[9px] px-3 text-[13px] max-[359px]:px-[10px] max-[359px]:text-[12px] lg:h-[42px] lg:rounded-[12px] lg:px-[18px] lg:text-[15px]`}>Try for free</button>
      </div>
    </header>
  );
}
