import Container from "@/components/layout/Container";
import Heading from "@/components/ui/Heading";
import SkillPill from "@/components/ui/SkillPill";
import { skills } from "@/data/skills";

export default function SkillsSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-28">
      <Container>
        <Heading size="h2" className="text-white mb-10">
          Skills
        </Heading>

        <div className="grid grid-cols-1 md:grid-cols-3 sm:grid-cols-1 gap-4 space-y-5">
          {skills.map((group) => (
            <div key={group.category}>
              <h3 className="text-lg text-gray-300 mb-4">
                {group.category}
              </h3>

              <div className="flex flex-wrap gap-3">
                {group.items.map((skill) => (
                  <SkillPill
                    key={skill.name}
                    name={skill.name}
                    icon={skill.icon}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
