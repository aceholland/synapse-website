"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Trophy, Users, ShieldAlert, Sparkles, Activity } from "lucide-react";
import Countdown from "./components/Countdown";
import RegisterModal from "./components/RegisterModal";
import { events } from "@/config/events";

export default function Home() {
  const [selectedEvent, setSelectedEvent] = useState<any>(null);

  const eurekaEvent = events.find((e) => e.id === "eureka");
  const otherEvents = events.filter((e) => e.id !== "eureka").slice(0, 3);

  return (
    <div className="relative min-h-screen overflow-hidden py-12 md:py-20">
      
      {/* Radial neon glows in background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] left-[5%] w-[40vw] h-[40vw] neural-radial-1 rounded-full" />
        <div className="absolute bottom-[20%] right-[10%] w-[35vw] h-[35vw] neural-radial-2 rounded-full" />
        <div className="absolute top-[40%] left-[40%] w-[30vw] h-[30vw] neural-radial-3 rounded-full" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 space-y-16">
        
        {/* HERO BLOCK */}
        <div className="text-center md:text-left space-y-6 max-w-4xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/[0.03] border border-white/[0.06] rounded-full">
            <Activity className="w-3.5 h-3.5 text-[#00F5D4]" />
            <span className="text-[9px] font-bold tracking-[0.2em] text-[#00F5D4] uppercase">
              LIVE REGISTRY ACCESS GRANTED
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-8xl font-black tracking-tighter text-white leading-none uppercase">
            Pitch. Build. <br className="hidden md:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6C5CE7] to-[#00F5D4] glow-text-mint">
              Break Things.
            </span>
          </h1>

          <p className="text-sm md:text-base text-white/70 max-w-2xl leading-relaxed font-light">
            The official platform for Techno India University's Entrepreneurship Cell. 
            Home to Eureka and every regional event, built for a Gen-Z audience that expects speed, clarity, and a website that actually feels alive.
          </p>

          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <Link
              href="/eureka"
              className="bg-[#00F5D4] text-[#0B0B14] hover:bg-[#00F5D4]/80 text-xs font-bold tracking-widest px-6 py-3.5 rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(0,245,212,0.3)]"
            >
              REGISTER FOR EUREKA
            </Link>
            <Link
              href="/events"
              className="border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] text-white text-xs font-bold tracking-widest px-6 py-3.5 rounded-full transition-all duration-300"
            >
              BROWSE EVENTS
            </Link>
          </div>
        </div>

        {/* COUNTDOWN WIDGET BLOCK */}
        <div className="bento-card max-w-2xl">
          <div className="flex justify-between items-center mb-6">
            <div>
              <span className="text-[9px] font-bold tracking-[0.2em] text-[#6C5CE7] uppercase">
                LOCK_TIMER
              </span>
              <h3 className="font-display text-sm font-extrabold text-white uppercase mt-1">
                EUREKA '26 ROSTER DEADLINE
              </h3>
            </div>
            <span className="text-[9px] font-mono text-white/30 uppercase tracking-widest">
              STATUS: LEADING
            </span>
          </div>
          <Countdown />
        </div>

        {/* ASYMMETRIC BENTO GRID HIGHLIGHTS */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Card 1: Flagship Eureka Highlight (7 cols) */}
          <div className="bento-card md:col-span-7 flex flex-col justify-between min-h-[300px] border-[#6C5CE7]/30 hover:border-[#6C5CE7]/60 group">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <span className="text-[8px] font-black tracking-widest text-[#FFD60A] bg-[#FFD60A]/10 border border-[#FFD60A]/20 px-2 py-0.5 rounded uppercase">
                  FLAGSHIP QUALIFIER
                </span>
                <Trophy className="w-5 h-5 text-[#FFD60A]" />
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-black text-white group-hover:text-[#00F5D4] transition-colors duration-300 uppercase leading-none">
                EUREKA '26 ZONALS
              </h3>
              <p className="text-xs text-white/60 leading-relaxed font-light">
                Direct qualifier entry points to the National Entrepreneurship Challenge at IIT Bombay. 
                Compete for ₹2,50,000 equity-free seed allocations, incubation credits, and mentorship from lead investors.
              </p>
            </div>
            <div className="pt-6 border-t border-white/[0.04] mt-6 flex justify-between items-center">
              <span className="text-[10px] font-mono text-white/40 uppercase">
                INCUBATION SEED POOL // ₹2.5L
              </span>
              <Link
                href="/eureka"
                className="inline-flex items-center gap-1 text-[10px] font-bold text-[#00F5D4] hover:underline uppercase tracking-widest"
              >
                ACCESS MICROPORTAL
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Card 2: About Teaser (5 cols) */}
          <div className="bento-card md:col-span-5 flex flex-col justify-between min-h-[300px] hover:border-[#00F5D4]/30 group">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <span className="text-[8px] font-black tracking-widest text-[#6C5CE7] bg-[#6C5CE7]/10 border border-[#6C5CE7]/20 px-2 py-0.5 rounded uppercase">
                  THE SYSTEM
                </span>
                <Users className="w-5 h-5 text-[#6C5CE7]" />
              </div>
              <h3 className="font-display text-2xl font-black text-white group-hover:text-[#00F5D4] transition-colors duration-300 uppercase leading-none">
                WHO WE ARE
              </h3>
              <p className="text-xs text-white/60 leading-relaxed font-light">
                E-Cell TIU is the student-led sandbox built to commercialize campus prototypes. 
                We skip the corporate jargon, prioritize build validation, and help developers deploy stable projects.
              </p>
            </div>
            <div className="pt-6 border-t border-white/[0.04] mt-6">
              <Link
                href="/about"
                className="inline-flex items-center gap-1 text-[10px] font-bold text-white/80 hover:text-white hover:underline uppercase tracking-widest"
              >
                OUR MANIFESTO
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Card 3: Events Carousel (6 cols) */}
          <div className="bento-card md:col-span-6 space-y-4">
            <span className="text-[8px] font-black tracking-widest text-white/30 uppercase font-mono">
              [UPCOMING_CHALLENGES]
            </span>
            <div className="divide-y divide-white/[0.04] border-y border-white/[0.04] text-xs">
              {otherEvents.map((evt) => (
                <div key={evt.id} className="py-3 flex justify-between items-center hover:bg-white/[0.01] transition-colors">
                  <div>
                    <h4 className="font-bold text-white uppercase">{evt.title}</h4>
                    <p className="text-[10px] text-white/40">{evt.category} // {evt.date}</p>
                  </div>
                  <Link
                    href={`/events/${evt.id}`}
                    className="text-[9px] font-extrabold text-[#00F5D4] hover:underline uppercase tracking-wider"
                  >
                    CONFIG_SPEC →
                  </Link>
                </div>
              ))}
            </div>
            <Link
              href="/events"
              className="inline-flex items-center gap-1 text-[10px] font-bold text-white/45 hover:text-white uppercase tracking-widest mt-2"
            >
              VIEW EVENTS CATALOGUE
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          {/* Card 4: Instagram Feed Embed Mock (6 cols) */}
          <div className="bento-card md:col-span-6 flex flex-col justify-between min-h-[220px]">
            <div className="space-y-3">
              <span className="text-[8px] font-black tracking-widest text-[#00F5D4] bg-[#00F5D4]/10 border border-[#00F5D4]/20 px-2 py-0.5 rounded uppercase">
                SOCIAL FEED MOCK
              </span>
              <h3 className="font-display text-sm font-bold text-white uppercase">
                INSTAGRAM FEEDS LOG // @ecell_tiu
              </h3>
              
              {/* Desaturated image block row */}
              <div className="grid grid-cols-3 gap-2 pt-2">
                {[1, 2, 3].map((num) => (
                  <div key={num} className="aspect-square bg-white/[0.03] border border-white/5 relative overflow-hidden group rounded-lg">
                    <div className="absolute inset-0 bg-[#0B0B14] mix-blend-saturation opacity-85 group-hover:opacity-60 transition-opacity" />
                    <div className="absolute inset-0 flex items-center justify-center font-mono text-[9px] text-white/30">
                      IMG_0{num}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <a
              href="https://instagram.com/ecell_tiu"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[9px] font-extrabold text-[#6C5CE7] hover:underline uppercase tracking-wider pt-3"
            >
              FOLLOW LEDGER INQUIRIES ↗
            </a>
          </div>

        </div>

      </div>

      {/* Register dialog */}
      {selectedEvent && (
        <RegisterModal
          event={selectedEvent}
          isOpen={true}
          onClose={() => setSelectedEvent(null)}
        />
      )}
    </div>
  );
}
