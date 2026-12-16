import { test, expect } from "vitest";
import { groups } from "@/features/home/explorer/catalog";

test("ten distinct local demos match the approved category order", () => {
  expect(groups.map(group => group.items.map(item => item.title))).toEqual([
    ["DSA Practice", "Core CS", "Aptitude", "Logical Reasoning", "Verbal Ability"],
    ["Company Prep", "Mock Tests", "Interview Prep"],
    ["Progress Analytics", "Notes & Revision"],
  ]);
  const items = groups.flatMap(group => group.items);
  expect(new Set(items.map(item => item.demo)).size).toBe(10);
  for (const item of items) expect(item.icon).toBeDefined();
});
