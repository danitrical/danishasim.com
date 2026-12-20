'use client';

import { trackEmailClick } from "@/lib/ga";
import { cn } from "@/lib/utils";

type HireMeButtonProps = {
  email?: string;
  label?: string;
  className?: string;
};

const DEFAULT_EMAIL = "danitrical@outlook.com";

export default function HireMeButton({
  email = DEFAULT_EMAIL,
  label = "Hire me",
  className,
}: HireMeButtonProps) {
  return (
    <a
      href={`mailto:${email}?subject=Hiring%20Inquiry`}
      onClick={trackEmailClick}
      className={cn("inline-flex rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black hover:bg-white/85", className)}
    >
      {label}
    </a>
  );
}
