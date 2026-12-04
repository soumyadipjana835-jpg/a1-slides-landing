"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { Section } from "./Section";

const EASE = [0.32, 0.72, 0, 1] as const;

const FAQS = [
  { q: "Is the online slide maker free?", a: "Yes. Making, editing and presenting slides is free, and you can download every deck as PowerPoint or PDF. Starting from a prompt uses credits, and you get free credits when you sign in." },
  { q: "How do I make a PowerPoint presentation online for free?", a: "Open A1 Office in your browser, start from a blank slide, a template or a short prompt, and add your content. When you're done, download it as a PowerPoint (.pptx) file. You don't need a PowerPoint licence." },
  { q: "Can I edit a PowerPoint (PPT) file online?", a: "Yes. Upload your .pptx file and edit it in your browser: change text, images, layouts and slide order. Then download it again as a PowerPoint file, so it still opens in PowerPoint." },
  { q: "How do I open a PPTX file without PowerPoint?", a: "Open A1 Office in any browser and upload the .pptx file. It opens straight away, so you can view, edit and present it without installing PowerPoint." },
  { q: "Is A1 Office a free alternative to PowerPoint and Google Slides?", a: "Yes. It's free to start, works in your browser and opens and saves PowerPoint (.pptx) files, so you can keep working on decks made in PowerPoint or exported from Google Slides." },
  { q: "How do I make a slideshow online for free?", a: "Open A1 Office in your browser, start from a blank slide, a template or a short prompt, add your text and images, then present it full screen or download it as PowerPoint or PDF." },
  { q: "Can I make a photo slideshow?", a: "Yes. Add your photos to the slides, put them in the order you want, then present the slideshow full screen from your browser or download it." },
  { q: "Can I present from my phone?", a: "Open your presentation in your phone’s browser to make edits or present. Changes are saved to your account, so the same deck is ready on your laptop." },
  { q: "Do I need to install anything?", a: "No. A1 Office works on any browser on desktop or mobile. Just visit a1office.co and you’re ready to create PowerPoint presentations." },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section id="faq">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,576fr)_minmax(0,648fr)] lg:px-10 lg:py-14">
        <header className="px-4 pb-7 pt-10 lg:border-0 lg:p-0">
          <p className="kicker">[07]&nbsp;&nbsp;FAQ</p>
          <h2 className="h2 mt-[14px] lg:mt-5 lg:max-w-[456px]">Frequently asked questions</h2>
        </header>
        <div className="split split-mob border-t border-(--grid-line) px-4 pt-1 lg:border-0 lg:p-0">
          {FAQS.map((f, i) => {
            const on = open === i;
            return (
              <div key={f.q} className="border-b border-[#e6e7ec] last:border-b-0">
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={on}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(on ? null : i)}
                    className={`group flex w-full items-center justify-between gap-4 pt-4 text-left lg:pt-6 ${i === 0 ? "lg:!pt-0" : ""} ${on ? "pb-2 lg:pb-[14px]" : `pb-[17px] ${i === FAQS.length - 1 ? "lg:pb-0" : "lg:pb-6"}`}`}
                  >
                    <span className="text-[15px] font-medium leading-[22px] text-[#0b0b14] lg:text-[20px] lg:leading-[28px]">{f.q}</span>
                    <span aria-hidden className={`relative flex size-[22px] shrink-0 items-center justify-center rounded-full transition-colors duration-200 lg:size-7 ${on ? "bg-[#e7e9fb]" : "bg-[#f3f4f8] group-hover:bg-[#e9ebf3]"}`}>
                      <span className="absolute h-[1.5px] w-[10px] rounded bg-[#0b0b14] lg:w-3" />
                      <motion.span className="absolute h-[1.5px] w-[10px] rounded bg-[#0b0b14] lg:w-3" initial={false} animate={{ rotate: on ? 0 : 90 }} transition={{ duration: 0.3, ease: EASE }} />
                    </span>
                  </button>
                </h3>
                <motion.div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} inert={!on} initial={false} animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0 }} transition={{ height: { duration: 0.35, ease: EASE }, opacity: { duration: 0.25 } }} className="overflow-hidden">
                  <p className="pb-[17px] text-[14px] leading-5 text-[#6b6b76] lg:pb-7 lg:text-[17px] lg:leading-[26px]">{f.a}</p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
