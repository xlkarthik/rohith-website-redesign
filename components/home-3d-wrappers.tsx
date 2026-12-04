"use client";

import dynamic from "next/dynamic";

export const PianoStringsBackground = dynamic(
  () => import("@/components/piano-strings-canvas"),
  { ssr: false }
);
