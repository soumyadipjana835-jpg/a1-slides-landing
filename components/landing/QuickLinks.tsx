import { Section } from "./Section";

const LINKS = ["AI presentation maker", "Pitch deck generator", "PDF to PowerPoint", "AI resume builder", "AI doc writer"];

export function QuickLinks() {
  return (
    <Section id="quick-links">
      <ul className="mx-auto flex flex-wrap justify-center gap-2 px-[10px] py-6 lg:py-14">
        {LINKS.map((l) => (
          <li key={l}>
            <a href="#" className="flex h-[37px] items-center rounded-full border border-[#e8e8ef] bg-white px-[18px] text-[14px] font-medium text-[#16161c] transition-[border-color,background-color,transform] duration-150 hover:border-[#cfd0dc] hover:bg-[#f7f7fa] active:scale-[0.97]">
              {l}
            </a>
          </li>
        ))}
      </ul>
      <div aria-hidden className="edge-marks" />
    </Section>
  );
}
