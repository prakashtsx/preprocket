import type { Platform } from "./model";

const colors = {
  LeetCode: "bg-amber-600 dark:bg-amber-400",
  GeeksforGeeks: "bg-green-700 dark:bg-green-400",
  CodeChef: "bg-orange-900 dark:bg-orange-200",
} satisfies Record<Platform, string>;

export function PlatformMark({platform}: {platform: Platform}) {
  return (
    <span aria-hidden
      className={`inline-block size-5 shrink-0 mask-contain mask-center mask-no-repeat ${colors[platform]}`}
      style={{maskImage: `url(/platforms/${platform.toLowerCase()}.svg)`}}
    />
  );
}
