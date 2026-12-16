import { Safari } from "@/components/magicui/safari";
import { BorderBeam } from "@/components/magicui/border-beam";
import { BlurFade } from "@/components/magicui/blur-fade";

export function Preview() {
  return (
    <section id="preview" className="container-page max-w-5xl text-center">
      <BlurFade>
        <div aria-hidden="true" className="relative rounded-2xl border bg-muted/50 p-1 shadow-xl md:rounded-3xl md:p-2">
          <Safari url="PrepRocket · Dashboard preview" imageSrc="/dashboard-preview.svg" className="overflow-hidden rounded-xl grayscale [&_img]:invert dark:[&_img]:invert-0" />
          <BorderBeam size={220} duration={4} transition={{repeat:0}} colorFrom="var(--foreground)" colorTo="var(--muted-foreground)" className="motion-reduce:hidden" />
        </div>
      </BlurFade>
      <h2 className="mt-6 text-sm font-medium">Illustrative dashboard preview</h2>
      <p className="mt-1 text-sm text-muted-foreground">A sample study plan, topic progress and revision list. No student data is shown.</p>
    </section>
  );
}
