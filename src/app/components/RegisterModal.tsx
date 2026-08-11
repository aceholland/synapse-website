"use client";

import React, { useState } from "react";
import { X, Plus, Trash2, Upload, Loader2, CheckCircle2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { sendConfirmationEmail } from "@/app/actions/register";
import { EventData } from "@/config/events";
import confetti from "canvas-confetti";

interface RegisterModalProps {
  event: EventData;
  isOpen: boolean;
  onClose: () => void;
}

interface Teammate {
  name: string;
  email: string;
  phone: string;
}

export default function RegisterModal({ event, isOpen, onClose }: RegisterModalProps) {
  // Form State
  const [leadName, setLeadName] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [isTeam, setIsTeam] = useState(false);
  const [teamName, setTeamName] = useState("");
  const [teammates, setTeammates] = useState<Teammate[]>([]);
  const [pitchDeck, setPitchDeck] = useState<File | null>(null);

  // Status State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  // Limits
  const minTeammatesCount = event.minTeamSize ? event.minTeamSize - 1 : 0;
  const maxTeammatesCount = event.maxTeamSize ? event.maxTeamSize - 1 : 0;

  const handleToggleTeam = (checked: boolean) => {
    setIsTeam(checked);
    if (checked && teammates.length < minTeammatesCount) {
      const needed = minTeammatesCount - teammates.length;
      const newTeammates = [...teammates];
      for (let i = 0; i < needed; i++) {
        newTeammates.push({ name: "", email: "", phone: "" });
      }
      setTeammates(newTeammates);
    }
  };

  const handleAddTeammate = () => {
    if (teammates.length < maxTeammatesCount) {
      setTeammates([...teammates, { name: "", email: "", phone: "" }]);
    }
  };

  const handleRemoveTeammate = (index: number) => {
    if (teammates.length > minTeammatesCount) {
      setTeammates(teammates.filter((_, i) => i !== index));
    }
  };

  const handleTeammateChange = (index: number, field: keyof Teammate, value: string) => {
    const updated = [...teammates];
    updated[index][field] = value;
    setTeammates(updated);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPitchDeck(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");

    try {
      if (!leadName || !leadEmail || !leadPhone) {
        throw new Error("Please complete the primary contact specifications.");
      }

      if (isTeam) {
        if (!teamName) {
          throw new Error("A Team Identifier is required.");
        }
        if (teammates.length < minTeammatesCount) {
          throw new Error(`Minimum team limit of ${event.minTeamSize} not configured.`);
        }
        for (let i = 0; i < teammates.length; i++) {
          const tm = teammates[i];
          if (!tm.name || !tm.email || !tm.phone) {
            throw new Error(`Missing spec parameters for Teammate #${i + 1}.`);
          }
        }
      }

      let pitchDeckUrl: string | undefined = undefined;

      if (pitchDeck) {
        const fileExt = pitchDeck.name.split(".").pop();
        const fileName = `${event.id}/${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
        const filePath = `decks/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from("pitch-decks")
          .upload(filePath, pitchDeck, {
            cacheControl: "3600",
            upsert: false,
          });

        if (uploadError) {
          throw new Error(`Deck upload exception: ${uploadError.message}`);
        }

        const { data: { publicUrl } } = supabase.storage
          .from("pitch-decks")
          .getPublicUrl(filePath);

        pitchDeckUrl = publicUrl;
      }

      const { error: dbError } = await supabase
        .from("registrations")
        .insert({
          event_id: event.id,
          lead_name: leadName,
          lead_email: leadEmail,
          lead_phone: leadPhone,
          is_team: isTeam,
          team_name: isTeam ? teamName : null,
          teammates: isTeam ? teammates : [],
          pitch_deck_url: pitchDeckUrl || null,
        });

      if (dbError) {
        throw new Error(`Database transaction fault: ${dbError.message}`);
      }

      await sendConfirmationEmail({
        leadName,
        leadEmail,
        leadPhone,
        eventId: event.id,
        isTeam,
        teamName: isTeam ? teamName : undefined,
        teammates: isTeam ? teammates : undefined,
        pitchDeckUrl,
      });

      confetti({
        particleCount: 120,
        spread: 80,
        colors: ["#6C5CE7", "#00F5D4", "#FFD60A"],
        origin: { y: 0.6 },
      });

      setIsSuccess(true);
    } catch (err: any) {
      setSubmitError(err.message || "Execution exception occurred. Retrying.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setLeadName("");
    setLeadEmail("");
    setLeadPhone("");
    setIsTeam(false);
    setTeamName("");
    setTeammates([]);
    setPitchDeck(null);
    setIsSuccess(false);
    setSubmitError("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-[#0B0B14]/80 backdrop-blur-sm animate-in fade-in duration-300">
      
      {/* Translucent Glass Dialog */}
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-panel rounded-[20px] shadow-glow-violet p-6 md:p-8 animate-in scale-in duration-300">
        
        {/* Floating Close Button */}
        <button
          onClick={resetForm}
          className="absolute top-5 right-5 text-white/50 hover:text-white transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-6 h-6" />
        </button>

        {isSuccess ? (
          /* Success Screen */
          <div className="py-8 text-center flex flex-col items-center gap-4">
            <CheckCircle2 className="w-16 h-16 text-[#00F5D4] drop-shadow-[0_0_15px_rgba(0,245,212,0.4)] animate-bounce" />
            <h2 className="font-display text-3xl font-black tracking-tight text-white mt-2">
              REGISTRATION CONFIRMED!
            </h2>
            <p className="max-w-md text-sm text-white/70 leading-relaxed">
              Hey <strong className="text-white">{leadName}</strong>, you have successfully registered for{" "}
              <strong className="text-[#00F5D4]">{event.title}</strong>.
            </p>
            <div className="bg-[#121222] border border-white/[0.04] p-4 rounded-xl text-xs text-white/60 max-w-sm mt-2 leading-relaxed">
              We've dispatched an automatic email receipt to <strong className="text-white">{leadEmail}</strong>. 
              Check your inbox (and spam folder) for coordinate contacts and schedule timings.
            </div>
            <button
              onClick={resetForm}
              className="mt-6 w-full max-w-[200px] bg-[#00F5D4] text-[#0B0B14] hover:bg-[#00F5D4]/80 font-bold text-xs tracking-wider py-3 rounded-full transition-all duration-300"
            >
              CLOSE
            </button>
          </div>
        ) : (
          /* Form Content */
          <div>
            <div className="mb-6">
              <span className="text-[10px] font-bold tracking-[0.25em] text-[#6C5CE7] uppercase">
                {event.category} REGISTRATION
              </span>
              <h2 className="font-display text-2xl md:text-3xl font-black tracking-tight text-white mt-1 uppercase">
                {event.title}
              </h2>
              <p className="text-xs text-white/50 mt-1">
                Pass Fee: <span className="text-[#00F5D4] font-bold">{event.registrationFee}</span>
              </p>
            </div>

            {submitError && (
              <div className="mb-5 p-4 rounded-[12px] bg-red-500/10 border border-red-500/20 text-xs text-red-400 font-medium">
                {submitError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Solo/Team Switch Box */}
              {event.isTeamAllowed && (
                <div className="flex items-center justify-between p-4 rounded-[14px] bg-[#121222] border border-white/[0.04]">
                  <div>
                    <h4 className="text-xs font-bold text-white tracking-[0.05em] uppercase">
                      Register as a Team
                    </h4>
                    <p className="text-[10px] text-white/50 mt-0.5">
                      Allowed team size: {event.minTeamSize || 2} to {event.maxTeamSize || 4} members.
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isTeam}
                      onChange={(e) => handleToggleTeam(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#6C5CE7]"></div>
                  </label>
                </div>
              )}

              {/* Lead Details */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold tracking-[0.15em] text-[#6C5CE7] uppercase">
                  {isTeam ? "TEAM LEAD (POINT OF CONTACT)" : "PARTICIPANT DETAILS"}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold tracking-[0.1em] text-white/60 uppercase">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                      placeholder="e.g. Arpan Roy"
                      className="w-full bg-[#121222] border border-white/[0.06] rounded-[10px] px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#6C5CE7] transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold tracking-[0.1em] text-white/60 uppercase">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={leadPhone}
                      onChange={(e) => setLeadPhone(e.target.value)}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full bg-[#121222] border border-white/[0.06] rounded-[10px] px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#6C5CE7] transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold tracking-[0.1em] text-white/60 uppercase">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    placeholder="e.g. arpan.roy@domain.com"
                    className="w-full bg-[#121222] border border-white/[0.06] rounded-[10px] px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#6C5CE7] transition-all"
                  />
                </div>
              </div>

              {/* Team specific profile fields */}
              {isTeam && (
                <div className="space-y-4 pt-2 border-t border-white/[0.04]">
                  <h3 className="text-xs font-bold tracking-[0.15em] text-[#6C5CE7] uppercase">
                    TEAM PROFILE
                  </h3>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold tracking-[0.1em] text-white/60 uppercase">
                      Team Name
                    </label>
                    <input
                      type="text"
                      required={isTeam}
                      value={teamName}
                      onChange={(e) => setTeamName(e.target.value)}
                      placeholder="e.g. Alpha Creators"
                      className="w-full bg-[#121222] border border-white/[0.06] rounded-[10px] px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#6C5CE7] transition-all"
                    />
                  </div>

                  {/* Teammates fields list */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] font-bold tracking-[0.1em] text-white/60 uppercase">
                        TEAM MEMBERS ({teammates.length + 1} OF {event.maxTeamSize})
                      </label>
                      {teammates.length < maxTeammatesCount && (
                        <button
                          type="button"
                          onClick={handleAddTeammate}
                          className="inline-flex items-center gap-1 text-[10px] font-bold text-[#00F5D4] hover:text-[#00F5D4]/80 transition-colors uppercase"
                        >
                          <Plus className="w-3.5 h-3.5" /> Add Member
                        </button>
                      )}
                    </div>

                    {teammates.map((tm, index) => (
                      <div
                        key={index}
                        className="p-4 rounded-[12px] bg-[#121222]/50 border border-white/[0.04] space-y-3 relative group"
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-bold tracking-wider text-white/40 uppercase">
                            Teammate #{index + 1}
                          </span>
                          {teammates.length > minTeammatesCount && (
                            <button
                              type="button"
                              onClick={() => handleRemoveTeammate(index)}
                              className="text-white/30 hover:text-red-400 transition-colors"
                              title="Remove member"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          <input
                            type="text"
                            required
                            placeholder="Name"
                            value={tm.name}
                            onChange={(e) => handleTeammateChange(index, "name", e.target.value)}
                            className="bg-[#121222] border border-white/[0.06] rounded-[8px] px-3 py-2 text-xs text-white focus:outline-none focus:border-[#6C5CE7] transition-all"
                          />
                          <input
                            type="email"
                            required
                            placeholder="Email"
                            value={tm.email}
                            onChange={(e) => handleTeammateChange(index, "email", e.target.value)}
                            className="bg-[#121222] border border-white/[0.06] rounded-[8px] px-3 py-2 text-xs text-white focus:outline-none focus:border-[#6C5CE7] transition-all"
                          />
                          <input
                            type="tel"
                            required
                            placeholder="Phone"
                            value={tm.phone}
                            onChange={(e) => handleTeammateChange(index, "phone", e.target.value)}
                            className="bg-[#121222] border border-white/[0.06] rounded-[8px] px-3 py-2 text-xs text-white focus:outline-none focus:border-[#6C5CE7] transition-all"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Upload presentation spec */}
              <div className="space-y-2 pt-2 border-t border-white/[0.04]">
                <h3 className="text-xs font-bold tracking-[0.15em] text-[#6C5CE7] uppercase">
                  {event.id === "eureka" ? "PITCH DECK (REQUIRED)" : "PITCH DECK / CV (OPTIONAL)"}
                </h3>
                <div className="flex items-center justify-center w-full">
                  <label className="flex flex-col items-center justify-center w-full h-28 border border-dashed border-white/10 rounded-[14px] bg-[#121222]/50 hover:bg-[#121222] cursor-pointer transition-all hover:border-[#6C5CE7]/40">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <Upload className="w-6 h-6 text-white/40 mb-1" />
                      <p className="text-xs text-white/50">
                        {pitchDeck ? (
                          <span className="text-[#00F5D4] font-bold">{pitchDeck.name}</span>
                        ) : (
                          "Click to upload (PDF, PPTX max 10MB)"
                        )}
                      </p>
                    </div>
                    <input
                      type="file"
                      accept=".pdf,.pptx"
                      onChange={handleFileChange}
                      required={event.id === "eureka"}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Action triggers */}
              <div className="pt-4 flex gap-4">
                <button
                  type="button"
                  onClick={resetForm}
                  className="w-1/3 border border-white/10 hover:bg-white/[0.04] text-white text-xs font-bold tracking-[0.1em] py-3 rounded-full transition-all"
                  disabled={isSubmitting}
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  className="w-2/3 bg-[#00F5D4] hover:bg-[#00F5D4]/80 text-[#0B0B14] text-xs font-bold tracking-[0.1em] py-3 rounded-full transition-all flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(0,245,212,0.2)]"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> SUBMITTING...
                    </>
                  ) : (
                    "SUBMIT REGISTRATION"
                  )}
                </button>
              </div>

            </form>
          </div>
        )}

      </div>
    </div>
  );
}
