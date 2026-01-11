import Image from "next/image";

// components/ui/CertificationBadge.tsx
type CertificationBadgeProps = {
  image: string;
  title: string;
};

export default function CertificationBadge({
  image,
  title,
}: CertificationBadgeProps) {
  return (
    <div
      className="
        flex items-center gap-3
        flex-col
        items-center justify-center
        px-5 py-3
        rounded-xl

        bg-white/10 backdrop-blur-md
        border border-white/20

        text-white
        shadow-md

        hover:bg-white/20
        transition
      "
    >
      <Image
        src={image}
        alt={title}
        className="object-contain"
        width={200}
        height={200}
      />
      <div className="font-medium text-sm sm:text-base">{title}</div>
    </div>
  );
}
