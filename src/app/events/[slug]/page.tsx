import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, MapPin, Calendar, Clock, HelpCircle } from "lucide-react";
import { events } from "@/config/events";
import EventRegistrationSection from "./EventRegistrationSection";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = events.find((e) => e.id === slug);
  if (!event) return { title: "Event Not Found | Synapse" };

  return {
    title: `${event.title} Specs | Synapse E-Cell TIU`,
    description: event.shortDescription,
  };
}

export default async function EventDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const event = events.find((e) => e.id === slug);

  if (!event) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12 space-y-8 relative">
      
      {/* Back Link Nav */}
      <div>
        <Link
          href="/events"
          className="inline-flex items-center gap-1.5 text-[10px] font-black tracking-widest text-[#00F5D4] hover:text-white transition-colors uppercase"
        >
          <ChevronLeft className="w-4 h-4" /> [ RETURN_TO_CATALOGUE ]
        </Link>
      </div>

      {/* UPPER TIER: DARK SPEC HEADER */}
      <div className="bento-card p-8 border-[#6C5CE7]/30 hover:border-[#6C5CE7]/45 relative">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-[9px] font-black tracking-[0.25em] text-[#00F5D4] bg-[#00F5D4]/10 border border-[#00F5D4]/20 px-3 py-1 rounded uppercase">
              MODULE // {event.category}
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-white uppercase leading-none">
            {event.title}
          </h1>
          <p className="font-display text-xs md:text-sm font-bold tracking-wide text-white/50 uppercase font-mono mt-2">
            TAGLINE // "{event.tagline}"
          </p>
        </div>
      </div>

      {/* LOWER TIER: DETAILS INDEX */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Mission Specifications */}
          <div className="bento-card space-y-4">
            <span className="text-[9px] font-bold tracking-[0.2em] text-[#6C5CE7] uppercase">[01] MISSION BRIEF</span>
            <p className="text-sm text-white/70 leading-relaxed font-light mt-2">
              {event.longDescription}
            </p>
          </div>

          {/* Specification Sheet Matrix */}
          <div className="bento-card space-y-4">
            <span className="text-[9px] font-bold tracking-[0.2em] text-[#6C5CE7] uppercase">[02] SYSTEM SPEC SHEET</span>
            <div className="divide-y divide-white/[0.05] border-y border-white/[0.05] text-xs font-light mt-2">
              <div className="flex justify-between py-3.5">
                <span className="text-white/40 uppercase font-bold tracking-wider text-[9px]">CAMPUS_VENUE</span>
                <span className="text-right text-white/80 flex items-center gap-1.5 font-bold">
                  <MapPin className="w-3.5 h-3.5 text-white/35" />
                  {event.venue}
                </span>
              </div>
              <div className="flex justify-between py-3.5">
                <span className="text-white/40 uppercase font-bold tracking-wider text-[9px]">TARGET_DATE</span>
                <span className="text-right text-white/80 flex items-center gap-1.5 font-bold">
                  <Calendar className="w-3.5 h-3.5 text-white/35" />
                  {event.date}
                </span>
              </div>
              <div className="flex justify-between py-3.5">
                <span className="text-white/40 uppercase font-bold tracking-wider text-[9px]">TIME_WINDOW</span>
                <span className="text-white/80 flex items-center gap-1.5 font-bold">
                  <Clock className="w-3.5 h-3.5 text-white/35" />
                  {event.time}
                </span>
              </div>
            </div>
          </div>

          {/* Structured roadmap timeline */}
          <div className="bento-card space-y-4">
            <span className="text-[9px] font-bold tracking-[0.2em] text-[#6C5CE7] uppercase">[03] ROADMAP TIMELINE</span>
            <div className="divide-y divide-white/[0.05] border-y border-white/[0.05] text-xs mt-2">
              {event.timeline.map((step, idx) => (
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

          {/* FAQs Accordion */}
          <div className="space-y-4">
            <span className="text-[9px] font-bold tracking-[0.2em] text-[#6C5CE7] uppercase">[04] SYSTEM FAQS</span>
            <div className="space-y-3 mt-2">
              {event.faqs.map((faq, idx) => (
                <details
                  key={idx}
                  className="group bg-[#12121E] border border-white/[0.04] p-4 cursor-pointer hover:border-[#6C5CE7]/30 transition-all rounded-[12px]"
                >
                  <summary className="flex justify-between items-center text-xs font-bold text-white uppercase tracking-wider list-none select-none">
                    <span className="flex items-center gap-1.5">
                      <HelpCircle className="w-4 h-4 text-[#00F5D4]" />
                      {faq.question}
                    </span>
                    <span className="text-white/30 group-open:rotate-180 transition-transform">
                      ↓
                    </span>
                  </summary>
                  <p className="mt-3.5 text-xs text-white/50 leading-relaxed font-light pl-6">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column (4 cols) */}
        <div className="lg:col-span-4">
          <EventRegistrationSection event={event} />
        </div>

      </div>

    </div>
  );
}
