import { ReactNode } from "react";

export default function Marquee({ children }: { children: ReactNode }) {
  return (
    <div className="relative overflow-hidden w-full">
      <div className="flex gap-6 w-max animate-marquee hover:[animation-play-state:paused]">
        {children}
        {children}
      </div>
    </div>
  );
}
