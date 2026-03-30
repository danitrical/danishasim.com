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
      aria-label="Hire Me"
      onClick={trackEmailClick}
      className={`group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full px-5 py-2.5 transition-all duration-300 ${className}`}
      style={{
        background: "linear-gradient(135deg, rgba(34,211,238,0.15), rgba(167,139,250,0.10))",
        border: "1px solid rgba(34,211,238,0.25)",
        boxShadow: "0 0 0 rgba(34,211,238,0)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 0 24px rgba(34,211,238,0.2)";
        (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(34,211,238,0.5)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 0 0 rgba(34,211,238,0)";
        (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(34,211,238,0.25)";
      }}
    >
      {/* Shimmer sweep on hover */}
      <span
        className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.07), transparent)",
        }}
      />

      {/* Mail icon */}
      <span className="relative shrink-0 w-4 h-4 flex items-center justify-center">
        <Image src="/icons/mail.svg" alt="" width={16} height={16} className="object-contain" />
      </span>

      {/* Label */}
      <span className="relative hidden sm:inline text-sm font-semibold text-white tracking-wide">
        {label}
      </span>

      {/* Arrow — slides in on hover */}
      <span
        className="relative hidden sm:inline text-cyan-300 text-sm -translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300"
        aria-hidden
      >
        ↗
      </span>
    </a>
  );
}