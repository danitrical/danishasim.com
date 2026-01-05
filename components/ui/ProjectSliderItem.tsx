"use client";

import { PROJECT_LINK_TYPE } from "@/constants/PROJECTS";
import DeviceMockup, { DeviceType } from "./DeviceMockup";
import GlassCard from "./GlassCard";
import Heading from "./Heading";

const LINK_IMAGE = {
  WEB: 'icons/web.png',
  ANDROID: 'icons/android.svg',
  IOS: 'icons/apple.svg',
}

const getLinkImage = (text: PROJECT_LINK_TYPE) => LINK_IMAGE[text];

export const GlassCardConfigured = ({type, image, title, desc, link}: {type: DeviceType, image: string, title: string, desc?: string, link: {link: string, text: PROJECT_LINK_TYPE}[]}) => {  
  const webPlaceHolder = "/placeholders/web.png";
  const mobilePlaceHolder = "/placeholders/mobile-placeholder.png";
  const placeholder = type === DeviceType.WEB ? webPlaceHolder : mobilePlaceHolder;
  return (
  <GlassCard className="flex flex-col gap-2">
      <div className="w-full h-48 sm:h-56 md:h-80 overflow-hidden rounded-lg perspective-distant-1000">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover rounded-xl transition-transform duration-500 transform hover:rotate-y-3 hover:rotate-x-3 hover:scale-105"
        />
        {/* <DeviceMockup 
          type={type}
          deviceImage={placeholder}
          screenshot={image}
        /> */}
      </div>
      <Heading size="h6" className="text-white mt-2">
        {title}
      </Heading>
      <p className="text-gray-400 text-sm sm:text-base wrap-break-words mb-2">{desc}</p>

      <div className="mt-auto flex flex-row gap-3 justify-left items-end">
        {
          link.map((lnk, idx) => (
            // <button key={idx} onClick={() => window.open(lnk.link, "_blank")} className="w-full px-4 py-2 bg-white/20 backdrop-blur-md hover:bg-white/30 text-white rounded-lg transition">
            //   {lnk.image ? <img src={lnk.image} alt={lnk.text} className="w-6" /> : lnk.text}
            // </button>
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
    <img
      src={getLinkImage(lnk.text)}
      alt={lnk.text}
      className="w-6 h-6 object-contain"
    />
  )}
</button>

          ))
        }
      </div>
    </GlassCard>);
}