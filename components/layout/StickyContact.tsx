"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const CIRCLE_TEXT = "Let's talk Website · Let's talk AI · Let's talk Conversion · ";
const FAST_SPIN_MS = 350;

export function StickyContact() {
  const [hidden, setHidden] = useState(false);
  const [fast, setFast] = useState(false);
  const fastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const footer = document.getElementById("contact");
    if (!footer) return;
    const obs = new IntersectionObserver(
      ([entry]) => setHidden(entry.isIntersecting),
      { threshold: 0.01 }
    );
    obs.observe(footer);
    return () => obs.disconnect();
  }, []);

  useEffect(
    () => () => {
      if (fastTimer.current) clearTimeout(fastTimer.current);
    },
    []
  );

  const handleEnter = useCallback(() => {
    if (fastTimer.current) clearTimeout(fastTimer.current);
    setFast(true);
    fastTimer.current = setTimeout(() => setFast(false), FAST_SPIN_MS);
  }, []);

  return (
    <Link
      href="#contact"
      aria-label="Book a tech audit"
      onMouseEnter={handleEnter}
      className={cn(
        "group fixed bottom-6 right-6 z-30 flex h-24 w-24 items-center justify-center transition-all duration-500",
        hidden
          ? "opacity-0 pointer-events-none scale-75 translate-y-4"
          : "opacity-100 scale-100 translate-y-0"
      )}
      style={{ transform: hidden ? undefined : "rotate(-8deg)" }}
    >
      <span
        aria-hidden
        className="absolute inset-0 rounded-full bg-brand-orange-500 shadow-lg transition-transform duration-500 group-hover:scale-105"
      />
      <svg
        viewBox="0 0 120 120"
        className={cn(
          "absolute inset-0 h-full w-full text-brand-ink-900",
          fast ? "sticky-spin-fast" : "sticky-spin"
        )}
        aria-hidden
      >
        <defs>
          <path
            id="stickyTextPath"
            d="M 60,60 m -46,0 a 46,46 0 1,1 92,0 a 46,46 0 1,1 -92,0"
            fill="none"
          />
        </defs>
        <text
          fontSize="8"
          fontWeight="600"
          letterSpacing="0.3"
          style={{ fontFamily: "var(--font-mono)", textTransform: "uppercase" }}
          fill="currentColor"
        >
          <textPath
            href="#stickyTextPath"
            startOffset="0"
            textLength="289"
            lengthAdjust="spacing"
          >
            {CIRCLE_TEXT}
          </textPath>
        </text>
      </svg>
      <span
        className="relative z-10 text-2xl transition-transform duration-500 group-hover:scale-110"
        aria-hidden
      >
        👀
      </span>
    </Link>
  );
}
