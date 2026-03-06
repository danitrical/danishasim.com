'use client';

import { trackEmailClick } from "@/lib/ga";
import Image from "next/image";

type HireMeButtonProps = {
  email?: string;
  label?: string;
  className?: string;
};

const DEFAULT_EMAIL = "m.danishasim2000@gmail.com";

export default function HireMeButton({
  email = DEFAULT_EMAIL,
  label = "Hire Me",
  className = "",
}: HireMeButtonProps) {
  return (
    <a
      href={`mailto:${email}?subject=Hiring%20Inquiry`}
      className={`
        inline-flex items-center gap-2
        w-12 h-12 justify-center px-0
        sm:w-auto sm:h-auto sm:justify-start sm:px-5 sm:py-3
        rounded-full

        bg-white/15 backdrop-blur-lg
        border border-white/20

        text-white font-medium
        shadow-lg

        hover:bg-white/25
        hover:shadow-[0_0_30px_rgba(255,255,255,0.25)]
        transition-all duration-300
        ${className}
      `}
      aria-label="Hire Me"
      onClick={trackEmailClick}
    >
      <Image src='/icons/mail.svg' alt="hire-me" width={18} height={18} />
      <span className="hidden sm:inline">{label}</span>
    </a>
  );
}
