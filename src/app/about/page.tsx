import React from "react";
import { Compass, Code, Award, Lightbulb } from "lucide-react";

export default function AboutPage() {
  const team = [
    { name: "Arpan Roy", role: "President", domain: "Strategy & Operations", spec: "B.Tech CSE" },
    { name: "Sneha Sen", role: "Vice President", domain: "Events & Curation", spec: "B.Tech ECE" },
    { name: "Ritobroto Dey", role: "Tech Lead", domain: "Systems & Sandbox", spec: "B.Tech CSE" },
    { name: "Debolina Paul", role: "Corporate Relations", domain: "Angel Networks", spec: "MBA Finance" },
    { name: "Abhinandan Bose", role: "Robotics Lead", domain: "Hardware Labs", spec: "B.Tech Mech" },
    { name: "Aditi Das", role: "PR & Design", domain: "Visual Identity", spec: "B.Sc Multimedia" }
  ];

  const values = [
    {
      icon: <Code className="w-5 h-5 text-[#00F5D4]" />,
      title: "SANDBOX OVER CLASSROOMS",
      desc: "We prioritize compiling prototypes and hardware combat units over slides. An operational MVP always overrides dry case studies."
    },
    {
      icon: <Award className="w-5 h-5 text-[#00F5D4]" />,
      title: "NATIONAL PIPELINE INTEGRATION",
      desc: "We establish direct entry keys to national incubation cells, ensuring student startups in Bengal are paired with active VC networks."
    },
    {
      icon: <Lightbulb className="w-5 h-5 text-[#00F5D4]" />,
      title: "ZERO VC FILLER DIALECTS",
      desc: "We skip corporate pitch jargon. We specialize in founder telemetry: validated user metrics, equity safekeeping, and shipping early."
    }
  ];

  return (
    <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12 space-y-12 relative">
      
      {/* UPPER TIER: HIGH-CONTRAST DIRECTIVE PANEL */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 bento-card p-8 border-[#6C5CE7]/30 hover:border-[#6C5CE7]/45 space-y-4">
          <span className="text-[9px] font-bold tracking-[0.25em] text-[#6C5CE7] uppercase">
            WHO WE ARE // REGIONAL SANDBOX
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tighter text-white uppercase leading-none mt-2">
            E-CELL TIU: THE <br />
            STUDENT VENTURE <br />
            <span className="text-[#00F5D4] glow-text-mint">SANDBOX DIRECTIVE.</span>
          </h1>
          <p className="max-w-xl text-xs sm:text-sm text-white/70 leading-relaxed font-light">
            We are a student-run venture incubation wing operating inside Techno India University, Sector V. We engineer platforms to translate student codebases into companies.
          </p>
        </div>

        <div className="lg:col-span-5 bento-card p-8 space-y-3">
          <Compass className="w-8 h-8 text-[#00F5D4]" />
          <h3 className="font-display text-sm font-extrabold text-white uppercase">SYSTEM PARAMETER</h3>
          <p className="text-xs text-white/50 leading-relaxed font-light">
            To strip out legal and capital friction for campus developers. We establish the infrastructure to build, pitch, and lock initial funding specifications.
          </p>
        </div>
      </div>

      {/* LOWER TIER: SITES DIRECTORY */}
      {/* Values */}
      <div className="space-y-4">
        <span className="text-[9px] font-bold tracking-[0.2em] text-[#6C5CE7] uppercase">[01] OPERATING MANIFESTO</span>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((v, idx) => (
            <div
              key={idx}
              className="bento-card p-6 space-y-4 hover:border-[#6C5CE7]/40 transition-all"
            >
              <div className="p-2.5 bg-white/[0.03] border border-white/5 rounded-lg w-max">
                {v.icon}
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-xs font-extrabold text-white uppercase tracking-wider">
                  {v.title}
                </h3>
                <p className="text-[11px] text-white/50 leading-relaxed font-light">
                  {v.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Roster matrix */}
      <div className="space-y-4">
        <span className="text-[9px] font-bold tracking-[0.2em] text-[#6C5CE7] uppercase">[02] BOARD DIRECTORY</span>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          {team.map((member, idx) => (
            <div
              key={idx}
              className="bento-card p-4 space-y-4 hover:border-[#6C5CE7]/40 transition-all text-left flex flex-col justify-between"
            >
              <div className="space-y-1">
                <span className="text-[7px] font-bold tracking-widest text-white/60 bg-white/[0.03] px-2 py-0.5 rounded uppercase">
                  {member.role}
                </span>
                <h3 className="font-display text-sm font-black text-white mt-2 uppercase truncate">
                  {member.name}
                </h3>
                <p className="text-[8px] text-[#00F5D4] uppercase font-bold tracking-wider truncate">
                  {member.domain}
                </p>
              </div>
              <div className="border-t border-white/[0.05] pt-2.5 text-[8px] text-white/40 font-mono">
                {member.spec}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
