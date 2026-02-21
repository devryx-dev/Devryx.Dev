import RainingLetters from "@/components/ui/modern-animated-hero-section";
import SelectedWork from "@/components/selected-work";
import WhatWeBuild from "@/components/what-we-build";
import OurProcess from "@/components/our-process";
import Testimonials from "@/components/testimonials";
import FinalCTA from "@/components/final-cta";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <RainingLetters />
      <WhatWeBuild />
      <SelectedWork />
      <OurProcess />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </>
  );
}
