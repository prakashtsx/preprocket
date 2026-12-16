import { BlurFade } from "@/components/magicui/blur-fade";
import { Explorer } from "./explorer/explorer";

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="relative isolate overflow-clip border-t py-16 md:py-24">
      <div className="container-page">
        <BlurFade>
          <div className="text-center">
            <p className="font-mono text-[0.68rem] font-medium tracking-[.16em] text-muted-foreground">
              YOUR COMPLETE PREPARATION WORKSPACE
            </p>
            <h2 id="features-title" className="mt-4 text-4xl font-semibold tracking-[-.05em] text-balance md:text-5xl lg:text-6xl">
              One platform. Endless possibilities.
            </h2>
            <p className="mt-4 text-base text-balance text-muted-foreground md:text-lg">
              Everything you need to prepare, practice and improve.
            </p>
          </div>
        </BlurFade>
        <Explorer />
      </div>
    </section>
  );
}
