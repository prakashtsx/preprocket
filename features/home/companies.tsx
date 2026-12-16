"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";
import { Marquee } from "@/components/magicui/marquee";
import { companies } from "@/content/public/home";

const preference = "(prefers-reduced-motion: no-preference)";

function subscribe(update: () => void) {
  const media = matchMedia(preference);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

export function Companies() {
  const motion = useSyncExternalStore(subscribe,
    () => matchMedia(preference).matches, () => false);
  const names = (
    <ul className={`flex items-center justify-center  ${
      motion ? "w-max gap-x-(--gap)" : "flex-wrap gap-x-5 gap-y-6 px-3 md:gap-x-12"
    }`}>
      {companies.map(({name, logo, width}) => (
        <li key={name} className="shrink-0">
          <Image src={logo} alt={name} width={width} height={44} unoptimized
            className="h-11 w-auto max-w-[34vw] object-contain dark:brightness-0 dark:invert dark:opacity-90 motion-safe:transition-transform motion-safe:hover:scale-105"
            style={{width}} />
        </li>
      ))}
    </ul>
  );
  return (
    <section id="companies" aria-labelledby="companies-title" className="container-page py-12 text-center md:py-16">
      <h2 id="companies-title" className="text-2xl font-semibold tracking-tight text-balance md:text-4xl">
        Prepare for your next opportunity.
      </h2>
      <p className="mt-3 text-base text-balance text-muted-foreground">
        Build the skills needed for leading service-based companies and MNCs.
      </p>
      <div className="my-6 flex items-center justify-center gap-2 bg-zinc-50 py-4 text-zinc-800 dark:bg-transparent dark:text-zinc-200 md:my-8 md:gap-4">
        {motion ? (
          <Marquee repeat={2} pauseOnHover
            className="min-w-0 flex-1 px-0 [--duration:48s] [--gap:clamp(3rem,6vw,5rem)] [mask-image:linear-gradient(90deg,transparent,black_9%,black_91%,transparent)]">
            {names}
          </Marquee>
        ) : names}
      </div>
      <p className="text-sm text-balance text-muted-foreground">
        These companies are preparation targets only. PrepRocket has no affiliation or partnership with them.{" "}
        <a className="underline underline-offset-4" href="/companies/credits.txt">Logo credits</a>
      </p>
    </section>
  );
}
