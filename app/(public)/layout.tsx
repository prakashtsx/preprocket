import { Header } from "@/components/public/header";
import { Footer } from "@/components/public/footer";
import type { ReactNode } from "react";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-60 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="mt-(--header-height) flex-1">{children}</main>
      <Footer />
    </>
  );
}
