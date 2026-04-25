"use client";

import { PROJECT_LINK_TYPE } from "@/constants/PROJECTS";
import GlassCard from "./GlassCard";
import Image from "next/image";
import { ProjectItem } from "@/types/types";

const LINK_IMAGE = {
  WEB: "/icons/web.png",
  ANDROID: "/icons/android.svg",
  IOS: "/icons/apple.svg",
  GIT: "/icons/github.svg",
  DOC: "/icons/doc.png",
  DEVPOST: "/icons/devpost.svg",
};

const LINK_LABEL: Record<PROJECT_LINK_TYPE, string> = {
  WEB: "Live",
  ANDROID: "Android",
  IOS: "iOS",
  GIT: "GitHub",
  DOC: "Docs",
  DEVPOST: "Devpost",
};

const getLinkImage = (text: PROJECT_LINK_TYPE) => LINK_IMAGE[text];

export const GlassCardConfigured = ({
  image,
  title,
  desc,
  link,
  categories,
}: ProjectItem) => {
  return (
    <GlassCard className="flex flex-col gap-0 overflow-hidden group p-0 h-full">
      {/* Image */}
      <div className="relative w-full aspect-video overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Gradient fade into card body */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Categories overlaid on image bottom */}
        {/* {categories.length > 0 && (
          <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
            {categories.map((category) => (
              <span
                key={category}
                className="px-2.5 py-0.5 rounded-full bg-black/50 backdrop-blur-sm border border-white/15 text-xs text-white/80 font-medium"
              >
                {category}
              </span>
            ))}
          </div>
        )} */}
      </div>

      {/* Card body */}
      <div className="relative flex flex-col gap-3 p-5 flex-1 overflow-hidden">

        {/* ── Abstract background decoration ── */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {/* Soft cyan orb — bottom right */}
          <div
            className="absolute -bottom-8 -right-8 w-40 h-40 rounded-full opacity-[0.07] group-hover:opacity-[0.14] transition-opacity duration-700"
            style={{ background: "radial-gradient(circle, #22d3ee, transparent 70%)" }}
          />
          {/* Soft violet orb — top right */}
          <div
            className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-[0.05] group-hover:opacity-[0.10] transition-opacity duration-700"
            style={{ background: "radial-gradient(circle, #a78bfa, transparent 70%)" }}
          />
          {/* Concentric rings — bottom right */}
          <svg
            className="absolute -bottom-7 -right-7 opacity-[0.08] group-hover:opacity-[0.18] transition-opacity duration-700"
            width="130" height="130" viewBox="0 0 130 130"
            fill="none" xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="65" cy="65" r="56" stroke="#22d3ee" strokeWidth="0.75" />
            <circle cx="65" cy="65" r="40" stroke="#a78bfa" strokeWidth="0.5" />
            <circle cx="65" cy="65" r="24" stroke="#22d3ee" strokeWidth="0.5" strokeDasharray="4 3" />
          </svg>
          {/* Diagonal hatch — top left */}
          <svg
            className="absolute top-0 left-0 opacity-[0.05] group-hover:opacity-[0.09] transition-opacity duration-700"
            width="68" height="68" viewBox="0 0 68 68"
            fill="none" xmlns="http://www.w3.org/2000/svg"
          >
            <line x1="0" y1="18" x2="18" y2="0" stroke="white" strokeWidth="0.5" />
            <line x1="0" y1="34" x2="34" y2="0" stroke="white" strokeWidth="0.5" />
            <line x1="0" y1="50" x2="50" y2="0" stroke="white" strokeWidth="0.5" />
            <line x1="2" y1="66" x2="66" y2="2" stroke="white" strokeWidth="0.5" />
          </svg>
        </div>

        {/* Content */}
        <h3 className="relative text-white font-semibold text-base sm:text-lg leading-snug">
          {title}
        </h3>

        <p className="relative text-gray-400 text-sm leading-relaxed line-clamp-3 flex-1">
          {desc}
        </p>

        {/* Links */}
        {link.length > 0 && (
          <div className="relative flex flex-row gap-2 mt-1 pt-4 border-t border-white/[0.07]">
            {link.map((lnk, idx) => (
              <button
                key={idx}
                onClick={() => window.open(lnk.link, "_blank")}
                className="
                  inline-flex items-center gap-2
                  px-3 py-1.5
                  rounded-full
                  bg-white/10 hover:bg-white/20
                  border border-white/15
                  text-white/70 hover:text-white
                  text-xs font-medium
                  transition-all duration-200
                "
              >
                {lnk.text && (
                  <Image
                    src={getLinkImage(lnk.text)}
                    alt={lnk.text}
                    className="w-3.5 h-3.5 object-contain"
                    width={14}
                    height={14}
                  />
                )}
                {lnk.text && LINK_LABEL[lnk.text]}
              </button>
            ))}
          </div>
        )}
      </div>
    </GlassCard>
  );
};