import Image from "next/image";
import Section from "@/components/layout/Section";
import { skills } from "@/data/skills";

// White artwork: inverted so it shows on the light tile.
const LIGHT_LOGOS = new Set(
  ["fastapi", "pinecone", "cicd", "numpy", "pandas", "openai", "rag", "langchain", "aws"].map((name) => `/icons/${name}.svg`)
);

export default function SkillsSection() {
  return (
    <Section id="skills" title="Skills">
      <dl className="space-y-6">
        {skills.map((group) => (
          <div key={group.category} className="grid gap-1 sm:grid-cols-[14rem_1fr] sm:gap-8">
            <dt className="text-sm text-white/55 sm:pt-1">{group.category}</dt>
            <dd>
              <ul className="flex flex-wrap gap-x-5 gap-y-3 text-sm">
                {group.items.map((skill) => (
                  <li key={skill.name} className="flex min-h-7 items-center gap-2">
                    {"icon" in skill && skill.icon && (
                      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-white/85">
                        <Image src={skill.icon} alt="" width={20} height={20} loading="eager" className={`h-5 w-5 object-contain grayscale ${LIGHT_LOGOS.has(skill.icon) ? "invert" : "brightness-50"}`} />
                      </span>
                    )}
                    {skill.name}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
