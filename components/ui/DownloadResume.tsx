'use client';
import { trackResumeDownload } from "@/lib/ga";
import Image from "next/image";

type DownloadResumeButtonProps = {
  href?: string;
  label?: string;
  className?: string;
};

export default function DownloadResumeButton({
  href = "/resume/muhammad-danish-asim-resume.pdf",
  label = "Resume",
  className = "",
}: DownloadResumeButtonProps) {
  return (
    <a
      href={href}
      download
      className={`
        inline-flex items-center gap-2
        w-12 h-12 justify-center px-0
        sm:w-auto sm:h-auto sm:justify-start sm:px-5 sm:py-3
        rounded-full

        bg-cyan-400/15 backdrop-blur-lg
        border border-cyan-300/30

        text-cyan-100 font-medium
        shadow-lg

        hover:bg-cyan-400/25
        hover:shadow-[0_0_30px_rgba(34,211,238,0.35)]
        transition-all duration-300
        ${className}
      `}
      aria-label="Download Resume"
      onClick={trackResumeDownload}
    >
      <Image src='/icons/download.svg' alt="hire-me" width={18} height={18} />
      <span className="hidden sm:inline">{label}</span>
    </a>
  );
}
