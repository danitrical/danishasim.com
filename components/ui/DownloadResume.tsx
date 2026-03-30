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
      aria-label="Download Resume"
      onClick={trackResumeDownload}
      className={`group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full px-5 py-2.5 transition-all duration-300 ${className}`}
      style={{
        background: "linear-gradient(135deg, rgba(34,211,238,0.2), rgba(34,211,238,0.08))",
        border: "1px solid rgba(34,211,238,0.35)",
        boxShadow: "0 0 0 rgba(34,211,238,0)",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLAnchorElement;
        el.style.boxShadow = "0 0 28px rgba(34,211,238,0.3)";
        el.style.borderColor = "rgba(34,211,238,0.6)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLAnchorElement;
        el.style.boxShadow = "0 0 0 rgba(34,211,238,0)";
        el.style.borderColor = "rgba(34,211,238,0.35)";
      }}
    >
      {/* Shimmer sweep */}
      <span
        className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(34,211,238,0.08), transparent)",
        }}
      />

      {/* Download icon — bounces down on hover */}
      <span className="relative shrink-0 w-4 h-4 flex items-center justify-center group-hover:translate-y-0.5 transition-transform duration-300">
        <Image src="/icons/download.svg" alt="" width={16} height={16} className="object-contain" />
      </span>

      {/* Label */}
      <span className="relative hidden sm:inline text-sm font-semibold text-cyan-100 tracking-wide">
        {label}
      </span>
    </a>
  );
}