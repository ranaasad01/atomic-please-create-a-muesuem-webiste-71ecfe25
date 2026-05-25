"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from 'lucide-react';
import { navLinks } from "@/lib/data";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const isHome = pathname === "/";
  const solidBg = scrolled || !isHome;

  return (
    <header
      style={{ backgroundColor: solidBg ? "#1a1a2e" : "transparent" }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex flex-col leading-tight group">
            <span className="text-[#c9a84c] font-serif text-xl font-bold tracking-wide">
              MERIDIAN
            </span>
            <span className="text-white text-xs tracking-[0.2em] uppercase font-light">
              Museum of Art &amp; Culture
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={
                  pathname === link.href
                    ? "px-4 py-2 text-sm tracking-wide font-medium text-[#c9a84c]"
                    : "px-4 py-2 text-sm tracking-wide font-medium text-white/80 hover:text-[#c9a84c]"
                }
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/visit"
              className="ml-4 px-5 py-2.5 bg-[#c9a84c] text-[#1a1a2e] text-sm font-semibold tracking-wide hover:bg-[#e8c96a] rounded-sm"
            >
              Buy Tickets
            </Link>
          </nav>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white p-2 hover:text-[#c9a84c]"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden border-t border-white/10" style={{ backgroundColor: "#1a1a2e" }}>
          <nav className="flex flex-col px-4 py-4 gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={
                  pathname === link.href
                    ? "px-4 py-3 text-sm font-medium tracking-wide border-b border-white/5 text-[#c9a84c]"
                    : "px-4 py-3 text-sm font-medium tracking-wide border-b border-white/5 text-white/80 hover:text-[#c9a84c]"
                }
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/visit"
              className="mt-3 px-4 py-3 bg-[#c9a84c] text-[#1a1a2e] text-sm font-semibold text-center tracking-wide hover:bg-[#e8c96a] rounded-sm"
            >
              Buy Tickets
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
