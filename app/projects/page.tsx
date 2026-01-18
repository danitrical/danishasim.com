import Container from "@/components/layout/Container";
import ProjectsSection from "@/components/section/ProjectsSlider";
import Heading from "@/components/ui/Heading";
import Text from "@/components/ui/Text";

export default function ProjectsPage() {
  return (
    <main className="py-16 sm:py-20 lg:py-28">
      <section className="pb-8 sm:pb-10 animate-fade-in">
        <Container className="text-center max-w-3xl mx-auto">
          <Heading size="h1" className="text-white">
            Projects
          </Heading>
          <Text size="lg" color="muted" format="relaxed" className="mt-4">
            A complete catalog of engineering work across AI, cloud, and product platforms.
          </Text>
        </Container>
      </section>
      <div className="animate-fade-in-delay">
        <ProjectsSection showMoreButton={false} layout="full" page={true} />
      </div>
    </main>
  );
}
