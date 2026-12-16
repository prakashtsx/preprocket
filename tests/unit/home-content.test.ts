import { expect, test } from "vitest";
import { capabilities, companies, faqs, type Capability } from "@/content/public/home";
import { sample } from "./fixtures/home";

function valid(item: Capability, published: string[]) {
  if (item.status === "Upcoming") return !item.destination;
  if (item.status === "Available") return Boolean(item.destination);
  return item.status === "Preview only" && item.destination === "/explore" &&
    !!item.previewArea && published.includes(item.previewArea);
}

test("only the nine approved company names appear in order", () => {
  expect(companies.map(c => c.name)).toEqual(["TCS", "Infosys", "Wipro", "Accenture", "Cognizant", "Capgemini", "HCLTech", "Tech Mahindra", "IBM"]);
  expect(companies.map(c => c.order)).toEqual([1,2,3,4,5,6,7,8,9]);
});

test("five distinct capabilities reflect zero published samples", () => {
  expect(capabilities.map(c => c.key)).toEqual(["dsa", "cs", "progress", "notes", "revision"]);
  for (const item of capabilities) {
    expect(item.status).toBe("Upcoming");
    expect(valid(item, [])).toBe(true);
  }
});

test("reject mismatched previews, unavailable links and missing destinations", () => {
  expect(valid(sample, ["DSA"])).toBe(true);
  expect(valid(sample, ["core CS"])).toBe(false);
  expect(valid({...sample, status: "Upcoming"}, [])).toBe(false);
  expect(valid({...sample, status: "Available", destination: undefined}, [])).toBe(false);
});

test("ordered FAQ covers free access without promising lifetime pricing", () => {
  expect(faqs.map(q => q.key)).toEqual(["purpose", "pricing", "companies", "beginners", "areas", "progress", "assessments", "previews"]);
  expect(faqs.map(q => q.order)).toEqual([1,2,3,4,5,6,7,8]);
  expect(faqs[1].answer).toMatch(/initially free/i);
  expect(faqs[1].answer).not.toMatch(/forever|lifetime/i);
});
