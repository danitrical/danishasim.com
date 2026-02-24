import GlassCard from "./GlassCard";
import Heading from "./Heading";

export default function ProjectCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <GlassCard className="space-y-3">
      <Heading size="h3" className="text-xl font-medium">
        {title}
      </Heading>
      <p className="text-gray-400 text-sm">
        {description}
      </p>

      <span className="inline-block text-sm text-white/70">
        View →
      </span>
    </GlassCard>
  );
}
