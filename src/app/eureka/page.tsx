"use client";

import React, { useState, useEffect, useRef } from "react";
import { Trophy, Check, HelpCircle, Award, Star, ArrowRight } from "lucide-react";
import { events } from "@/config/events";
import RegisterModal from "../components/RegisterModal";
import Countdown from "../components/Countdown";

export default function EurekaMicrosite() {
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  const eurekaEvent = events.find((e) => e.id === "eureka") || events[0];

  useEffect(() => {
    const handleScroll = () => {
      if (!heroRef.current) return;
      const heroHeight = heroRef.current.offsetHeight;
      if (window.scrollY > heroHeight - 100) {
        setShowStickyBar(true);
      } else {
        setShowStickyBar(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const eligibilityFaqs = [
    {
      q: "Who is eligible to participate?",
      a: "Any undergraduate or postgraduate college student enrolled in a registered institution in India is eligible. You need a team of 2-4 members. Cross-college teams are permitted!"
    },
    {
      q: "My startup is in ideation phase, can I join?",
      a: "Absolutely! Eureka is specifically designed to take raw concepts and ideas and validate them. In fact, most of our applicants start with nothing but a pitch deck outline."
    },
    {
      q: "Do we have to travel to IIT Bombay?",
      a: "The early mentor rounds and the grand finale of Eureka 2026 will be hosted physically at the TIU Kolkata campus. The winning team then gets direct entry to the national rounds at IIT Bombay, where travel sponsorship/allowances will be provided."
    }
  ];

  const judges = [
    { name: "Vikramjit Roy", title: "Partner @ Neo Venture Capital", desc: "IIT Kharagpur Alumnus, VC seed investor." },
    { name: "Ananya Sen", title: "Founder @ SaaSify", desc: "Built SaaS tools to $5M ARR. Growth mentor." },
    { name: "Dr. A. K. Banerjee", title: "Incubation Lead, TIU", desc: "Deeptech commercialization expert." }
  ];

  const pastWinners = [
    { team: "Team AgriNode (2025)", prize: "NEC Semi-finalist", desc: "Built IoT crop-monitoring nodes. Raised ₹5L seed capital." },
    { team: "Krypton Labs (2024)", prize: "IIT Bombay Zonal", desc: "Decentralized GPU sharing network. Incubated at TIU Sandbox." }
  ];

  return (
    <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12 space-y-12 relative">
      
      {/* UPPER TIER: HERO SPOTLIGHT POSTER */}
      <div ref={heroRef} className="bento-card p-8 md:p-12 border-[#6C5CE7]/30 hover:border-[#6C5CE7]/45 space-y-6">
        
        {/* Collaborative Sticker */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FFD60A]/10 border border-[#FFD60A]/30">
          <Award className="w-4 h-4 text-[#FFD60A]" />
          <span className="text-[9px] font-black tracking-widest text-white uppercase">
            NEC × IIT BOMBAY QUALIFIER
          </span>
        </div>

        <div className="space-y-4">
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-black tracking-tighter text-white leading-[0.95] uppercase">
            PITCH YOUR BIG IDEA. <br />
            THE ROAD TO <span className="text-[#00F5D4] glow-text-mint">IIT BOMBAY.</span>
          </h1>
          <p className="max-w-2xl text-xs sm:text-sm text-white/70 leading-relaxed font-light">
            Eureka sits under the National Entrepreneurship Challenge by IIT Bombay. It reads as the anchor of the whole site. Treat it like a sub-brand within Synapse.
          </p>
        </div>

        {/* Countdown */}
        <div className="py-4 border-y border-white/[0.04] max-w-xl">
          <Countdown />
        </div>

        <div className="flex gap-4 pt-2">
          <button
            onClick={() => setIsRegisterOpen(true)}
            className="bg-[#00F5D4] text-[#0B0B14] hover:bg-[#00F5D4]/80 text-xs font-bold tracking-widest px-6 py-3.5 rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(0,245,212,0.25)] cursor-pointer"
          >
            REGISTER FOR EUREKA
          </button>
          <a
            href="#timeline"
            className="border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] text-white text-xs font-bold tracking-widest px-6 py-3.5 rounded-full transition-all duration-300"
          >
            VIEW TIMELINE MAP
          </a>
        </div>
      </div>

      {/* LOWER TIER: DETAILS INDEX */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left column details (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Journey Timeline */}
          <div id="timeline" className="bento-card space-y-4 scroll-mt-24">
            <span className="text-[9px] font-bold tracking-[0.2em] text-[#6C5CE7] uppercase">
              JOURNEY TIMELINE
            </span>
            <div className="divide-y divide-white/[0.05] border-y border-white/[0.05] text-xs mt-2">
              {eurekaEvent.timeline.map((step, idx) => (
                <div key={idx} className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-start">
                  <div className="sm:col-span-3 font-mono text-[9px] text-[#00F5D4] font-bold uppercase tracking-wider">
                    STEP_0{idx + 1} // {step.date}
                  </div>
                  <div className="sm:col-span-9 space-y-1">
                    <h4 className="font-bold text-white uppercase">{step.title}</h4>
                    <p className="text-[11px] text-white/50 font-light leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Judges & Past Winners */}
          <div className="bento-card space-y-4">
            <span className="text-[9px] font-bold tracking-[0.2em] text-[#6C5CE7] uppercase">
              JUDGES & PAST WINNERS
            </span>
            <div className="divide-y divide-white/[0.05] border-y border-white/[0.05] text-xs font-light mt-2">
              {pastWinners.map((w, idx) => (
                <div key={idx} className="py-3.5 flex justify-between items-start gap-4">
                  <div>
                    <h4 className="font-bold text-white uppercase">{w.team}</h4>
                    <p className="text-[10px] text-white/50 mt-0.5">{w.desc}</p>
                  </div>
                  <span className="text-[8px] font-bold text-[#FFD60A] bg-[#FFD60A]/10 border border-[#FFD60A]/30 px-2 py-0.5 rounded">
                    {w.prize}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Eligibility & Rules FAQs */}
          <div className="space-y-4">
            <span className="text-[9px] font-bold tracking-[0.2em] text-[#6C5CE7] uppercase">
              ELIGIBILITY & RULES
            </span>
            <div className="space-y-3 mt-2">
              {eligibilityFaqs.map((faq, idx) => (
                <details
                  key={idx}
                  className="group bg-[#12121E] border border-white/[0.04] p-4 cursor-pointer hover:border-[#6C5CE7]/30 transition-all rounded-[12px]"
                >
                  <summary className="flex justify-between items-center text-xs font-bold text-white uppercase tracking-wider list-none select-none">
                    <span className="flex items-center gap-1.5">
                      <HelpCircle className="w-4 h-4 text-[#00F5D4]" />
                      {faq.q}
                    </span>
                    <span className="text-white/30 group-open:rotate-180 transition-transform">
                      ↓
                    </span>
                  </summary>
                  <p className="mt-3 text-xs text-white/50 leading-relaxed font-light pl-6">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>

        </div>

        {/* Right column details: Prizes & Jury (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Prize breakdown */}
          <div className="bento-card space-y-4 text-center sm:text-left">
            <Trophy className="w-8 h-8 text-[#FFD60A] mx-auto sm:mx-0" />
            <div>
              <span className="text-[9px] font-bold tracking-[0.25em] text-[#6C5CE7] uppercase">
                PRIZES & RECOGNITION
              </span>
              <div className="font-display text-3xl font-black text-white mt-1 tracking-tighter uppercase leading-none">
                ₹2,50,000
              </div>
              <p className="text-[8px] text-white/40 uppercase tracking-widest mt-0.5 font-mono">
                Equity-free cash allocation
              </p>
            </div>
            <div className="border-t border-white/[0.05] pt-4 space-y-2 text-left text-[11px] text-white/60 font-light">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#00F5D4]" />
                <span>IIT Bombay Finals Direct Entry</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#00F5D4]" />
                <span>₹1,50,000 Champion Cash pool</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#00F5D4]" />
                <span>TIU Sandbox Incubation passes</span>
              </div>
            </div>
          </div>

          {/* Judges Board */}
          <div className="bento-card space-y-4">
            <h3 className="text-[9px] font-bold tracking-[0.2em] text-white uppercase flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-[#00F5D4]" />
              EVALUATION JURY
            </h3>
            <div className="divide-y divide-white/[0.05] border-y border-white/[0.05]">
              {judges.map((j, idx) => (
                <div key={idx} className="py-3 text-[11px] space-y-1">
                  <div className="font-bold text-white uppercase">{j.name}</div>
                  <div className="text-[9px] text-[#00F5D4] font-bold uppercase tracking-wider">{j.title}</div>
                  <div className="text-[10px] text-white/45 font-light leading-normal">{j.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* PERSISTENT REGISTER CTA BAR */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-40 bg-[#0B0B14]/90 border-t border-white/5 py-4 px-6 shadow-md transition-all duration-300 transform ${
          showStickyBar ? "translate-y-0" : "translate-y-full pointer-events-none"
        }`}
      >
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-center sm:text-left">
            <span className="text-[8px] font-bold tracking-[0.2em] text-[#6C5CE7] uppercase">
              MODULE EUREKA REGISTRY
            </span>
            <h3 className="font-display text-sm font-black text-white uppercase">
              COMMITTED SLOTS OPEN NOW
            </h3>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-white/50 font-mono hidden md:inline">
              FEE: {eurekaEvent.registrationFee}
            </span>
            <button
              onClick={() => setIsRegisterOpen(true)}
              className="bg-[#00F5D4] text-[#0B0B14] hover:bg-[#00F5D4]/80 text-xs font-bold tracking-widest px-6 py-2.5 rounded-full transition-all duration-300 cursor-pointer shadow-[0_0_15px_rgba(0,245,212,0.2)]"
            >
              REGISTER FOR EUREKA
            </button>
          </div>
        </div>
      </div>

      {/* Register dialog */}
      {isRegisterOpen && (
        <RegisterModal
          event={eurekaEvent}
          isOpen={isRegisterOpen}
          onClose={() => setIsRegisterOpen(false)}
        />
      )}
    </div>
  );
}
