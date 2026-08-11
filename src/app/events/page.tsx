"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, ArrowUpRight, Trophy, Calendar, MapPin, Users } from "lucide-react";
import { events, EventData } from "@/config/events";
import RegisterModal from "../components/RegisterModal";

export default function EventsHub() {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedEvent, setSelectedEvent] = useState<EventData | null>(null);

  const categories = ["ALL", "STARTUP", "HACKATHON", "ROBOTICS", "BUSINESS"];

  const filteredEvents = events.filter((event) => {
    const matchesCategory =
      selectedCategory === "ALL" ||
      event.category.toUpperCase() === selectedCategory;
    const matchesSearch =
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getStatusChip = (status: EventData["status"]) => {
    switch (status) {
      case "Open":
        return (
          <span className="text-[8px] font-black tracking-widest text-[#00F5D4] bg-[#00F5D4]/10 border border-[#00F5D4]/30 px-2 py-0.5 rounded shadow-[0_0_10px_rgba(0,245,212,0.1)]">
            OPEN
          </span>
        );
      case "Closing Soon":
        return (
          <span className="text-[8px] font-black tracking-widest text-[#FFD60A] bg-[#FFD60A]/10 border border-[#FFD60A]/30 px-2 py-0.5 rounded shadow-[0_0_10px_rgba(255,214,10,0.1)]">
            CLOSING SOON
          </span>
        );
      case "Filling Fast":
        return (
          <span className="text-[8px] font-black tracking-widest text-white bg-[#6C5CE7]/30 border border-[#6C5CE7]/50 px-2 py-0.5 rounded">
            FILLING FAST
          </span>
        );
      case "Past":
        return (
          <span className="text-[8px] font-black tracking-widest text-white/30 bg-white/5 border border-white/10 px-2 py-0.5 rounded">
            PAST
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12 space-y-12 relative">
      
      {/* Background Radial Glow */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[5%] right-[20%] w-[30vw] h-[30vw] neural-radial-3 rounded-full" />
      </div>

      <div className="relative z-10 space-y-10">
        
        {/* Header index */}
        <div className="space-y-4 max-w-3xl">
          <span className="text-[10px] font-bold tracking-[0.25em] text-[#6C5CE7] uppercase">
            CHALLENGES REGISTRY
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-black text-white uppercase tracking-tight leading-none">
            EVENTS HUB
          </h1>
          <p className="text-sm text-white/60 leading-relaxed font-light">
            A living, filterable listing of every E-Cell event — Eureka and beyond — with dedicated pages for each, always current.
          </p>
        </div>

        {/* Filter and search parameters */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center py-4 border-b border-white/5">
          {/* Navigation pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-[9px] font-extrabold tracking-wider transition-all uppercase cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#00F5D4] text-[#0B0B14] shadow-[0_0_15px_rgba(0,245,212,0.25)]"
                    : "bg-white/[0.03] border border-white/5 text-white/60 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-64">
            <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-white/30">
              <Search className="w-3.5 h-3.5" />
            </span>
            <input
              type="text"
              placeholder="Search challenges..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#121222]/80 border border-white/[0.06] rounded-full pl-9 pr-4 py-2 text-xs focus:outline-none focus:border-[#6C5CE7] text-white placeholder-white/30"
            />
          </div>
        </div>

        {/* Bento Event Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredEvents.length > 0 ? (
            filteredEvents.map((event) => (
              <div
                key={event.id}
                className="bento-card flex flex-col justify-between min-h-[350px] group relative hover:border-[#6C5CE7]/40"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[8px] font-black tracking-widest text-[#6C5CE7] uppercase">
                      {event.category}
                    </span>
                    {getStatusChip(event.status)}
                  </div>
                  
                  <h3 className="font-display text-xl font-black text-white group-hover:text-[#00F5D4] transition-colors duration-300 uppercase leading-snug">
                    {event.title}
                  </h3>
                  <p className="text-xs text-white/60 leading-relaxed font-light mt-2 line-clamp-3">
                    {event.shortDescription}
                  </p>

                  {/* Metadata labels */}
                  <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-white/[0.04] text-[10px] text-white/50 font-light">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-white/35" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Trophy className="w-3.5 h-3.5 text-white/35" />
                      <span className="truncate">{event.prizePool}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/[0.04] mt-6 flex gap-3">
                  {event.status !== "Past" ? (
                    <button
                      onClick={() => setSelectedEvent(event)}
                      className="w-1/2 bg-[#00F5D4] text-[#0B0B14] hover:bg-[#00F5D4]/80 text-[10px] font-extrabold tracking-widest py-2.5 rounded-full transition-all duration-300 text-center cursor-pointer shadow-[0_0_12px_rgba(0,245,212,0.15)]"
                    >
                      REGISTER
                    </button>
                  ) : (
                    <button
                      disabled
                      className="w-1/2 bg-white/5 border border-white/5 text-white/30 text-[10px] font-extrabold tracking-widest py-2.5 rounded-full text-center cursor-not-allowed"
                    >
                      LOCKED
                    </button>
                  )}
                  <Link
                    href={`/events/${event.id}`}
                    className="w-1/2 border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] text-white hover:text-spark-mint text-[10px] font-extrabold tracking-widest py-2.5 rounded-full transition-all duration-300 text-center flex items-center justify-center gap-0.5"
                  >
                    DETAILS <ArrowUpRight className="w-3 h-3 text-white/30" />
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-16 text-center text-white/40 font-mono">
              ERROR: SEARCH PARAMETER RETURNED ZERO EVENTS
            </div>
          )}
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
