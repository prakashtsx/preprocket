"use client";

import { useState, type ReactNode } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqs } from "@/content/public/home";
import { Mascot } from "./mascot";
import styles from "./faq.module.css";

export function Questions({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState("");
  return (
    <div className="grid items-start gap-8 md:grid-cols-[2fr_3fr] lg:gap-16">
      <div className="min-w-0 text-center md:pt-3 md:text-left">
        {children}
        <Mascot question={open} />
      </div>
      <Accordion type="single" collapsible value={open} onValueChange={setOpen}
        className={`min-w-0 space-y-3 ${styles.questions}`}>
        {faqs.map(({key, question, answer}) => (
          <AccordionItem key={key} value={key}
            className="rounded-2xl border bg-card transition-colors hover:bg-muted/55 last:border-b">
            <AccordionTrigger indicator="plus"
              className="items-center justify-start gap-3 rounded-2xl px-4 py-4 text-[0.9375rem] leading-relaxed hover:no-underline focus-visible:ring-2 focus-visible:ring-foreground lg:gap-4 lg:px-6 lg:py-5 lg:text-base">
              {question}
            </AccordionTrigger>
            <AccordionContent className="pr-5 pb-5 pl-12 text-sm leading-relaxed text-muted-foreground lg:pr-8 lg:pl-[3.75rem] lg:text-[0.9375rem]">
              {answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
