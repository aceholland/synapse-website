"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "EVENTS HUB", path: "/events" },
    { name: "EUREKA '26", path: "/eureka" },
    { name: "ABOUT", path: "/about" },
    { name: "SPONSORS", path: "/sponsors" },
    { name: "CONTACT", path: "/contact" },
  ];

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/[0.04] bg-[#0B0B14]/75 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo / Brand */}
          <div className="flex items-center">
            <Link href="/" className="group flex flex-col">
              <span className="font-display text-2xl font-black tracking-tighter text-white transition-colors duration-300 group-hover:text-spark-mint">
                SYNAPSE
              </span>
              <span className="text-[9px] font-bold tracking-[0.25em] text-[#6C5CE7] uppercase">
                E-CELL TIU
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`text-xs font-bold tracking-[0.15em] transition-colors duration-300 hover:text-white ${
                  isActive(link.path)
                    ? "text-[#00F5D4]"
                    : "text-white/60"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/eureka"
              className="inline-flex items-center gap-1 bg-[#00F5D4] text-[#0B0B14] hover:bg-[#00F5D4]/80 text-xs font-bold tracking-[0.15em] px-4 py-2.5 rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(0,245,212,0.2)] hover:shadow-[0_0_25px_rgba(0,245,212,0.4)]"
            >
              REGISTER
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-white/70 hover:text-white focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden border-b border-white/[0.04] bg-[#0B0B14]/95 backdrop-blur-xl animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="space-y-1 px-6 pt-2 pb-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                onClick={() => setIsOpen(false)}
                className={`text-sm font-extrabold tracking-[0.15em] py-2 transition-colors duration-300 ${
                  isActive(link.path)
                    ? "text-[#00F5D4]"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-2">
              <Link
                href="/eureka"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-1.5 w-full bg-[#00F5D4] text-[#0B0B14] hover:bg-[#00F5D4]/80 text-xs font-bold tracking-[0.15em] py-3 rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(0,245,212,0.2)]"
              >
                REGISTER NOW
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
