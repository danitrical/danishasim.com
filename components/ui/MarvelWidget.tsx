"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const QUESTIONS = [
  { emoji: "🎯", text: "Is Bullseye gonna join forces with DareDevil?" },
  { emoji: "🐸", text: "Is Froggy still alive?? Anyone??" },
  { emoji: "💀", text: "Will Punisher finally put a bullet in Kingpin?" },
  { emoji: "🔨", text: "Can Thor go one movie without losing his hammer?" },
  { emoji: "🕷️", text: "How many more Spider-Men can they fit in one multiverse?" },
  { emoji: "🧲", text: "Is Magneto a villain or just a guy with daddy issues?" },
];

const INTERVAL = 3500;

export default function MarvelWidget() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % QUESTIONS.length);
        setVisible(true);
      }, 350);
    }, INTERVAL);
    return () => clearInterval(timer);
  }, []);

  const { emoji, text } = QUESTIONS[index];

  return (
    <div
      className="inline-flex items-center gap-3 rounded-full border border-white/[0.07] px-4 py-2.5"
      style={{
        background: "rgba(10, 10, 10, 0.55)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
      }}
    >
      {/* Marvel logo */}
      <Image src="/marvel.png" alt="Marvel" width={40} height={16} className="shrink-0 object-contain" />

      {/* rotating question */}
      <span
        className="text-sm text-white/70 leading-none transition-all duration-300 whitespace-nowrap"
        style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(4px)" }}
      >
        <span className="mr-1.5">{emoji}</span>
        {text}
      </span>

    </div>
  );
}
