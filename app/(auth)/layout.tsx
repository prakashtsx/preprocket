import Image from "next/image";
import type { ReactNode } from "react";
import { DotPattern } from "@/components/magicui/dot-pattern";
import { Brand, RocketMark } from "@/components/public/brand";
import { ThemeToggle } from "@/components/theme/toggle";
import { brush } from "@/features/home/brush";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-dvh flex-col lg:grid lg:grid-cols-2">
      <header className="flex items-center justify-between px-5 py-4 sm:px-10 lg:absolute lg:inset-x-0 lg:top-0 lg:z-10 lg:py-7">
        <Brand />
        <ThemeToggle />
      </header>
      <aside className="relative isolate hidden flex-col items-center justify-center overflow-hidden border-r bg-card px-10 py-28 text-center lg:flex">
        <DotPattern className="-z-10 opacity-15 [mask-image:radial-gradient(ellipse,black,transparent_75%)]" />
        <div className="mb-8 rounded-3xl border bg-background p-4 shadow-lg shadow-black/5">
          <RocketMark className="size-12" />
        </div>
        <p className="text-[clamp(2.5rem,4vw,4.75rem)] leading-none font-semibold tracking-[-.06em]">
          Big dreams.<br /> Small steps.<br />
          <span className={`${brush.className} mt-2 block font-normal tracking-normal`}>Real progress.</span>
        </p>
        <Image src="/study-group.svg" alt="" width={1000} height={310}
          className="mt-12 w-full max-w-xl" />
      </aside>
      <main className="flex min-w-0 flex-1 flex-col items-center justify-center px-3 py-8 sm:px-6 lg:py-28">
        <div className="w-full max-w-[25rem] text-center">{children}</div>
      </main>
    </div>
  );
}
