"use client";

import React, { useState } from "react";
import { Phone, Mail, ShieldAlert, ArrowRight } from "lucide-react";
import { EventData } from "@/config/events";
import RegisterModal from "../../components/RegisterModal";

interface EventRegistrationSectionProps {
  event: EventData;
}

export default function EventRegistrationSection({ event }: EventRegistrationSectionProps) {
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Dark Bento Admission Card */}
      <div className="bento-card border-[#6C5CE7]/30 hover:border-[#6C5CE7]/40 space-y-6">
        <div>
          <span className="text-[9px] font-bold tracking-[0.25em] text-[#6C5CE7] uppercase">
            REGISTRATION FEE
          </span>
          <div className="font-display text-4xl font-extrabold text-white mt-1 tracking-tighter uppercase leading-none">
            {event.registrationFee}
          </div>
          <p className="text-[10px] text-white/50 mt-1 uppercase font-bold tracking-wider">
            All regional sandbox entry passes included
          </p>
        </div>

        {event.status !== "Past" ? (
          <button
            onClick={() => setIsRegisterOpen(true)}
            className="w-full bg-[#00F5D4] text-[#0B0B14] hover:bg-[#00F5D4]/80 text-xs font-bold tracking-widest py-3.5 rounded-full transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer shadow-[0_0_15px_rgba(0,245,212,0.25)]"
          >
            COMMIT TO REGISTER
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <div className="w-full bg-white/5 border border-white/10 text-white/30 text-[10px] font-bold tracking-widest py-3.5 rounded-full text-center flex items-center justify-center gap-1.5 uppercase font-mono">
            <ShieldAlert className="w-4 h-4" />
            REGISTRY CLOSED
          </div>
        )}
      </div>

      {/* Coordination listing */}
      <div className="bento-card space-y-4">
        <h3 className="text-[9px] font-bold tracking-[0.2em] text-[#6C5CE7] uppercase">
          [ COORDINATOR_LEADS ]
        </h3>
        <div className="divide-y divide-white/[0.05] border-y border-white/[0.05] text-xs">
          {event.coordinators.map((c, idx) => (
            <div key={idx} className="py-3.5 space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-bold text-white uppercase">{c.name}</span>
                <span className="text-[9px] font-bold text-[#00F5D4] uppercase">{c.role}</span>
              </div>
              <div className="flex flex-col gap-1 text-white/60 font-light text-[11px]">
                <a href={`tel:${c.phone}`} className="hover:text-white transition-colors flex items-center gap-1.5">
                  <Phone className="w-3 h-3 text-white/30" />
                  {c.phone}
                </a>
                <a href={`mailto:${c.email}`} className="hover:text-white transition-colors flex items-center gap-1.5">
                  <Mail className="w-3 h-3 text-white/30" />
                  {c.email}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Register Modal */}
      {isRegisterOpen && (
        <RegisterModal
          event={event}
          isOpen={isRegisterOpen}
          onClose={() => setIsRegisterOpen(false)}
        />
      )}
    </div>
  );
}
