import Link from "next/link";
import { cacheLife } from "next/cache";
import { policies } from "@/content/public/links";
import { Meteors } from "@/components/magicui/meteors";

async function Copyright() {
  "use cache";
  cacheLife("hours");
  return <small className="text-xs">© {new Date().getUTCFullYear()} PrepRocket</small>;
}

export function Footer() {
  return (
    <footer className="relative isolate">
      <Meteors />
      <div className="container-page @container pt-12 md:pt-20">
        <p className="relative text-center text-[19cqw] leading-none font-bold tracking-[-0.065em] text-zinc-500 hover:text-zinc-700 motion-safe:transition-colors motion-safe:duration-500 dark:hover:text-zinc-300">
          PrepRocket
        </p>
        <div className="mt-5 flex flex-col items-center justify-between gap-1 border-t py-6 text-muted-foreground sm:flex-row">
          <Copyright />
          <nav aria-label="Legal" className="flex gap-6 text-xs">
            {policies.map(link => (
              <Link key={link.destination} href={link.destination} prefetch={false} className="rounded-sm py-3 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
