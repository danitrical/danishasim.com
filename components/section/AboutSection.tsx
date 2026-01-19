import Container from "@/components/layout/Container";
import GlassCard from "@/components/ui/GlassCard";
import Heading from "@/components/ui/Heading";
import Text from "@/components/ui/Text";
import Reveal from "@/components/ui/Reveal";

export default function AboutSection() {
  return (
    <section>
      <Container>
        <Reveal>
          <GlassCard className="p-6 sm:p-8 md:p-10 mx-auto">
            <Heading size="h2" className="text-white mb-6 text-center">
              About Me
            </Heading>

            <Text color="default" format="relaxed" className="mb-4">
              Backend-focused Software Engineer building scalable, production-ready
              systems across cloud, data, and AI-driven products.
            </Text>

            <Text format="relaxed" className="mb-4">
              I specialize in designing backend systems that scale predictably,
              fail gracefully, and remain observable in production. Most of my work
              lives at the intersection of application logic and cloud
              infrastructure, where performance, reliability, and security
              actually matter.
            </Text>

            <Text format="relaxed" className="mb-4">
              I’ve worked across e-commerce, cloud platforms, and data-heavy
              systems, replacing fragile legacy workflows with event-driven
              architectures, clean APIs, and automation-first infrastructure. I
              care deeply about schema design, backward compatibility, and systems
              that evolve without breaking production.
            </Text>

            <Text format="relaxed">
              This portfolio is a living space where I document real projects,
              experiment with modern tooling, and share how I think about building
              software that holds up in the real world.
            </Text>
          </GlassCard>
        </Reveal>
      </Container>
    </section>
  );
}
