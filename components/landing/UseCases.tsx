/* eslint-disable @next/next/no-img-element */
import { Section } from "./Section";

/* 01 · What you can make — Figma 2119:56644 (mobile 2401:3239) */
const USES = [
  ["High school projects", "Class presentations, English-class talks, history reports and course projects, ready for the big day."],
  ["Nursing and health-science classes", "Pathophysiology reviews, pharmacy drug-info talks and case studies, with a references slide for your citations."],
  ["College presentations", "Group projects, psychology and ecology talks, research summaries and lab reports for any subject."],
  ["Business and economics", "SWOT analyses, product line reviews, economics decks and client proposals."],
  ["Medical talks", "Case presentations and conference talks for doctors, nurses and other colleagues."],
  ["Church and faith groups", "Sermon slides, Bible study lessons and theology talks for your congregation or class."],
  ["Small businesses", "Company overviews, service presentations and sales proposals for new clients."],
  ["Personal photo slideshows", "Birthdays, weddings, trips and family memories, with a short caption on each slide."],
] as const;

export function SectionHeader({ number, label, title, text, className = "" }: { number: string; label: string; title: React.ReactNode; text?: string; className?: string }) {
  return (
    <header className={`flex flex-col items-start ${className}`}>
      <p className="kicker">
        [{number}]&nbsp;&nbsp;{label}
      </p>
      <h2 className="h2 mt-[14px] lg:mt-9">{title}</h2>
      {text && <p className="lede mt-3 lg:mt-4">{text}</p>}
    </header>
  );
}

export function UseCases() {
  return (
    <Section>
      <SectionHeader
        number="01"
        label="What you can make"
        title="A Slideshow Maker for Every Occasion"
        text="People make slideshows for very different reasons, and this slideshow creator handles all of them. Pick a template that fits the occasion, add your words and pictures, and present it full screen."
        className="max-w-[1040px] px-4 pb-8 pt-10 lg:px-10 lg:pb-[51px] lg:pt-[62px]"
      />
      <ul className="split split-mob grid gap-[10px] border-t border-(--grid-line) px-[9px] pb-4 pt-4 lg:border-t-0 lg:grid-cols-2 lg:gap-0 lg:p-0">
        {USES.map(([title, text], i) => (
          <li key={title} className="use-cell flex lg:border-t lg:border-(--grid-line) lg:px-6 lg:pb-6 lg:pt-[23px] lg:even:border-l">
            <article className="group flex w-full items-center gap-3 rounded-[20px] border border-[#e6e7ec] bg-white px-3 py-[10px] transition-[border-color,box-shadow] duration-300 hover:border-[#d6d9e6] hover:shadow-[0_10px_28px_-12px_rgba(26,26,77,0.14)] lg:min-h-[160px] lg:gap-6 lg:p-4">
              <img src={`/uses/${i + 1}.png`} alt="" width={176} height={128} loading="lazy" className="h-[70px] w-[96px] shrink-0 rounded-[10px] object-cover transition-transform duration-300 group-hover:scale-[1.03] lg:h-auto lg:w-[clamp(120px,12.2vw,176px)] lg:rounded-[14px]" />
              <div className="min-w-0">
                <h3 className="text-[15px] font-semibold leading-[19px] tracking-[-0.01em] text-[#16161c] lg:text-[20px] lg:leading-6">{title}</h3>
                <p className="mt-1 text-[12px] leading-[17px] text-[#6b6b76] lg:mt-2 lg:text-[15px] lg:leading-[23px]">{text}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}
