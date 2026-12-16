"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
import { AccountLinks } from "./account-links";
import { useCurrentDestination } from "@/components/ui/expanding-nav";
import { features, home, navigation } from "@/content/public/links";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const current = useCurrentDestination(features.destination);

  useEffect(() => {
    const desktop = matchMedia("(min-width: 64rem)");
    function closeOnDesktop() {
      if (desktop.matches) setOpen(false);
    }
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon-lg" className="rounded-full lg:hidden" aria-label="Open navigation">
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="top" aria-describedby={undefined} className="max-h-dvh gap-5 overflow-y-auto px-(--gutter) pt-6 pb-8">
        <SheetTitle className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
          Navigation
        </SheetTitle>
        <nav aria-label="Mobile">
          {[home, ...navigation].map(link => (
            <SheetClose asChild key={link.destination}>
              <Link aria-current={current === link.destination ? link === features ? "location" : "page" : undefined} href={link.destination} prefetch={false} className="flex items-center justify-between border-t py-4 text-xl font-medium tracking-tight">
                {link.label}
                <ArrowUpRight aria-hidden="true" className="size-5 text-muted-foreground" />
              </Link>
            </SheetClose>
          ))}
        </nav>
        <AccountLinks onSelect={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  );
}
