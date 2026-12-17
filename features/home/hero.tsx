import { StudyScene } from "./study-scene";
import { brush } from "./brush";
import { BlurFade } from "@/components/magicui/blur-fade";
import { Compass } from "lucide-react";
import { DotPattern } from "@/components/magicui/dot-pattern";
import { Highlighter } from "@/components/magicui/highlighter";
import { StartLink } from "@/components/public/start-link";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section id="hero" className="relative isolate overflow-hidden text-center">
      <DotPattern className="-z-10 opacity-25 [mask-image:radial-gradient(ellipse_at_50%_38%,#0002_15%,#0009_57%,transparent_75%)]" />
      <div className="container-page pt-12 pb-16 md:pt-16 md:pb-24">
        <BlurFade>
          <p className={`${brush.className} mb-4 text-[clamp(1.625rem,4vw,2.125rem)] leading-tight text-foreground/75`}>
            Your future starts here.
          </p>
        </BlurFade>
        <BlurFade delay={0.1}>
          <h1 className="text-display font-bold">
            Launch your career.{" "}<br />
            <span className="text-foreground/70">Rise with </span>
            <Highlighter action="underline" color="#FF9800" isView delay={350} animationDuration={420} strokeWidth={3}>
              PrepRocket.
            </Highlighter>
          </h1>
        </BlurFade>
        <BlurFade delay={0.7}>
          <p className="mx-auto mt-8 text-base leading-relaxed text-balance text-muted-foreground md:text-xl">
            From your first line of code to your{" "}
            <span className="relative isolate inline-block whitespace-nowrap text-foreground dark:[&_svg]:opacity-35">
              <Highlighter action="highlight" color="#87CEFA" isView delay={980} animationDuration={360}>
                first offer letter
              </Highlighter>.
            </span>{" "}
            <br className="hidden sm:block" />
            One platform for your entire placement journey.
          </p>
        </BlurFade>
        <BlurFade delay={1.25}>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <StartLink label="Start Preparing" />
            <Button asChild variant="outline" className="h-12 rounded-full border-border bg-card px-6 dark:border-border dark:bg-card">
              <a href="#features"><Compass aria-hidden="true" />Explore Features</a>
            </Button>
          </div>
          <p className="mt-4 text-xs text-balance text-muted-foreground sm:text-sm">
            Currently in preview · Learning features coming soon
          </p>
        </BlurFade>
        <StudyScene />
      </div>
    </section>
  );
}
