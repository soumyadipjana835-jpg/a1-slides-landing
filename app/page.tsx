import { About } from "@/components/landing/About";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { EditPptx } from "@/components/landing/EditPptx";
import { Hero } from "@/components/landing/Hero";
import { FreeAlternative } from "@/components/landing/FreeAlternative";
import { Faq } from "@/components/landing/Faq";
import { QuickLinks } from "@/components/landing/QuickLinks";
import { Closing } from "@/components/landing/closing/Closing";
import { Nav } from "@/components/landing/Nav";
import { StickyCta } from "@/components/landing/StickyCta";
import { PresentOnline } from "@/components/landing/PresentOnline";
import { UseCases } from "@/components/landing/UseCases";
import { Templates } from "@/components/landing/Templates";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <UseCases />
        <About />
        <HowItWorks />
        <EditPptx />
        <Templates />
        <FreeAlternative />
        <PresentOnline />
        <Faq />
        <QuickLinks />
      </main>
      <Closing />
      <StickyCta />
    </>
  );
}
