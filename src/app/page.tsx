import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { Results } from "@/components/sections/Results";
import { Services } from "@/components/sections/Services";
import { WhyUs } from "@/components/sections/WhyUs";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { Process } from "@/components/sections/Process";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { LeadGen } from "@/components/sections/LeadGen";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Results />
      <Services />
      <WhyUs />
      <CaseStudies />
      <Process />
      <Testimonials />
      <FAQ />
      <LeadGen />
    </>
  );
}
