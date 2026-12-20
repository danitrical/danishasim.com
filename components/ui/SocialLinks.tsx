'use client';

import { trackSocialClick } from "@/lib/ga";
import { social } from "@/data/social";
import { cn } from "@/lib/utils";

export default function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/60", className)}>
      {social.map((link) => (
        <li key={link.name}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackSocialClick(link.name)}
            className="hover:text-white"
          >
            {link.name}
          </a>
        </li>
      ))}
    </ul>
  );
}
