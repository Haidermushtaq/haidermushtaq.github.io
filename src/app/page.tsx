import { MotionProvider } from "@/components/MotionProvider";
import { IndexRail } from "@/components/IndexRail";
import { Hero } from "@/components/Hero";
import { Abstract } from "@/components/Abstract";
import { Experiments } from "@/components/Experiments";
import { LatentSpace } from "@/components/LatentSpace";
import { TrainingLog } from "@/components/TrainingLog";
import { Query } from "@/components/Query";
import { Colophon } from "@/components/Colophon";

export default function Page() {
  return (
    <MotionProvider>
      <a className="skip" href="#abstract">
        Skip to content
      </a>
      <div className="columns grid" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} />
        ))}
      </div>
      <IndexRail />
      <div className="shell">
        <main>
          <Hero />
          <Abstract />
          <Experiments />
          <LatentSpace />
          <TrainingLog />
          <Query />
        </main>
        <Colophon />
      </div>
    </MotionProvider>
  );
}
