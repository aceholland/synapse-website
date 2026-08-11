"use client";

import React, { useState } from "react";
import { HelpCircle, Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSent, setIsSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const faqs = [
    {
      q: "Where is Synapse 2026 taking place?",
      a: "All physical challenge arenas, seminar sessions, and keynotes will take place at the Techno India University main campus, EM-4/1, Sector V, Salt Lake, Kolkata, West Bengal 700091."
    },
    {
      q: "Can I participate in multiple events?",
      a: "Yes! The schedule has been optimized so that events like Eureka (startup pitches), Nexus (overnight coding), and Robo-Clash do not overlap. You can register for multiple events, but you must submit a separate form for each."
    },
    {
      q: "How will my pitch deck or project repository be evaluated?",
      a: "All uploaded decks are screened by our incubation board. Selected teams are assigned mentors who provide evaluation feedback before you pitch to the final jury panels."
    },
    {
      q: "Can I make changes to my team registration after submitting?",
      a: "Once submitted, registrations write directly to our Supabase ledger. If you need to make critical changes (e.g., swapping a teammate or updating phone details), please contact Sneha Sen, VP Events at sneha.sen@ecelltiu.in."
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setName("");
      setEmail("");
      setMessage("");
    }, 1000);
  };

  return (
    <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12 space-y-8 relative">
      
      {/* UPPER TIER: CONTACT SPECS HEAD BOARD */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 bento-card p-8 border-[#6C5CE7]/30 hover:border-[#6C5CE7]/45 space-y-4">
          <span className="text-[9px] font-bold tracking-[0.25em] text-[#6C5CE7] uppercase">
            SUPPORT CENTER // SYSTEMS
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tighter text-white uppercase leading-none mt-2">
            CONNECT WITH THE <br />
            SYSTEM <span className="text-[#00F5D4] glow-text-mint">ADMINISTRATORS.</span>
          </h1>
          <p className="max-w-xl text-xs sm:text-sm text-white/70 leading-relaxed font-light">
            Need parameter debugging? Issues uploading deck specifications? Open a message log below or contact coordinates directly.
          </p>
        </div>

        {/* Address Info */}
        <div className="lg:col-span-4 bento-card p-6 text-xs font-light space-y-3">
          <span className="text-[8px] font-bold tracking-[0.2em] text-white/40 uppercase font-mono">[CONTACT_LOC]</span>
          <div className="divide-y divide-white/[0.05] border-y border-white/[0.05] py-1">
            <div className="py-2.5 flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-white/30" />
              <span>EM-4/1, Salt Lake, Sector V, Kolkata</span>
            </div>
            <div className="py-2.5 flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-white/30" />
              <span>info@ecelltiu.in</span>
            </div>
            <div className="py-2.5 flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-white/30" />
              <span>+91 98765 43210</span>
            </div>
          </div>
        </div>
      </div>

      {/* LOWER TIER: FAQ ACCORDIONS & CONTACT FORMS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: FAQs (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <span className="text-[9px] font-bold tracking-[0.2em] text-[#6C5CE7] uppercase">[01] PARAMETER FAQS</span>
          <div className="space-y-3 mt-2">
            {faqs.map((faq, idx) => (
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
                <p className="mt-3.5 text-xs text-white/50 leading-relaxed font-light pl-6">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>

        {/* Right Column: Inquiry Input (5 cols) */}
        <div className="lg:col-span-5 bento-card p-6 md:p-8 space-y-4">
          {isSent ? (
            <div className="py-8 text-center flex flex-col items-center gap-3">
              <CheckCircle2 className="w-12 h-12 text-[#00F5D4]" />
              <h3 className="font-display text-base font-extrabold text-white uppercase">LOG CONFIRMED</h3>
              <p className="text-[11px] text-white/50 leading-relaxed font-light">
                Message saved. A student coordinator will resolve this specification via email within 24 hours.
              </p>
              <button
                onClick={() => setIsSent(false)}
                className="mt-4 border border-white/10 hover:bg-white/[0.04] text-[10px] font-bold tracking-widest px-5 py-2.5 rounded-full text-white transition-colors"
              >
                DISPATCH NEW LOG
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <span className="text-[8px] font-bold tracking-[0.2em] text-white/40 uppercase font-mono">[LOG_INQUIRY]</span>
              <div className="grid grid-cols-1 gap-3 mt-2">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold tracking-wider text-white/60 uppercase">Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter name"
                    className="w-full bg-[#121222] border border-white/[0.06] rounded-[10px] px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#6C5CE7] transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold tracking-wider text-white/60 uppercase">Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email address"
                    className="w-full bg-[#121222] border border-white/[0.06] rounded-[10px] px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#6C5CE7] transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold tracking-wider text-white/60 uppercase">Message Log</label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe issue..."
                    className="w-full bg-[#121222] border border-white/[0.06] rounded-[10px] px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#6C5CE7] transition-all resize-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#00F5D4] text-[#0B0B14] hover:bg-[#00F5D4]/80 text-[10px] font-bold tracking-widest py-3 rounded-full transition-all duration-300 flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(0,245,212,0.2)]"
              >
                {isSubmitting ? "DISPATCHING..." : <>DISPATCH LOG <Send className="w-3 h-3" /></>}
              </button>
            </form>
          )}
        </div>

      </div>

    </div>
  );
}
