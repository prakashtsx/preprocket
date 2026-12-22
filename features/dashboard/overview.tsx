import { Suspense } from "react";
import { ArrowDown, Bookmark, Crosshair, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { nextStep, type Step } from "./model";
import { Activity, Subjects } from "./progress";
import { Coding, Profile } from "./profile";
import { Section } from "./section";
import { Launch } from "./launch";

type OverviewProps = {
  owner: string;
  name?: string | null;
  goal?: string;
  unavailable?: boolean;
  companies?: readonly string[];
  lesson?: Step;
  task?: Step;
};

export function Overview({owner, name, goal, companies, unavailable, lesson, task}: OverviewProps) {
  const resume = lesson?.destination && !lesson.completed;
  const targets = companies?.join(", ");
  return (
    <>
      <div className="mb-6">
        <h1 className="text-[1.7rem] leading-tight font-bold tracking-[-.045em] wrap-anywhere sm:text-[2rem]">
          Welcome back{name?.trim() && <>, <span className="text-teal-700 dark:text-teal-300">{name.trim()}</span></>}
        </h1>
        <p className="mt-2 flex items-start gap-2 text-sm leading-5 text-muted-foreground">
          <Target aria-hidden className="mt-0.5 size-4 shrink-0" />
          <span className="wrap-anywhere">
            {unavailable ? "Placement preferences unavailable" : goal || targets
              ? `${goal || "Placement goal not set"} · ${targets || "No target companies yet"}`
              : "No placement goal or target companies yet"}
          </span>
        </p>
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0">
          <section className="@container/mission group/mission overflow-hidden rounded-xl border border-teal-800/15 bg-card dark:border-teal-200/15">
            <div className="relative isolate overflow-hidden bg-linear-to-br from-teal-50 to-teal-100/80 p-5 sm:p-7 dark:from-[#10201f] dark:to-[#0c3435]">
              <Launch />
              <div className="relative @min-[570px]/mission:w-[64%]">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-teal-800 dark:text-teal-200">
                  <Crosshair aria-hidden className="size-4" />
                  <span className="tracking-[.11em] uppercase">Daily mission</span>
                  {!task && <span className="rounded-full bg-teal-800/10 px-2 py-0.5 text-[11px] font-medium dark:bg-teal-200/10">Suggested</span>}
                </div>
                <h2 className="mt-4 text-[22px] sm:text-2xl min-[86rem]:text-[27px] leading-[1.23] font-bold tracking-[-.04em] text-balance wrap-anywhere">
                  {task?.label || "Solve five aptitude problems"}
                </h2>
                <p className="mt-2 max-w-[20rem] text-sm text-balance leading-relaxed text-teal-950/80 dark:text-teal-50/80">
                  {task ? "Today’s study plan" : "Try percentages without a calculator. Review any mistakes."}
                </p>
                <Button asChild className="group mt-5 h-10 max-w-full @max-[570px]/mission:max-w-[calc(100%-5rem)] rounded-lg bg-teal-800 px-4 text-sm font-semibold text-white shadow-none hover:bg-teal-900 dark:bg-teal-300 dark:text-teal-950 dark:hover:bg-teal-200">
                  <a href="#subjects">
                    <span className="truncate">{nextStep(lesson,task)}</span>
                    <ArrowDown className="motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5" />
                  </a>
                </Button>
              </div>
            </div>
            <div className="flex items-start gap-2.5 border-t px-5 py-4 text-[13px] leading-5 sm:px-7">
              <Bookmark aria-hidden className="mt-0.5 size-4 shrink-0 text-teal-700 dark:text-teal-300" />
              <div className="flex flex-wrap gap-x-3 gap-y-1 wrap-anywhere">
                <h2 className="font-semibold">Continue learning</h2>
                <p className="text-muted-foreground">{resume ? lesson.label : "Resume here once progress saving is available."}</p>
              </div>
            </div>
          </section>
          <Subjects />
        </div>
        <div className="grid min-w-0 gap-6 md:max-xl:grid-cols-2 md:max-xl:[&>section:first-child]:col-span-2">
          <Suspense fallback={<Section state="pending" />}><Activity /></Suspense>
          <Coding owner={owner} />
          <Profile owner={owner} goal={goal} />
        </div>
      </div>
    </>
  );
}
