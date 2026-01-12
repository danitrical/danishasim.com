// import Image from "next/image";
'use client';
import Hero from "@/components/ui/Hero";
import { trackHomePageView } from "@/lib/ga";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    trackHomePageView();
  }, []);

  return (
    <Hero />
  );
}
