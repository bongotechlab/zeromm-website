import type { Metadata } from "next";
import { HomeHero } from "@/components/sections/HomeHero";
import { StudioIntro } from "@/components/sections/StudioIntro";
import { SelectedProjects } from "@/components/sections/SelectedProjects";
import { ServicesIndex } from "@/components/sections/ServicesIndex";
import { Philosophy } from "@/components/sections/Philosophy";
import { Process } from "@/components/sections/Process";
import { JournalFeature } from "@/components/sections/JournalFeature";
import { Testimonials } from "@/components/sections/Testimonials";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: { absolute: `${company.name} | Interior architecture studio in Dhaka, Bangladesh` },
  description:
    "Interior architecture for homes, offices, cafés and showrooms in Dhaka and Chattogram. Planned around daily life, detailed to the millimetre, built by our own teams.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <StudioIntro />
      <SelectedProjects />
      <ServicesIndex />
      <Philosophy />
      <Process />
      <Testimonials />
      <JournalFeature />
      <ClosingCta />
    </>
  );
}
