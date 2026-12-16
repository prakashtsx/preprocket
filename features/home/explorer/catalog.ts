import { BinarySearch } from "./binary-search";
import { Concepts } from "./concepts";
import { Aptitude, Reasoning, Verbal, Assessment } from "./questions";
import { Roadmap, Interview } from "./placement";
import { Analytics, Notes } from "./workspace";
import {
  Code2, Database, Calculator, Brain, Languages, Building2, Timer,
  MessagesSquare, ChartNoAxesCombined, NotebookPen,
} from "lucide-react";

export const groups = [
  { label: "Learn & Practice", items: [
    { title: "DSA Practice", icon: Code2, demo: BinarySearch },
    { title: "Core CS", icon: Database, demo: Concepts },
    { title: "Aptitude", icon: Calculator, demo: Aptitude },
    { title: "Logical Reasoning", icon: Brain, demo: Reasoning },
    { title: "Verbal Ability", icon: Languages, demo: Verbal },
  ]},
  { label: "Get Placement Ready", items: [
    { title: "Company Prep", icon: Building2, demo: Roadmap },
    { title: "Mock Tests", icon: Timer, demo: Assessment },
    { title: "Interview Prep", icon: MessagesSquare, demo: Interview },
  ]},
  { label: "Your Workspace", items: [
    { title: "Progress Analytics", icon: ChartNoAxesCombined, demo: Analytics },
    { title: "Notes & Revision", icon: NotebookPen, demo: Notes },
  ]},
];

export type Feature = typeof groups[number]["items"][number];
