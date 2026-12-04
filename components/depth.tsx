"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";

type DepthProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

/*
  Tracks the pointer over its box and writes the position into two CSS
  variables, --px and --py, each running from -1 to 1. The CSS classes in
  globals.css (.tilt-body, .paper, .hero-photo ...) turn those into motion,
  so the same wrapper drives tilts, parallax and moving shadows.
*/
export default function Depth({
  children,
  className = "",
  style,
}: DepthProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reducedMotion) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;

    function step() {
      current.x += (target.x - current.x) * 0.09;
      current.y += (target.y - current.y) * 0.09;

      el!.style.setProperty("--px", current.x.toFixed(4));
      el!.style.setProperty("--py", current.y.toFixed(4));

      const settled =
        Math.abs(target.x - current.x) < 0.001 &&
        Math.abs(target.y - current.y) < 0.001;
      frame = settled ? 0 : requestAnimationFrame(step);
    }

    function wake() {
      if (!frame) frame = requestAnimationFrame(step);
    }

    function onMove(event: PointerEvent) {
      const box = el!.getBoundingClientRect();
      target.x = ((event.clientX - box.left) / box.width) * 2 - 1;
      target.y = ((event.clientY - box.top) / box.height) * 2 - 1;
      wake();
    }

    function onLeave() {
      target.x = 0;
      target.y = 0;
      wake();
    }

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave, { passive: true });

    return () => {
      if (frame) cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={ref} className={`depth ${className}`} style={style}>
      {children}
    </div>
  );
}
