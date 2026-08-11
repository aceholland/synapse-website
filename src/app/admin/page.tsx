"use client";

import React, { useState, useEffect } from "react";
import { Download, Search, RefreshCw, Key, LogOut } from "lucide-react";
import { fetchRegistrations, RegistrationRecord } from "@/app/actions/admin";

export default function AdminConsole() {
  const [password, setPassword] = useState("");
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [authError, setAuthError] = useState("");
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  const [registrations, setRegistrations] = useState<RegistrationRecord[]>([]);
  const [selectedEventFilter, setSelectedEventFilter] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    const savedPassword = sessionStorage.getItem("admin_password");
    if (savedPassword) {
      loadData(savedPassword);
    }
  }, []);

  const loadData = async (pass: string) => {
    setIsRefreshing(true);
    setAuthError("");
    try {
      const data = await fetchRegistrations(pass);
      setRegistrations(data);
      setIsAuthorized(true);
      sessionStorage.setItem("admin_password", pass);
    } catch (err: any) {
      setAuthError(err.message || "Authentication failed. Invalid password.");
      setIsAuthorized(false);
      sessionStorage.removeItem("admin_password");
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticating(true);
    await loadData(password);
    setIsAuthenticating(false);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("admin_password");
    setIsAuthorized(false);
    setPassword("");
    setRegistrations([]);
  };

  const handleRefresh = async () => {
    const pass = sessionStorage.getItem("admin_password") || password;
    if (pass) {
      await loadData(pass);
    }
  };

  const filteredRegs = registrations.filter((reg) => {
    const matchesFilter = selectedEventFilter === "ALL" || reg.event_id === selectedEventFilter;
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      reg.lead_name.toLowerCase().includes(query) ||
      reg.lead_email.toLowerCase().includes(query) ||
      reg.lead_phone.includes(query) ||
      (reg.team_name && reg.team_name.toLowerCase().includes(query));

    return matchesFilter && matchesSearch;
  });

  const handleExportCSV = () => {
    if (filteredRegs.length === 0) return;

    const headers = [
      "Registration ID",
      "Timestamp",
      "Event Code",
      "Lead Name",
      "Lead Email",
      "Lead Phone",
      "Is Team",
      "Team Name",
      "Teammates List",
      "Pitch Deck URL"
    ];

    const rows = filteredRegs.map((r) => {
      const teammatesStr = r.is_team
        ? r.teammates.map((tm) => `${tm.name} (${tm.email} / ${tm.phone})`).join(" | ")
        : "";
      return [
        r.id,
        r.created_at,
        r.event_id,
        r.lead_name,
        r.lead_email,
        r.lead_phone,
        r.is_team ? "YES" : "NO",
        r.team_name || "",
        teammatesStr,
        r.pitch_deck_url || ""
      ];
    });

    const csvContent = [
      headers.join(","),
      ...rows.map((row) =>
        row.map((val) => `"${val.toString().replace(/"/g, '""')}"`).join(",")
      )
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `synapse_registrations_${selectedEventFilter.toLowerCase()}_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const totalRegs = filteredRegs.length;
  const teamRegs = filteredRegs.filter((r) => r.is_team).length;
  const soloRegs = totalRegs - teamRegs;

  if (!isAuthorized) {
    return (
      <div className="flex flex-1 items-center justify-center py-20 px-6">
        <div className="w-full max-w-sm bento-card border-[#6C5CE7]/30 text-center space-y-6">
          <div className="p-3 bg-[#6C5CE7]/10 border border-[#6C5CE7]/20 rounded-2xl w-max mx-auto">
            <Key className="w-6 h-6 text-[#00F5D4]" />
          </div>
          <div>
            <h1 className="font-display text-xl font-extrabold text-white uppercase tracking-tight">
              ADMIN CONTROL LEDGER
            </h1>
            <p className="text-xs text-white/50 mt-1 leading-relaxed font-light">
              Enter admin passcode to authenticate ledger access.
            </p>
          </div>

          {authError && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-[10px] text-red-400 font-medium">
              {authError}
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div className="space-y-1.5 text-left">
              <label className="text-[8px] font-bold tracking-widest text-white/50 uppercase">
                ADMIN ACCESS KEY
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter access code"
                className="w-full bg-[#121222] border border-white/[0.06] rounded-xl px-4 py-3 text-xs text-center text-white focus:outline-none focus:border-[#6C5CE7] transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={isAuthenticating}
              className="w-full bg-[#00F5D4] text-[#0B0B14] hover:bg-[#00F5D4]/80 text-[10px] font-bold tracking-widest py-3 rounded-full transition-all duration-300 cursor-pointer shadow-[0_0_15px_rgba(0,245,212,0.25)]"
            >
              {isAuthenticating ? "AUTHENTICATING..." : "COMMIT KEY"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-6 lg:px-8 py-8 space-y-8 relative">
      
      {/* Title bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/[0.04] pb-6">
        <div>
          <span className="text-[8px] font-extrabold tracking-[0.25em] text-[#6C5CE7] uppercase">
            SECURED LEDGER // V.26
          </span>
          <h1 className="font-display text-2xl font-extrabold text-white uppercase mt-1">
            REGISTRATION MATRIX
          </h1>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="inline-flex items-center gap-1.5 border border-white/10 hover:bg-white/[0.04] text-[9px] font-bold tracking-widest px-4 py-2.5 rounded-full text-white/80 transition-all cursor-pointer"
          >
            <RefreshCw className={`w-3 h-3 ${isRefreshing ? "animate-spin" : ""}`} />
            SYNCHRONIZE
          </button>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 border border-red-500/20 hover:bg-red-500/5 text-[9px] font-bold tracking-widest px-4 py-2.5 rounded-full text-red-400 transition-all cursor-pointer"
          >
            <LogOut className="w-3 h-3" />
            LOCKED EXIT
          </button>
        </div>
      </div>

      {/* Stats Bento */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bento-card space-y-1">
          <span className="text-[8px] font-extrabold text-white/40 uppercase tracking-widest">
            ROSTER METRIC
          </span>
          <div className="text-2xl font-black font-display text-white">{totalRegs}</div>
          <p className="text-[9px] text-white/40 uppercase font-mono">Matched items</p>
        </div>
        <div className="bento-card space-y-1">
          <span className="text-[8px] font-extrabold text-white/40 uppercase tracking-widest">
            TEAM STRUCTURES
          </span>
          <div className="text-2xl font-black font-display text-[#6C5CE7]">{teamRegs}</div>
          <p className="text-[9px] text-white/40 uppercase font-mono">Allocated sets</p>
        </div>
        <div className="bento-card space-y-1">
          <span className="text-[8px] font-extrabold text-white/40 uppercase tracking-widest">
            SOLO CANDIDATES
          </span>
          <div className="text-2xl font-black font-display text-[#00F5D4]">{soloRegs}</div>
          <p className="text-[9px] text-white/40 uppercase font-mono">Single nodes</p>
        </div>
      </div>

      {/* Filter / Search controls */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center p-4 bento-card shadow-sm">
        {/* Event Filter */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[8px] font-extrabold text-white/40 uppercase mr-1">
            FILTER:
          </span>
          {["ALL", "EUREKA", "NEXUS-HACKATHON", "PITCH-TANK", "ROBO-CLASH"].map((code) => (
            <button
              key={code}
              onClick={() => setSelectedEventFilter(code === "ALL" ? "ALL" : code.toLowerCase())}
              className={`px-3 py-1.5 rounded-full text-[8px] font-bold tracking-wider transition-all cursor-pointer ${
                (code === "ALL" && selectedEventFilter === "ALL") ||
                (code !== "ALL" && selectedEventFilter === code.toLowerCase())
                  ? "bg-[#00F5D4] text-[#0B0B14]"
                  : "bg-white/5 text-white/60 hover:text-white"
              }`}
            >
              {code}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          {/* Search bar */}
          <div className="relative w-full md:w-56">
            <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-white/35">
              <Search className="w-3.5 h-3.5" />
            </span>
            <input
              type="text"
              placeholder="Search lead/team..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#121222] border border-white/[0.06] rounded-full pl-9 pr-4 py-2 text-[10px] focus:outline-none focus:border-[#6C5CE7] text-white placeholder-white/30"
            />
          </div>

          {/* CSV export */}
          <button
            onClick={handleExportCSV}
            disabled={filteredRegs.length === 0}
            className="inline-flex items-center gap-1.5 bg-[#00F5D4] disabled:bg-[#00F5D4]/10 text-[#0B0B14] disabled:text-[#0B0B14]/30 hover:bg-[#00F5D4]/80 text-[9px] font-bold tracking-widest px-5 py-2.5 rounded-full transition-all cursor-pointer shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            EXPORT CSV
          </button>
        </div>
      </div>

      {/* Roster Table view */}
      <div className="bento-card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs text-white/70">
            <thead className="bg-white/[0.02] text-[8px] font-extrabold tracking-widest text-white/40 uppercase border-b border-white/[0.05]">
              <tr>
                <th className="px-6 py-4">TIMESTAMP</th>
                <th className="px-6 py-4">MODULE</th>
                <th className="px-6 py-4">CONTACT PARAMETERS</th>
                <th className="px-6 py-4">TEAM CONFIGURATION</th>
                <th className="px-6 py-4">SPEC DECK</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.03] font-light">
              {filteredRegs.length > 0 ? (
                filteredRegs.map((reg) => (
                  <tr key={reg.id} className="hover:bg-white/[0.01] transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap font-mono text-[10px] text-white/40">
                      {new Date(reg.created_at).toLocaleString("en-IN", {
                        dateStyle: "short",
                        timeStyle: "short"
                      })}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-[8px] font-bold tracking-wider text-[#00F5D4] bg-[#00F5D4]/10 border border-[#00F5D4]/30 px-2 py-0.5 rounded uppercase">
                        {reg.event_id}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-white uppercase">{reg.lead_name}</div>
                      <div className="text-[10px] text-white/40 mt-0.5 font-medium">{reg.lead_email}</div>
                      <div className="text-[10px] text-white/40 font-medium">{reg.lead_phone}</div>
                    </td>
                    <td className="px-6 py-4">
                      {reg.is_team ? (
                        <div className="space-y-1.5">
                          <div className="font-bold text-[#6C5CE7] uppercase text-[10px]">
                            {reg.team_name}
                          </div>
                          <div className="flex flex-col gap-1 pl-2 border-l border-white/10 text-[9px] text-white/45">
                            {reg.teammates.map((tm, idx) => (
                              <div key={idx}>
                                {tm.name} ({tm.email} / {tm.phone})
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <span className="text-[8px] font-mono text-white/30 uppercase tracking-widest">
                          SOLO
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {reg.pitch_deck_url ? (
                        <a
                          href={reg.pitch_deck_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-[#00F5D4] hover:underline uppercase text-[9px] font-bold tracking-wider"
                        >
                          SPEC_LINK ↗
                        </a>
                      ) : (
                        <span className="text-white/20">-</span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-white/40 font-mono">
                    {isRefreshing ? "Synchronizing database ledger..." : "ERROR: LEDGER CONTAINS ZERO ENTRIES"}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
