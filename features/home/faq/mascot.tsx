import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import styles from "./faq.module.css";

export function Mascot({question}: {question:string}) {
  const wrapper = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const visible = useInView(wrapper);
  const [hidden,setHidden] = useState(false);
  const running = visible && !hidden;
  useEffect(() => {
    const update = () => setHidden(document.hidden);
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  useEffect(() => {
    if (!question || !running || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const reaction = image.current?.animate(
      [{transform:"translateY(0)"},{transform:"translateY(-3px)"},{transform:"translateY(0)"}],
      {duration:460,easing:"ease-in-out"}
    );
    return () => reaction?.cancel();
  }, [question,running]);
  return (
    <div ref={wrapper} className={`relative mx-auto mt-7 w-[65%] max-w-56 md:mx-0 md:mt-10 md:w-[92%] md:max-w-sm ${styles.mascot}`}
      data-running={running}>
      <div data-float="" className={styles.float}>
        <Image ref={image} src="/image.png" width={1312} height={1199}
          loading="lazy" sizes="(min-width: 1200px) 384px, (min-width: 768px) 34vw, 224px"
          className="block h-auto w-full object-contain" alt="PrepRocket’s fluffy astronaut working at a laptop."/>
      </div>
      {question && <span key={question} data-question="" aria-hidden="true"
        className={`absolute top-[8%] right-[16%] text-3xl font-medium lg:text-4xl ${styles.question}`}>?</span>}
    </div>
  );
}
