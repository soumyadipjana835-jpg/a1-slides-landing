import { Section } from "./Section";

/* 02 · About — Figma 2119:56632, background 2119:54573 (three soft tints, inside the rails) */
const TINTS =
  "radial-gradient(59.5% 26.3% at 90.5% 70%, rgb(253 220 212 / .375), transparent), radial-gradient(65.8% 26.3% at -5.3% 64.7%, rgb(251 235 196 / .35), transparent), radial-gradient(55.6% 33.3% at 44.4% 13.3%, rgb(221 228 250 / .325), transparent)";

const CHIPS = [
  ["How it works", "#how-it-works"],
  ["Edit PPTX", "#edit-pptx"],
  ["FAQ", "#faq"],
] as const;

const B = ({ children }: { children: React.ReactNode }) => <strong className="font-medium text-[#16161c]">{children}</strong>;

export function About() {
  return (
    <Section>
      <div className="grid lg:min-h-[430px] lg:grid-cols-[minmax(0,435fr)_minmax(0,869fr)]" style={{ backgroundImage: TINTS }}>
        <header className="px-4 pt-10 lg:border-r lg:border-(--grid-line) lg:px-10 lg:py-16">
          <p className="kicker !tracking-normal">[02]&nbsp;&nbsp;About A1 Slides</p>
          <h2 className="mt-[14px] text-[28px] font-medium leading-8 tracking-[-0.02em] text-[#0b0b14] lg:mt-4 lg:text-[clamp(32px,3.06vw,44px)] lg:leading-[1.09]">
            A free online
            <br />
            slide maker
          </h2>
        </header>
        <div className="px-4 pb-10 pt-[14px] lg:px-10 lg:py-16">
          <p className="max-w-[790px] text-[15px] leading-6 text-[#6a6a78] lg:text-[19px] lg:leading-[30px]">
            A1 Office is a <B>free online slide maker</B> for creating and editing PowerPoint presentations in your browser. Start from a blank slide, pick a{" "}
            <a href="#templates" className="text-[#0f3cf5] underline underline-offset-2">ready-made template</a>, or type a simple prompt like “a 10-slide sales update for my team” and get a <B>first draft in seconds</B>. You can also open an existing .pptx file and edit it online, with <B>nothing to install</B>. Add your text and images, rearrange your slide deck and present from your browser or phone. It works just as well as a slideshow maker, for a team update, a class project or a birthday slide show. When you’re done, download your presentation slides as a <B>PowerPoint (PPTX)</B> file you can keep editing, or as a <B>PDF</B>.
          </p>
          <nav aria-label="Jump to" className="mt-5 lg:mt-7 flex flex-wrap items-center gap-[10px] text-[14px] text-[#6a6a78]">
            <span>Jump to</span>
            {CHIPS.map(([label, href]) => (
              <a key={href} href={href} className="rounded-full border border-[#e6e7ec] bg-white px-[15px] py-2 font-medium leading-[17px] text-[#16161c] transition-[background-color,transform] duration-150 hover:bg-[#f4f5f8] active:scale-[0.97]">
                {label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </Section>
  );
}
