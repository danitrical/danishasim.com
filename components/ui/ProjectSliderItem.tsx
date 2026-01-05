"use client";

import GlassCard from "./GlassCard";
import Heading from "./Heading";

export const GlassCardConfigured = ({image, title, desc, link}: {image: string, title: string, desc: string, link: {link: string, text: string}[]}) => {  
  return (
  <GlassCard className="flex flex-col gap-2">
      <div className="w-full h-48 sm:h-56 md:h-64 overflow-hidden rounded-lg perspective-distant-1000">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover rounded-xl transition-transform duration-500 transform hover:rotate-y-3 hover:rotate-x-3 hover:scale-105"
        />
      </div>
      <Heading size="h5" className="text-white mt-2">
        {title}
      </Heading>
      <p className="text-gray-400 text-sm sm:text-base wrap-break-words">{desc}</p>
      <div className="flex gap-3 justify-center mt-4 flex-wrap">
        {
          link.map((lnk, idx) => (
            <button key={idx} onClick={() => window.open(lnk.link, "_blank")} className="w-full px-4 py-2 bg-white/20 backdrop-blur-md hover:bg-white/30 text-white rounded-lg transition">
              {lnk.text}
            </button>
          ))
        }
      </div>
    </GlassCard>);
}