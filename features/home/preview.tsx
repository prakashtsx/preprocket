import { Safari } from "@/components/magicui/safari";
import { BorderBeam } from "@/components/magicui/border-beam";
import { BlurFade } from "@/components/magicui/blur-fade";

export function Preview() {
  return (
    <section id="preview" className="container-page max-w-5xl text-center">
      <BlurFade>
        <div aria-hidden="true" className="relative rounded-2xl border bg-muted/50 p-1 shadow-xl md:rounded-3xl md:p-2">
          <Safari url="PrepRocket · Portfolio · Demo data" imageSrc="/portfolio-preview.webp" className="overflow-hidden rounded-xl" />
          <BorderBeam size={220} duration={4} transition={{repeat:0}} colorFrom="var(--foreground)" colorTo="var(--muted-foreground)" className="motion-reduce:hidden" />
        </div>
      </BlurFade>
      <h2 className="mt-6 text-sm font-medium">Coding portfolio · Demo data</h2>
      <p className="mt-1 text-sm text-muted-foreground">Fictional profile, coding activity and awards. Platform connections are planned.</p>
    </section>
  );
}
