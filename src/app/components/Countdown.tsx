"use client";

import React, { useState, useEffect } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function Countdown() {
  const targetDate = new Date("2026-03-12T10:00:00").getTime();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    const calculateTime = () => {
      const difference = targetDate - new Date().getTime();
      let newTimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

      if (difference > 0) {
        newTimeLeft = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }

      setTimeLeft(newTimeLeft);
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  if (!isMounted) {
    return (
      <div className="grid grid-cols-4 gap-4 text-center max-w-md mx-auto">
        {["DAYS", "HRS", "MINS", "SECS"].map((label) => (
          <div
            key={label}
            className="bg-[#0B0B14]/80 border border-white/[0.04] p-4 rounded-[14px]"
          >
            <div className="font-display text-2xl md:text-3xl font-black text-white">00</div>
            <div className="text-[9px] font-bold tracking-[0.2em] text-white/40 mt-1">
              {label}
            </div>
          </div>
        ))}
      </div>
    );
  }

  const items = [
    { value: timeLeft.days, label: "DAYS" },
    { value: timeLeft.hours, label: "HRS" },
    { value: timeLeft.minutes, label: "MINS" },
    { value: timeLeft.seconds, label: "SECS" },
  ];

  return (
    <div className="grid grid-cols-4 gap-3 md:gap-4 text-center max-w-lg mx-auto">
      {items.map((item, idx) => (
        <div
          key={idx}
          className="bg-[#12121E] border border-white/[0.04] p-3 md:p-4 rounded-[14px] shadow-[0_4px_20px_rgba(108,92,231,0.05)] hover:border-synapse-violet/30 transition-all duration-300"
        >
          <div className="font-display text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-white glow-text-violet">
            {item.value.toString().padStart(2, "0")}
          </div>
          <div className="text-[8px] md:text-[9px] font-bold tracking-[0.25em] text-[#6C5CE7] mt-2 uppercase">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}
