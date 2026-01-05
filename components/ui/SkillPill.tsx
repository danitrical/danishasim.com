import Image from "next/image";

interface SkillPillProps {
  name: string;
  icon: string;
}

export default function SkillPill({ name, icon }: SkillPillProps) {
  return (
    <div
      className="
        flex items-center gap-2
        px-4 py-2
        rounded-full
        bg-white/10 backdrop-blur-md
        border border-white/20
        hover:bg-white/20
        transition
      "
    >
      <Image src={icon} alt={name} width={20} height={20} />
      <span className="text-sm text-white whitespace-nowrap">{name}</span>
    </div>
  );
}
