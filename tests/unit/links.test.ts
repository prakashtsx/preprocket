import { expect, test } from "vitest";
import { contact, faq, home, navigation, policies, publicChannels } from "@/content/public/links";

test("public shell uses approved targets and exposes no unverified channels", () => {
  expect([home, ...navigation, faq, contact, ...policies].map(link => link.destination))
    .toEqual(["/", "/#features", "/explore", "/about", "/#faq", "/contact", "/privacy", "/terms"]);
  expect(publicChannels.every(link => link.verified)).toBe(true);
});
