import { shadcn } from "@clerk/ui/themes";
import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme/provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "PrepRocket | Placement preparation", template: "%s | PrepRocket" },
  description: "Prepare for software placements with data structures, algorithms and core computer science resources.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <ClerkProvider appearance={{ theme: shadcn }}
            localization={{
              signIn: { start: { title: "Welcome back.", titleCombined: "Welcome back.",
                subtitle: "Continue your preparation journey.", subtitleCombined: "Continue your preparation journey." } },
              signUp: { start: { title: "Your next chapter starts here.",
                subtitle: "Start building the skills for your future career." } },
            }}
            signInUrl="/sign-in" signUpUrl="/sign-up"
            signInForceRedirectUrl="/dashboard" signUpForceRedirectUrl="/dashboard"
            afterSignOutUrl="/">
            {children}
          </ClerkProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
