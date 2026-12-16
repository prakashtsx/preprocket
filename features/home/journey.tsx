import { brush } from "./brush";
import { Highlighter } from "@/components/magicui/highlighter";
import { Roadmap } from "./roadmap/roadmap";


export function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="border-y bg-card py-16 md:py-24">
      <div className="container-page text-center">
        <Roadmap headingFont={brush.className}>
          <h2 id="journey-title" className="mt-4 text-[clamp(1.85rem,5vw,3.75rem)] leading-[1.07] font-semibold tracking-[-.05em]">
            From preparation{" "}
            <span className={`${brush.className} mt-1 block text-[1.24em] font-normal tracking-tight`}>
              <Highlighter action="underline" isView padding={3} color="var(--muted-foreground)"
                iterations={1} strokeWidth={2.5} animationDuration={850}>to possibility.</Highlighter>
            </span>
          </h2>
          <p className="mt-8 text-base text-balance text-muted-foreground md:text-lg">
            A structured journey towards your next career opportunity.
          </p>
        </Roadmap>
      </div>
    </section>
  );
}
