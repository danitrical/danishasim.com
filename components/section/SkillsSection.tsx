import Container from "@/components/layout/Container";
import Heading from "@/components/ui/Heading";
import SkillPill from "@/components/ui/SkillPill";
import { skills } from "@/data/skills";
import { widget_gap } from "@/data/style-config";
import Reveal from "@/components/ui/Reveal";

const ACCENTS = ["#22d3ee", "#a78bfa", "#34d399", "#fb7185", "#fbbf24"];

export default function SkillsSection() {
  return (
    <section id="skills">
      <Container className={`flex flex-col ${widget_gap}`}>
        <Reveal className="text-center">
          <div className="inline-flex items-center justify-center mb-4">
            <span className="inline-block rounded-full bg-cyan-500/15 border border-cyan-300/30 text-cyan-300 text-xs font-semibold tracking-widest uppercase px-4 py-1.5">
              Skills
            </span>
          </div>
          <Heading size="h4" className="text-white leading-tight">
            What I{" "}
            <span className="font-normal text-blue-500">work with</span>
          </Heading>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {skills.map((group, idx) => {
              const accent = ACCENTS[idx % ACCENTS.length];
              return (
                <div
                  key={group.category}
                  className="relative rounded-2xl border border-white/10 p-5 sm:p-6 overflow-hidden"
                  style={{
                    background: `radial-gradient(ellipse at top left, ${accent}0d 0%, transparent 65%), rgba(255,255,255,0.03)`,
                  }}
                >
                  {/* Top accent line */}
                  <div
                    className="absolute top-0 left-6 right-6 h-px rounded-full"
                    style={{
                      background: `linear-gradient(to right, transparent, ${accent}80, transparent)`,
                    }}
                  />

                  {/* Category heading */}
                  <p
                    className="text-xs font-semibold tracking-widest uppercase mb-4"
                    style={{ color: accent }}
                  >
                    {group.category}
                  </p>

                  {/* Pills */}
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <SkillPill key={skill.name} name={skill.name} icon={skill.icon} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}