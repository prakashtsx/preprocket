"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { palette } from "@/features/dashboard/shell";
import { companyLogo, companyNames } from "./companies";

export function CompanyLogo({ name }: { name: string }) {
  const src = companyLogo(name);
  const [failed, setFailed] = useState<string>();
  const words = name.split(/\s+/);
  const initials = words.length > 1 ? words[0][0] + words[1][0] : name.slice(0, 2);

  return (
    <span aria-hidden="true" className="grid size-[34px] shrink-0 place-items-center overflow-hidden rounded-full border border-black/10 bg-white text-[10px] font-bold text-slate-700 shadow-xs">
      {src && src !== failed ? (
        <Image src={src} alt="" width={24} height={24} unoptimized
          className="size-6 object-contain" onError={() => setFailed(src)} />
      ) : initials.toUpperCase()}
    </span>
  );
}

export function CompanyLogoGroup({ names }: { names: string[] }) {
  return (
    <span className="flex -space-x-1.5 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5">
      {names.slice(0, 3).map(name => <CompanyLogo key={name} name={name} />)}
      {names.length > 3 && (
        <span className="grid size-[34px] shrink-0 place-items-center rounded-full border bg-muted text-xs font-semibold text-foreground shadow-xs">
          +{names.length - 3}
        </span>
      )}
    </span>
  );
}

export function CompanyPopover({ names, title }: { names: string[]; title: string }) {
  const heading = useId();
  const companies = companyNames(names);
  if (!companies.length) return <span className="text-muted-foreground" aria-label="No company tags">—</span>;

  return (
    <Popover>
      <PopoverTrigger aria-label={"View all companies for " + title}
        className="group inline-flex min-h-10 cursor-pointer items-center rounded-full align-middle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600">
        <CompanyLogoGroup names={companies} />
      </PopoverTrigger>
      <PopoverContent aria-labelledby={heading} sideOffset={6} collisionPadding={12}
        className={palette + " flex max-h-[min(22rem,var(--radix-popover-content-available-height))] w-[min(26rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-2xl bg-(--elevated) p-0 shadow-lg duration-150"}
        onOpenAutoFocus={event => {
          // Keep the credit link from taking focus ahead of the list.
          event.preventDefault();
          document.getElementById(heading)?.focus({ preventScroll: true });
        }}>
        <h2 id={heading} tabIndex={-1} className="border-b px-4 py-3 text-sm font-semibold outline-none">Associated Companies</h2>
        <ul className="grid min-h-0 grid-cols-2 gap-x-3 gap-y-2 overflow-y-auto overscroll-contain p-3 text-sm">
          {companies.map(name => (
            <li key={name} className="flex min-w-0 items-center gap-2 leading-snug">
              <CompanyLogo name={name} />
              <span className="wrap-anywhere">{name}</span>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between gap-2 border-t px-4 py-2 text-xs text-muted-foreground">
          <span>Unverified source tags</span>
          <a href="/logos/companies/credits.txt" target="_blank" rel="noreferrer" className="underline underline-offset-2">Logo credits</a>
        </div>
      </PopoverContent>
    </Popover>
  );
}
