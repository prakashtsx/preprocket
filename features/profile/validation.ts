import { z } from "zod";

const text = (limit: number) => z.string().trim()
  .refine(value => !value.includes("\0") && Array.from(value).length <= limit, "Check the length and remove invalid characters.");
const optional = (limit: number) => text(limit).nullable().transform(value => value || null);
function link(domain?: string) {
  return optional(2048).refine(value => {
    if (!value) return true;
    if (!/^https:\/\/[^/\\\s]/i.test(value) || /[\s\\]/.test(value) ||
        value.split("/")[2].includes("@") || !URL.canParse(value)) return false;
    const url = new URL(value);
    return url.protocol === "https:" && !!url.hostname && !url.username && !url.password &&
      url.href.length <= 2048 && (!domain || url.hostname === domain || url.hostname.endsWith("." + domain));
  }, domain ? "Enter an HTTPS link on " + domain : "Enter an HTTPS link without credentials.")
    .transform(value => value ? new URL(value).href : null);
}
const list = (limit: number, size: number) => z.array(text(size).min(1)).max(limit)
  .refine(items => new Set(items.map(item => item.toLowerCase())).size === items.length,
    "Remove repeated entries.");
function validZone(zone:string) {
  if (zone === "UTC") return true;
  if (!zone.includes("/")) return false;
  try {
    return new Intl.DateTimeFormat("en",{timeZone:zone}).resolvedOptions().timeZone.length > 0;
  } catch {
    return false;
  }
}

export const editable = z.strictObject({
  username: optional(30).refine(value => !value || (/^[a-zA-Z][a-zA-Z0-9_]{2,29}$/.test(value) &&
    !/^user_/i.test(value)), "Use 3–30 letters, digits or underscores. Start with a letter and avoid user_.")
    .transform(value => value?.toLowerCase() ?? null),
  bio: optional(500),
  location: optional(100),
  institution: optional(150),
  education: optional(150),
  github_url: link("github.com"),
  linkedin_url: link("linkedin.com"),
  website_url: link(),
  skills: list(20, 50),
  target_companies: list(10, 100),
  placement_goal: optional(200),
  time_zone: z.string().refine(validZone, "Choose a valid time zone."),
});
export type Fields = z.output<typeof editable>;
export const blank: Fields = {
  username:null, bio:null, location:null, institution:null, education:null, github_url:null,
  linkedin_url:null, website_url:null, skills:[], target_companies:[], placement_goal:null, time_zone:"UTC",
};
export const stored = z.strictObject({
  fields: editable,
  revision: z.int().positive(),
  identity_updated_at: z.iso.datetime({offset:true}).nullable(),
  display_name: z.string().nullable(),
  avatar_url: z.string().nullable(),
  created_at: z.iso.datetime({offset:true}),
  updated_at: z.iso.datetime({offset:true}),
});
export type Stored = z.output<typeof stored>;
