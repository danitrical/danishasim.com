import { PROJECT_LINK_TYPE } from "@/constants/PROJECTS";
import Image from "next/image";
import { ProjectItem } from "@/types/types";

const LINK_LABEL: Record<PROJECT_LINK_TYPE, string> = {
  WEB: "Live",
  ANDROID: "Android",
  IOS: "iOS",
  GIT: "GitHub",
  DOC: "Docs",
  DEVPOST: "Devpost",
};

export const ProjectCard = ({ image, title, desc, link, categories }: ProjectItem) => (
  <article className="group flex flex-col">
    <div className="relative aspect-[3/2] overflow-hidden rounded-xl border border-white/10 bg-white/5">
      <Image
        src={image}
        alt={title}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </div>
    <p className="mt-4 text-xs uppercase tracking-widest text-white/55">
      {categories.map((category) => category.replace(/^\S+ /, "")).join(" · ")}
    </p>
    <h3 className="mt-1 text-base font-semibold leading-snug">{title}</h3>
    <p className="mt-2 flex-1 text-sm leading-relaxed text-white/60">{desc}</p>
    {link.length > 0 && (
      <div className="mt-3 flex flex-wrap gap-4 text-sm font-semibold">
        {link.map((lnk) => (
          <a key={lnk.link} href={lnk.link} target="_blank" rel="noopener noreferrer" className="underline decoration-white/30 underline-offset-4 hover:decoration-white">
            {LINK_LABEL[lnk.text]} ↗
          </a>
        ))}
      </div>
    )}
  </article>
);
