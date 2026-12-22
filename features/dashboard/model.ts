// Read-only presentation contracts for a future validated, owner-scoped adapter.
type RecordRef = Readonly<{ owner: string; id: string }>;
export function owned<T extends {owner: string}>(owner: string, record?: T) {
  return owner && record?.owner === owner ? record : undefined;
}
export type Student = RecordRef & {
  name?: string; avatar?: string; goalId?: string; companies?: readonly string[];
  timeZone?: string; visibility: "private";
};
export type Goal = RecordRef & {
  outcome: string; target: number; unit: string; deadline?: string;
};
export type Task = RecordRef & {
  goalId: string; date: string; label: string; completed: boolean; destination?: "#subjects";
};
export const subjects = ["DSA", "Aptitude", "Reasoning", "Verbal", "Core CS", "SQL", "Mock Tests"] as const;
export type Subject = typeof subjects[number];
export type Item = RecordRef & {
  subject: Subject; topicId: string; kind: "question" | "topic"; difficulty?: string;
  attempts: readonly {id: string; correct?: boolean; seconds?: number}[];
  completed: boolean; revision?: string; lastActivity: string; resume?: "#subjects";
};
export type StudyEvent = RecordRef & {
  instant: string; date: string; timeZone: string; itemId: string;
  kind: "practice" | "lesson" | "revision" | "assessment"; label: string;
};
export type MockAttempt = RecordRef & {
  assessment: string; group: string; completedAt: string; score: number; scale: number; unit: string;
};
export const platforms = {
  LeetCode: "leetcode.com", GeeksforGeeks: "geeksforgeeks.org", CodeChef: "codechef.com",
};
export type Platform = keyof typeof platforms;
export type CodingProfile = RecordRef & {
  platform: Platform; username?: string; url?: string;
  connection: "unavailable" | "disconnected" | "connected";
  sync?: "updating" | "current" | "stale" | "failed"; lastSuccess?: string;
};
export type CodingSnapshot = RecordRef & {
  profileId: string; observedAt: string; solved?: number; difficulty?: Readonly<Record<string, number>>;
  activity?: Readonly<Record<string, number>>; rating?: number;
};
export type Recognition = RecordRef & {
  type: "streak" | "badge" | "challenge" | "record" | "milestone" | "goal";
  criterion: string; evidence: readonly string[]; progress?: number; awardedAt?: string;
  xp?: number; acknowledged?: boolean;
};
export type Bookmark = RecordRef & { resourceId: string; createdAt: string; updatedAt: string };
export type Note = Bookmark & { text: string };

export type Step = Pick<Task, "label" | "completed" | "destination">;
export function nextStep(lesson?: Step, task?: Step) {
  if (lesson?.destination && !lesson.completed) return `Resume ${lesson.label}`;
  if (task?.destination && !task.completed) return task.label;
  return "Review subjects";
}
