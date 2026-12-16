import { BlurFade } from "@/components/magicui/blur-fade";
import { Highlighter } from "@/components/magicui/highlighter";
import { contributors } from "@/content/public/contributors";
import { ContributorProfile } from "./contributor-profile";
import { brush } from "./brush";

export function Contributors() {
  return (
    <section id="contributors" aria-labelledby="contributors-title" className="border-t py-16 md:py-24">
      <div className="container-page text-center">
        <p className="font-mono text-[0.67rem] font-medium tracking-[.16em] text-muted-foreground">
          THE PEOPLE BEHIND PREPROCKET
        </p>
        <h2 id="contributors-title" className="mt-4 text-[clamp(1.9rem,5vw,3.75rem)] leading-[1.08] font-semibold tracking-[-.05em]">
          Built by students,{" "}
          <span className={`${brush.className} mt-1 block text-[1.2em] font-normal tracking-tight`}>
            <Highlighter action="underline" isView iterations={1} padding={3}
              animationDuration={780} color="var(--muted-foreground)">for students.</Highlighter>
          </span>
        </h2>
        <p className="mx-auto mt-8 max-w-2xl text-base/7 text-balance text-muted-foreground md:text-lg/8">
          Meet the minds behind our curated preparation resources, bringing real experience and knowledge to your placement journey.
        </p>
        <svg aria-hidden="true" width="0" height="0" className="absolute">
          <defs>
            <clipPath id="portrait-butterfly" clipPathUnits="objectBoundingBox">
              <path d="M.5 .055 C.24 -.06 0 .005 0 .2 C0 .37 .14 .42 .14 .5 C.14 .58 0 .63 0 .8 C0 1 .25 1.05 .5 .94 C.75 1.05 1 1 1 .8 C1 .63 .86 .58 .86 .5 C.86 .42 1 .37 1 .2 C1 .005 .76 -.06 .5 .055Z"/>
            </clipPath>
            <clipPath id="portrait-stack" clipPathUnits="objectBoundingBox">
              <path d="M.28 0H.72 C1 0 1.1 .32 .82 .35 C1.06 .37 1.06 .64 .82 .66 C1.1 .7 1 1 .72 1 H.28 C0 1 -.1 .7 .18 .66 C-.06 .64 -.06 .37 .18 .35 C-.1 .32 0 0 .28 0Z"/>
            </clipPath>
          </defs>
        </svg>
        <div className="mt-12 grid grid-cols-1 gap-x-4 gap-y-12 min-[380px]:grid-cols-2 sm:gap-x-8 lg:mt-16 lg:grid-cols-4">
          {contributors.map((profile,index) => (
            <BlurFade key={profile.name} delay={index*0.09}>
              <ContributorProfile profile={profile}/>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
