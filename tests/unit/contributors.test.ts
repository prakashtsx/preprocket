import { expect, test } from "vitest";
import { contributors } from "@/content/public/contributors";

test("the four approved profiles use local photos and only the supplied achievements", () => {
  expect(contributors.map(c => [c.name,c.photo])).toEqual([
    ["Kaish","/kaish.png"], ["Ravi Kishan","/ravi.png"],
    ["Vishnukant","/vishnu.png"], ["Sonu","/sonu.png"],
  ]);
  expect(contributors.filter(c => c.achievement).map(c => [c.name,c.achievement]))
    .toEqual([
      ["Kaish","GATE 2026 (1000 RANK)"],
      ["Ravi Kishan","TCS NQT Prime Selected"],
      ["Vishnukant","Placed in inTimeTec"],
      ["Sonu","Startup Founder"],
    ]);
  expect(contributors.every(c => c.role && c.description && !c.links?.length)).toBe(true);
});
