import { ReactNode } from "react";

export default function Marquee({
  children,
  reverse = false,
}: {
  children: ReactNode;
  reverse?: boolean;
}) {
  return (
    <div className="relative overflow-hidden w-full">
      <div
        className={`flex gap-6 w-max hover:[animation-play-state:paused] ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {children}
        {children}
      </div>
    </div>
  );
}