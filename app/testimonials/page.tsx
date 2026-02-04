import Container from "@/components/layout/Container";
import TestimonialsSection from "@/components/section/TestimonialsSection";
import Heading from "@/components/ui/Heading";
import Text from "@/components/ui/Text";
import { section_padding } from "@/data/style-config";

export default function TestimonialsPage() {
  return (
    <main>
      <section className={`${section_padding} animate-fade-in`}>
        <Container className="text-center max-w-3xl mx-auto">
          <Heading size="h1" className="text-white">
            Testimonials
          </Heading>
          <Text size="lg" color="muted" format="relaxed" className="mt-4">
            Trusted by collaborators who value execution, reliability, and results.          
          </Text>
        </Container>
      </section>
      <div className="animate-fade-in-delay">
        <TestimonialsSection layout="grid" showSectionHeader={false} />
      </div>
    </main>
  );
}
