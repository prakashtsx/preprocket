import { expect, test } from "vitest";
import { nextStep } from "@/features/dashboard/model";

test("only a valid unfinished lesson takes priority", () => {
  const lesson = { label: "Arrays", completed: false, destination: "#subjects" as const };
  expect(nextStep(lesson, lesson)).toBe("Resume Arrays");
  expect(nextStep({...lesson, completed:true}, lesson)).toBe("Arrays");
  expect(nextStep({...lesson, destination:undefined})).toBe("Review subjects");
});
