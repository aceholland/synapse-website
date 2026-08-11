import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="relative z-10 mt-auto border-t border-white/[0.04] bg-[#07070E] py-16 text-white/60">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          {/* Brand block - occupy 2 columns on desktop for asymmetry */}
          <div className="md:col-span-2 space-y-6">
            <Link href="/" className="inline-block">
              <span className="font-display text-3xl font-black tracking-tighter text-white">
                SYNAPSE
              </span>
              <div className="text-[10px] font-bold tracking-[0.25em] text-[#6C5CE7] uppercase">
                E-CELL TIU
              </div>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-white/50">
              The official entrepreneurship & innovation wing of Techno India University. 
              We nurture ideation, fund validation, and help students transform raw code into viable business canvases.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/ecell_tiu"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-white/[0.03] hover:bg-white/[0.08] text-white hover:text-spark-mint transition-colors duration-300"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com/company/ecelltiu"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-white/[0.03] hover:bg-white/[0.08] text-white hover:text-spark-mint transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/ecelltiu"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-white/[0.03] hover:bg-white/[0.08] text-white hover:text-spark-mint transition-colors duration-300"
                aria-label="GitHub"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold tracking-[0.2em] text-white uppercase">
              RESOURCES
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/events" className="hover:text-white transition-colors duration-200 flex items-center gap-1">
                  Events Hub <ArrowUpRight className="w-3 h-3 text-white/30" />
                </Link>
              </li>
              <li>
                <Link href="/eureka" className="hover:text-white transition-colors duration-200 flex items-center gap-1">
                  Eureka Zonal <ArrowUpRight className="w-3 h-3 text-white/30" />
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors duration-200 flex items-center gap-1">
                  About Team <ArrowUpRight className="w-3 h-3 text-white/30" />
                </Link>
              </li>
              <li>
                <Link href="/sponsors" className="hover:text-white transition-colors duration-200 flex items-center gap-1">
                  Sponsors <ArrowUpRight className="w-3 h-3 text-white/30" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Address and Contact info */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold tracking-[0.2em] text-white uppercase">
              HEADQUARTERS
            </h4>
            <p className="text-sm leading-relaxed text-white/50">
              E-Cell Innovation Room,<br />
              Techno India University,<br />
              EM-4/1, Sector V, Salt Lake,<br />
              Kolkata, WB 700091
            </p>
            <p className="text-sm text-white/80">
              <a href="mailto:info@ecelltiu.in" className="hover:text-spark-mint underline underline-offset-4 decoration-white/10 transition-colors">
                info@ecelltiu.in
              </a>
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/[0.04] flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© 2026 E-Cell TIU. Built by students for students. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/admin" className="hover:text-white transition-colors duration-200">
              Admin Access
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors duration-200">
              FAQ & Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
