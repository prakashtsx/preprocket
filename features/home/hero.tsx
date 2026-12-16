import { StudyScene } from "./study-scene";
import Link from "next/link";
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
        <p className="mb-6 inline-flex items-center gap-3 font-mono text-[0.67rem] font-medium tracking-[.18em] text-muted-foreground uppercase">
          <span className="h-px w-7 bg-current opacity-50" />
          Placement preparation · Preview
          <span className="h-px w-7 bg-current opacity-50" />
        </p>
        <h1 className="text-display font-semibold">
          Launch your career{" "}<br />
          <span className="text-muted-foreground">with </span>
          <Highlighter action="underline" color="var(--muted-foreground)" strokeWidth={2} padding={1}>PrepRocket</Highlighter>.
        </h1>
        <p className="mx-auto mt-7 max-w-3xl text-base/7 text-balance text-muted-foreground md:text-lg/8">
          Your all-in-one placement preparation platform. Master DSA, strengthen computer science fundamentals, practice aptitude and reasoning, prepare for company assessments, and track your progress.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">Available now: public website preview. Practice, assessments and tracking are planned.</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <StartLink label="Start Preparing" />
          <Button asChild variant="outline" className="h-12 rounded-full border-border bg-card px-6 dark:border-border dark:bg-card">
            <Link href="/explore" prefetch={false}><Compass aria-hidden="true" />Explore Resources</Link>
          </Button>
        </div>
        <StudyScene />
      </div>
    </section>
  );
}
