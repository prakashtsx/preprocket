"use client";

import { House, Compass, Info, LayoutGrid } from "lucide-react";
import { about, explore, features, home } from "@/content/public/links";
import { ExpandingNav } from "@/components/ui/expanding-nav";

const items = [
  {...home, icon: House}, {...features, icon: LayoutGrid},
  {...explore, icon: Compass}, {...about, icon: Info},
];

export function MainNav() {
  return <ExpandingNav items={items} section={features.destination}/>;
}
