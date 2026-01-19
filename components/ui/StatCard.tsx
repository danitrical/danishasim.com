import GlassCard from "./GlassCard";

export default function StatCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <GlassCard className="text-center">
      <p className="text-3xl font-semibold">{value}</p>
      <p className="mt-1 text-sm text-gray-400">{label}</p>
    </GlassCard>
  );
}
