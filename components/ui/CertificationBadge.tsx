import Image from "next/image";

type CertificationBadgeProps = {
  image: string;
  title: string;
  link?: string;
};

export default function CertificationBadge({
  image,
  title,
  link,
}: CertificationBadgeProps) {
  const href = link?.trim() || image;

  return (
    <div
      className="
        flex gap-3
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
        width={150}
        height={150}
      />
      {/* <div className="font-medium text-xs sm:text-base">{title}</div> */}
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${title} credential`}
        className="
          mt-1
          inline-flex items-center justify-center
          rounded-full
          border border-white/20
          bg-white/10
          px-3 py-1
          text-xs font-medium uppercase tracking-wide
          text-white/90
          transition
          hover:bg-white/20
        "
      >
        View details
      </a>
    </div>
  );
}
