import Link from "next/link";
import { home } from "@/content/public/links";

export function Brand() {
  return (
    <Link href={home.destination} aria-label="PrepRocket home"
      className="inline-flex items-center gap-2 rounded-sm text-[1.32rem] font-semibold tracking-[-.055em]">
      <RocketMark />
      PrepRocket
    </Link>
  );
}

export function RocketMark({className = "size-8"}: {className?: string}) {
  return (
      <svg aria-hidden="true" viewBox="0 0 40 40" className={className} fill="currentColor">
        <path fillRule="evenodd" d="M38 2C28 2 19 6 13 14l-7 1-5 6 10 1 7 7 1 10 6-5 1-7C34 21 38 12 38 2ZM29 14a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z"/>
        <path d="m10 25 2 2-9 9-2-2zm5 5 2 2-6 6-2-2z"/>
      </svg>
  );
}
