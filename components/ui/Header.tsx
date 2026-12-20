"use client";

import Container from "@/components/layout/Container";
import Link from "next/link";
import HireMeButton from "@/components/ui/HireMeButton";
import { useState, useEffect } from "react";

const navLinks = [
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/projects" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/#contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-background/85 border-b border-white/10">
      <Container className="flex items-center justify-between py-4">
        <Link href="/" className="text-white text-lg font-semibold tracking-tight">
          Danish Asim
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-gray-300 hover:text-white transition"
            >
              {link.label}
            </Link>
          ))}
          <HireMeButton className="px-4 py-1.5" />
        </nav>

        {/* Hamburger — mobile only */}
        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span className={`block h-0.5 w-6 bg-white rounded transition-all duration-300 origin-center ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block h-0.5 w-6 bg-white rounded transition-all duration-300 ${menuOpen ? "opacity-0 scale-x-0" : ""}`} />
          <span className={`block h-0.5 w-6 bg-white rounded transition-all duration-300 origin-center ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </Container>

      {/* Mobile dropdown — absolutely positioned, no layout impact */}
      <div
        inert={!menuOpen}
        className={`md:hidden absolute left-0 right-0 top-full z-50 transition-all duration-300 ease-in-out ${
          menuOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col gap-1 px-6 py-4 bg-black/80 backdrop-blur-md border-b border-white/10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm text-gray-300 hover:text-white transition py-2 border-b border-white/5 last:border-none"
            >
              {link.label}
            </Link>
          ))}
          <HireMeButton className="mt-3 self-start" />
        </nav>
      </div>
    </header>
  );
}