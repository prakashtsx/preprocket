import Image from "next/image";
import { Award, ExternalLink } from "lucide-react";
import type { Contributor } from "@/content/public/contributors";

const portraits = {
  butterfly: {clip:"url(#portrait-butterfly)", color:"bg-[#d9ccf7]", frame:"w-full top-0"},
  arch: {clip:"inset(0 round 50% 50% 10% 10% / 42% 42% 8% 8%)", color:"bg-[#ffd1b8]", frame:"w-[132%] -top-[3%]"},
  capsule: {clip:"inset(0 round 50% / 42%)", color:"bg-[#ffedac]", frame:"w-[128%] -top-[3%]"},
  stack: {clip:"url(#portrait-stack)", color:"bg-[#c2e3fb]", frame:"w-[175%] top-[1%]"},
};

export function ContributorProfile({profile}: {profile:Contributor}) {
  const {name,photo,shape,role,description,achievement,links} = profile;
  const {clip,color,frame} = portraits[shape];
  return (
    <article className="mx-auto max-w-72 text-center">
      <div data-portrait={shape} style={{clipPath:clip}}
        className={`group relative mx-auto aspect-[5/6] w-full max-w-60 overflow-hidden ${color}`}>
        <div className={`absolute left-1/2 aspect-[2/3] -translate-x-1/2 ${frame}`}>
          <Image src={photo} alt={`Portrait of ${name}, ${role}`} fill loading="lazy"
            sizes={shape === "stack" ? "(max-width: 540px) 75vw, 420px" : "(max-width: 540px) 60vw, 318px"}
            className="object-contain object-top motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:scale-[1.04]"/>
        </div>
      </div>
      <h3 className="mt-5 text-xl font-semibold tracking-tight sm:text-2xl">{name}</h3>
      {achievement && (
        <span className="mt-2 inline-flex max-w-full items-center text-balance min-[380px]:max-sm:min-h-10 gap-1.5 rounded-lg bg-muted px-2 py-1 text-xs font-medium">
          <Award aria-hidden="true" size={15} className="shrink-0"/>{achievement}
        </span>
      )}
      <p className="mt-3 text-sm leading-5 font-medium text-balance text-muted-foreground min-[380px]:min-h-15 sm:min-h-10">{role}</p>
      <p className="mt-3 text-sm leading-relaxed text-pretty text-muted-foreground">{description}</p>
      {links?.filter(link => link.verified).map(({platform,url}) => (
        <a key={url} href={url} aria-label={`${name} on ${platform}`}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-2 text-sm hover:underline">
          {platform}<ExternalLink size={15} aria-hidden="true"/>
        </a>
      ))}
    </article>
  );
}
