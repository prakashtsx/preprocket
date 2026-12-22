import type {Fields} from "./validation";
import type {PortfolioData} from "../portfolio/model";

export function portfolioFields(fields:Fields, card:boolean):Partial<PortfolioData["profile"]> {
  const common = {username:fields.username ?? undefined, companies:fields.target_companies};
  if (card) return {...common, skills:fields.skills.slice(0,4)};
  return {
    ...common, skills:fields.skills, goal:fields.placement_goal ?? undefined,
    location:fields.location ?? undefined, bio:fields.bio ?? undefined,
    college:fields.institution ?? undefined, education:fields.education ?? undefined,
    timeZone:fields.time_zone,
    links:{GitHub:fields.github_url ?? undefined, LinkedIn:fields.linkedin_url ?? undefined,
      Website:fields.website_url ?? undefined},
  };
}
