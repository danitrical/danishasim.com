import GlassCard from "./GlassCard";

export default function ProjectCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <GlassCard className="space-y-3">
      <h3 className="text-xl font-medium">{title}</h3>
      <p className="text-gray-400 text-sm">
        {description}
      </p>

      <span className="inline-block text-sm text-white/70">
        View →
      </span>
    </GlassCard>
  );
}
