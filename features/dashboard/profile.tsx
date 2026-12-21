import Link from "next/link";
import { PlatformMark } from "./platform-mark";
import { ArrowUpRight, LockKeyhole, Trophy } from "lucide-react";
import { RocketMark } from "@/components/public/brand";
import { Identity } from "./shell";
import { platforms, type CodingProfile, type CodingSnapshot, type Platform, type Recognition } from "./model";

function profileUrl(profile: CodingProfile) {
  if (!profile.url || !URL.canParse(profile.url)) return;
  const url = new URL(profile.url);
  const host = platforms[profile.platform];
  if (url.protocol === "https:" && (url.hostname === host || url.hostname === "www." + host)) return url.href;
}

export function Coding({owner, profiles = [], snapshots = []}: {
  owner: string; profiles?: readonly CodingProfile[]; snapshots?: readonly CodingSnapshot[];
}) {
  const available = profiles.some(p => p.owner === owner && p.connection !== "unavailable");
  return (
    <section className="min-w-0 rounded-xl border bg-card px-5 pt-5 pb-2">
      <h2 className="text-lg font-bold tracking-[-.035em]">Coding profiles</h2>
      {!available && (
        <p className="mt-1 text-[13px] leading-5 text-muted-foreground">
          Profile linking is planned.
        </p>
      )}
      <ul className="mt-4 divide-y border-t">
        {(Object.keys(platforms) as Platform[]).map(platform => {
          const profile = profiles.find(p => p.platform === platform && p.owner === owner);
          const connected = profile?.connection === "connected";
          const href = connected ? profileUrl(profile) : undefined;
          const data = connected ? snapshots.find(s => s.owner === owner && s.profileId === profile.id) : undefined;
          return (
            <li key={platform} className="py-3.5 text-sm leading-5">
              <div className="flex flex-wrap items-center gap-3">
                <PlatformMark platform={platform} />
                <span className="font-medium">{platform}</span>
                <span className={available ? "ml-auto text-xs text-muted-foreground" : "sr-only"}>
                  {!profile || profile.connection === "unavailable" ? "Coming soon" : profile.connection}
                </span>
              </div>
              {connected && (
                <p className="mt-2 wrap-anywhere">
                  {href ? <a className="underline" href={href}>{profile.username || platform}</a> : profile.username}
                  {" · "}{profile.sync || "Sync unknown"}{profile.lastSuccess && ` · Last synced ${profile.lastSuccess}`}
                </p>
              )}
              {data && (
                <p className="mt-1 text-muted-foreground">{[
                  data.solved !== undefined && `${data.solved} solved`,
                  data.rating !== undefined && `Rating ${data.rating}`,
                  ...Object.entries(data.difficulty ?? {}).map(([key,n]) => `${key} ${n}`),
                  ...Object.entries(data.activity ?? {}).map(([date,n]) => `${date} · ${n} submissions`),
                ].filter(Boolean).join(" · ")}</p>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function Profile({owner, goal, rewards = [], streak, solved}: {
  owner: string; goal?: string; rewards?: readonly Recognition[]; streak?: number; solved?: string;
}) {
  const earned = rewards.filter(r => r.owner === owner && r.evidence.length && r.awardedAt);
  return (
    <section className="min-w-0 rounded-xl border bg-card p-5 text-[13px] leading-5">
      <h2 id="profile" tabIndex={-1} className="flex scroll-mt-5 flex-wrap items-center gap-2 rounded-sm text-base font-bold tracking-tight">
        <RocketMark className="size-5 text-teal-700 dark:text-teal-300" /> PrepRocket profile
        <span className="ml-auto flex items-center gap-1 text-xs font-normal tracking-normal text-muted-foreground">
          <LockKeyhole aria-hidden className="size-3" /> Private
        </span>
      </h2>
      <div className="mt-5 flex items-center gap-3 text-sm font-medium"><Identity owner={owner} /></div>
      {goal && <p className="mt-3 wrap-anywhere text-muted-foreground">{goal}</p>}
      {(solved || streak !== undefined) && (
        <p className="mt-2">{[solved, streak !== undefined && `${streak} day streak`].filter(Boolean).join(" · ")}</p>
      )}
      <h3 className="mt-5 flex items-center gap-2 border-t pt-4 font-medium">
        <Trophy className="size-4 text-amber-700 dark:text-amber-400" aria-hidden />
        Achievements &amp; rewards
      </h3>
      {earned.length
        ? earned.map(r => <p key={r.id}>{r.type} · {r.criterion}{r.xp !== undefined && ` · ${r.xp} XP`}</p>)
        : <p className="mt-1.5 text-muted-foreground">Study badges aren’t available yet.</p>}
      <Link href="/dashboard/portfolio" className="group mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal-700 hover:underline dark:text-teal-300">
        View portfolio <ArrowUpRight aria-hidden className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"/>
      </Link>
    </section>
  );
}
