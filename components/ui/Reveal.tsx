"use client";

import React, { JSX, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type RevealProps<T extends keyof JSX.IntrinsicElements = "div"> = {
  as?: T;
  children: React.ReactNode;
  className?: string;
  delay?: number;
} & Omit<JSX.IntrinsicElements[T], "ref" | "className" | "style" | "children">;

export default function Reveal<T extends keyof JSX.IntrinsicElements = "div">({
  children,
  className,
  delay = 0,
  as,
  ...rest
}: RevealProps<T>) {
  const Tag = (as ?? "div") as any;

  const ref = useRef<Element | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const base =
    "opacity-0 translate-y-6 transition-all duration-700 ease-out will-change-transform will-change-opacity";
  const visible = isVisible ? "opacity-100 translate-y-0" : "";

  return (
    <Tag
      {...(rest as any)}
      ref={ref as any}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(base, visible, className)}
    >
      {children}
    </Tag>
  );
}
