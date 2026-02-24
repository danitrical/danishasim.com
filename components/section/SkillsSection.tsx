import Container from "@/components/layout/Container";
import Heading from "@/components/ui/Heading";
import SkillPill from "@/components/ui/SkillPill";
import { skills } from "@/data/skills";
import { widget_gap } from "@/data/style-config";
import Reveal from "@/components/ui/Reveal";

export default function SkillsSection() {
  return (
    <section id="skills">
      <Container className={`flex flex-col  ${widget_gap}`}>
        <Reveal>
          <Heading size="h3" className="text-white text-center mb-5">
            Skills
          </Heading>

          <div className="grid grid-cols-1 md:grid-cols-3 sm:grid-cols-1 gap-4 space-y-5">
            {skills.map((group) => (
              <div key={group.category}>
                <Heading size="h6" className="text-lg text-gray-300 mb-4">
                  {group.category}
                </Heading>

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
        </Reveal>
      </Container>
    </section>
  );
}
