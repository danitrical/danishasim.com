import { trackSocialClick } from "@/lib/ga";
import GlassCard from "./GlassCard";
import Image from "next/image";
import { social } from "@/data/social";
interface SocialLink {
  name: string;
  url: string;
  icon: string; // path to image or external URL
}

interface SocialLinksProps {
  links?: SocialLink[];
  className?: string;
}

export default function SocialLinks({ links = social, className }: SocialLinksProps) {
  return (
    <div className={`flex flex-wrap justify-center gap-3 sm:gap-2 md:gap-3 ${className}`}>
      {links.map((link) => (
        <a
          key={link.name}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-transform transform hover:scale-110"
          onClick={() => trackSocialClick(link.name)}
        >
          <GlassCard
            className="
              flex items-center justify-center 
              w-10 h-10 sm:w-12 sm:h-12 md:w-12 md:h-12 lg:w-14 lg:h-14 
              p-2 sm:p-3 md:p-4 
              rounded-full
            "
          >
            <Image
              src={link.icon}
              alt={link.name}
              width={6}
              height={6}
              className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 lg:w-9 lg:h-9 object-contain dark:invert"
            />
          </GlassCard>
        </a>
      ))}
    </div>
  );
}
