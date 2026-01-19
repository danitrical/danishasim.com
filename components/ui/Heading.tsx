import { cn } from "@/lib/utils";
import { JSX } from "react";

type HeadingSize = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

interface HeadingProps {
  size?: HeadingSize; // default h1
  children: React.ReactNode;
  className?: string;
  as?: keyof JSX.IntrinsicElements; // override tag if needed
}

export default function Heading({
  size = "h1",
  children,
  className,
  as,
}: HeadingProps) {
  const Tag = as || size;

  const sizeClasses: Record<HeadingSize, string> = {
    h1: "text-[clamp(2.5rem,6vw,5rem)] sm:text-[clamp(3rem,6vw,6rem)] font-bold leading-tight",
    h2: "text-[clamp(2rem,5vw,4rem)] sm:text-[clamp(2.5rem,5vw,5rem)] font-semibold leading-snug",
    h3: "text-[clamp(1.75rem,4vw,3rem)] sm:text-[clamp(2rem,4vw,4rem)] font-semibold leading-snug",
    h4: "text-[clamp(1.5rem,3.5vw,2.5rem)] sm:text-[clamp(1.75rem,3.5vw,3rem)] font-medium leading-snug",
    h5: "text-[clamp(1.25rem,3vw,2rem)] font-medium leading-snug",
    h6: "text-[clamp(1rem,2.5vw,1.5rem)] font-medium leading-snug",
  };

  return (
    <Tag className={cn(sizeClasses[size], "wrap-break-words", className)}>
      {children}
    </Tag>
  );
}
