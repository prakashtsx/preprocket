import { ThemeToggle } from "@/components/theme/toggle";
import { AccountLinks } from "./account-links";
import { Brand } from "./brand";
import { MainNav } from "./main-nav";
import { MobileMenu } from "./mobile-menu";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 h-(--header-height) bg-background px-2 pt-4 sm:px-6">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between rounded-full border border-foreground/15 bg-card/95 pr-2 pl-4 shadow-sm backdrop-blur-md lg:grid lg:grid-cols-[1fr_auto_1fr] lg:pr-3 lg:pl-6">
        <div><Brand /></div>
        <div className="hidden lg:block"><MainNav /></div>
        <div className="flex items-center gap-1 justify-self-end lg:gap-2">
          <ThemeToggle />
          <div className="hidden items-center gap-1 lg:flex"><AccountLinks /></div>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
