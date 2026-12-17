import { Intro } from "@/components/sections/Intro";
import { Highlights } from "@/components/sections/Highlights";
import { GameBlock } from "@/components/sections/GameBlock";

export default function PreviewPage() {
  return (
    <>
      <Intro />
      <Highlights />
      <GameBlock />
    </>
  );
}