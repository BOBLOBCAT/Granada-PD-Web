import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Highlights } from "@/components/sections/Highlights";
import { GameBlock } from "@/components/sections/GameBlock";
import { LatestNews } from "@/components/sections/LatestNews";
import { QuickLinks } from "@/components/sections/QuickLinks";
import { CtaBanner } from "@/components/sections/CtaBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <Highlights />
      <GameBlock />
      <LatestNews />
      <QuickLinks />
      <CtaBanner />
    </>
  );
}