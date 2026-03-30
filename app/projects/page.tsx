import Container from "@/components/layout/Container";
import ProjectsSection from "@/components/section/ProjectsSlider";
import Heading from "@/components/ui/Heading";
import Text from "@/components/ui/Text";
import { section_padding } from "@/data/style-config";

export default function ProjectsPage() {
  return (
    <main>
      <div className="animate-fade-in-delay">
        <ProjectsSection showMoreButton={false} layout="full" page={true} />
      </div>
    </main>
  );
}
