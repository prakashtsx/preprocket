import { platforms, type Platform, type CodingProfile, type CodingSnapshot, type Recognition, type Student } from "../dashboard/model";
import type { BadgeName } from "./badges";

export const sources = Object.keys(platforms) as Platform[];
export type Stats = {
  solved?: number;
  activeDays?: number;
  submissions?: number;
  current?: number;
  longest?: number;
  activity?: Readonly<Record<string, number>>; // ISO calendar dates, absent means unknown
  difficulty?: Partial<Record<"Easy" | "Medium" | "Hard", number>>;
  topics?: Readonly<Record<string, number>>;
};
export type Account = CodingProfile & {
  snapshot?: CodingSnapshot & Stats & { contests?: number; history?: {date:string; rating:number}[] };
  partial?: boolean;
};
export type SyncEvent = Pick<CodingProfile, "owner"|"id"|"sync"|"lastSuccess"> & {
  profileId:string; attemptedAt:string; error?: "rate-limit"|"unavailable"|"permission";
};
export type ExternalAward = {
  id:string; externalId:string; owner:string; platform:Platform; name:string;
  category:string; description:string; approvedArtwork?:string; earnedAt?:string;
  reference?:string; syncedAt?:string; sync:NonNullable<CodingProfile["sync"]>;
  provenance:string; verified:boolean;
};
export function verifiedAwards(owner:string, awards: ExternalAward[]) {
  return awards.filter(a=>owner && a.owner===owner && a.verified && a.externalId && a.provenance.trim());
}
export type Milestone = Recognition & {name:BadgeName; celebrate?:boolean};
export type PortfolioData = {
  profile:Student & {
    skills?:readonly string[]; completedTopics?:number; username?:string; bio?:string; location?:string; college?:string; education?:string;
    goal?:string; links?:Partial<Record<"GitHub"|"LinkedIn"|"Website",string>>;
    card?:{showGoal:boolean;showStats:boolean}; studyStreak?:number;
  };
  accounts:Account[];
  stats?:Stats;
  external?:ExternalAward[];
  milestones?:Milestone[];
  featured?:string[];
  through:string;
};
export function connections({accounts,profile}:PortfolioData) {
  return sources.map(platform=>{
    const account=accounts.find(a=>a.owner===profile.owner && a.platform===platform);
    const snapshot=account?.snapshot;
    const stats=account?.connection==="connected" && snapshot?.owner===profile.owner &&
      snapshot.profileId===account.id ? snapshot : undefined;
    return {platform,account,stats};
  });
}
