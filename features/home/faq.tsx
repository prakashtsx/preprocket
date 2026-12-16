import { Highlighter } from "@/components/magicui/highlighter";
import { brush } from "./brush";
import { Questions } from "./faq/questions";

export function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="container-page py-16 md:py-24">
      <Questions>
        <p className="font-mono text-[0.67rem] font-medium tracking-[.16em] text-muted-foreground">
          FREQUENTLY ASKED QUESTIONS
        </p>
        <h2 id="faq-title" className="mt-4 text-[clamp(1.875rem,4vw,3.5rem)] leading-[1.08] font-semibold tracking-[-.05em]">
          Good questions,{" "}
          <span className={`${brush.className} mt-1 block text-[1.2em] font-normal tracking-tight`}>
            <Highlighter action="underline" isView iterations={1} padding={3}
              animationDuration={780} color="var(--muted-foreground)">honest answers.</Highlighter>
          </span>
        </h2>
      </Questions>
    </section>
  );
}
