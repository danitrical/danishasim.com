import { cn } from "@/lib/utils";
import { JSX } from "react";

type TextSize = "xs" | "sm" | "base" | "lg" | "xl";
type TextColor = "default" | "muted" | "subtle" | "black" | "white";
type TextFormat =
  | "normal"
  | "relaxed"
  | "tight"
  | "uppercase"
  | "italic"
  | "mono"
  | "emphasis";

interface TextProps {
  size?: TextSize; // default base
  color?: TextColor; // default default
  format?: TextFormat; // default normal
  children: React.ReactNode;
  className?: string;
  as?: keyof JSX.IntrinsicElements; // override tag if needed
}

export default function Text({
  size = "base",
  color = "default",
  format = "normal",
  children,
  className,
  as,
}: TextProps) {
  const Tag = as || "p";

  const sizeClasses: Record<TextSize, string> = {
    xs: "text-xs",
    sm: "text-sm",
    base: "text-base",
    lg: "text-lg",
    xl: "text-xl",
  };

  const colorClasses: Record<TextColor, string> = {
    default: "text-gray-300",
    muted: "text-gray-400",
    subtle: "text-gray-500",
    white: "text-white",
    black: "text-black",
  };

  const formatClasses: Record<TextFormat, string> = {
    normal: "leading-normal",
    relaxed: "leading-relaxed",
    tight: "leading-snug",
    uppercase: "uppercase tracking-wide",
    italic: "italic",
    mono: "font-mono",
    emphasis: "font-medium",
  };

  return (
    <Tag
      className={cn(sizeClasses[size], colorClasses[color], formatClasses[format], className)}
    >
      {children}
    </Tag>
  );
}
