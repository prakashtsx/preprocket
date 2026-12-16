import type { Metadata } from "next";
import { Hero } from "@/features/home/hero";
import { Preview } from "@/features/home/preview";
import { Companies } from "@/features/home/companies";
import { Features } from "@/features/home/features";
import { Journey } from "@/features/home/journey";
import { FAQ } from "@/features/home/faq";
import { Contributors } from "@/features/home/contributors";

export const metadata: Metadata = {
  title: "Placement preparation for students and graduates",
  description: "Explore PrepRocket’s approach to software placement preparation, from topic-wise DSA practice and core computer science to revision and progress tracking.",
};

export default function Home() {
  return (
    <>
      <Hero />
      <Preview />
      <Companies />
      <Features />
      <Journey />
      <FAQ />
      <Contributors />
    </>
  );
}
