import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { PracticeAreas } from "@/components/sections/PracticeAreas";
import { Differentials } from "@/components/sections/Differentials";
import { ContentPreview } from "@/components/sections/ContentPreview";
import { Testimonials } from "@/components/sections/Testimonials";
import { Process } from "@/components/sections/Process";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <PracticeAreas />
      <Differentials />
      <ContentPreview />
      <Testimonials />
      <Process />
      <FinalCTA />
    </>
  );
}
