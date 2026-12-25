"use client";

import { useEffect, useRef, useState } from "react";

import { AvailabilityCards } from "./availability-cards";

export function CareOrbit() {
  const orbit = useRef(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = orbit.current;
    const observer = new IntersectionObserver(([entry]) => {
      element.classList.toggle("offscreen", !entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function tilt(event) {
    if (paused || event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    orbit.current.style.setProperty("--x", x);
    orbit.current.style.setProperty("--y", y);
  }

  return (
    <div className="orbit" onPointerMove={tilt} onPointerLeave={() => orbit.current.removeAttribute("style")}>
      <button
        type="button"
        className="group absolute inset-0 grid cursor-pointer place-items-center rounded-2xl motion-reduce:hidden"
        title={paused ? "Resume hero animation" : "Pause hero animation"}
        onClick={() => setPaused(current => !current)}
      >
        <span className="z-10 rounded-full bg-card px-4 py-2 text-sm text-primary opacity-0 shadow-panel group-focus-visible:opacity-100">
          {paused ? "Resume hero animation" : "Pause hero animation"}
        </span>
      </button>
      <div ref={orbit} className={paused ? "scope paused" : "scope"}>
          <svg aria-hidden="true" className="outer-ring" viewBox="0 0 400 400" fill="none">
            <circle cx="200" cy="200" r="188" stroke="var(--ring-stroke-1)" strokeWidth="1.2" strokeDasharray="6 10" />

            <circle cx="200" cy="12" r="5.5" fill="var(--primary)" />
            <circle cx="200" cy="12" r="10" fill="var(--primary)" fillOpacity="0.22" />
            <circle cx="372" cy="272" r="4.5" fill="var(--mint)" />
            <circle cx="48" cy="306" r="4" fill="var(--primary)" opacity="0.8" />
          </svg>

          <svg aria-hidden="true" className="inner-ring" viewBox="0 0 300 300" fill="none">
            <circle cx="150" cy="150" r="138" stroke="var(--ring-stroke-2)" strokeWidth="1.2" strokeDasharray="14 8 3 8" />
            <circle cx="150" cy="12" r="4" fill="var(--mint)" />
            <circle cx="248" cy="248" r="4.5" fill="var(--primary)" />
          </svg>

        <svg aria-hidden="true"
          className="absolute w-full h-40 pointer-events-none z-0"
          viewBox="0 0 760 160"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0 84 H185 L215 84 L238 30 L268 134 L298 52 L322 84 H430 L455 84 L474 48 L498 118 L522 84 H760"
            stroke="url(#ecgPulseGrad)"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="ecg-path"
          />
          <defs>
            <linearGradient id="ecgPulseGrad" x1="0" y1="80" x2="760" y2="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity="0"/>
              <stop offset="30%" stopColor="var(--primary)"/>
              <stop offset="70%" stopColor="var(--mint)"/>
              <stop offset="100%" stopColor="var(--mint)" stopOpacity="0"/>
            </linearGradient>
          </defs>
        </svg>
        <AvailabilityCards />
      </div>
    </div>
  );
}
