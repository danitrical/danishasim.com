"use client";

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

const greetings = [
  "Hello 👋",          // English
  "Hola 👋",           // Spanish
  "Bonjour 👋",        // French
  "Hallo 👋",          // German
  "Ciao 👋",           // Italian
  "你好 👋",            // Chinese
  "اسلام عليكم 👋",     // Arabic
  "สวัสดี 👋", // Thai
  "안녕하세요 👋" // Korean
];

interface TypingGreetingProps {
  className?: string;
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseTime?: number;
}

export default function TypingGreeting({
  className,
  typingSpeed = 80,
  deletingSpeed = 50,
  pauseTime = 1200,
}: TypingGreetingProps) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = greetings[index % greetings.length];

    let timeout: NodeJS.Timeout;

    if (!isDeleting && text.length < current.length) {
      timeout = setTimeout(
        () => setText(current.slice(0, text.length + 1)),
        typingSpeed
      );
    } else if (isDeleting && text.length > 0) {
      timeout = setTimeout(
        () => setText(current.slice(0, text.length - 1)),
        deletingSpeed
      );
    } else if (!isDeleting && text.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), pauseTime);
    } else if (isDeleting && text.length === 0) {
      setIsDeleting(false);
      setIndex((prev) => prev + 1);
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, index, typingSpeed, deletingSpeed, pauseTime]);

  return (
    <div
      className={cn(
        "text-white font-medium",
        "text-lg sm:text-xl md:text-2xl",
        className
      )}
    >
      <span>{text}</span>
      <span className="ml-1 w-0.5 h-[1.3em] bg-white animate-blink" />
    </div>
  );
}
