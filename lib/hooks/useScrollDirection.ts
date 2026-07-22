"use client";

import { useEffect, useRef, useState } from "react";

export type ScrollState = {
  scrolled: boolean;
  hidden: boolean;
};

type Options = {
  scrolledThreshold?: number;
  hideThreshold?: number;
};

export function useScrollDirection({
  scrolledThreshold = 40,
  hideThreshold = 200,
}: Options = {}): ScrollState {
  const [state, setState] = useState<ScrollState>({ scrolled: false, hidden: false });
  const lastY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    const update = () => {
      const y = window.scrollY;
      const goingDown = y > lastY.current;
      const past = y > hideThreshold;
      setState({
        scrolled: y > scrolledThreshold,
        hidden: past && goingDown,
      });
      lastY.current = y;
      ticking.current = false;
    };

    const onScroll = () => {
      if (!ticking.current) {
        requestAnimationFrame(update);
        ticking.current = true;
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [scrolledThreshold, hideThreshold]);

  return state;
}
