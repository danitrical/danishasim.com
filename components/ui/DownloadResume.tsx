'use client';

import { trackResumeDownload } from "@/lib/ga";
import { cn } from "@/lib/utils";

type DownloadResumeButtonProps = {
  href?: string;
  label?: string;
  className?: string;
};

export default function DownloadResumeButton({
  href = "/resume/muhammad-danish-asim-resume.pdf",
  label = "Resume",
  className,
}: DownloadResumeButtonProps) {
  return (
    <a
      href={href}
      download
      onClick={trackResumeDownload}
      className={cn("inline-flex rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:border-white", className)}
    >
      {label} ↓
    </a>
  );
}
