import React from "react";
import { Handshake, Award, ShieldCheck, ArrowUpRight } from "lucide-react";

export default function SponsorsPage() {
  const alphaSponsors = [
    { name: "Neo Venture Capital", role: "Primary Fund", details: "Spot checks and incubation sponsorship.", logo: "NEO VC" },
    { name: "TIU Incubation Cell", role: "Venture Sandbox", details: "Funding validation grants and lab access.", logo: "TIU SANDBOX" }
  ];

  const betaSponsors = [
    { name: "Vercel", role: "Cloud Deployment", logo: "VERCEL" },
    { name: "Supabase", role: "Database Infra", logo: "SUPABASE" },
    { name: "Resend", role: "Email APIs", logo: "RESEND" },
    { name: "Github Education", role: "Developer Tools", logo: "GITHUB" }
  ];

  return (
    <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12 space-y-8 relative">
      
      {/* UPPER TIER: HIGH-CONTRAST ALLIANCES PANEL */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 bento-card p-8 border-[#6C5CE7]/30 hover:border-[#6C5CE7]/45 space-y-4">
          <span className="text-[9px] font-bold tracking-[0.25em] text-[#6C5CE7] uppercase">
            STRATEGIC ALLIANCES // REGISTRY
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tighter text-white uppercase leading-none mt-2">
            ALLIANCES AND SUPPORTING <br />
            TECHNOLOGY <span className="text-[#00F5D4] glow-text-mint">INFRASTRUCTURES.</span>
          </h1>
          <p className="max-w-xl text-xs sm:text-sm text-white/70 leading-relaxed font-light">
            We partner with cloud architectures, angel networks, and venture funds to provide our participants with actual resources: direct seed funding checks, developer credits, and incubation office space.
          </p>
        </div>

        <div className="lg:col-span-4 bento-card p-8 space-y-3">
          <Handshake className="w-8 h-8 text-[#00F5D4]" />
          <h3 className="font-display text-sm font-extrabold text-white uppercase">SPONSOR EUREKA '26</h3>
          <p className="text-xs text-white/50 leading-relaxed font-light">
            Secure recruitment paths to the top 1% developers in the region. Put your SDKs in front of active student builders.
          </p>
        </div>
      </div>

      {/* LOWER TIER: PARTNERS INDEX */}
      {/* Alpha Tier */}
      <div className="space-y-4">
        <span className="text-[9px] font-bold tracking-[0.2em] text-[#6C5CE7] uppercase">[01] ALPHA SPONSORS</span>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {alphaSponsors.map((s, idx) => (
            <div
              key={idx}
              className="bento-card p-8 flex flex-col justify-between min-h-[180px] hover:border-[#00F5D4]/40 transition-all group"
            >
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <span className="text-[8px] font-bold tracking-widest text-white/60 bg-white/[0.03] border border-white/5 px-2 py-0.5 rounded uppercase">
                    {s.role}
                  </span>
                  <Award className="w-4 h-4 text-[#00F5D4]/30" />
                </div>
                <h3 className="font-display text-xl font-black text-white group-hover:text-[#00F5D4] transition-colors duration-300 uppercase pt-1">
                  {s.name}
                </h3>
                <p className="text-xs text-white/60 leading-relaxed font-light">
                  {s.details}
                </p>
              </div>
              <div className="text-[9px] font-mono text-[#00F5D4]/40 tracking-wider pt-3 border-t border-white/[0.05] mt-3">
                IDENTIFIER // {s.logo}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Beta Tier */}
      <div className="space-y-4">
        <span className="text-[9px] font-bold tracking-[0.2em] text-[#6C5CE7] uppercase">[02] BETA PARTNERS</span>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {betaSponsors.map((s, idx) => (
            <div
              key={idx}
              className="bento-card p-5 space-y-4 hover:border-[#6C5CE7]/30 transition-all"
            >
              <ShieldCheck className="w-4 h-4 text-[#00F5D4]/40" />
              <div>
                <h3 className="font-display text-xs font-extrabold text-white uppercase tracking-wider">
                  {s.name}
                </h3>
                <p className="text-[9px] text-white/40 mt-0.5 leading-none uppercase font-bold">
                  {s.role}
                </p>
              </div>
              <div className="text-[8px] font-mono text-white/30 pt-2 border-t border-white/[0.05] uppercase">
                {s.logo}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Proposal Box */}
      <div className="bento-card p-10 text-center max-w-2xl mx-auto space-y-6">
        <h2 className="font-display text-xl font-black text-white uppercase tracking-tight">
          CONNECT WITH PARTNERSHIP DESK
        </h2>
        <p className="max-w-xl mx-auto text-xs text-white/50 leading-relaxed font-light">
          Sponsorship requests, API access credits, or accelerator roles. Connect with E-Cell direct.
        </p>
        <div className="pt-2">
          <a
            href="mailto:debolina.paul@ecelltiu.in?subject=Synapse%202026%20Sponsorship%20Proposal"
            className="inline-flex items-center gap-1.5 bg-[#00F5D4] text-[#0B0B14] hover:bg-[#00F5D4]/80 text-xs font-bold tracking-widest px-6 py-3 rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(0,245,212,0.2)]"
          >
            DISPATCH PROPOSAL
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

    </div>
  );
}
