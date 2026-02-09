"use client";

import { PROJECT_LINK_TYPE } from "@/constants/PROJECTS";
import GlassCard from "./GlassCard";
import Heading from "./Heading";
import Text from "./Text";
import Image from "next/image";
import { ProjectItem } from "@/types/types";

const LINK_IMAGE = {
  WEB: '/icons/web.png',
  ANDROID: '/icons/android.svg',
  IOS: '/icons/apple.svg',
  GIT: '/icons/github.svg',
  DOC: '/icons/doc.png',
}

const getLinkImage = (text: PROJECT_LINK_TYPE) => LINK_IMAGE[text];

const renderBullets = (bullets: string[]) =>
  bullets.length ? (
    <div className="flex flex-col gap-2 mb-2">
      {bullets.map((_, i) => (
        <Text size="sm" key={i}>{`${i + 1}. ${_}`}</Text>
      ))}
    </div>
  ) : (
    ""
  );

const renderCategories = (categories: string[]) =>
  categories.length ? (
    <div className="flex flex-wrap gap-2 mb-2">
      {categories.map((category) => (
        <span
          key={category}
          className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-lg text-white/90"
        >
          {category}
        </span>
      ))}
    </div>
  ) : (
    ""
  );

export const GlassCardConfigured = ({ image, title, desc, link, bullets, categories }: ProjectItem) => {  
  return (
  <GlassCard className="flex flex-col gap-3">
      <div className="relative w-full aspect-square overflow-hidden rounded-lg perspective-distant-1000">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover rounded-xl transition-transform duration-500 transform hover:rotate-y-3 hover:rotate-x-3 hover:scale-105"
        />
      </div>
      <Heading size="h6" className="text-white mt-2">
        {title}
      </Heading>
      <p className="text-gray-400 text-sm sm:text-base wrap-break-words mb-2">{desc}</p>
      { renderCategories(categories) }
      { renderBullets(bullets) }
      <div className="mt-3 flex flex-row gap-3 justify-left items-end">
        {
          link.map((lnk, idx) => (
            <button
              key={idx}
              onClick={() => window.open(lnk.link, "_blank")}
              className="
                w-12 h-12
                flex items-center justify-start
                rounded-full
                bg-white/20 backdrop-blur-md
                hover:bg-white/30
                transition
                px-3
              "
            >
              {lnk.text && (
                <Image
                  src={getLinkImage(lnk.text)}
                  alt={lnk.text}
                  className="w-6 h-6 object-contain"
                  width={20}
                  height={20}
                />
              )}
            </button>
          ))
        }
      </div>
    </GlassCard>);
}
